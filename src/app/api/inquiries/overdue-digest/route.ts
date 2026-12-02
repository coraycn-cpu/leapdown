import { NextResponse } from "next/server";
import {
  assertAdminKey,
  listAttentionInquiries,
  sendOverdueDigest,
} from "@/lib/inquiries";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const key =
    request.headers.get("x-admin-key") || url.searchParams.get("key") || "";
  const auth = await assertAdminKey(key);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const items = await listAttentionInquiries(200);
  return NextResponse.json({
    ok: true,
    count: items.length,
    items: items.map((item) => ({
      id: item.id,
      status: item.status,
      attention: item.attention,
      contactName: item.contactName,
      email: item.email,
      company: item.company,
      createdAt: item.createdAt,
      nextFollowUpAt: item.nextFollowUpAt || null,
    })),
  });
}

export async function POST(request: Request) {
  const url = new URL(request.url);
  const key =
    request.headers.get("x-admin-key") || url.searchParams.get("key") || "";
  const auth = await assertAdminKey(key);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  let dryRun = url.searchParams.get("dryRun") === "1";
  try {
    const body = (await request.json()) as { dryRun?: boolean };
    if (typeof body.dryRun === "boolean") dryRun = body.dryRun;
  } catch {
    // empty body is fine
  }

  const result = await sendOverdueDigest({ dryRun });
  return NextResponse.json({ ok: true, ...result });
}
