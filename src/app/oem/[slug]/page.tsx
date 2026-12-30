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
import { ContentTable } from "@/components/ui/content-table";
import { PageHero } from "@/components/ui/page-hero";
import { SiteImage } from "@/components/ui/site-image";
import { getArticle } from "@/content/articles";
import { caseStudies, getCaseStudy } from "@/content/cases";
import { getOemLanding, oemLandings } from "@/content/oem-landings";
import { getProduct } from "@/content/products";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  faqJsonLd,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return oemLandings.map((landing) => ({ slug: landing.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const landing = getOemLanding(slug);
  if (!landing) return { title: "Page Not Found" };
  return buildPageMetadata({
    title: landing.title,
    description: landing.excerpt,
    path: `/oem/${landing.slug}`,
    image: landing.image,
    keywords: [landing.primaryKeyword, ...landing.secondaryKeywords],
  });
}

export default async function OemLandingPage({ params }: Props) {
  const { slug } = await params;
  const landing = getOemLanding(slug);
  if (!landing) notFound();

  const relatedProducts = landing.relatedProductSlugs
    .map((productSlug) => getProduct(productSlug))
    .filter(Boolean);
  const relatedCases = landing.relatedCaseSlugs?.length
    ? landing.relatedCaseSlugs
        .map((caseSlug) => getCaseStudy(caseSlug))
        .filter(Boolean)
    : caseStudies.filter((item) => item.relatedOemSlug === landing.slug);
  const relatedArticles = landing.relatedArticleSlugs
    .map((articleSlug) => getArticle(articleSlug))
    .filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "OEM", path: "/oem" },
            { name: landing.title, path: `/oem/${landing.slug}` },
          ]),
          faqJsonLd(landing.faqs),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: landing.title,
            description: landing.excerpt,
            url: absoluteUrl(`/oem/${landing.slug}`),
            primaryImageOfPage: absoluteUrl(landing.image),
          },
        ]}
      />

      <PageHero
        eyebrow={landing.eyebrow}
        title={landing.h1}
        description={landing.excerpt}
        primaryCta={{ href: "/inquire", label: "Start an inquiry now" }}
        secondaryCta={{ href: "/capabilities", label: "Capabilities" }}
      >
        <p className="max-w-3xl rounded-xl border border-[color:var(--ad-line)] bg-white/80 p-4 text-sm leading-relaxed text-[color:var(--ad-ink)]">
          <span className="block text-xs font-semibold tracking-[0.16em] text-[color:var(--ad-teal)] uppercase">
            Short answer
          </span>
          <span className="mt-2 block text-[color:var(--ad-muted)]">
            {landing.answerLead}
          </span>
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="media-frame aspect-[21/9] mb-8">
          <SiteImage
            src={landing.image}
            alt={landing.imageAlt}
            width={1600}
            height={686}
            sizes="(min-width: 1152px) 1104px, calc(100vw - 2rem)"
            priority
            className="object-cover"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              What brands struggle with
            </h2>
            <ul className="mt-4 space-y-3">
              {landing.painPoints.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-[color:var(--ad-coral)] pl-3 text-sm text-[color:var(--ad-muted)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Why Leap Clothes
            </h2>
            <ul className="mt-4 space-y-3">
              {landing.proofPoints.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-[color:var(--ad-mint)] pl-3 text-sm text-[color:var(--ad-muted)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
            What you get on this path
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {landing.offerBullets.map((item) => (
              <li key={item} className="text-sm text-[color:var(--ad-muted)]">
                • {item}
              </li>
            ))}
          </ul>
        </div>

        {landing.specTable ? (
          <ContentTable table={landing.specTable} className="mt-10" />
        ) : null}

        {relatedProducts.length ? (
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Related product programs
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedProducts.map((product) =>
                product ? (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-[color:var(--ad-teal)] hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
                      {product.summary}
                    </p>
                  </li>
                ) : null,
              )}
            </ul>
          </section>
        ) : null}

        {relatedCases.length ? (
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Related case studies
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedCases.map((item) =>
                item ? (
                  <li key={item.slug}>
                    <Link
                      href={`/cases/${item.slug}`}
                      className="text-[color:var(--ad-teal)] hover:underline"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
                      {item.result}
                    </p>
                  </li>
                ) : null,
              )}
            </ul>
          </section>
        ) : null}

        {relatedArticles.length ? (
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Related insights
            </h2>
            <ul className="mt-4 space-y-2">
              {relatedArticles.map((article) =>
                article ? (
                  <li key={article.slug}>
                    <Link
                      href={`/insights/${article.slug}`}
                      className="text-[color:var(--ad-teal)] hover:underline"
                    >
                      {article.title}
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
          </section>
        ) : null}

        {landing.faqs.length ? (
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              FAQ
            </h2>
            <Accordion className="mt-4">
              {landing.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`oem-faq-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-[color:var(--ad-muted)]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ) : null}

        <InquireCta
          className="mt-10"
          title={landing.ctaTitle || "Get a quote for your down jacket program"}
          description="Tell us silhouette, market, fill preference, and MOQ. We aim to reply within 24 hours with feasibility and next steps."
        />

        <p className="mt-6 text-sm text-[color:var(--ad-muted)]">
          Compare all{" "}
          <Link href="/oem" className="text-[color:var(--ad-teal)] hover:underline">
            OEM programs
          </Link>{" "}
          or review manufacturing detail on{" "}
          <Link
            href="/capabilities"
            className="text-[color:var(--ad-teal)] hover:underline"
          >
            Capabilities
          </Link>
          .
        </p>
      </section>
    </>
  );
}
