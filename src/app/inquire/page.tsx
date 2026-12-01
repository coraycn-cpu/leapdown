import type { Metadata } from "next";
import Image from "next/image";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

type Props = {
  searchParams: Promise<{ product?: string }>;
};

export const metadata: Metadata = {
  title: "Request a Down Jacket OEM Quote",
  description:
    "Send a B2B inquiry to Leap Clothes for custom duck or goose down jackets. Share MOQ, fill preference, and project details.",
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
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 pb-24 sm:px-6 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div className="media-frame order-2 aspect-[16/10] max-h-[280px] sm:aspect-[4/5] sm:max-h-[420px] lg:order-1 lg:max-h-[680px]">
          <Image
            src={siteConfig.images.inquire}
            alt="Creative sourcing brief materials for Leap Clothes"
            width={900}
            height={1125}
          />
        </div>
        <div className="order-1 lg:order-2">
          <InquiryForm defaultProduct={defaultProduct} />
        </div>
      </section>
    </>
  );
}
