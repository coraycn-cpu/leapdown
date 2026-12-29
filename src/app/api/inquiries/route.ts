import { NextResponse } from "next/server";
import { attributionFromFormData } from "@/lib/attribution";
import {
  assertAdminKey,
  createInquiry,
  listInquiries,
  makeInquiryId,
  storeInquiryFiles,
  validateInquiry,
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

function asString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";

  let input: InquiryInput;
  let files: File[] = [];

  try {
    const userAgent = request.headers.get("user-agent") || undefined;
    const headerReferrer = request.headers.get("referer") || undefined;

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const attribution = {
        ...attributionFromFormData(form),
        userAgent,
        referrer: attributionFromFormData(form).referrer || headerReferrer,
      };
      input = {
        company: asString(form.get("company")),
        contactName: asString(form.get("contactName")),
        email: asString(form.get("email")),
        country: asString(form.get("country")),
        productInterest: asString(form.get("productInterest")) || "Custom / Other",
        moq: asString(form.get("moq")),
        fillPreference: asString(form.get("fillPreference")) || "Undecided",
        message: asString(form.get("message")),
        timeline: asString(form.get("timeline")),
        website: asString(form.get("website")),
        attribution,
      };
      files = form
        .getAll("files")
        .filter((entry): entry is File => entry instanceof File && entry.size > 0);
    } else {
      const body = (await request.json()) as Partial<InquiryInput> & {
        attribution?: InquiryInput["attribution"];
      };
      input = {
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
        attribution: {
          ...(body.attribution || {}),
          userAgent: body.attribution?.userAgent || userAgent,
          referrer: body.attribution?.referrer || headerReferrer,
        },
      };
    }
  } catch {
    return NextResponse.json(
      { ok: false, errors: ["Invalid request body."] },
      { status: 400 },
    );
  }

  if (input.website?.trim()) {
    return NextResponse.json({
      ok: true,
      id: `LC-HP-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    });
  }

  const validationErrors = validateInquiry(input);
  if (validationErrors.length) {
    return NextResponse.json(
      { ok: false, errors: validationErrors },
      { status: 400 },
    );
  }

  const inquiryId = makeInquiryId();
  const uploaded = files.length
    ? await storeInquiryFiles(inquiryId, files)
    : { attachments: [], errors: [] as string[] };

  if (uploaded.errors.length) {
    return NextResponse.json(
      { ok: false, errors: uploaded.errors },
      { status: 400 },
    );
  }

  const result = await createInquiry(
    {
      ...input,
      attachments: uploaded.attachments,
    },
    { id: inquiryId },
  );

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
    emailNotify: "emailNotify" in result ? result.emailNotify : undefined,
  });
}
