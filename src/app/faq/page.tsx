import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero } from "@/components/ui/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { siteFaqs } from "@/content/faqs";
import { buildPageMetadata, faqJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQ for Down Jacket OEM Buyers",
  description:
    "Answers on MOQ from 50 pcs, sample fee refund at 150 bulk pcs/style, duck vs goose down, sampling timelines, export markets, and Leap Clothes inquiries.",
  path: "/faq",
  keywords: [
    "down jacket OEM FAQ",
    "custom down MOQ 50",
    "sample fee refund down jacket",
  ],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(siteFaqs.map((f) => ({ ...f })))} />
      <PageHero
        eyebrow="AEO FAQ"
        title="Straight answers for brand sourcing teams"
        description="These questions are structured for answer engines and buyer onboarding. Each reply is written to be cited without extra fluff."
        primaryCta={{ href: "/inquire", label: "Ask us directly" }}
      />
      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Accordion>
          {siteFaqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger className="text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[color:var(--ad-muted)]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-12 rounded-2xl border border-[color:var(--ad-line)] bg-white/70 p-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
            Still deciding between duck and goose?
          </h2>
          <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
            Send your retail price architecture and climate market — we will
            recommend a fill ladder before sampling.
          </p>
          <Link
            href="/inquire"
            className={cn(buttonVariants({ size: "lg" }), "mt-5")}
          >
            Start inquiry
          </Link>
        </div>
      </section>
    </>
  );
}
