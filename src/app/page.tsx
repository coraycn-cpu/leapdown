import Image from "next/image";
import Link from "next/link";
import { articles } from "@/content/articles";
import { siteFaqs } from "@/content/faqs";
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

      <section className="relative isolate min-h-[92vh] overflow-hidden">
        <Image
          src={siteConfig.images.hero}
          alt="Young models in Leap Clothes custom down jackets on a bright city street"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(20,40,74,0.88)_0%,rgba(20,40,74,0.55)_48%,rgba(20,40,74,0.25)_100%)]" />
        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-4 pb-28 pt-28 sm:px-6 sm:pb-24">
          <p className="animate-rise text-xs font-semibold tracking-[0.28em] text-[color:var(--ad-mint)] uppercase">
            {siteConfig.chineseName} · leapclothes.com
          </p>
          <h1 className="animate-rise-delay mt-4 max-w-3xl font-[family-name:var(--font-display)] text-[2.6rem] leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {siteConfig.name}
          </h1>
          <div className="animate-shimmer-line mt-5 h-1 w-36 rounded-full bg-[linear-gradient(90deg,var(--ad-coral),var(--ad-mint))]" />
          <p className="animate-rise-delay mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {siteConfig.tagline}. 10+ years in down production, 50+ brand
            partners, custom from 50 pcs, samples in ~2 weeks.
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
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
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
              Why Leap · 立品服饰
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)] sm:text-5xl">
              {servicePitch.headline}
            </h2>
            <p className="mt-4 text-[color:var(--ad-muted)]">
              {servicePitch.summary}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {serviceStats.map((item) => (
                <article
                  key={item.label}
                  className="rounded-2xl border border-[color:var(--ad-line)] bg-white/70 p-4"
                >
                  <p className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
                    {item.value}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-[color:var(--ad-ink)]">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div className="media-frame animate-float aspect-[4/5] shadow-[0_30px_80px_-40px_rgba(20,40,74,0.55)]">
            <Image
              src={siteConfig.images.workshop}
              alt="Creative workshop developing trendy down jackets"
              width={900}
              height={1125}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-[color:var(--ad-line)] bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
              Service stack
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)] sm:text-4xl">
              From fabric match to piece-by-piece delivery
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {serviceOffers.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[color:var(--ad-line)] bg-[color:var(--ad-snow)]/80 p-6"
              >
                <h3 className="text-lg font-semibold text-[color:var(--ad-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviceTimeline.map((item) => (
              <article key={item.title}>
                <h3 className="text-base font-semibold text-[color:var(--ad-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[color:var(--ad-line)] bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)] sm:text-4xl">
                Product programs with drop energy
              </h2>
              <p className="mt-2 text-[color:var(--ad-muted)]">
                Starting points for city, expedition, packable, and liner SKUs.
              </p>
            </div>
            <Link href="/products" className="text-sm font-semibold text-[color:var(--ad-teal)]">
              View all products →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group block"
              >
                <div className="media-frame aspect-[3/4]">
                  <Image
                    src={product.image}
                    alt={product.shortName}
                    width={720}
                    height={960}
                  />
                </div>
                <p className="mt-4 text-xs tracking-[0.18em] text-[color:var(--ad-teal)] uppercase">
                  {product.fill} down
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)] group-hover:underline">
                  {product.shortName}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {product.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="media-frame aspect-[16/10]">
            <Image
              src={siteConfig.images.insights}
              alt="Close-up of down fill and colorful jacket construction"
              width={1200}
              height={750}
            />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)] sm:text-4xl">
              Insights that feed natural traffic
            </h2>
            <p className="mt-3 text-[color:var(--ad-muted)]">
              Keyword-aligned guides for fill power, certification, sampling,
              and MOQ — written for search engines and answer engines.
            </p>
            <div className="mt-8 space-y-5">
              {featuredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="border-b border-[color:var(--ad-line)] pb-5"
                >
                  <p className="text-xs tracking-[0.16em] text-[color:var(--ad-muted)] uppercase">
                    {article.tags[0]} · {article.readingMinutes} min
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[color:var(--ad-ink)]">
                    <Link href={`/insights/${article.slug}`} className="hover:underline">
                      {article.title}
                    </Link>
                  </h3>
                </article>
              ))}
            </div>
            <Link
              href="/insights"
              className="mt-6 inline-flex text-sm font-semibold text-[color:var(--ad-coral)]"
            >
              Read the library →
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-[color:var(--ad-line)]">
        <Image
          src={siteConfig.images.inquire}
          alt="Creative brief materials for custom down jacket sourcing"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[color:var(--ad-navy)]/85" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-white sm:text-4xl">
              Ready to start? We quote within 24 hours.
            </h2>
            <p className="mt-2 max-w-xl text-white/75">
              Custom from 50 pcs · samples in ~2 weeks · bulk from ~4 weeks ·
              sample fees refundable on bulk. Start an inquiry now.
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
