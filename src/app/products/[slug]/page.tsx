import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquireCta } from "@/components/cta/inquire-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { articles } from "@/content/articles";
import { commercialFacts } from "@/content/commercial";
import { getProduct, inquiryLabel, products } from "@/content/products";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqJsonLd,
  productJsonLd,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return buildPageMetadata({
    title: product.name,
    description: product.summary,
    path: `/products/${product.slug}`,
    image: product.image,
    keywords: [
      product.primaryKeyword,
      product.fill,
      "OEM",
      "ODM",
      "Leap Clothes",
    ],
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const relatedArticles = articles.filter((article) =>
    product.relatedArticleSlugs.includes(article.slug),
  );

  const productFaqs = [
    {
      question: `What is the MOQ for ${product.shortName}?`,
      answer: product.moq,
    },
    {
      question: `What fill does ${product.shortName} use?`,
      answer: `${product.fillPower}. Certifications pathways include: ${product.certifications.join(", ")}.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          productJsonLd({
            name: product.name,
            description: product.description,
            path: `/products/${product.slug}`,
            category: `${product.fill} down jacket`,
            image: product.image,
            moq: product.moq,
            leadTime: product.leadTime,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.shortName, path: `/products/${product.slug}` },
          ]),
          faqJsonLd(productFaqs),
        ]}
      />

      <article>
        <header className="border-b border-[color:var(--ad-line)] bg-[linear-gradient(180deg,#eef3f8,#f4f7fb)]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
            <div className="media-frame aspect-[3/4] max-h-[640px]">
              <Image
                src={product.image}
                alt={product.imageAlt}
                width={900}
                height={1200}
                priority
              />
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
                {product.fill} down program
              </p>
              <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[color:var(--ad-ink)] sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-5 text-lg text-[color:var(--ad-muted)]">
                {product.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/inquire?product=${encodeURIComponent(inquiryLabel(product))}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-[color:var(--ad-coral)] text-white hover:bg-[color:var(--ad-ink)]",
                  )}
                >
                  Inquire about this program
                </Link>
                <Link
                  href="/capabilities"
                  className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
                >
                  See manufacturing capabilities
                </Link>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Program overview
            </h2>
            <p className="mt-4 leading-relaxed text-[color:var(--ad-muted)]">
              {product.description}
            </p>
            <ul className="mt-6 space-y-3">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-[color:var(--ad-coral)] pl-4 text-sm text-[color:var(--ad-ink)]"
                >
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Ideal use cases
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="rounded-full border border-[color:var(--ad-line)] bg-white px-3 py-1 text-xs text-[color:var(--ad-muted)]"
                >
                  {useCase}
                </li>
              ))}
            </ul>

            {relatedArticles.length > 0 ? (
              <div className="mt-12">
                <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                  Related insights
                </h2>
                <ul className="mt-4 space-y-3">
                  {relatedArticles.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={`/insights/${article.slug}`}
                        className="text-[color:var(--ad-teal)] hover:underline"
                      >
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6">
            <div className="h-fit rounded-3xl border border-[color:var(--ad-line)] bg-white/90 p-6">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-[color:var(--ad-muted)] uppercase">
              Spec sheet
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              {product.styleCode ? (
                <div>
                  <dt className="text-[color:var(--ad-muted)]">Style no.</dt>
                  <dd className="mt-1 font-medium text-[color:var(--ad-ink)]">
                    {product.styleCode}
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-[color:var(--ad-muted)]">Fill power</dt>
                <dd className="mt-1 font-medium text-[color:var(--ad-ink)]">
                  {product.fillPower}
                </dd>
              </div>
              <div>
                <dt className="text-[color:var(--ad-muted)]">Shell</dt>
                <dd className="mt-1 font-medium text-[color:var(--ad-ink)]">
                  {product.shell}
                </dd>
              </div>
              <div>
                <dt className="text-[color:var(--ad-muted)]">MOQ</dt>
                <dd className="mt-1 font-medium text-[color:var(--ad-ink)]">
                  {product.moq}
                </dd>
              </div>
              <div>
                <dt className="text-[color:var(--ad-muted)]">Lead time</dt>
                <dd className="mt-1 font-medium text-[color:var(--ad-ink)]">
                  {product.leadTime}
                </dd>
              </div>
              <div>
                <dt className="text-[color:var(--ad-muted)]">Certifications</dt>
                <dd className="mt-1 font-medium text-[color:var(--ad-ink)]">
                  {product.certifications.join(" · ")}
                </dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-[color:var(--ad-line)] pt-4 text-xs leading-relaxed text-[color:var(--ad-muted)]">
              Company custom floor: {commercialFacts.moqFromPcs} pcs. Program
              MOQ above reflects typical shell/trim drivers for this silhouette;
              pilots can often start leaner with stock shells—ask on inquiry.
            </p>
            </div>
            <InquireCta
              tone="light"
              product={inquiryLabel(product)}
              title={`Inquire about ${product.shortName}`}
              description="Tell us your market and MOQ — we reply with fill options and sampling timing within 24 hours."
              primaryLabel="Request a quote"
            />
          </aside>
        </div>
      </article>
    </>
  );
}
