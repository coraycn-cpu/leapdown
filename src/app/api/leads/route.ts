import { NextResponse } from "next/server";
import { LEAD_MAGNET } from "@/content/resources";
import { attributionFromFormData } from "@/lib/attribution";
import { assertAdminKey } from "@/lib/inquiries";
import { createLead, listLeads } from "@/lib/leads";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const key =
    request.headers.get("x-admin-key") || url.searchParams.get("key") || "";
  const auth = await assertAdminKey(key);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }
  const leads = await listLeads(100);
  return NextResponse.json({ ok: true, count: leads.length, leads });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  const userAgent = request.headers.get("user-agent") || undefined;
  const headerReferrer = request.headers.get("referer") || undefined;

  let email = "";
  let name = "";
  let company = "";
  let magnet: string = LEAD_MAGNET.slug;
  let website = "";
  let attribution = {
    userAgent,
    referrer: headerReferrer,
  } as ReturnType<typeof attributionFromFormData> & {
    userAgent?: string;
    referrer?: string;
  };

  try {
    if (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded")) {
      const form = await request.formData();
      attribution = {
        ...attributionFromFormData(form),
        userAgent,
        referrer: attributionFromFormData(form).referrer || headerReferrer,
      };
      email = String(form.get("email") || "");
      name = String(form.get("name") || "");
      company = String(form.get("company") || "");
      magnet = String(form.get("magnet") || LEAD_MAGNET.slug);
      website = String(form.get("website") || "");
    } else {
      const body = (await request.json()) as {
        email?: string;
        name?: string;
        company?: string;
        magnet?: string;
        website?: string;
        attribution?: typeof attribution;
      };
      email = body.email || "";
      name = body.name || "";
      company = body.company || "";
      magnet = body.magnet || LEAD_MAGNET.slug;
      website = body.website || "";
      attribution = {
        ...attribution,
        ...(body.attribution || {}),
        userAgent: body.attribution?.userAgent || userAgent,
        referrer: body.attribution?.referrer || headerReferrer,
      };
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body." }, { status: 400 });
  }

  const result = await createLead({
    email,
    name,
    company,
    magnet,
    website,
    attribution,
  });

  if ("errors" in result && result.errors) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    id: result.id,
    createdAt: result.createdAt,
    downloadUrl: LEAD_MAGNET.downloadPath,
    downloadFileName: LEAD_MAGNET.downloadFileName,
  });
}
