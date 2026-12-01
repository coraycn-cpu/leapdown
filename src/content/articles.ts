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
  {
    slug: "cropped-bubble-down-jacket-trend-for-dtc-brands",
    title: "Cropped Bubble Down Jackets: What DTC Brands Should Spec",
    excerpt:
      "How emerging DTC labels turn Y2K bubble silhouettes into manufacturable private-label down programs.",
    answerLead:
      "Cropped bubble down jackets sell on silhouette first: short length, exaggerated loft, and high-chroma panels. Brands should lock crop proportion, baffle depth, and colorblock kits before sampling—otherwise the ‘viral shape’ collapses into a generic short puffer.",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-01",
    readingMinutes: 6,
    tags: ["process", "sourcing"],
    primaryKeyword: "cropped bubble down jacket OEM",
    secondaryKeywords: [
      "Y2K down jacket manufacturer",
      "colorblock puffer private label",
    ],
    relatedProductSlugs: ["neon-crop-bubble", "racing-stripe-bomber"],
    sections: [
      {
        heading: "Silhouette specs that matter",
        body: [
          "Define crop length from high-point shoulder and from waist—mobile photos exaggerate both.",
          "Bubble volume comes from baffle height and fill weight, not fill power alone.",
          "Keep sleeve and hem binding plans early; short jackets show finishing flaws quickly.",
        ],
      },
      {
        heading: "Colorblock without chaos",
        body: [
          "Limit to 2–3 panel colors per SKU for the first drop.",
          "Ask the factory for a panel kit so future seasons can remix without new blocks.",
          "Confirm shade lots for neon and pastel shells—these show variation more than black.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a cropped bubble harder to sample than a classic puffer?",
        answer:
          "Slightly. Proportion and loft balance need one extra fit round for most startups, but the sewing base is still standard down construction.",
      },
    ],
  },
  {
    slug: "reversible-down-jacket-manufacturing-checklist",
    title: "Reversible Down Jacket Manufacturing Checklist",
    excerpt:
      "A practical checklist for brands specifying dual-face metallic and matte reversible down jackets.",
    answerLead:
      "Reversible down jackets fail when edges, zippers, or fill balance favor one face. Spec hidden closures, bonded or clean-bound edges, and equal loft on both sides before you approve a salesman sample.",
    publishedAt: "2026-11-10",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    tags: ["process", "materials"],
    primaryKeyword: "reversible down jacket manufacturer",
    secondaryKeywords: [
      "dual face down jacket OEM",
      "metallic nylon down jacket",
    ],
    relatedProductSlugs: ["reversible-mirror-shell", "pastel-cloud-coat"],
    sections: [
      {
        heading: "Hardware and closure rules",
        body: [
          "Prefer two-way or reversible zippers with garage finishes on both faces.",
          "Avoid one-sided branding hardware unless you accept a ‘wrong side’ look.",
          "Pocket bags must not telegraph through light metallic shells.",
        ],
      },
      {
        heading: "Fill and fabric pairing",
        body: [
          "Metallic film nylons need tighter stitch control to limit needle holes.",
          "Matte faces should match handfeel so the reverse does not feel like a liner.",
          "Wash tests on both faces before bulk—film shells age differently than matte nylon.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do reversible styles need higher MOQ?",
        answer:
          "Often yes, because dual shells and more complex sewing raise waste. Pilot runs around 180 pieces per colorway are common when shells are available.",
      },
    ],
  },
  {
    slug: "techwear-down-puffer-oem-for-street-brands",
    title: "Techwear Down Puffers for Street Brands: OEM Notes",
    excerpt:
      "How street and softshell-inspired brands add utility straps and oversized blocks without overbuilding.",
    answerLead:
      "Techwear-inspired down works when hardware is modular and the block stays sewable as fashion outerwear. Oversized shoulders, webbing, and accent panels should be specified as attachable kits—not as full mountaineering construction.",
    publishedAt: "2026-10-28",
    updatedAt: "2026-12-01",
    readingMinutes: 6,
    tags: ["process", "sourcing"],
    primaryKeyword: "techwear down jacket OEM China",
    secondaryKeywords: [
      "oversized utility puffer manufacturer",
      "streetwear down OEM",
    ],
    relatedProductSlugs: ["oversized-tech-utility", "alpine-city-puffer"],
    sections: [
      {
        heading: "Keep utility fashion, not expedition gear",
        body: [
          "Use fashion-weight ripstop and selective reinforcement instead of full hard-shell stacks.",
          "Webbing and D-rings should have stress-point bartacks documented in the tech pack.",
          "Acid or neon accents are best as replaceable panel kits for limited drops.",
        ],
      },
      {
        heading: "Fit blocks for young markets",
        body: [
          "Drop-shoulder oversized blocks need graded sleeve pitch to avoid drag.",
          "Length should still clear backpacks and scooter commuting use cases.",
          "Offer one women’s and one unisex grade before adding petite/tall.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we add more pockets later?",
        answer:
          "Yes if the base shell map reserves zones. Retrofitting random pockets after approval often breaks baffle maps and leak performance.",
      },
    ],
  },
  {
    slug: "denim-down-hybrid-jacket-production-guide",
    title: "Denim + Down Hybrid Jackets: Production Guide",
    excerpt:
      "What brands must control when combining indigo denim with quilted down bodies.",
    answerLead:
      "Denim–down hybrids succeed when needle choice, shrink control, and junction seams are engineered together. Treat denim and nylon as two systems meeting at the yoke—not as a single fabric program.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-12-01",
    readingMinutes: 8,
    tags: ["materials", "process"],
    primaryKeyword: "denim down jacket manufacturer",
    secondaryKeywords: [
      "denim puffer OEM",
      "quilted down trucker jacket factory",
    ],
    relatedProductSlugs: ["denim-hybrid-trucker", "atelier-quilted-liner"],
    sections: [
      {
        heading: "Junction engineering",
        body: [
          "Specify seam type where denim meets quilted nylon—bulk here causes leaks and twisted hang.",
          "Pre-wash or sanforize denim expectations must be written; post-sew wash can crush loft.",
          "Use hybrid fill in high-flex zones if care claims need to stay simple for DTC.",
        ],
      },
      {
        heading: "Indigo and branding",
        body: [
          "Indigo rub-off onto light quilt panels is a common return driver—test early.",
          "Leather or PU patches need denim-side placement to avoid puncturing channels.",
          "Size runs should verify stripe/yoke alignment like a shirt program, not only a puffer program.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is denim–down slower to sample?",
        answer:
          "Usually 3–7 days longer than all-nylon styles because fabric prep and junction samples add steps.",
      },
    ],
  },
  {
    slug: "pastel-longline-down-coat-for-campaign-heroes",
    title: "Pastel Longline Down Coats for Campaign Hero SKUs",
    excerpt:
      "How to brief marshmallow pastel coats that hold loft on hanger and in photography.",
    answerLead:
      "Pastel longline cloud coats work as campaign heroes when shade consistency, channel depth, and hem weight are controlled. Soft lilac and cream shells show cold spots and dye variation faster than black—so QC rules must be stricter, not looser.",
    publishedAt: "2026-09-30",
    updatedAt: "2026-12-01",
    readingMinutes: 6,
    tags: ["materials", "sourcing"],
    primaryKeyword: "pastel long down coat OEM",
    secondaryKeywords: [
      "marshmallow down coat manufacturer",
      "longline duck down coat private label",
    ],
    relatedProductSlugs: ["pastel-cloud-coat", "nordic-expedition-parka"],
    sections: [
      {
        heading: "Photography vs production reality",
        body: [
          "Hanger presence needs hem weight so the coat does not balloon unevenly.",
          "Hood volume should be intentional; oversized soft hoods collapse in shipping if under-structured.",
          "Ask for shade bands on every pastel dye lot before cutting.",
        ],
      },
      {
        heading: "Care and returns",
        body: [
          "Pastels show water spots and makeup transfer—include care cards.",
          "Recommend storage guidance to protect loft between seasons.",
          "For DTC, photograph both on-body crop and full length to set expectations.",
        ],
      },
    ],
    faqs: [
      {
        question: "Goose or duck for pastel cloud coats?",
        answer:
          "Duck 680–720 FP is usually enough for fashion loft at better cost. Choose goose when the brand story and price architecture require it.",
      },
    ],
  },
  {
    slug: "down-bomber-jacket-oem-sport-lifestyle",
    title: "Down Bomber OEM for Sport-Lifestyle Brands",
    excerpt:
      "Racing stripes, rib finishes, and size-consistent graphics for fashion bombers with real down warmth.",
    answerLead:
      "Sport-lifestyle down bombers need stripe alignment across sizes and a clear rib/hem plan. Treat graphics like jersey branding—not as afterthought prints on a finished puffer.",
    publishedAt: "2026-09-20",
    updatedAt: "2026-12-01",
    readingMinutes: 5,
    tags: ["process", "sourcing"],
    primaryKeyword: "down bomber jacket OEM",
    secondaryKeywords: [
      "racing stripe puffer manufacturer",
      "sport lifestyle down jacket factory",
    ],
    relatedProductSlugs: ["racing-stripe-bomber", "featherlight-packable-jacket"],
    sections: [
      {
        heading: "Graphic engineering",
        body: [
          "Provide stripe angles and panel maps for XS–XL, not only a medium sketch.",
          "Neon yellow and black contrast needs dye-lot approval to avoid green shift.",
          "Embroidery over down channels should be avoided or reinforced with patches.",
        ],
      },
      {
        heading: "Bomber finishes",
        body: [
          "Rib shrinkage must be tested after wash; mismatched ribs ruin the sport look.",
          "Keep length short enough for motion but long enough to cover waistbands on bikes/scooters.",
          "Offer optional stuff logic only if packability is part of the brand story.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we change stripe colors seasonally?",
        answer:
          "Yes if the base panel kit stays fixed. Recoloring kits is faster and cheaper than new blocks.",
      },
    ],
  },
  {
    slug: "how-to-brief-a-china-down-oem-with-whatsapp",
    title: "How to Brief a China Down OEM (Email + WhatsApp)",
    excerpt:
      "A clean first brief template so factories can quote fill, MOQ, and sampling without endless clarification loops.",
    answerLead:
      "A useful first brief includes silhouette references, target markets, fill preference, MOQ range, certification needs, and timing. Send one structured message by email and keep WhatsApp for fast clarifications—not for incomplete scattered files.",
    publishedAt: "2026-08-22",
    updatedAt: "2026-12-01",
    readingMinutes: 5,
    tags: ["sourcing"],
    primaryKeyword: "how to brief down jacket OEM China",
    secondaryKeywords: [
      "down jacket factory inquiry template",
      "private label down sourcing brief",
    ],
    relatedProductSlugs: ["neon-crop-bubble", "alpine-city-puffer"],
    sections: [
      {
        heading: "Minimum brief contents",
        body: [
          "Silhouette: cropped bubble, bomber, parka, liner, reversible, etc.",
          "Fill: duck / goose / undecided + target FP range if known.",
          "Quantity: pilot and season-one range per colorway.",
          "Compliance: RDS, Downpass, OEKO-TEX, or retailer-driven needs.",
          "Timing: sample need-by date and bulk ship window.",
        ],
      },
      {
        heading: "Communication hygiene",
        body: [
          "One folder of references beats ten compressed chat images.",
          "Confirm decisions in email even if discussed on WhatsApp.",
          "Ask for inquiry IDs when using web forms so both sides can track.",
        ],
      },
    ],
    faqs: [
      {
        question: "What if I only have a reference jacket?",
        answer:
          "That is enough to start. Note what to copy (shape) versus what to change (fabric, fill, branding) so the factory does not over-copy retail details you cannot sell.",
      },
    ],
  },
  {
    slug: "custom-down-jacket-manufacturer-selection-criteria",
    title: "How to Choose a Custom Down Jacket Manufacturer",
    excerpt:
      "Selection criteria for SME clothing brands comparing China OEM/ODM partners for duck and goose programs.",
    answerLead:
      "Choose a custom down jacket manufacturer based on silhouette range, certification pathways, sampling honesty, and English project control—not only unit price. Ask for comparable pilots, not just catalog photos.",
    publishedAt: "2026-08-01",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    tags: ["sourcing", "certification"],
    primaryKeyword: "custom down jacket manufacturer",
    secondaryKeywords: [
      "duck down OEM China",
      "goose down jacket OEM",
      "private label down outerwear",
    ],
    relatedProductSlugs: [
      "neon-crop-bubble",
      "reversible-mirror-shell",
      "nordic-expedition-parka",
    ],
    sections: [
      {
        heading: "Capability signals that matter",
        body: [
          "Can they show fashion-forward blocks (crop, reversible, denim hybrid) as well as basics?",
          "Do they explain fill power versus fill weight clearly?",
          "Is there a named sourcing contact with WhatsApp and email follow-through?",
        ],
      },
      {
        heading: "Commercial fit for SMEs",
        body: [
          "Pilot MOQs should match your risk, not only the factory’s comfort.",
          "Export packing and carton labels should be included in the conversation early.",
          "Prefer partners who document changes between proto and bulk.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I visit before sampling?",
        answer:
          "Helpful but not mandatory for first proto if communication is clear. Many SME brands sample remotely, then visit before bulk deposit.",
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
