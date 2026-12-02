import { commercialCitations, commercialFacts } from "@/content/commercial";
import { siteConfig } from "@/content/site";

export const siteFaqs = [
  {
    question: "What is your typical MOQ for custom down jackets?",
    answer: `${commercialCitations.moq} Many brands use the ${commercialFacts.moqFromPcs}-piece floor for pilots, then scale colorways after the first sell-through.`,
  },
  {
    question: "Do you support duck down and goose down programs?",
    answer:
      "Yes. We manufacture duck down, goose down, and hybrid-fill jackets for private-label and ODM programs, with RDS-ready sourcing pathways available.",
  },
  {
    question: "How long does sampling take?",
    answer: commercialCitations.timeline,
  },
  {
    question: "How fast can I get a quote?",
    answer: `${commercialCitations.quote} Share silhouette, market, fill preference, and target quantity for the clearest reply.`,
  },
  {
    question: "Is the sample development fee refundable?",
    answer: `Yes. ${commercialCitations.sampleFee}`,
  },
  {
    question: "What services are included beyond sewing?",
    answer: `${commercialCitations.services} so quality stays consistent.`,
  },
  {
    question: "Which markets do you export to?",
    answer:
      "We support domestic brands and international labels selling in North America, Europe, the UK, Japan, Korea, Australia, and more—with export packing and documentation support.",
  },
  {
    question: "Can you help if we only have a reference jacket?",
    answer:
      "Yes. Many SME brands start from a reference sample plus target retail price. Our design and technical team reverse-engineers construction notes and proposes a manufacturable BOM.",
  },
  {
    question: "How do inquiries work?",
    answer: `Submit the inquire form with your name, work email, and project details. Our sourcing desk (${siteConfig.contactPerson}) at ${siteConfig.email} / WhatsApp ${siteConfig.whatsapp} replies within ${commercialFacts.quoteReplyHours} hours with feasibility, timing, and next-step sampling options.`,
  },
  {
    question: "Where is Leap Clothes based?",
    answer: `${siteConfig.shortName} (${siteConfig.chineseName}) is the export brand of ${siteConfig.legalNameEn}, located at ${siteConfig.address.fullEn}. Contact ${siteConfig.contactPerson} on WhatsApp: ${siteConfig.whatsapp}.`,
  },
] as const;
