import { NextResponse } from "next/server";
import {
  assertAdminKey,
  createInquiry,
  listInquiries,
  type InquiryInput,
} from "@/lib/inquiries";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const key =
    request.headers.get("x-admin-key") ||
    url.searchParams.get("key") ||
    "";

  const auth = await assertAdminKey(key);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const limit = Number(url.searchParams.get("limit") || "50");
  const inquiries = await listInquiries(
    Number.isFinite(limit) ? Math.min(Math.max(limit, 1), 100) : 50,
  );

  return NextResponse.json({ ok: true, count: inquiries.length, inquiries });
}

export async function POST(request: Request) {
  let body: Partial<InquiryInput>;
  try {
    body = (await request.json()) as Partial<InquiryInput>;
  } catch {
    return NextResponse.json(
      { ok: false, errors: ["Invalid JSON body."] },
      { status: 400 },
    );
  }

  const result = await createInquiry({
    company: body.company ?? "",
    contactName: body.contactName ?? "",
    email: body.email ?? "",
    country: body.country ?? "",
    productInterest: body.productInterest ?? "Custom / Other",
    moq: body.moq ?? "",
    fillPreference: body.fillPreference ?? "Undecided",
    message: body.message ?? "",
    timeline: body.timeline ?? "",
    website: body.website ?? "",
  });

  if ("errors" in result && result.errors) {
    return NextResponse.json(
      { ok: false, errors: result.errors },
      { status: 400 },
    );
  }

  return NextResponse.json({
    ok: true,
    id: result.id,
    createdAt: result.createdAt,
  });
}
