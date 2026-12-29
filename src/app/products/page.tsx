import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PaginationNav } from "@/components/ui/pagination-nav";
import { PageHero } from "@/components/ui/page-hero";
import { SiteImage } from "@/components/ui/site-image";
import { products } from "@/content/products";
import { siteConfig } from "@/content/site";
import { pageHref, paginate, resolveListPage } from "@/lib/pagination";
import { buildPageMetadata } from "@/lib/seo";

const PAGE_SIZE = 6;

const TITLE = "Down Jacket Product Programs";
const DESCRIPTION =
  "Browse Leap Clothes OEM/ODM programs for duck down, goose down, hybrid packable, and quilted liner jackets with MOQ and lead-time guidance. Company custom floor from 50 pcs.";

type Props = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const params = await searchParams;
  const page = resolveListPage(params.page, products.length, PAGE_SIZE);
  if (!page) return {};
  const totalPages = Math.ceil(products.length / PAGE_SIZE);
  return buildPageMetadata({
    title: page > 1 ? `${TITLE} – Page ${page}` : TITLE,
    description:
      page > 1 ? `Page ${page} of ${totalPages}. ${DESCRIPTION}` : DESCRIPTION,
    path: pageHref("/products", page),
    image: siteConfig.images.hero,
    keywords: [
      "down jacket OEM programs",
      "goose down ODM",
      "private label duck down",
    ],
  });
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = resolveListPage(params.page, products.length, PAGE_SIZE);
  if (!page) notFound();
  const result = paginate(products, page, PAGE_SIZE);

  return (
    <>
      <PageHero
        eyebrow="Product system"
        title="Programs with street energy and factory discipline"
        description="Each program is a manufacturable starting point—fill power ranges, shell options, MOQ guidance, and sampling timing included. Company custom starts from 50 pcs; listed program MOQs show shell/trim-driven pilots."
        primaryCta={{ href: "/inquire", label: "Request a quote" }}
      />
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-5 flex items-end justify-between gap-4">
          <p className="text-sm text-[color:var(--ad-muted)]">
            {result.total} product programs · custom floor from 50 pcs
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {result.items.map((product, index) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group overflow-hidden rounded-2xl border border-[color:var(--ad-line)] bg-white/80 transition hover:border-[color:var(--ad-teal)]/50"
            >
              <div className="media-frame rounded-none border-0 aspect-[16/10]">
                <SiteImage
                  src={product.image}
                  alt={product.shortName}
                  width={960}
                  height={600}
                  sizes="(min-width: 1152px) 542px, (min-width: 768px) 47vw, calc(100vw - 2rem)"
                  priority={index === 0}
                />
              </div>
              <div className="p-5">
                <p className="text-xs tracking-[0.18em] text-[color:var(--ad-teal)] uppercase">
                  {product.fill}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)] group-hover:underline">
                  {product.name}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {product.summary}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-xs text-[color:var(--ad-muted)]">
                  <div>
                    <dt className="uppercase tracking-[0.14em]">Fill</dt>
                    <dd className="mt-1 text-sm text-[color:var(--ad-ink)]">
                      {product.fillPower}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.14em]">MOQ</dt>
                    <dd className="mt-1 text-sm text-[color:var(--ad-ink)]">
                      {product.moq}
                    </dd>
                  </div>
                </dl>
              </div>
            </Link>
          ))}
        </div>
        <PaginationNav
          pathname="/products"
          page={result.page}
          totalPages={result.totalPages}
          total={result.total}
          label="programs"
        />
      </section>
    </>
  );
}
