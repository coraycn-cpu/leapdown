import type { Metadata } from "next";
import { InquireCta } from "@/components/cta/inquire-cta";
import { JsonLd } from "@/components/seo/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero } from "@/components/ui/page-hero";
import { siteFaqs } from "@/content/faqs";
import { buildPageMetadata, faqJsonLd } from "@/lib/seo";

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
        <InquireCta
          className="mt-10"
          tone="light"
          title="Still deciding between duck and goose?"
          description="Send your retail price architecture and climate market — we will recommend a fill ladder before sampling."
        />
      </section>
    </>
  );
}
