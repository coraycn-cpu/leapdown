import { commercialFacts } from "@/content/commercial";

export type CaseStudy = {
  slug: string;
  title: string;
  clientLabel: string;
  market: string;
  category: string;
  moq: string;
  timeline: string;
  result: string;
  challenge: string;
  approach: string[];
  outcome: string[];
  relatedProductSlugs: string[];
  relatedOemSlug?: string;
  image: string;
  imageAlt: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "dtc-crop-bubble-pilot",
    title: "DTC cropped bubble jacket pilot from 80 pcs",
    clientLabel: "US streetwear DTC (anonymized)",
    market: "United States · DTC drop",
    category: "Fashion puffer",
    moq: "80 pcs first colorway",
    timeline: `Sample ~${commercialFacts.sampleWeeks} weeks · bulk ~${commercialFacts.bulkFromWeeks} weeks`,
    result: "First drop sold through core sizes; reorder placed within 6 weeks",
    challenge:
      "A small brand needed a trend crop bubble without a 300-pc factory floor, and wanted anti-leak construction that still looked fashion-forward.",
    approach: [
      "Shared neon shell lot with a limited colorway to keep dye cost sane",
      "Locked fill map and stitch package before PP, with wash leakage checks",
      "Piece-by-piece outgoing QC before cartons closed",
    ],
    outcome: [
      "Pilot shipped on the agreed calendar with loft consistent across sizes",
      "Sample fee pathway applied once cumulative bulk hit the refund threshold",
      "Second colorway briefed from the same block for the next drop",
    ],
    relatedProductSlugs: [
      "neon-crop-bubble",
      "racing-stripe-bomber",
      "g540421122605902",
      "burgundy-rib-crop-puffer",
    ],
    relatedOemSlug: "fashion-puffer-manufacturer",
    image: "/images/catalog/glossy-bubble-snap-puffer.jpg",
    imageAlt:
      "Real chunky cropped bubble down puffers with snap plackets in ice silver-blue and chartreuse lime",
  },
  {
    slug: "eu-city-puffer-private-label",
    title: "EU city puffer private-label collection",
    clientLabel: "EU multi-brand retailer buyer (anonymized)",
    market: "Germany / Netherlands · wholesale",
    category: "City duck down",
    moq: "220 pcs across 2 colorways",
    timeline: "Proto + PP in two rounds · bulk aligned to autumn intake",
    result: "On-time wholesale intake with carton marks matching retailer PO",
    challenge:
      "Retail buyers needed reliable loft at a city price point, plus export packing that warehouses could restock without size chaos.",
    approach: [
      "Duck 650–700 FP pathway with honest fill weights per size",
      "Export packing ratios agreed on PP; loft-recovery note included",
      "Hangtag and care copy aligned before bulk cut",
    ],
    outcome: [
      "Fewer size-miss tickets at 3PL vs prior vendor",
      "Clean carton labels and packing lists for customs and warehouse",
      "Follow-on quote opened for a packable SKU in the same line",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "featherlight-packable-jacket",
      "g540421140207902",
    ],
    relatedOemSlug: "low-moq-down-jacket",
    image: "/images/product-alpine-city-puffer.jpg",
    imageAlt: "City puffer private-label program for European wholesale",
  },
  {
    slug: "rds-ready-expedition-parka",
    title: "RDS-ready expedition parka for outdoor label",
    clientLabel: "Outdoor / travel label (anonymized)",
    market: "UK / Nordics · specialty retail",
    category: "Goose / hybrid expedition",
    moq: "150 pcs hero color + 50 pcs second",
    timeline: "Certification pathway checked at quote · sample then bulk",
    result: "Retailer compliance pack accepted; first cold-season sell-in complete",
    challenge:
      "The brand’s retailer asked for an RDS-ready pathway late in planning—without delaying the drop or mismatching hangtags to bulk lots.",
    approach: [
      "Mapped RDS-ready lots before sampling so proto and bulk stayed aligned",
      "Separated certification claims from cleanliness / loft QC criteria",
      "Documented fill maps and baffle notes for colder climates",
    ],
    outcome: [
      "Hangtags matched supplier docs for the shipped lots",
      "Expedition silhouette kept loft under field-like wear tests",
      "Buyer retained Leap Clothes for the next season’s liner add-on",
    ],
    relatedProductSlugs: [
      "nordic-expedition-parka",
      "atelier-quilted-liner",
      "g540421152406902",
    ],
    relatedOemSlug: "rds-ready-down-factory",
    image: "/images/product-nordic-expedition-parka.jpg",
    imageAlt: "Expedition parka program with certification-aware sourcing",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
