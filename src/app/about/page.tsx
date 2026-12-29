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
  title: "About Leap Clothes Factory",
  description:
    "About Leap Clothes (立品服饰): 10+ years in down production, 50+ brand partners, 10+ designers, MOQ from 50 pcs, sample fees refunded at 150 bulk pcs/style, and 24-hour quote replies from Dongguan Jianmai Supply Chain Co., Ltd.",
  path: "/about",
  image: siteConfig.images.about,
  keywords: [
    "Leap Clothes",
    "立品服饰",
    "Dongguan Jianmai Supply Chain",
    "down jacket factory Dongguan",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="立品服饰 · a downwear partner with 10+ years of focus"
        description={`${siteConfig.legalNameEn} / ${siteConfig.legalName} operates Leap Clothes (${siteConfig.chineseName}) for domestic and international brands that need private-label duck and goose down with real technical backup.`}
        primaryCta={{ href: servicePitch.ctaHref, label: servicePitch.ctaLabel }}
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
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 text-sm leading-relaxed text-[color:var(--ad-muted)] sm:text-base">
          <p>
            Leap Clothes has specialized in down production for more than a
            decade. We have supported 50+ brand partners at home and abroad,
            with a design team of 10+ specialists protecting silhouette, loft,
            and finish.
          </p>
          <p>
            Beyond sewing, we free-match fabrics and trims to your style, help
            write process standards, and inspect every piece before delivery.
            Custom programs start from 50 pcs, samples typically land in about
            2 weeks, and bulk windows commonly start from about 4 weeks. Sample
            development fees are credited once bulk for that single style
            reaches 150 pcs (orders can accumulate), and we aim to reply with
            pricing direction within 24 hours.
          </p>
          <p>
            Our sourcing desk is based in Humen, Dongguan—English-ready for SME
            founders and product teams who want clear calendars, not vague
            factory promises.
          </p>
          <Link
            href={servicePitch.ctaHref}
            className={cn(buttonVariants({ size: "lg" }), "mt-2")}
          >
            {servicePitch.ctaLabel}
          </Link>
        </div>
        <div className="media-frame aspect-[5/4] lg:aspect-[4/5]">
          <SiteImage
            src={siteConfig.images.about}
            alt="Leap Clothes creative studio team with sample jackets"
            width={900}
            height={720}
            sizes="(min-width: 1024px) 760px, calc(100vw - 2rem)"
          />
        </div>
      </section>
      <section className="border-y border-[color:var(--ad-line)] bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
            How we support your product
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {serviceOffers.map((offer) => (
              <article key={offer.title}>
                <h3 className="text-lg font-semibold text-[color:var(--ad-ink)]">
                  {offer.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {offer.body}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviceTimeline.map((item) => (
              <article key={item.title}>
                <h3 className="font-semibold text-[color:var(--ad-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Brand", `${siteConfig.name} / ${siteConfig.chineseName}`],
            ["Legal entity", siteConfig.legalNameEn],
            ["Address", siteConfig.address.fullEn],
            ["WhatsApp", `${siteConfig.whatsapp} · ${siteConfig.contactPerson}`],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-5"
            >
              <dt className="text-xs tracking-[0.16em] text-[color:var(--ad-muted)] uppercase">
                {label}
              </dt>
              <dd className="mt-2 text-[color:var(--ad-ink)]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
