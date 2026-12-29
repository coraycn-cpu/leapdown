import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PaginationNav } from "@/components/ui/pagination-nav";
import { PageHero } from "@/components/ui/page-hero";
import { SiteImage } from "@/components/ui/site-image";
import {
  articles,
  articleSeriesMeta,
  type Article,
} from "@/content/articles";
import { siteConfig } from "@/content/site";
import { pageHref, paginate, resolveListPage } from "@/lib/pagination";
import { buildPageMetadata } from "@/lib/seo";

const PAGE_SIZE = 6;

const TITLE = "Downwear Sourcing Insights";
const DESCRIPTION =
  "Guides on duck vs goose down grades, fill power, baffle construction, leakage fixes, and loft recovery for apparel brands.";

type Props = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const params = await searchParams;
  const page = resolveListPage(params.page, articles.length, PAGE_SIZE);
  if (!page) return {};
  const totalPages = Math.ceil(articles.length / PAGE_SIZE);
  return buildPageMetadata({
    title: page > 1 ? `${TITLE} – Page ${page}` : TITLE,
    description:
      page > 1 ? `Page ${page} of ${totalPages}. ${DESCRIPTION}` : DESCRIPTION,
    path: pageHref("/insights", page),
    image: siteConfig.images.insights,
    keywords: [
      "down jacket sourcing guide",
      "fill power explained",
      "down leakage factory fixes",
    ],
  });
}

function coverFor(article: Article) {
  return {
    src: article.coverImage || siteConfig.images.insights,
    alt: article.coverAlt || article.title,
  };
}

function ArticleCard({ article }: { article: Article }) {
  const cover = coverFor(article);
  return (
    <article className="overflow-hidden rounded-2xl border border-[color:var(--ad-line)] bg-white/80">
      <Link
        href={`/insights/${article.slug}`}
        className="media-frame block aspect-[16/10] overflow-hidden rounded-none border-0"
      >
        <SiteImage
          src={cover.src}
          alt={cover.alt}
          width={640}
          height={400}
          sizes="(min-width: 1152px) 542px, (min-width: 640px) 47vw, calc(100vw - 2rem)"
          className="h-full w-full object-cover transition duration-300 hover:scale-[1.02]"
        />
      </Link>
      <div className="p-4 sm:p-5">
        <p className="text-[0.7rem] tracking-[0.16em] text-[color:var(--ad-muted)] uppercase">
          {article.series
            ? `${articleSeriesMeta[article.series].title} · `
            : ""}
          {article.tags.join(" · ")} · {article.readingMinutes} min
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl leading-snug text-[color:var(--ad-ink)] sm:text-2xl">
          <Link href={`/insights/${article.slug}`} className="hover:underline">
            {article.title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[color:var(--ad-muted)]">
          {article.excerpt}
        </p>
      </div>
    </article>
  );
}

export default async function InsightsPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = resolveListPage(params.page, articles.length, PAGE_SIZE);
  if (!page) notFound();

  const sorted = [...articles].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const result = paginate(sorted, page, PAGE_SIZE);

  return (
    <>
      <PageHero
        eyebrow="Article system"
        title="Guides that answer how brands choose a down OEM"
        description="Two deep series on down grades and factory process problems, plus practical sourcing notes. Every insight opens with a direct answer for AEO."
      >
        <div className="flex flex-wrap gap-2">
          {Object.entries(articleSeriesMeta).map(([key, meta]) => (
            <span
              key={key}
              className="rounded-full border border-[color:var(--ad-line)] bg-white/80 px-3 py-1 text-xs text-[color:var(--ad-ink)]"
            >
              {meta.title}
            </span>
          ))}
          <span className="rounded-full border border-[color:var(--ad-line)] bg-white/80 px-3 py-1 text-xs text-[color:var(--ad-muted)]">
            {articles.length} guides
          </span>
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="media-frame aspect-[21/8] mb-6">
          <SiteImage
            src={siteConfig.images.insights}
            alt="Youthful down materials photography for Leap Clothes insights"
            width={1600}
            height={610}
            sizes="(min-width: 1152px) 1104px, calc(100vw - 2rem)"
            priority
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              All insights
            </h2>
            <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
              Newest first · {result.total} articles
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {result.items.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>

        <PaginationNav
          pathname="/insights"
          page={result.page}
          totalPages={result.totalPages}
          total={result.total}
          label="articles"
        />
      </section>
    </>
  );
}
