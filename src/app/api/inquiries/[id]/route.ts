import { NextResponse } from "next/server";
import {
  assertAdminKey,
  getInquiry,
  INQUIRY_STATUSES,
  updateInquiryFollowUp,
  type InquiryStatus,
} from "@/lib/inquiries";

type Props = {
  params: Promise<{ id: string }>;
};

export async function GET(request: Request, { params }: Props) {
  const { id } = await params;
  const url = new URL(request.url);
  const key =
    request.headers.get("x-admin-key") || url.searchParams.get("key") || "";
  const auth = await assertAdminKey(key);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const inquiry = await getInquiry(id);
  if (!inquiry) {
    return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, inquiry });
}

export async function PATCH(request: Request, { params }: Props) {
  const { id } = await params;
  const url = new URL(request.url);
  const key =
    request.headers.get("x-admin-key") || url.searchParams.get("key") || "";
  const auth = await assertAdminKey(key);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  let body: {
    status?: string;
    notes?: string;
    nextFollowUpAt?: string | null;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  if (
    body.status !== undefined &&
    !(INQUIRY_STATUSES as readonly string[]).includes(body.status)
  ) {
    return NextResponse.json(
      { ok: false, error: `Status must be one of: ${INQUIRY_STATUSES.join(", ")}` },
      { status: 400 },
    );
  }

  const result = await updateInquiryFollowUp(id, {
    status: body.status as InquiryStatus | undefined,
    notes: body.notes,
    nextFollowUpAt: body.nextFollowUpAt,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.error === "Inquiry not found." ? 404 : 400 },
    );
  }

  return NextResponse.json({ ok: true, inquiry: result.inquiry });
}
