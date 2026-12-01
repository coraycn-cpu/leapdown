import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Down Jacket Manufacturing Capabilities",
  description:
    "AURORA DOWN manufacturing capabilities: fill programs, anti-leak construction, QC, certifications, sampling, and export packing for clothing brands.",
  alternates: { canonical: absoluteUrl("/capabilities") },
};

const blocks = [
  {
    title: "Fill & materials",
    items: [
      "Duck down, goose down, and hybrid packages",
      "Fill power targeting with baffle mapping notes",
      "RDS-ready / Downpass pathway coordination",
      "Shell deniers from ultralight packable to ripstop parkas",
    ],
  },
  {
    title: "Construction",
    items: [
      "Sewn-through and partial box-baffle options",
      "Anti-leak stitch packages and hotspot reinforcement",
      "Hood, storm flap, and zipper garage systems",
      "Women’s, men’s, and unisex graded blocks",
    ],
  },
  {
    title: "Quality & compliance",
    items: [
      "Inline and final inspection checklists",
      "Loft / leakage sample verification before bulk",
      "Care-label and hangtag coordination",
      "Export carton labeling and packing lists",
    ],
  },
  {
    title: "Commercial rhythm",
    items: [
      "Proto samples typically 10–22 days",
      "Pilot MOQs starting near 150–300 pcs / colorway",
      "Bulk windows commonly 40–70 days",
      "English-language sourcing desk for SME brands",
    ],
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="A factory stack designed for brand-ready downwear"
        description="From first tech pack to export packing, AURORA DOWN focuses on manufacturable details that protect loft, reduce returns, and keep SME timelines honest."
        primaryCta={{ href: "/inquire", label: "Brief our team" }}
        secondaryCta={{ href: "/products", label: "See programs" }}
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          {blocks.map((block) => (
            <article
              key={block.title}
              className="border border-[color:var(--ad-line)] bg-white/70 p-7"
            >
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                {block.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-[color:var(--ad-glacier)] pl-3 text-sm text-[color:var(--ad-muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
