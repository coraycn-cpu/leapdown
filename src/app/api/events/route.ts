import { NextResponse } from "next/server";
import type { AnalyticsEvent } from "@/lib/analytics";

type KvLike = {
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
};

async function getKv(): Promise<KvLike | null> {
  try {
    const { env } = await import("cloudflare:workers");
    const kv = (env as { INQUIRIES?: KvLike }).INQUIRIES;
    return kv || null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let body: Partial<AnalyticsEvent>;
  try {
    body = (await request.json()) as Partial<AnalyticsEvent>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const name = body.name;
  if (!name || typeof name !== "string") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const event: AnalyticsEvent = {
    name: name as AnalyticsEvent["name"],
    ts: body.ts || new Date().toISOString(),
    path: typeof body.path === "string" ? body.path.slice(0, 300) : undefined,
    label: typeof body.label === "string" ? body.label.slice(0, 200) : undefined,
    inquiryId:
      typeof body.inquiryId === "string" ? body.inquiryId.slice(0, 64) : undefined,
    href: typeof body.href === "string" ? body.href.slice(0, 500) : undefined,
    attribution: body.attribution,
  };

  const kv = await getKv();
  if (kv) {
    const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    // Keep ~90 days
    await kv.put(`analytics:${event.ts}:${id}`, JSON.stringify(event), {
      expirationTtl: 60 * 60 * 24 * 90,
    });
  }

  return NextResponse.json({ ok: true });
}
