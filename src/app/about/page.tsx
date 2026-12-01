import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Leap Clothes Factory",
  description:
    "Learn about Leap Clothes (立品服饰), the export brand of Dongguan Jianmai Supply Chain Co., Ltd. (东莞市捡麦供应链有限公司)—an OEM/ODM partner for youthful duck and goose down jackets.",
  alternates: { canonical: absoluteUrl("/about") },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Chinese downwear workshop for brands with young energy"
        description={`${siteConfig.legalNameEn} / ${siteConfig.legalName} operates Leap Clothes (${siteConfig.chineseName}) for emerging and mid-size labels that need private-label duck and goose down with campaign-ready attitude.`}
        primaryCta={{ href: "/inquire", label: "Contact sourcing" }}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 text-[color:var(--ad-muted)] leading-relaxed">
          <p>
            We sit between fashion outerwear and technical fill construction —
            so city silhouettes can still ship with reliable loft, while more
            expedition-leaning styles keep baffle integrity and export docs in
            order. Our sourcing desk is based in Humen, Dongguan.
          </p>
          <p>
            Our buyers are brand founders, product managers, and freelance tech
            designers who want clear English communication, honest sampling
            calendars, and a factory partner that understands certification
            before production starts.
          </p>
          <p>
            This website is structured for organic discovery on{" "}
            <strong className="text-[color:var(--ad-ink)]">leapclothes.com</strong>:
            product programs for commercial intent, insights for decision
            research, FAQ for answer engines, and a simple inquiry path stored
            on Cloudflare KV when deployed to Workers.
          </p>
        </div>
        <div className="media-frame aspect-[4/5]">
          <Image
            src={siteConfig.images.about}
            alt="Leap Clothes creative studio team with sample jackets"
            width={900}
            height={1125}
          />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Brand", `${siteConfig.name} / ${siteConfig.chineseName}`],
            ["Legal entity", siteConfig.legalNameEn],
            ["Address", siteConfig.address.fullEn],
            ["WhatsApp", `${siteConfig.whatsapp} · ${siteConfig.contactPerson}`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-5">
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
