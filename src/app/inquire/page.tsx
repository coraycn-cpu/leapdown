import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { PageHero } from "@/components/ui/page-hero";
import { absoluteUrl } from "@/lib/seo";

type Props = {
  searchParams: Promise<{ product?: string }>;
};

export const metadata: Metadata = {
  title: "Request a Down Jacket OEM Quote",
  description:
    "Send a B2B inquiry to AURORA DOWN for custom duck or goose down jackets. Share MOQ, fill preference, and project details.",
  alternates: { canonical: absoluteUrl("/inquire") },
  robots: { index: true, follow: true },
};

export default async function InquirePage({ searchParams }: Props) {
  const params = await searchParams;
  const defaultProduct = params.product || "Custom / Other";

  return (
    <>
      <PageHero
        eyebrow="Inquiry system"
        title="Tell us what you need manufactured"
        description="Share company details and a short brief. We store inquiries on Cloudflare KV in production and reply with feasibility, timing, and sampling next steps."
      />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <InquiryForm defaultProduct={defaultProduct} />
      </section>
    </>
  );
}
