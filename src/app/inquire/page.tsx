import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { PageHero } from "@/components/ui/page-hero";
import { resolveInquiryLabel } from "@/content/products";
import { serviceTimeline } from "@/content/services";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { SiteImage } from "@/components/ui/site-image";

type Props = {
  searchParams: Promise<{ product?: string }>;
};

export const metadata: Metadata = buildPageMetadata({
  title: "Request a Down Jacket OEM Quote",
  description:
    "Send your down jacket brief and get pricing direction within 24 hours. Custom from 50 pcs; sample fees credited once a style reaches 150 bulk pcs.",
  path: "/inquire",
  image: siteConfig.images.inquire,
  robots: { index: true, follow: true },
  keywords: [
    "down jacket OEM quote",
    "custom goose down inquiry",
    "private label down jacket China",
  ],
});

export default async function InquirePage({ searchParams }: Props) {
  const params = await searchParams;
  const defaultProduct = resolveInquiryLabel(params.product) ?? "Custom / Other";

  return (
    <>
      <PageHero
        eyebrow="Inquiry system"
        title="Start an inquiry — we reply within 24 hours"
        description="Share your name, work email, and project brief. Optional design drafts help us match fabrics/trims faster. Custom from 50 pcs; sample fees credited when a style reaches 150 bulk pcs (cumulative)."
        secondaryCta={{
          href: "/resources/oem-brief",
          label: "Quote prep checklist",
        }}
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 pb-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        <div className="order-2 space-y-6 lg:order-1">
          <div className="media-frame aspect-[16/10] max-h-[280px] sm:aspect-[4/5] sm:max-h-[420px] lg:max-h-[520px]">
            <SiteImage
              src={siteConfig.images.inquire}
              alt="Creative sourcing brief materials for Leap Clothes"
              width={900}
              height={562}
              sizes="(min-width: 1024px) 832px, calc(100vw - 2rem)"
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {serviceTimeline.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-4"
              >
                <p className="font-semibold text-[color:var(--ad-ink)]">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="order-1 lg:order-2">
          <InquiryForm defaultProduct={defaultProduct} />
        </div>
      </section>
    </>
  );
}
