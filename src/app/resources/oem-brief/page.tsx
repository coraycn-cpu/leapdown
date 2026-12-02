import type { Metadata } from "next";
import Link from "next/link";
import { InquireCta } from "@/components/cta/inquire-cta";
import { LeadMagnetForm } from "@/components/resources/lead-magnet-form";
import { PageHero } from "@/components/ui/page-hero";
import { commercialFacts } from "@/content/commercial";
import { LEAD_MAGNET, oemBriefChecklist } from "@/content/resources";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Down Jacket OEM Brief & Quote Prep Checklist",
  description: LEAD_MAGNET.description,
  path: "/resources/oem-brief",
  keywords: [
    "down jacket OEM brief template",
    "quote prep checklist for down jackets",
    "how to brief a China down OEM",
  ],
});

export default function OemBriefResourcePage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Quote prep checklist for down OEM briefs"
        description={`Fill these fields before you inquire so Leap Clothes can reply within ~${commercialFacts.quoteReplyHours} hours with feasibility and pricing direction—not a guessing game.`}
        primaryCta={{ href: "/inquire", label: "Start an inquiry now" }}
        secondaryCta={{ href: "/oem", label: "OEM intent hubs" }}
      />

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
              What to prepare
            </h2>
            <div className="mt-6 space-y-6">
              {oemBriefChecklist.map((block) => (
                <div key={block.title}>
                  <h3 className="text-sm font-semibold tracking-[0.14em] text-[color:var(--ad-teal)] uppercase">
                    {block.title}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="border-l-2 border-[color:var(--ad-mint)] pl-3 text-sm text-[color:var(--ad-muted)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-[color:var(--ad-muted)]">
              Prefer a fillable file? Unlock the Markdown template, or jump
              straight to{" "}
              <Link href="/inquire" className="text-[color:var(--ad-teal)] hover:underline">
                /inquire
              </Link>
              .
            </p>
          </div>
          <LeadMagnetForm />
        </div>

        <InquireCta
          className="mt-10"
          title="Brief ready? Send it."
          description="Attach references or paste notes in the inquire form. WhatsApp works too for quick clarifications."
        />
      </section>
    </>
  );
}
