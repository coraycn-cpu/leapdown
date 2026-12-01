import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About AURORA DOWN Factory",
  description:
    "Learn about AURORA DOWN, a Suzhou-area OEM/ODM manufacturer helping international clothing brands customize duck and goose down jackets.",
  alternates: { canonical: absoluteUrl("/about") },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Chinese downwear workshop for brands selling abroad"
        description={`${siteConfig.legalName} partners with emerging and mid-size clothing labels that need private-label duck and goose down programs without enterprise-only MOQs.`}
        primaryCta={{ href: "/inquire", label: "Contact sourcing" }}
      />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="space-y-6 text-[color:var(--ad-muted)] leading-relaxed">
          <p>
            We sit at the intersection of fashion outerwear and technical fill
            construction. That means clean city silhouettes can still ship with
            reliable loft, while more expedition-leaning styles keep baffle
            integrity and export documentation in order.
          </p>
          <p>
            Our buyers are typically brand founders, product managers, and
            freelance tech designers who need clear English communication,
            honest sampling calendars, and a factory that understands
            certification questions before production starts.
          </p>
          <p>
            This website is structured for organic discovery: product programs
            for commercial intent, insights for decision research, FAQ for
            answer engines, and a simple inquiry path that stores leads on
            Cloudflare KV when deployed to Workers.
          </p>
        </div>
        <dl className="mt-12 grid gap-6 sm:grid-cols-2">
          {[
            ["Base", `${siteConfig.address.locality}, ${siteConfig.address.region}, China`],
            ["Focus", "Duck & goose down OEM / ODM"],
            ["Email", siteConfig.email],
            ["Phone", siteConfig.phone],
          ].map(([label, value]) => (
            <div key={label} className="border-t border-[color:var(--ad-line)] pt-4">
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
