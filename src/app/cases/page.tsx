import type { Metadata } from "next";
import Link from "next/link";
import { InquireCta } from "@/components/cta/inquire-cta";
import { PageHero } from "@/components/ui/page-hero";
import { SiteImage } from "@/components/ui/site-image";
import { caseStudies } from "@/content/cases";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Down Jacket OEM Case Studies",
  description:
    "Anonymized Leap Clothes case studies: DTC fashion pilots, EU city private label, and RDS-ready expedition programs—with MOQ, timing, and outcomes.",
  path: "/cases",
  keywords: [
    "down jacket OEM case study",
    "low MOQ puffer manufacturer examples",
    "private label down jacket results",
  ],
});

export default function CasesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Programs that moved from brief to bulk"
        description="Three anonymized examples—fashion DTC pilot, EU city private label, and RDS-ready expedition—showing MOQ, timing, and what changed after shipment."
        primaryCta={{ href: "/inquire", label: "Brief a similar program" }}
        secondaryCta={{ href: "/oem", label: "OEM intent hubs" }}
      />
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((item, index) => (
            <Link
              key={item.slug}
              href={`/cases/${item.slug}`}
              className="group overflow-hidden rounded-2xl border border-[color:var(--ad-line)] bg-white/80 transition hover:border-[color:var(--ad-teal)]/50"
            >
              <div className="media-frame rounded-none border-0 aspect-[4/5]">
                <SiteImage
                  src={item.image}
                  alt={item.imageAlt}
                  width={720}
                  height={900}
                  sizes="(min-width: 1152px) 352px, (min-width: 768px) 31vw, calc(100vw - 2rem)"
                  priority={index === 0}
                  className="object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-5">
                <p className="text-xs tracking-[0.16em] text-[color:var(--ad-teal)] uppercase">
                  {item.category} · {item.market.split("·")[0]?.trim()}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl text-[color:var(--ad-ink)] group-hover:underline">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
                  {item.result}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <InquireCta
          className="mt-10"
          title="Want a program like these?"
          description="Share silhouette, market, MOQ, and timing. We aim to reply within 24 hours with feasibility and next steps."
        />
      </section>
    </>
  );
}
