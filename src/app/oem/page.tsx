import type { Metadata } from "next";
import Link from "next/link";
import { InquireCta } from "@/components/cta/inquire-cta";
import { PageHero } from "@/components/ui/page-hero";
import { SiteImage } from "@/components/ui/site-image";
import { oemLandings } from "@/content/oem-landings";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Down Jacket OEM Programs for Brands",
  description:
    "Compare Leap Clothes OEM programs: low-MOQ down jackets from 50 pcs, goose down private label, RDS-ready supply, fashion puffers, and custom down vests.",
  path: "/oem",
  keywords: [
    "down jacket OEM China",
    "low MOQ down factory",
    "goose down private label",
    "RDS ready down manufacturer",
    "custom down vest manufacturer",
  ],
});

export default function OemIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="OEM programs"
        title="Choose the OEM program that fits your collection"
        description="Dedicated OEM starting points: low-MOQ pilots, private-label goose down, RDS-ready supply, fashion puffers, and custom down vests. Each page covers specs, related styles, and buyer FAQs."
        primaryCta={{ href: "/inquire", label: "Start an inquiry now" }}
        secondaryCta={{ href: "/capabilities", label: "See full capabilities" }}
      />
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          {oemLandings.map((landing, index) => (
            <Link
              key={landing.slug}
              href={`/oem/${landing.slug}`}
              className="group overflow-hidden rounded-2xl border border-[color:var(--ad-line)] bg-white/80 transition hover:border-[color:var(--ad-teal)]/50"
            >
              <div className="media-frame rounded-none border-0 aspect-[16/10]">
                <SiteImage
                  src={landing.image}
                  alt={landing.imageAlt}
                  width={960}
                  height={600}
                  sizes="(min-width: 1152px) 542px, (min-width: 768px) 47vw, calc(100vw - 2rem)"
                  priority={index === 0}
                  className="object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-5">
                <p className="text-xs tracking-[0.16em] text-[color:var(--ad-teal)] uppercase">
                  {landing.eyebrow}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)] group-hover:underline">
                  {landing.h1}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm text-[color:var(--ad-muted)]">
                  {landing.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <InquireCta className="mt-10" tone="light" />
      </section>
    </>
  );
}
