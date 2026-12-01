export type ArticleTag =
  | "certification"
  | "materials"
  | "process"
  | "sourcing";

export type ArticleSection = {
  heading: string;
  body: string[];
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  answerLead: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  tags: ArticleTag[];
  primaryKeyword: string;
  secondaryKeywords: string[];
  relatedProductSlugs: string[];
  sections: ArticleSection[];
  faqs: { question: string; answer: string }[];
};

export const articles: Article[] = [
  {
    slug: "how-to-choose-fill-power-for-brand-jackets",
    title: "How to Choose Fill Power for Brand Down Jackets",
    excerpt:
      "A practical guide for clothing brands selecting duck or goose fill power without overbuying loft.",
    answerLead:
      "Most lifestyle brands should start with 650–700 fill power duck down for city jackets and reserve 750+ goose down for premium cold-weather styles. Fill power measures loft, not total warmth—baffle design and fill weight matter as much as the number on the hangtag.",
    publishedAt: "2026-09-12",
    updatedAt: "2026-11-02",
    readingMinutes: 7,
    tags: ["materials", "sourcing"],
    primaryKeyword: "how to choose fill power down jacket",
    secondaryKeywords: [
      "650 vs 800 fill power",
      "duck vs goose down brands",
    ],
    relatedProductSlugs: ["alpine-city-puffer", "nordic-expedition-parka"],
    sections: [
      {
        heading: "What fill power actually measures",
        body: [
          "Fill power (FP) describes how much volume one ounce of down occupies. Higher FP means more loft per gram, which can improve warmth-to-weight and packability.",
          "It does not automatically mean a jacket is warmer. A lower-FP jacket with more fill weight can outperform a high-FP shell that is underfilled.",
        ],
      },
      {
        heading: "Recommended ranges by brand position",
        body: [
          "City / fashion capsules: 620–700 FP duck is usually enough and keeps cost predictable.",
          "Premium outdoor-leaning lines: 750–850 FP goose supports a higher price architecture and lighter handfeel.",
          "Packable travel SKUs: prioritize compressibility and shell denier alongside FP.",
        ],
      },
      {
        heading: "Questions to ask your OEM before locking a BOM",
        body: [
          "Ask for fill weight per size, not only FP.",
          "Confirm whether quoted down is RDS-ready and how lot tracking works.",
          "Request a wash and loft-recovery note for your target market care labels.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is higher fill power always better for my brand?",
        answer:
          "No. Higher FP costs more and only helps if your design, baffle map, and fill weight use that loft. Many emerging brands over-spec FP and under-invest in construction.",
      },
      {
        question: "Duck or goose for a first collection?",
        answer:
          "Duck down is usually the better first-collection choice for price stability. Move to goose when positioning and retail price support it.",
      },
    ],
  },
  {
    slug: "rds-vs-downpass-for-apparel-brands",
    title: "RDS vs Downpass: What Apparel Brands Should Know",
    excerpt:
      "Compare Responsible Down Standard and Downpass so your hangtags and supplier audits stay aligned.",
    answerLead:
      "RDS and Downpass are both animal-welfare and traceability frameworks for down. Brands typically choose based on retailer requirements and supplier readiness—not because one number is universally “better.” Align the standard with your target markets before sampling.",
    publishedAt: "2026-08-03",
    updatedAt: "2026-10-21",
    readingMinutes: 6,
    tags: ["certification", "sourcing"],
    primaryKeyword: "RDS vs Downpass",
    secondaryKeywords: [
      "responsible down standard brands",
      "downpass certification jackets",
    ],
    relatedProductSlugs: ["nordic-expedition-parka", "alpine-city-puffer"],
    sections: [
      {
        heading: "Why certification shows up in buyer meetings",
        body: [
          "European and North American retailers increasingly ask how down was sourced. Certification reduces friction in onboarding and marketplace compliance.",
          "Factories that can document lot-level sourcing shorten your legal and sustainability review cycles.",
        ],
      },
      {
        heading: "Practical differences for small brands",
        body: [
          "RDS is widely recognized across global outdoor and fashion supply chains.",
          "Downpass is frequently requested in parts of the European market and emphasizes testing plus traceability.",
          "Your OEM should tell you which pathway is already active for available lots—switching mid-season is expensive.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a factory support both RDS and Downpass?",
        answer:
          "Yes. Many export factories maintain dual pathways, but availability depends on current fill lots and the product’s target market.",
      },
    ],
  },
  {
    slug: "down-jacket-sampling-timeline-for-startups",
    title: "Down Jacket Sampling Timeline for Startup Brands",
    excerpt:
      "A realistic calendar from tech pack to salesman samples for first-time downwear founders.",
    answerLead:
      "A clean down jacket sample loop usually takes 2–4 weeks after a complete tech pack, then another round for fit and loft fixes. Plan 8–12 weeks from first contact to approved sample if you are new to down construction.",
    publishedAt: "2026-07-18",
    updatedAt: "2026-11-10",
    readingMinutes: 8,
    tags: ["process", "sourcing"],
    primaryKeyword: "down jacket sampling timeline",
    secondaryKeywords: [
      "OEM sampling schedule China",
      "low MOQ down jacket factory",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "alpine-city-puffer",
    ],
    sections: [
      {
        heading: "Week 0–1: Inputs that prevent delays",
        body: [
          "Send graded size charts, reference garments, shell preferences, and target retail price.",
          "Missing fill weight or baffle intent is the most common reason samples miss loft expectations.",
        ],
      },
      {
        heading: "Week 2–3: Proto sample",
        body: [
          "Expect pattern, stitching, and fill distribution feedback in the first proto.",
          "Photograph flat and on-body, then log cold-spot and leak checks after a gentle wash if required.",
        ],
      },
      {
        heading: "Week 4+: Fit and salesman samples",
        body: [
          "Lock measurements before ordering salesman samples for photography or wholesale meetings.",
          "Do not change shell supplier and fill lot in the same round unless you accept a reset.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is a realistic MOQ after sampling?",
        answer:
          "For many duck down city styles, pilot runs can start around 150–300 pieces per colorway, then scale. Exact MOQ depends on shell specials and trims.",
      },
    ],
  },
  {
    slug: "anti-leak-stitching-for-downwear",
    title: "Anti-Leak Stitching for Downwear: What Brands Should Specify",
    excerpt:
      "Reduce customer returns by specifying stitch density, tape, and baffle choices up front.",
    answerLead:
      "Anti-leak performance comes from fabric porosity control, stitch density, needle choice, and baffle design—not from a single magic thread. Brands should write these requirements into the tech pack and verify them on washed samples.",
    publishedAt: "2026-06-22",
    updatedAt: "2026-09-30",
    readingMinutes: 6,
    tags: ["process", "materials"],
    primaryKeyword: "anti-leak stitching down jacket",
    secondaryKeywords: [
      "down proof fabric OEM",
      "baffle construction downwear",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "atelier-quilted-liner",
    ],
    sections: [
      {
        heading: "Construction levers that matter",
        body: [
          "Tightly woven or calendared shells reduce migration.",
          "Consistent SPI (stitches per inch) and correct needle size limit puncture paths.",
          "Seam tape or binder options help on high-abrasion zones.",
        ],
      },
      {
        heading: "How to QA before bulk",
        body: [
          "Run a controlled tumble / wear simulation on samples.",
          "Inspect channel ends, zipper garages, and logo embroidery zones—common leak hotspots.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does higher fill power cause more leakage?",
        answer:
          "Not directly. Poor fabric choice or weak stitching causes leakage. Very lofty fills can highlight construction flaws faster if channels are overpacked.",
      },
    ],
  },
  {
    slug: "private-label-down-outerwear-moq-guide",
    title: "Private Label Down Outerwear MOQ Guide for SME Brands",
    excerpt:
      "Understand what drives minimum order quantities when customizing duck or goose down jackets in China.",
    answerLead:
      "Private-label down MOQs are driven by shell dye lots, trim minimums, and fill purchasing—not only sewing capacity. SME brands can often start with fewer colorways and shared blocks to keep risk low.",
    publishedAt: "2026-05-09",
    updatedAt: "2026-10-05",
    readingMinutes: 7,
    tags: ["sourcing"],
    primaryKeyword: "private label down outerwear MOQ",
    secondaryKeywords: [
      "low MOQ down jacket factory China",
      "custom down jacket manufacturer",
    ],
    relatedProductSlugs: ["atelier-quilted-liner", "alpine-city-puffer"],
    sections: [
      {
        heading: "Cost drivers behind MOQ",
        body: [
          "Custom dyed shells usually set the floor.",
          "Branded zippers, snaps, and woven labels add trim MOQs.",
          "Down is purchased in lots; tiny runs may force higher unit fill cost.",
        ],
      },
      {
        heading: "Ways emerging brands stay flexible",
        body: [
          "Start with stock shell colors for the first drop.",
          "Share a base pattern across men’s/women’s where possible.",
          "Use a pilot quantity, then reorder winning colorways.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I run under 200 pieces?",
        answer:
          "Sometimes, especially on liners or when using available shell stock. Expect higher unit cost and confirm trim availability first.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByTag(tag?: ArticleTag) {
  if (!tag) return articles;
  return articles.filter((a) => a.tags.includes(tag));
}
