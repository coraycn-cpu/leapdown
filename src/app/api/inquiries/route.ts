import { NextResponse } from "next/server";
import { createInquiry, type InquiryInput } from "@/lib/inquiries";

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
