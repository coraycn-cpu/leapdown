import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquireCta } from "@/components/cta/inquire-cta";
import { JsonLd } from "@/components/seo/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SiteImage } from "@/components/ui/site-image";
import {
  articleSeriesMeta,
  articles,
  getArticle,
} from "@/content/articles";
import { InlineLinks } from "@/components/ui/inline-links";
import { products } from "@/content/products";
import { siteConfig } from "@/content/site";
import {
  absoluteUrl,
  articleJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  faqJsonLd,
  pageTitle,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Page Not Found" };
  const base = buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    image: article.coverImage || siteConfig.images.insights,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords],
    type: "article",
  });

  return {
    ...base,
    openGraph: {
      type: "article",
      locale: siteConfig.locale,
      url: absoluteUrl(`/insights/${article.slug}`),
      siteName: siteConfig.name,
      title: pageTitle(article.title),
      description: article.excerpt,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [
        {
          url: absoluteUrl(
            article.coverImage || siteConfig.images.insights,
          ),
          alt: article.title,
        },
      ],
    },
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const relatedProducts = products.filter((product) =>
    article.relatedProductSlugs.includes(product.slug),
  );

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: article.title,
            description: article.excerpt,
            path: `/insights/${article.slug}`,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            image: article.coverImage,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: article.title, path: `/insights/${article.slug}` },
          ]),
          faqJsonLd(article.faqs),
        ]}
      />

      <article>
        <header className="border-b border-[color:var(--ad-line)] bg-[linear-gradient(180deg,#eef3f7,#f7fafc)]">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
            <p className="text-xs tracking-[0.16em] text-[color:var(--ad-muted)] uppercase">
              {article.series
                ? `${articleSeriesMeta[article.series].title} · `
                : ""}
              {article.tags.join(" · ")} · Updated {article.updatedAt}
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight text-[color:var(--ad-ink)] sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-6 rounded-xl border border-[color:var(--ad-glacier)]/50 bg-white/70 p-5 text-base leading-relaxed text-[color:var(--ad-ink)]">
              <span className="block text-xs font-semibold tracking-[0.18em] text-[color:var(--ad-teal)] uppercase">
                Short answer
              </span>
              <span className="mt-2 block">{article.answerLead}</span>
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          {article.coverImage ? (
            <div className="media-frame aspect-[16/9] mb-10 overflow-hidden">
              <SiteImage
                src={article.coverImage}
                alt={article.coverAlt || article.title}
                width={1200}
                height={675}
                sizes="(min-width: 768px) 720px, calc(100vw - 2rem)"
                className="h-full w-full object-cover"
                priority
              />
            </div>
          ) : null}
          {article.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-[color:var(--ad-muted)] leading-relaxed"
                >
                  <InlineLinks text={paragraph} />
                </p>
              ))}
              {section.table ? (
                <div className="mt-6 overflow-x-auto rounded-xl border border-[color:var(--ad-line)] bg-white/80">
                  <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                    {section.table.caption ? (
                      <caption className="border-b border-[color:var(--ad-line)] bg-[color:var(--ad-mist)]/70 px-4 py-2.5 text-left text-xs font-semibold tracking-[0.06em] text-[color:var(--ad-ink)] uppercase">
                        {section.table.caption}
                      </caption>
                    ) : null}
                    <thead>
                      <tr className="border-b border-[color:var(--ad-line)] bg-[color:var(--ad-snow)]">
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-3 font-semibold text-[color:var(--ad-ink)]"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[color:var(--ad-line)]/80">
                      {section.table.rows.map((row, rowIndex) => (
                        <tr key={`${section.heading}-${rowIndex}`} className="align-top">
                          {row.map((cell, cellIndex) =>
                            cellIndex === 0 ? (
                              <th
                                key={`${rowIndex}-${cellIndex}`}
                                scope="row"
                                className="px-4 py-3 font-medium text-[color:var(--ad-ink)]"
                              >
                                <InlineLinks text={cell} />
                              </th>
                            ) : (
                              <td
                                key={`${rowIndex}-${cellIndex}`}
                                className="px-4 py-3 text-[color:var(--ad-muted)]"
                              >
                                <InlineLinks text={cell} />
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}

          {article.faqs.length > 0 ? (
            <section className="mt-12">
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                FAQ
              </h2>
              <Accordion className="mt-4 w-full">
                {article.faqs.map((faq, index) => (
                  <AccordionItem key={faq.question} value={`item-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ) : null}

          {relatedProducts.length > 0 ? (
            <section className="mt-12 border-t border-[color:var(--ad-line)] pt-10">
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                Related product programs
              </h2>
              <ul className="mt-4 space-y-2">
                {relatedProducts.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-[color:var(--ad-teal)] hover:underline"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <InquireCta
            className="mt-12"
            title="Need a factory brief reviewed?"
            description="Send your tech pack or reference sample notes — we will map MOQ, fill, and sampling timing within 24 hours."
          />
        </div>
      </article>
    </>
  );
}
