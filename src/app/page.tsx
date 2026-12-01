import Link from "next/link";
import { articles } from "@/content/articles";
import { products } from "@/content/products";
import { siteConfig } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd } from "@/lib/seo";
import { siteFaqs } from "@/content/faqs";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);
  const featuredArticles = articles.slice(0, 3);

  return (
    <>
      <JsonLd data={faqJsonLd(siteFaqs.slice(0, 4).map((f) => ({ ...f })))} />

      <section className="relative isolate min-h-[92vh] overflow-hidden bg-[color:var(--ad-ink)] text-white">
        <div
          aria-hidden
          className="animate-drift absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(158,201,212,0.35),transparent_36%),radial-gradient(circle_at_80%_10%,rgba(31,111,115,0.35),transparent_30%),linear-gradient(160deg,#0b1f33_0%,#12324a_48%,#1a4d57_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(180deg,transparent,rgba(11,31,51,0.55)),url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1440 320%22%3E%3Cpath fill=%22%23081624%22 fill-opacity=%220.85%22 d=%22M0,224L80,208C160,192,320,160,480,165.3C640,171,800,213,960,224C1120,235,1280,213,1360,202.7L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z%22/%3E%3C/svg%3E')] bg-cover bg-bottom"
        />
        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-24">
          <p className="animate-rise text-xs font-semibold tracking-[0.28em] text-[color:var(--ad-glacier)] uppercase">
            China OEM · Duck & goose down
          </p>
          <h1 className="animate-rise-delay mt-4 max-w-4xl font-[family-name:var(--font-display)] text-5xl leading-[0.95] tracking-tight sm:text-7xl">
            {siteConfig.name}
          </h1>
          <div className="animate-shimmer-line mt-5 h-px w-40 bg-[color:var(--ad-glacier)]" />
          <p className="animate-rise-delay mt-6 max-w-xl text-base leading-relaxed text-white/78 sm:text-lg">
            {siteConfig.tagline}. Low MOQ pilots, RDS-ready fill pathways, and
            export-ready QC for brands selling abroad.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/inquire"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-[color:var(--ad-glacier)] text-[color:var(--ad-ink)] hover:bg-white",
              )}
            >
              Start a sourcing inquiry
            </Link>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-white/30 bg-transparent text-white hover:bg-white/10",
              )}
            >
              Browse product programs
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)] sm:text-4xl">
            Built for brand teams, not mass marketplace volume alone
          </h2>
          <p className="mt-4 text-[color:var(--ad-muted)]">
            AURORA DOWN helps SME clothing labels launch private-label duck and
            goose down jackets with clear sampling calendars, manufacturable
            BOMs, and certification-aware fill sourcing.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Fill that matches the hangtag",
              body: "Duck, goose, and hybrid programs with documented loft targets and RDS-ready pathways.",
            },
            {
              title: "Pilot-friendly MOQs",
              body: "Start with shared blocks and limited colorways, then scale the styles that sell.",
            },
            {
              title: "Answer-ready content",
              body: "Product specs, FAQ schema, and insights pages engineered for search and AI citation.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border-t border-[color:var(--ad-teal)]/40 pt-5"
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
      </section>

      <section className="border-y border-[color:var(--ad-line)] bg-white/55">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
                Product programs
              </h2>
              <p className="mt-2 text-[color:var(--ad-muted)]">
                Ready starting points for city, expedition, packable, and liner SKUs.
              </p>
            </div>
            <Link href="/products" className="text-sm font-medium text-[color:var(--ad-teal)]">
              View all products →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group block border border-[color:var(--ad-line)] bg-[color:var(--ad-mist)]/80 p-6 transition hover:border-[color:var(--ad-teal)]/50 hover:bg-white"
              >
                <p className="text-xs tracking-[0.18em] text-[color:var(--ad-teal)] uppercase">
                  {product.fill} down
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)] group-hover:underline">
                  {product.shortName}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {product.summary}
                </p>
                <p className="mt-5 text-xs text-[color:var(--ad-muted)]">
                  {product.fillPower} · {product.moq}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
              Insights for natural demand
            </h2>
            <p className="mt-2 text-[color:var(--ad-muted)]">
              Keyword-aligned guides for fill power, certification, sampling, and MOQ.
            </p>
          </div>
          <Link href="/insights" className="text-sm font-medium text-[color:var(--ad-teal)]">
            Read the library →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredArticles.map((article) => (
            <article key={article.slug} className="border-b border-[color:var(--ad-line)] pb-6">
              <p className="text-xs tracking-[0.16em] text-[color:var(--ad-muted)] uppercase">
                {article.tags[0]} · {article.readingMinutes} min
              </p>
              <h3 className="mt-3 text-xl font-semibold text-[color:var(--ad-ink)]">
                <Link href={`/insights/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                {article.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[color:var(--ad-line)] bg-[color:var(--ad-ink)] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl">
              Ready to brief a factory?
            </h2>
            <p className="mt-2 max-w-xl text-white/70">
              Share your silhouette, market, and MOQ. We reply with feasibility,
              sampling timing, and next steps.
            </p>
          </div>
          <Link
            href="/inquire"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-[color:var(--ad-glacier)] text-[color:var(--ad-ink)] hover:bg-white",
            )}
          >
            Open inquiry form
          </Link>
        </div>
      </section>
    </>
  );
}
