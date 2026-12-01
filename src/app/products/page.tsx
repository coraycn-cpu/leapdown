import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { products } from "@/content/products";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Down Jacket Product Programs",
  description:
    "Browse AURORA DOWN OEM/ODM programs for duck down, goose down, hybrid packable, and quilted liner jackets with MOQ and lead-time guidance.",
  alternates: { canonical: absoluteUrl("/products") },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product system"
        title="Programs built for private-label downwear"
        description="Each program is a manufacturable starting point—fill power ranges, shell options, MOQ guidance, and sampling timing included."
        primaryCta={{ href: "/inquire", label: "Request a quote" }}
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="border border-[color:var(--ad-line)] bg-white/70 p-7 transition hover:border-[color:var(--ad-teal)]/50"
            >
              <p className="text-xs tracking-[0.18em] text-[color:var(--ad-teal)] uppercase">
                {product.fill} · {product.primaryKeyword}
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                {product.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--ad-muted)]">
                {product.summary}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-3 text-xs text-[color:var(--ad-muted)]">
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
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
