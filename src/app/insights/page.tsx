import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { articles } from "@/content/articles";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Downwear Sourcing Insights",
  description:
    "SEO-focused guides for clothing brands on fill power, RDS vs Downpass, sampling timelines, MOQ, and anti-leak construction.",
  alternates: { canonical: absoluteUrl("/insights") },
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Article system"
        title="Guides that answer how brands choose a down OEM"
        description="Every insight opens with a direct answer for AEO, then expands into practical sourcing detail and FAQ schema."
      />
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="media-frame aspect-[21/9] mb-10">
          <Image
            src={siteConfig.images.insights}
            alt="Youthful down materials photography for Leap Clothes insights"
            width={1600}
            height={700}
            priority
          />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="grid gap-8">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="border-b border-[color:var(--ad-line)] pb-8"
            >
              <p className="text-xs tracking-[0.16em] text-[color:var(--ad-muted)] uppercase">
                {article.tags.join(" · ")} · {article.readingMinutes} min read
              </p>
              <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)] sm:text-3xl">
                <Link href={`/insights/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-3xl text-[color:var(--ad-muted)]">
                {article.excerpt}
              </p>
              <p className="mt-4 text-xs text-[color:var(--ad-teal)]">
                Primary keyword: {article.primaryKeyword}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
