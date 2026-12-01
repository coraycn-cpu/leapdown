import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import {
  articles,
  articleSeriesMeta,
  type Article,
  type ArticleSeries,
} from "@/content/articles";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Downwear Sourcing Insights",
  description:
    "Guides on duck vs goose down grades, fill power, baffle construction, leakage fixes, and loft recovery for apparel brands.",
  alternates: { canonical: absoluteUrl("/insights") },
};

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="border-b border-[color:var(--ad-line)] pb-5">
      <div className="grid gap-4 md:grid-cols-[200px_1fr] md:items-start">
        {article.coverImage ? (
          <Link
            href={`/insights/${article.slug}`}
            className="media-frame aspect-[16/10] overflow-hidden"
          >
            <Image
              src={article.coverImage}
              alt={article.coverAlt || article.title}
              width={640}
              height={400}
              className="h-full w-full object-cover"
            />
          </Link>
        ) : null}
        <div>
          <p className="text-xs tracking-[0.16em] text-[color:var(--ad-muted)] uppercase">
            {article.series
              ? `${articleSeriesMeta[article.series].title} · `
              : ""}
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
        </div>
      </div>
    </article>
  );
}

function SeriesBlock({
  series,
  items,
}: {
  series: ArticleSeries;
  items: Article[];
}) {
  const meta = articleSeriesMeta[series];
  return (
    <section className="mb-10">
      <div className="mb-5 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
          Series
        </p>
        <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)] sm:text-3xl">
          {meta.title}
        </h2>
        <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
          {meta.description}
        </p>
      </div>
      <div className="grid gap-5">
        {items.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}

export default function InsightsPage() {
  const seriesOrder: ArticleSeries[] = ["down-grades", "process-problems"];
  const seriesArticles = seriesOrder.map((series) => ({
    series,
    items: articles.filter((article) => article.series === series),
  }));
  const otherArticles = articles.filter((article) => !article.series);

  return (
    <>
      <PageHero
        eyebrow="Article system"
        title="Guides that answer how brands choose a down OEM"
        description="Two deep series on down grades and factory process problems, plus practical sourcing notes. Every insight opens with a direct answer for AEO."
      />
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="media-frame aspect-[21/8] mb-8">
          <Image
            src={siteConfig.images.insights}
            alt="Youthful down materials photography for Leap Clothes insights"
            width={1600}
            height={610}
            priority
          />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        {seriesArticles.map(({ series, items }) =>
          items.length ? (
            <SeriesBlock key={series} series={series} items={items} />
          ) : null,
        )}

        {otherArticles.length ? (
          <section>
            <div className="mb-8 max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
                More insights
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
                Sourcing & style notes
              </h2>
            </div>
            <div className="grid gap-8">
              {otherArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
        ) : null}
      </section>
    </>
  );
}
