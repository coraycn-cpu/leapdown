import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import {
  serviceOffers,
  servicePitch,
  serviceStats,
  serviceTimeline,
} from "@/content/services";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Down Jacket Manufacturing Capabilities",
  description:
    "Leap Clothes capabilities: 10+ years down production, free fabric/trim matching, process standards, piece-by-piece QC, MOQ from 50 pcs, samples in 2 weeks, bulk from 4 weeks, sample fees refunded at 150 bulk pcs/style.",
  path: "/capabilities",
  image: siteConfig.images.workshop,
  keywords: [
    "down jacket manufacturer China",
    "duck goose down OEM capabilities",
    "low MOQ down factory",
  ],
});

const blocks = [
  {
    title: "Fill & materials",
    items: [
      "Duck down, goose down, and hybrid packages",
      "Free matching of shell, lining, and trims to your style",
      "Fill power targeting with baffle mapping notes",
      "RDS-ready / Downpass pathway coordination",
    ],
  },
  {
    title: "Construction & design",
    items: [
      "10+ designer specialists supporting brand silhouettes",
      "Sewn-through, channel, and partial box-baffle options",
      "Process-standard documents written with your team",
      "Anti-leak stitch packages and hotspot reinforcement",
    ],
  },
  {
    title: "Quality & delivery",
    items: [
      "Piece-by-piece outgoing inspection before shipment",
      "Inline loft / leakage verification before bulk release",
      "Care-label and hangtag coordination",
      "Export carton labeling and packing lists",
    ],
  },
  {
    title: "Commercial rhythm",
    items: [
      "Quote direction within 24 hours of a clear brief",
      "Sample development typically ~2 weeks",
      "Bulk delivery windows from ~4 weeks",
      "Custom MOQ from 50 pcs; sample fees refunded at 150 bulk pcs/style (cumulative)",
    ],
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="A factory stack designed for brand-ready downwear"
        description="10+ years focused on down production. 50+ brand partners. Free fabric/trim matching, process standards, and piece-by-piece QC—so your product quality stays protected from sample to shipment."
        primaryCta={{ href: servicePitch.ctaHref, label: servicePitch.ctaLabel }}
        secondaryCta={{ href: "/oem", label: "OEM intent hubs" }}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {serviceStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[color:var(--ad-line)] bg-white/85 px-4 py-3"
            >
              <p className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-[color:var(--ad-ink)]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[color:var(--ad-muted)]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-2">
        <div className="media-frame aspect-[16/10]">
          <SiteImage
            src={siteConfig.images.workshop}
            alt="Creative workshop developing trendy down jackets"
            width={1200}
            height={750}
            sizes="(min-width: 1152px) 544px, (min-width: 1024px) 47vw, calc(100vw - 2rem)"
          />
        </div>
        <div className="media-frame aspect-[16/10]">
          <SiteImage
            src={siteConfig.images.sampleRoom}
            alt="Sample room quality check for fashion puffer jackets"
            width={1200}
            height={750}
            sizes="(min-width: 1152px) 544px, (min-width: 1024px) 47vw, calc(100vw - 2rem)"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {blocks.map((block) => (
            <article
              key={block.title}
              className="rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-5"
            >
              <h2 className="font-[family-name:var(--font-display)] text-xl text-[color:var(--ad-ink)]">
                {block.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-[color:var(--ad-mint)] pl-3 text-sm text-[color:var(--ad-muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[color:var(--ad-line)] bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)] sm:text-3xl">
                Included service promises
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {serviceOffers.map((offer) => (
                  <article key={offer.title}>
                    <h3 className="text-sm font-semibold text-[color:var(--ad-ink)]">
                      {offer.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                      {offer.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {serviceTimeline.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-[color:var(--ad-line)] bg-white/80 p-4"
                >
                  <h3 className="text-sm font-semibold text-[color:var(--ad-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <Link
            href={servicePitch.ctaHref}
            className={cn(buttonVariants({ size: "lg" }), "mt-8")}
          >
            {servicePitch.ctaLabel}
          </Link>
        </div>
      </section>
    </>
  );
}
