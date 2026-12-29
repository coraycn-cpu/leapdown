import Link from "next/link";
import { articles } from "@/content/articles";
import { caseStudies } from "@/content/cases";
import { siteFaqs } from "@/content/faqs";
import { oemLandings } from "@/content/oem-landings";
import { products } from "@/content/products";
import {
  serviceOffers,
  servicePitch,
  serviceStats,
  serviceTimeline,
} from "@/content/services";
import { siteConfig } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { BackgroundImage, SiteImage } from "@/components/ui/site-image";
import { faqJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);
  const featuredArticles = articles
    .filter((article) => article.series)
    .slice(0, 3);

  return (
    <>
      <JsonLd data={faqJsonLd(siteFaqs.slice(0, 4).map((f) => ({ ...f })))} />

      <section className="relative isolate min-h-[78vh] overflow-hidden sm:min-h-[82vh]">
        <BackgroundImage
          src={siteConfig.images.hero}
          alt="Young models in Leap Clothes custom down jackets on a bright city street"
          priority
          sizes="max(100vw, 146vh)"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(20,40,74,0.9)_0%,rgba(20,40,74,0.58)_46%,rgba(20,40,74,0.28)_100%)]" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-start px-4 pb-10 pt-28 sm:min-h-[82vh] sm:px-6 sm:pb-12 sm:pt-32 lg:pt-36">
          <p className="animate-rise text-xs font-semibold tracking-[0.28em] text-[color:var(--ad-mint)] uppercase">
            {siteConfig.chineseName} · leapclothes.com
          </p>
          <h1 className="animate-rise-delay mt-3 max-w-3xl font-[family-name:var(--font-display)] text-[2.45rem] leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {siteConfig.name}
          </h1>
          <div className="animate-shimmer-line mt-4 h-1 w-32 rounded-full bg-[linear-gradient(90deg,var(--ad-coral),var(--ad-mint))]" />
          <p className="animate-rise-delay mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            {siteConfig.tagline}. 10+ years in down production, 50+ brand
            partners, custom from 50 pcs, samples in ~2 weeks.
          </p>
          <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link
              href="/inquire"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full justify-center bg-[color:var(--ad-coral)] text-white hover:bg-white hover:text-[color:var(--ad-ink)] sm:w-auto",
              )}
            >
              {servicePitch.ctaLabel}
            </Link>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "w-full justify-center border-white/40 bg-white/10 text-white hover:bg-white hover:text-[color:var(--ad-ink)] sm:w-auto",
              )}
            >
              Browse product programs
            </Link>
          </div>
          <dl className="mt-7 grid grid-cols-2 gap-3 border-t border-white/20 pt-5 sm:grid-cols-4">
            {serviceStats.map((item) => (
              <div key={item.label}>
                <dt className="font-[family-name:var(--font-display)] text-2xl text-white sm:text-3xl">
                  {item.value}
                </dt>
                <dd className="mt-0.5 text-xs tracking-wide text-white/75 uppercase">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-[color:var(--ad-line)] bg-[color:var(--ad-navy)] text-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {serviceTimeline.map((item) => (
            <div key={item.title} className="min-w-0">
              <p className="text-sm font-semibold text-[color:var(--ad-mint)]">
                {item.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
              Why Leap · 立品服饰
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)] sm:text-4xl">
              {servicePitch.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[color:var(--ad-muted)] sm:text-base">
              {servicePitch.summary}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {serviceOffers.map((item) => (
                <article
                  key={item.title}
                  className="border-l-2 border-[color:var(--ad-mint)] pl-3"
                >
                  <h3 className="text-sm font-semibold text-[color:var(--ad-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div className="media-frame aspect-[5/4] shadow-[0_24px_60px_-36px_rgba(20,40,74,0.5)] sm:aspect-[4/3]">
            <SiteImage
              src={siteConfig.images.workshop}
              alt="Creative workshop developing trendy down jackets"
              width={900}
              height={720}
              sizes="(min-width: 1024px) 506px, calc(100vw - 2rem)"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-[color:var(--ad-line)] bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
                Product programs
              </h2>
              <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
                City, expedition, packable, and liner starting points.
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[color:var(--ad-teal)]"
            >
              View all products →
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group block"
              >
                <div className="media-frame aspect-[4/5]">
                  <SiteImage
                    src={product.image}
                    alt={product.shortName}
                    width={720}
                    height={900}
                    sizes="(min-width: 1152px) 355px, (min-width: 768px) 31vw, calc(100vw - 2rem)"
                  />
                </div>
                <p className="mt-3 text-xs tracking-[0.18em] text-[color:var(--ad-teal)] uppercase">
                  {product.fill} down
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl text-[color:var(--ad-ink)] group-hover:underline">
                  {product.shortName}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {product.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
              OEM by intent
            </h2>
            <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
              Land on low MOQ, goose private label, RDS-ready, or fashion puffer
              manufacturing—then inquire.
            </p>
          </div>
          <Link
            href="/oem"
            className="text-sm font-semibold text-[color:var(--ad-teal)]"
          >
            All OEM hubs →
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {oemLandings.map((landing) => (
            <li key={landing.slug}>
              <Link
                href={`/oem/${landing.slug}`}
                className="block border-l-2 border-[color:var(--ad-coral)] pl-3 hover:border-[color:var(--ad-teal)]"
              >
                <p className="text-xs tracking-[0.16em] text-[color:var(--ad-teal)] uppercase">
                  {landing.eyebrow}
                </p>
                <p className="mt-1 text-sm font-semibold text-[color:var(--ad-ink)]">
                  {landing.h1}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-[color:var(--ad-line)] bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
                Case studies
              </h2>
              <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
                Anonymized pilots: fashion DTC, EU city private label, RDS-ready
                expedition.
              </p>
            </div>
            <Link
              href="/cases"
              className="text-sm font-semibold text-[color:var(--ad-teal)]"
            >
              All cases →
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {caseStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/cases/${item.slug}`}
                className="group block"
              >
                <div className="media-frame aspect-[4/5]">
                  <SiteImage
                    src={item.image}
                    alt={item.imageAlt}
                    width={720}
                    height={900}
                    sizes="(min-width: 1152px) 355px, (min-width: 768px) 31vw, calc(100vw - 2rem)"
                  />
                </div>
                <p className="mt-3 text-xs tracking-[0.18em] text-[color:var(--ad-teal)] uppercase">
                  {item.category}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl text-[color:var(--ad-ink)] group-hover:underline">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {item.result}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="media-frame aspect-[16/11]">
            <SiteImage
              src={siteConfig.images.insights}
              alt="Close-up of down fill and colorful jacket construction"
              width={1200}
              height={825}
              sizes="(min-width: 1024px) 506px, calc(100vw - 2rem)"
            />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
              Insights that feed natural traffic
            </h2>
            <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
              Fill grades, construction defects, sampling, and MOQ—written for
              search and answer engines.
            </p>
            <div className="mt-5 space-y-3">
              {featuredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="border-b border-[color:var(--ad-line)] pb-3"
                >
                  <p className="text-xs tracking-[0.16em] text-[color:var(--ad-muted)] uppercase">
                    {article.tags[0]} · {article.readingMinutes} min
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[color:var(--ad-ink)]">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:underline"
                    >
                      {article.title}
                    </Link>
                  </h3>
                </article>
              ))}
            </div>
            <Link
              href="/insights"
              className="mt-4 inline-flex text-sm font-semibold text-[color:var(--ad-coral)]"
            >
              Read the library →
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-[color:var(--ad-line)]">
        <BackgroundImage
          src={siteConfig.images.inquire}
          alt="Creative brief materials for custom down jacket sourcing"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[color:var(--ad-navy)]/85" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-12">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-white">
              Ready to start? We quote within 24 hours.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/75">
              Custom from 50 pcs · samples in ~2 weeks · bulk from ~4 weeks ·
              sample fees refunded at 150 bulk pcs per style (cumulative).
            </p>
          </div>
          <Link
            href={servicePitch.ctaHref}
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-[color:var(--ad-mint)] text-[color:var(--ad-ink)] hover:bg-white",
            )}
          >
            {servicePitch.ctaLabel}
          </Link>
        </div>
      </section>
    </>
  );
}
