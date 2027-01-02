import type { ContentTableData } from "@/components/ui/content-table";
import { commercialCitations, commercialFacts } from "@/content/commercial";

export type OemLanding = {
  slug: string;
  title: string;
  h1: string;
  eyebrow: string;
  excerpt: string;
  answerLead: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  image: string;
  imageAlt: string;
  painPoints: string[];
  proofPoints: string[];
  offerBullets: string[];
  specTable?: ContentTableData;
  relatedProductSlugs: string[];
  relatedCaseSlugs?: string[];
  relatedArticleSlugs: string[];
  faqs: { question: string; answer: string }[];
  ctaTitle?: string;
};

export const oemLandings: OemLanding[] = [
  {
    slug: "low-moq-down-jacket",
    title: "Low MOQ Down Jacket Factory China",
    h1: "Low MOQ down jacket OEM from 50 pcs",
    eyebrow: "OEM program · Low MOQ",
    excerpt:
      "Pilot custom duck and goose down jackets from 50 pieces with clear sampling timing and piece-by-piece QC—built for emerging and DTC brands.",
    answerLead: `${commercialCitations.moq} ${commercialCitations.timeline} ${commercialCitations.quote}`,
    primaryKeyword: "low MOQ down jacket factory China",
    secondaryKeywords: [
      "custom down jacket MOQ 50",
      "small batch down jacket OEM",
      "pilot run puffer manufacturer",
    ],
    image: "/images/catalog/hooded-grid-puffer-6color.jpg",
    imageAlt:
      "Six real hooded grid-quilted down puffers in black, slate grey, olive lime, neon volt, mustard yellow, and warm ivory for low-MOQ pilots",
    painPoints: [
      "Factories quote 300–500 pcs before you know if the silhouette sells.",
      "Pilot costs explode when shell dye lots and trims are not shared thoughtfully.",
      "Vague calendars make it hard to plan wholesale or DTC drops.",
    ],
    proofPoints: [
      commercialCitations.trackRecord,
      commercialCitations.services,
      commercialCitations.sampleFee,
    ],
    offerBullets: [
      `Custom floor from ${commercialFacts.moqFromPcs} pcs per program (colorway pilots may be higher when materials drive cost)`,
      `Samples in ~${commercialFacts.sampleWeeks} weeks · bulk from ~${commercialFacts.bulkFromWeeks} weeks`,
      `Quote direction within ${commercialFacts.quoteReplyHours} hours`,
      "Free fabric/trim matching + process standards before you cut",
    ],
    relatedProductSlugs: [
      "neon-crop-bubble",
      "alpine-city-puffer",
      "featherlight-packable-jacket",
      "g540421122605902",
      "g540421138706902",
      "g540421140207902",
      "ivory-hood-shirt-jacket",
    ],
    relatedArticleSlugs: [
      "private-label-down-outerwear-moq-guide",
      "down-jacket-sample-fee-refund-policy-for-brands",
      "down-jacket-sampling-timeline-for-startups",
      "down-jacket-cost-drivers-for-small-brands",
    ],
    faqs: [
      {
        question: "Is 50 pcs realistic for every style?",
        answer: commercialCitations.moq,
      },
      {
        question: "When is the sample fee refunded?",
        answer: commercialCitations.sampleFee,
      },
    ],
  },
  {
    slug: "goose-down-private-label",
    title: "Private Label Goose Down Jacket Manufacturer",
    h1: "Private-label goose down jackets for brand collections",
    eyebrow: "OEM program · Goose down",
    excerpt:
      "Manufacture private-label goose down outerwear with loft-focused fill maps, premium handfeel, and export-ready QC for brand collections.",
    answerLead:
      "Leap Clothes builds private-label goose down programs when retail price and climate positioning support higher loft. Pair species, fill power, and baffle construction honestly—then lock fill weight per size before bulk.",
    primaryKeyword: "private label goose down jacket manufacturer",
    secondaryKeywords: [
      "goose down OEM China",
      "private label goose puffer",
      "premium goose down factory",
    ],
    image: "/images/product-nordic-expedition-parka.jpg",
    imageAlt: "Premium goose down parka program for private label brands",
    painPoints: [
      "Hangtags say “goose” without clear fill power, down content, or fill weight.",
      "Premium loft is wasted on sewn-through fashion quilting that creates cold bridges.",
      "Mixed lots destroy shade and loft consistency across sizes.",
    ],
    proofPoints: [
      commercialCitations.trackRecord,
      "Duck and goose pathways available; we recommend goose when price architecture supports it.",
      commercialCitations.services,
    ],
    offerBullets: [
      "Goose / duck / hybrid fill packages with baffle mapping notes",
      "Process standards for loft, leakage checks, and care-label wash tests",
      "Piece-by-piece outgoing inspection before shipment",
      `${commercialFacts.quoteReplyHours}h pricing direction after a clear brief`,
    ],
    relatedProductSlugs: [
      "nordic-expedition-parka",
      "pastel-cloud-coat",
      "alpine-city-puffer",
    ],
    relatedArticleSlugs: [
      "duck-vs-goose-down-grades-for-apparel-brands",
      "fill-power-grades-explained-550-to-900",
      "how-to-choose-fill-power-for-brand-jackets",
    ],
    faqs: [
      {
        question: "Should my first collection start on goose?",
        answer:
          "Often no. Many brands start on well-washed duck 650–700 FP, then upgrade hero SKUs to goose when retail supports it.",
      },
      {
        question: "Do you support RDS-ready goose lots?",
        answer:
          "Yes. We coordinate RDS-ready sourcing pathways and keep lot documentation aligned with your hangtag claims.",
      },
    ],
  },
  {
    slug: "rds-ready-down-factory",
    title: "RDS-Ready Down Jacket Factory",
    h1: "RDS-ready down manufacturing for compliant brands",
    eyebrow: "OEM program · Certification",
    excerpt:
      "Work with an RDS-ready down jacket factory that aligns lot traceability, hangtags, and sampling so compliance does not slow your drop calendar.",
    answerLead:
      "Leap Clothes supports RDS-ready sourcing pathways for duck and goose programs. Certification covers welfare and chain-of-custody—cleanliness, fill specs, and construction still need their own QC. Align the standard with your target retailers before sampling.",
    primaryKeyword: "RDS ready down jacket factory",
    secondaryKeywords: [
      "RDS down OEM China",
      "responsible down standard manufacturer",
      "Downpass pathway jackets",
    ],
    image: "/images/capabilities-sample-room.jpg",
    imageAlt: "Sample room QC for certification-aware down jacket programs",
    painPoints: [
      "Retailers ask for RDS late—switching mid-season is expensive.",
      "Certification is confused with cleanliness or loft performance.",
      "Hangtags and supplier docs do not match the bulk lot.",
    ],
    proofPoints: [
      commercialCitations.identity,
      "RDS-ready / Downpass pathway coordination available for eligible lots.",
      commercialCitations.services,
    ],
    offerBullets: [
      "Early certification pathway check during quoting",
      "Lot-aware sampling so proto and bulk stay aligned",
      "Care-label and hangtag coordination for export markets",
      "Piece-by-piece inspection before cartons close",
    ],
    relatedProductSlugs: [
      "nordic-expedition-parka",
      "alpine-city-puffer",
      "atelier-quilted-liner",
    ],
    relatedArticleSlugs: [
      "rds-vs-downpass-for-apparel-brands",
      "rds-scope-certificate-vs-transaction-certificate",
      "down-cleanliness-oxygen-number-turbidity",
      "packing-and-shipping-down-jackets-for-export",
      "qc-checklist-before-accepting-bulk-downwear",
      "rds-hangtag-requirements-private-label-down",
      "aql-inspection-private-label-down-jackets",
    ],
    faqs: [
      {
        question: "Is RDS the same as clean down?",
        answer:
          "No. RDS addresses responsible sourcing and chain of custody. Cleanliness metrics and odor still need process control and lab checks.",
      },
      {
        question: "RDS or Downpass?",
        answer:
          "Choose based on retailer requirements and supplier readiness—not a universal ranking. We help map which pathway is already active for available lots.",
      },
    ],
  },
  {
    slug: "fashion-puffer-manufacturer",
    title: "Fashion Puffer Manufacturer for DTC Brands",
    h1: "Fashion puffer OEM for street and DTC brands",
    eyebrow: "OEM program · Fashion / DTC",
    excerpt:
      "Manufacture trend-led fashion puffers—crops, reversibles, bombers, hybrids—with factory discipline on loft, leakage, and drop timing.",
    answerLead:
      "Leap Clothes manufactures fashion-forward down programs for DTC and street brands: crop bubbles, reversible shells, tech utility, denim hybrids, and more—backed by low-MOQ pilots and piece-by-piece QC.",
    primaryKeyword: "fashion puffer manufacturer",
    secondaryKeywords: [
      "DTC down jacket OEM",
      "streetwear puffer factory",
      "cropped bubble down manufacturer",
    ],
    image: "/images/catalog/glossy-bubble-snap-puffer.jpg",
    imageAlt:
      "Two real chunky cropped bubble down puffers with snap plackets in ice silver-blue and chartreuse lime",
    painPoints: [
      "Trend silhouettes look right in CAD but fail loft or leakage in wash tests.",
      "Factories treat fashion SKUs like basic parkas—wrong blocks and trims.",
      "Drop calendars slip when sampling rounds are not sequenced.",
    ],
    proofPoints: [
      commercialCitations.trackRecord,
      "Programs span city, packable, liner, and campaign heroes.",
      commercialCitations.timeline,
    ],
    offerBullets: [
      "Trend-ready blocks: crop, reversible, bomber, hybrid, longline",
      "Anti-leak packages and fill maps matched to fashion quilting",
      `Pilots from ${commercialFacts.moqFromPcs} pcs when materials allow`,
      "WhatsApp + email sourcing desk for fast clarifications",
    ],
    relatedProductSlugs: [
      "glossy-bubble-snap-puffer",
      "funnel-neck-cinched-down-puffer",
      "contrast-lined-crop-hooded-puffer",
      "neon-crop-bubble",
      "reversible-mirror-shell",
      "racing-stripe-bomber",
      "oversized-tech-utility",
      "orange-snap-hood-puffer",
      "burgundy-rib-crop-puffer",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "funnel-neck-puffer-jacket-trend-oem-guide",
      "techwear-down-puffer-oem-for-street-brands",
      "how-to-brief-a-china-down-oem-with-whatsapp",
      "down-jacket-cost-drivers-for-small-brands",
    ],
    faqs: [
      {
        question: "Can fashion silhouettes still be low MOQ?",
        answer: commercialCitations.moq,
      },
      {
        question: "How do we brief a first fashion puffer?",
        answer:
          "Send silhouette references, target market, fill preference, MOQ range, and timing. One structured inquire message beats scattered chat files.",
      },
    ],
  },
  {
    slug: "custom-down-vest-manufacturer",
    title: "Custom Down Vest & Puffer Vest Manufacturer",
    h1: "Custom down vest & oversized puffer vest OEM from 50 pcs",
    eyebrow: "OEM program · Down vests",
    excerpt:
      "Manufacture private-label duck and goose down vests from 50 pcs—oversized puffers, stand collars, snap-and-zip plackets, samples in ~2 weeks.",
    answerLead: `Leap Clothes manufactures custom duck and goose down vests from ${commercialFacts.moqFromPcs} pcs per program, covering oversized boxy puffers, cropped fashion silhouettes, and lightweight quilted liners. Samples finish in ~${commercialFacts.sampleWeeks} weeks and bulk commonly starts from ~${commercialFacts.bulkFromWeeks} weeks, with RDS-ready fill options, sample fees credited at ${commercialFacts.sampleFeeRefundBulkPcs} cumulative bulk pcs per style, and quote replies within ${commercialFacts.quoteReplyHours} hours.`,
    primaryKeyword: "custom down vest manufacturer",
    secondaryKeywords: [
      "oversized puffer vest OEM",
      "private label quilted vest",
      "low MOQ down vest factory China",
      "duck down gilet manufacturer",
    ],
    image: "/images/catalog/round-neck-quilted-down-vest.jpg",
    imageAlt:
      "Four real round-neck grid-quilted down vests with bound edges and full front zips laid flat in navy, white, cool grey, and cream",
    painPoints: [
      "Armholes gape or bind over chunky hoodies when factories reuse sleeveless jacket blocks.",
      "Stand collars collapse flat in shipping or after washing when fill density is under-specified.",
      "Uneven baffle fill and misaligned snap-plus-zip plackets trigger returns on DTC and marketplace listings.",
    ],
    proofPoints: [
      commercialCitations.trackRecord,
      commercialCitations.services,
      commercialCitations.sampleFee,
    ],
    offerBullets: [
      `Custom floor from ${commercialFacts.moqFromPcs} pcs per program using stock or matched shells`,
      `Samples in ~${commercialFacts.sampleWeeks} weeks · bulk from ~${commercialFacts.bulkFromWeeks} weeks after approval`,
      "Drop-shoulder boxy cuts, stand/funnel collars, snap-and-zip closures, and deep fleece-lined pockets",
      `Duck, goose, and RDS-ready fill options with ${commercialFacts.quoteReplyHours}h quote replies`,
    ],
    specTable: {
      caption: "Custom down vest OEM specification options",
      headers: [
        "Vest silhouette",
        "Typical fill weight (Size M)",
        "Collar & closure",
        "Best channel fit",
      ],
      rows: [
        [
          "Oversized boxy puffer vest",
          "110–160g duck down, 620–700 FP",
          "Structured stand collar, snap placket + full zip",
          "DTC streetwear, Amazon / TikTok layering capsules",
        ],
        [
          "Lightweight packable down vest",
          "45–75g duck or goose, 700–800 FP",
          "Low stand or collarless V-neck, coil zip, self-stow pocket",
          "Travel retail, under-coat layering, outdoor brands",
        ],
        [
          "Cropped / funnel-neck fashion vest",
          "90–130g duck down, 650–700 FP",
          "High funnel collar, concealed snaps, hem drawcord",
          "Contemporary womenswear, social-led winter drops",
        ],
        [
          "Heavy winter / workwear down vest",
          "150–200g duck or goose, 650–750 FP",
          "Reinforced matte shell, tall collar, heavy-duty #8 zip",
          "Cold-climate wholesale, utility & heritage labels",
        ],
      ],
    },
    relatedProductSlugs: [
      "round-neck-quilted-down-vest-4-color",
      "atelier-quilted-liner",
      "featherlight-packable-jacket",
      "oversized-tech-utility",
      "alpine-city-puffer",
    ],
    relatedCaseSlugs: [
      "dtc-crop-bubble-pilot",
      "eu-city-puffer-private-label",
    ],
    relatedArticleSlugs: [
      "oversized-puffer-vest-oem-specs-for-brands",
      "funnel-neck-puffer-jacket-trend-oem-guide",
      "down-jacket-fill-weight-by-size-for-brands",
      "private-label-down-outerwear-moq-guide",
    ],
    faqs: [
      {
        question: "What is the MOQ and sample fee policy for custom down vests?",
        answer: `${commercialCitations.moq} ${commercialCitations.sampleFee}`,
      },
      {
        question: "How much down fill does a vest need compared to a full jacket?",
        answer:
          "Because a vest omits sleeves, torso fill weight is typically 30–40% lower than an equivalent jacket—ranging from 45–75g on packable liners to 110–160g on oversized boxy puffer vests (Size M reference). Exact grams depend on baffle volume, shell width, and target climate.",
      },
      {
        question: "Can we customize drop-shoulder armholes, snap buttons, and woven labels?",
        answer:
          "Yes. We adjust armhole drop, shoulder width, elastic binding tension, branded snaps, zipper pullers, woven labels, and hangtags. Using stock matte or nylon shells keeps pilot runs closer to the 50-piece floor.",
      },
    ],
    ctaTitle: "Get a quote for your custom down vest program",
  },
];

export function getOemLanding(slug: string) {
  return oemLandings.find((landing) => landing.slug === slug);
}
