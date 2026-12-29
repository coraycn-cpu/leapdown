import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquireCta } from "@/components/cta/inquire-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SiteImage } from "@/components/ui/site-image";
import { caseStudies, getCaseStudy } from "@/content/cases";
import { getOemLanding } from "@/content/oem-landings";
import { getProduct } from "@/content/products";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) return { title: "Page Not Found" };
  return buildPageMetadata({
    title: item.title,
    description: `${item.clientLabel}: ${item.result}`,
    path: `/cases/${item.slug}`,
    image: item.image,
    keywords: [item.category, item.market, "down jacket OEM case study"],
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) notFound();

  const relatedProducts = item.relatedProductSlugs
    .map((productSlug) => getProduct(productSlug))
    .filter(Boolean);
  const relatedOem = item.relatedOemSlug
    ? getOemLanding(item.relatedOemSlug)
    : undefined;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Cases", path: "/cases" },
            { name: item.title, path: `/cases/${item.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: item.title,
            description: item.result,
            image: absoluteUrl(item.image),
            url: absoluteUrl(`/cases/${item.slug}`),
          },
        ]}
      />

      <PageHero
        eyebrow={`${item.category} · case study`}
        title={item.title}
        description={`${item.clientLabel}. ${item.challenge}`}
        primaryCta={{ href: "/inquire", label: "Start a similar inquiry" }}
        secondaryCta={{ href: "/cases", label: "All cases" }}
      />

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="media-frame aspect-[21/9] mb-8">
          <SiteImage
            src={item.image}
            alt={item.imageAlt}
            width={1600}
            height={686}
            sizes="(min-width: 1152px) 1104px, calc(100vw - 2rem)"
            priority
            className="object-cover"
          />
        </div>

        <dl className="grid gap-4 rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Market", item.market],
            ["MOQ", item.moq],
            ["Timeline", item.timeline],
            ["Result", item.result],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs tracking-[0.14em] text-[color:var(--ad-teal)] uppercase">
                {label}
              </dt>
              <dd className="mt-1 text-sm text-[color:var(--ad-ink)]">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Approach
            </h2>
            <ul className="mt-4 space-y-3">
              {item.approach.map((point) => (
                <li
                  key={point}
                  className="border-l-2 border-[color:var(--ad-mint)] pl-3 text-sm text-[color:var(--ad-muted)]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Outcome
            </h2>
            <ul className="mt-4 space-y-3">
              {item.outcome.map((point) => (
                <li
                  key={point}
                  className="border-l-2 border-[color:var(--ad-coral)] pl-3 text-sm text-[color:var(--ad-muted)]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {relatedProducts.length ? (
          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              Related programs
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
                  </li>
                ) : null,
              )}
            </ul>
            {relatedOem ? (
              <p className="mt-4 text-sm text-[color:var(--ad-muted)]">
                OEM program:{" "}
                <Link
                  href={`/oem/${relatedOem.slug}`}
                  className="text-[color:var(--ad-teal)] hover:underline"
                >
                  {relatedOem.title}
                </Link>
              </p>
            ) : null}
          </section>
        ) : null}

        <InquireCta className="mt-10" />
      </section>
    </>
  );
}
