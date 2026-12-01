import { NextResponse } from "next/server";
import {
  assertAdminKey,
  getEmailConfigStatus,
  sendEmailDiagnostics,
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

  const config = await getEmailConfigStatus();
  return NextResponse.json({ ok: true, config });
}

export async function POST(request: Request) {
  const url = new URL(request.url);
  const key =
    request.headers.get("x-admin-key") ||
    url.searchParams.get("key") ||
    "";

  const auth = await assertAdminKey(key);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const result = await sendEmailDiagnostics();
  return NextResponse.json({
    ok: result.notify.sent,
    ...result,
  });
}
