import type { ContentTableData } from "@/components/ui/content-table";

export type ArticleTag =
  | "certification"
  | "materials"
  | "process"
  | "sourcing"
  | "care";

export type ArticleSeries =
  | "down-grades"
  | "process-problems";

export type ArticleTable = ContentTableData;

export type ArticleSection = {
  heading: string;
  /** Supports `[label](/path)` internal links. */
  body: string[];
  /** Optional structured comparison/checklist table for scannability and AEO. */
  table?: ArticleTable;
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
  series?: ArticleSeries;
  coverImage?: string;
  coverAlt?: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  relatedProductSlugs: string[];
  sections: ArticleSection[];
  faqs: { question: string; answer: string }[];
};

export const articleSeriesMeta: Record<
  ArticleSeries,
  { title: string; description: string }
> = {
  "down-grades": {
    title: "Down & goose down grades",
    description:
      "Fill power, duck vs goose, down content ratios, and lab cleanliness metrics explained for apparel brands.",
  },
  "process-problems": {
    title: "Construction, defects & care fixes",
    description:
      "Baffle methods, leakage, cold spots, and wash/loft recovery—factory causes and practical brand fixes.",
  },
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
    coverImage: "/images/article-choose-fill-power.jpg",
    coverAlt: "Down clusters and loft gauge on a studio table for fill power selection",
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
    updatedAt: "2026-12-29",
    readingMinutes: 6,
    coverImage: "/images/article-rds-vs-downpass.jpg",
    coverAlt: "Certification hangtags beside a folded down jacket on a desk",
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
          "Once you pick a pathway, learn the paperwork layer: a site Scope Certificate is not the same as a shipment Transaction Certificate—see [RDS Scope Certificate vs Transaction Certificate](/insights/rds-scope-certificate-vs-transaction-certificate).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a factory support both RDS and Downpass?",
        answer:
          "Yes. Many export factories maintain dual pathways, but availability depends on current fill lots and the product’s target market.",
      },
      {
        question: "Is a Scope Certificate enough to print an RDS hangtag?",
        answer:
          "No. You need lot-level Transaction Certificate evidence for the fill in your order, and the brand making the claim generally has to be eligible under the current labeling rules too.",
      },
    ],
  },
  {
    slug: "down-jacket-sampling-timeline-for-startups",
    title: "Down Jacket Sampling Timeline for Startup Brands",
    excerpt:
      "A realistic calendar from tech pack to salesman samples for first-time downwear founders.",
    answerLead:
      "A down jacket sample typically takes about 2 weeks once materials and tech notes are clear, and most first styles need another round for fit and loft fixes. Plan 8–12 weeks from first contact to approved sample if you are new to down construction.",
    publishedAt: "2026-07-18",
    updatedAt: "2026-12-29",
    readingMinutes: 8,
    coverImage: "/images/article-sampling-timeline.jpg",
    coverAlt: "Down jacket samples hanging in a bright sample room with measuring tools",
    tags: ["process", "sourcing"],
    primaryKeyword: "down jacket sampling timeline",
    secondaryKeywords: [
      "OEM sampling schedule China",
      "how long does down jacket sampling take",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "alpine-city-puffer",
    ],
    sections: [
      {
        heading: "Before week 1: Inputs that prevent delays",
        body: [
          "Send graded size charts, reference garments, shell preferences, and target retail price.",
          "Missing fill weight or baffle intent is the most common reason samples miss loft expectations.",
          "At Leap Clothes, once materials and tech notes are clear, sample development typically lands in about 2 weeks—use the [fall/winter down jacket production calendar](/insights/fall-winter-down-jacket-production-calendar) when you also need freight and peak-season buffers.",
        ],
      },
      {
        heading: "Weeks 1–2: Proto sample",
        body: [
          "Expect pattern, stitching, and fill distribution feedback in the first proto.",
          "Photograph flat and on-body, then log cold-spot and leak checks after a gentle wash if required.",
        ],
      },
      {
        heading: "Week 3 onward: Fit and salesman samples",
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
          "Leap Clothes custom programs can start from 50 pieces. Many duck-down city colorways still quote pilot runs around 150–300 pieces when shell dye lots or trim minimums drive cost—exact MOQ depends on the BOM, then scales after sell-through.",
      },
    ],
  },
  {
    slug: "anti-leak-stitching-for-downwear",
    title: "Anti-Leak Stitching for Down Jackets: What to Specify",
    excerpt:
      "Reduce customer returns by specifying stitch density, tape, and baffle choices up front.",
    answerLead:
      "Anti-leak performance comes from fabric porosity control, stitch density, needle choice, and baffle design—not from a single magic thread. Brands should write these requirements into the tech pack and verify them on washed samples.",
    publishedAt: "2026-06-22",
    updatedAt: "2026-09-30",
    readingMinutes: 6,
    coverImage: "/images/article-anti-leak-stitching.jpg",
    coverAlt: "Macro view of anti-leak stitching along a down jacket seam",
    tags: ["process", "materials"],
    primaryKeyword: "anti-leak stitching down jacket",
    secondaryKeywords: [
      "down proof fabric OEM",
      "baffle construction downwear",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "atelier-quilted-liner",
      "burgundy-rib-crop-puffer",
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
          "Inspect channel ends, zipper garages, and logo embroidery zones—common leak hotspots. If samples already shed, work through [down leakage causes and factory fixes](/insights/down-leakage-causes-and-factory-fixes).",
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
    updatedAt: "2026-12-29",
    readingMinutes: 7,
    coverImage: "/images/article-private-label-moq.jpg",
    coverAlt: "Small-batch private label down jackets stacked in a garment workshop",
    tags: ["sourcing"],
    primaryKeyword: "private label down outerwear MOQ",
    secondaryKeywords: ["down jacket MOQ explained", "why down jacket MOQs vary"],
    relatedProductSlugs: [
      "atelier-quilted-liner",
      "alpine-city-puffer",
      "g540421140207902",
      "olive-rib-crop-puffer",
      "camel-wrap-down-jacket",
    ],
    sections: [
      {
        heading: "Cost drivers behind MOQ",
        body: [
          "Custom dyed shells usually set the floor.",
          "Branded zippers, snaps, and woven labels add trim MOQs.",
          "Down is purchased in lots; tiny runs may force higher unit fill cost.",
        ],
        table: {
          caption: "Typical private-label down order tiers (per style)",
          headers: ["Order tier", "Typical qty", "Shell & trims", "Sample fee rule"],
          rows: [
            [
              "Small-batch pilot",
              "50–99 pcs",
              "Stock shell colors, standard or light-custom trims",
              "Standard development fee; counts toward cumulative refund",
            ],
            [
              "Refund-threshold bulk",
              "150+ pcs (cumulative)",
              "Stock or semi-custom shells, branded labels & pullers",
              "Sample fee credited back once a style reaches 150 bulk pcs",
            ],
            [
              "Custom-dye / multi-color",
              "300–500+ pcs",
              "Custom Pantone dye lots, custom hardware molds",
              "Sample fee credited; lower unit cost on shell and fill",
            ],
          ],
        },
      },
      {
        heading: "Ways emerging brands stay flexible",
        body: [
          "Start with stock shell colors for the first drop.",
          "Share a base pattern across men’s/women’s where possible.",
          "Use a pilot quantity, then reorder winning colorways. Because the [sample fee refund policy](/insights/down-jacket-sample-fee-refund-policy-for-brands) tracks cumulative bulk orders per style, a 50-piece pilot followed by a 100-piece reorder still reaches the 150-piece credit threshold.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I run under 200 pieces?",
        answer:
          "Yes—Leap Clothes custom starts from 50 pcs. Sub-200 runs are common on liners or stock shell colors; expect higher unit cost when custom dyes or branded trims set higher floors, and confirm trim availability first.",
      },
    ],
  },
  {
    slug: "cropped-bubble-down-jacket-trend-for-dtc-brands",
    title: "Cropped Bubble Down Jackets: Specs for DTC Brands",
    excerpt:
      "How emerging DTC labels turn Y2K bubble, boxy funnel-neck, and cropped vest silhouettes into manufacturable private-label down programs.",
    answerLead:
      "Cropped bubble down jackets sell on silhouette first: short length, exaggerated loft, and high-chroma or matte earth-tone panels. Brands should lock crop proportion, baffle depth, collar geometry, and colorblock kits before sampling—otherwise the ‘viral shape’ collapses into a generic short puffer.",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-30",
    readingMinutes: 7,
    coverImage: "/images/catalog/contrast-lined-crop-lookbook.jpg",
    coverAlt:
      "Multi-panel streetwear lookbook showing models wearing contrast-lined cropped hooded down puffers across six colorways",
    tags: ["process", "sourcing"],
    primaryKeyword: "cropped bubble down jacket specs",
    secondaryKeywords: [
      "Y2K down jacket manufacturer",
      "colorblock puffer private label",
      "boxy cropped puffer OEM",
      "funnel neck cropped down jacket",
    ],
    relatedProductSlugs: [
      "neon-crop-bubble",
      "racing-stripe-bomber",
      "g540421122605902",
      "orange-snap-hood-puffer",
      "burgundy-rib-crop-puffer",
    ],
    sections: [
      {
        heading: "Silhouette specs that matter for 2026–2027 drops",
        body: [
          "Define crop length from high-point shoulder and from waist—mobile photos exaggerate both. Alongside glossy Y2K bubbles, 2026–2027 DTC collections increasingly pair slightly cropped boxy bodies with structured funnel necks and muted earth tones such as olive, espresso, camel, and charcoal.",
          "Bubble volume comes from baffle height and fill weight, not fill power alone. Keep sleeve and hem binding plans early; short jackets show finishing flaws quickly. Explore our [fashion puffer OEM program](/oem/fashion-puffer-manufacturer) for pilot-ready cropped blocks.",
        ],
        table: {
          caption: "Cropped & boxy down silhouette specs for 2026–2027 DTC drops",
          headers: [
            "Silhouette variant",
            "Length & collar",
            "Shell & fill pairing",
            "Best pilot MOQ path",
          ],
          rows: [
            [
              "High-chroma Y2K crop bubble",
              "Waist-grazing crop, deep baffle stand collar or hood",
              "Glossy or semi-dull nylon, white duck down 620–650 FP",
              "50+ pcs using stock bright shell colors, max 2–3 panels",
            ],
            [
              "Boxy funnel-neck earth-tone crop",
              "Slightly cropped boxy hem, 10–13 cm structured collar ([funnel-neck guide](/insights/funnel-neck-puffer-jacket-trend-oem-guide))",
              "Matte C0 DWR nylon, grey or white duck down 650–700 FP",
              "50+ pcs from stock earth-tone shell cards before custom dye",
            ],
            [
              "Cropped / boxy puffer vest",
              "Hip-high sleeveless cut, drop shoulder ([custom down vest OEM](/oem/custom-down-vest-manufacturer))",
              "Shared jacket shell roll, 90–130g duck down torso fill",
              "Pair with a cropped jacket on the same shell lot to hit volume",
            ],
          ],
        },
      },
      {
        heading: "Colorblock and capsule pairing without chaos",
        body: [
          "Limit high-chroma styles to 2–3 panel colors per SKU for the first drop. Ask the factory for a panel kit so future seasons can remix without new blocks, and confirm shade lots for neon, pastel, and matte earth shells early.",
          "If your drop includes a sleeveless layering option alongside a cropped jacket, align armhole depth, stand-collar height, and snap hardware using our [oversized puffer vest OEM specs](/insights/oversized-puffer-vest-oem-specs-for-brands) so the capsule reads as one cohesive line.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a cropped bubble harder to sample than a classic puffer?",
        answer:
          "Slightly. Proportion and loft balance need one extra fit round for most startups, but the sewing base is still standard down construction.",
      },
      {
        question: "Can I share one stock shell roll across a cropped jacket and a puffer vest?",
        answer:
          "Yes. Cutting a cropped jacket and a matching cropped or boxy vest from the same stock shell color helps brands control fabric waste and keep each pilot closer to the 50-piece minimum.",
      },
      {
        question: "Should I pick white or grey duck down for cropped bubble colorways?",
        answer:
          "Use white duck down under neon, pastel, ivory, or translucent shells so dark clusters never shadow through. Grey duck down works well and keeps cost steady under charcoal, black, espresso, or opaque olive shells.",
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
    coverImage: "/images/product-reversible-mirror-shell.jpg",
    coverAlt: "Reversible dual-face down jacket shell sample",
    tags: ["process", "materials"],
    primaryKeyword: "reversible down jacket checklist",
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
    coverImage: "/images/product-oversized-tech-utility.jpg",
    coverAlt: "Oversized techwear utility down puffer for street brands",
    tags: ["process", "sourcing"],
    primaryKeyword: "techwear down puffer design",
    secondaryKeywords: [
      "oversized utility puffer manufacturer",
      "streetwear down OEM",
    ],
    relatedProductSlugs: [
      "oversized-tech-utility",
      "alpine-city-puffer",
      "g540421138705825",
    ],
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
    coverImage: "/images/product-denim-hybrid-trucker.jpg",
    coverAlt: "Denim and down hybrid trucker jacket production reference",
    tags: ["materials", "process"],
    primaryKeyword: "denim down jacket production",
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
    coverImage: "/images/product-pastel-cloud-coat.jpg",
    coverAlt: "Pastel longline cloud down coat for campaign hero SKUs",
    tags: ["materials", "sourcing"],
    primaryKeyword: "pastel down coat quality control",
    secondaryKeywords: [
      "marshmallow down coat manufacturer",
      "longline duck down coat private label",
    ],
    relatedProductSlugs: [
      "pastel-cloud-coat",
      "nordic-expedition-parka",
      "g540421130105902",
      "g540421150205825",
      "ivory-hood-shirt-jacket",
    ],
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
    title: "Down Bomber Jackets: Stripe, Rib and Fit Specs",
    excerpt:
      "Racing stripes, rib finishes, and size-consistent graphics for fashion bombers with real down warmth.",
    answerLead:
      "Sport-lifestyle down bombers need stripe alignment across sizes and a clear rib/hem plan. Treat graphics like jersey branding—not as afterthought prints on a finished puffer.",
    publishedAt: "2026-09-20",
    updatedAt: "2026-12-01",
    readingMinutes: 5,
    coverImage: "/images/product-racing-stripe-bomber.jpg",
    coverAlt: "Sport-lifestyle racing stripe down bomber jacket",
    tags: ["process", "sourcing"],
    primaryKeyword: "down bomber jacket specs",
    secondaryKeywords: [
      "racing stripe puffer manufacturer",
      "sport lifestyle down jacket factory",
    ],
    relatedProductSlugs: [
      "racing-stripe-bomber",
      "featherlight-packable-jacket",
      "olive-rib-crop-puffer",
    ],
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
    coverImage: "/images/article-brief-whatsapp-oem.jpg",
    coverAlt: "Phone and fabric swatches for briefing a China down OEM",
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
          "One folder of references beats ten compressed chat images. Still comparing suppliers? Start with [how to choose a custom down jacket manufacturer](/insights/custom-down-jacket-manufacturer-selection-criteria).",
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
    coverImage: "/images/article-manufacturer-selection.jpg",
    coverAlt: "Buyer reviewing finished down jackets on a factory floor",
    tags: ["sourcing", "certification"],
    primaryKeyword: "how to choose a down jacket manufacturer",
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
  {
    slug: "duck-vs-goose-down-grades-for-apparel-brands",
    title: "Duck vs Goose Down Grades for Apparel Brands",
    excerpt:
      "A clear grading primer on duck and goose down clusters, odor risk, loft potential, and when each fill fits a brand’s price ladder.",
    answerLead:
      "Goose down usually offers larger clusters and higher fill-power potential; duck down is more cost-stable for first collections. Grade quality by cluster integrity, down content, cleanliness, and fill power together—not by the word “goose” alone.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-29",
    readingMinutes: 8,
    tags: ["materials", "sourcing"],
    series: "down-grades",
    coverImage: "/images/article-duck-vs-goose-down-grades.jpg",
    coverAlt: "Close-up of white down clusters on a cool studio surface",
    primaryKeyword: "duck vs goose down grades",
    secondaryKeywords: [
      "goose down vs duck down brands",
      "down cluster size apparel",
      "OEM down fill selection",
    ],
    relatedProductSlugs: ["alpine-city-puffer", "nordic-expedition-parka"],
    sections: [
      {
        heading: "What “grade” really means in commercial down",
        body: [
          "In OEM conversations, “grade” is a bundle of measurable traits: species (duck/goose), down content percentage, fill power, and cleanliness indicators. Marketing adjectives without these numbers are not a grade. For the percentage part, see [80/20 vs 90/10 down content](/insights/down-content-ratio-80-20-vs-90-10).",
          "Ask suppliers for a lot sheet that lists species, down %, FP, oxygen number / turbidity where available, and any RDS or Downpass pathway tied to that lot.",
        ],
        table: {
          caption: "Duck vs goose down grades: typical OEM specs & best use cases",
          headers: ["Down type", "Typical fill power", "Colorway note", "Best brand use case"],
          rows: [
            [
              "White duck down",
              "550–650+ FP",
              "Safe under light or pastel shells",
              "Urban winter jackets, DTC fashion puffers, first pilots",
            ],
            [
              "Grey duck down",
              "600–700 FP",
              "Best under medium or dark shells",
              "Mid-range city outerwear, cropped puffers, workwear",
            ],
            [
              "White goose down",
              "700–850+ FP",
              "Clean look under thin or light shells",
              "Premium private label, ultralight packables, hero coats",
            ],
            [
              "Grey goose down",
              "750–900 FP",
              "Best under dark or opaque shells",
              "Cold-climate expedition parkas, technical alpine gear",
            ],
          ],
        },
      },
      {
        heading: "Duck down: strengths for emerging brands",
        body: [
          "Duck down is widely available and usually cheaper per gram of usable loft for city and fashion capsules.",
          "Smell risk is more common with poorly washed duck lots. Cleanliness specs and a wash/loft recovery note matter as much as fill power.",
          "For DTC lifestyle jackets, well-washed 620–700 FP duck often outperforms underfilled “premium goose” quotes.",
        ],
      },
      {
        heading: "Goose down: when the upgrade pays off",
        body: [
          "Goose clusters tend to be larger, supporting higher FP ranges and a lighter handfeel at the same warmth target.",
          "Use goose when retail price, brand story, and cold-climate positioning justify the cost delta—expedition parkas, premium travel shells, hero campaign coats.",
          "Verify species authenticity and lot traceability; mixed or mislabeled lots destroy margin and trust.",
        ],
      },
      {
        heading: "How Leap Clothes briefs duck vs goose for brands",
        body: [
          "We map species to retail architecture first, then propose fill weight and baffle maps that actually use the loft you buy.",
          "Pilot runs can start on duck with an optional goose upgrade path for season two without redesigning the entire block.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is goose always warmer than duck?",
        answer:
          "Not automatically. Warmth depends on fill weight, baffle design, shell, and coverage. Goose often wins on loft-per-gram, but a heavier duck fill can feel warmer in a fashion cut.",
      },
      {
        question: "Can I mix duck and goose in one collection?",
        answer:
          "Yes. Many brands keep entry styles on duck and hero styles on goose. Keep hangtags and product pages explicit so retail staff are not confused.",
      },
    ],
  },
  {
    slug: "fill-power-grades-explained-550-to-900",
    title: "Fill Power Grades Explained: 550 to 900+",
    excerpt:
      "Decode 550–900+ fill power grades for brand jackets—what each band means for loft, cost, packability, and hangtag claims.",
    answerLead:
      "Fill power grades describe loft volume per ounce of down. Most lifestyle brands live in 620–750 FP; 800+ is for premium light-and-lofty stories. Always pair FP with fill weight and construction—FP alone does not equal warmth.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    tags: ["materials", "sourcing"],
    series: "down-grades",
    coverImage: "/images/article-fill-power-grades.jpg",
    coverAlt: "Lofted white down clusters expanding in soft studio light",
    primaryKeyword: "fill power grades explained",
    secondaryKeywords: [
      "650 fill power vs 800",
      "down jacket fill power chart",
      "fill power for brand OEM",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "alpine-city-puffer",
      "nordic-expedition-parka",
    ],
    sections: [
      {
        heading: "Practical FP bands for apparel brands",
        body: [
          "550–600 FP: entry / promotional layers; acceptable if fill weight and price are honest.",
          "620–700 FP: the workhorse band for fashion and city puffers—best balance of cost and loft.",
          "750–800 FP: premium outdoor-leaning and packable heroes.",
          "850–900+ FP: specialty ultra-light claims; expect tighter supply and higher QC scrutiny.",
        ],
      },
      {
        heading: "Common hangtag mistakes",
        body: [
          "Publishing FP without fill weight invites returns when customers expect expedition warmth from a fashion fill.",
          "Mixing lot FPs inside one style without a tolerance window creates shade and loft inconsistency across sizes.",
          "Claiming “900 FP feel” on a sewn-through fashion baffle wastes the material—construction must match the grade.",
        ],
      },
      {
        heading: "How to lock an FP grade with your OEM",
        body: [
          "Specify target FP, acceptable tolerance, species, and down content on the BOM.",
          "Require retained samples from the bulk lot and a written substitution rule if a lot fails incoming check.",
          "Test wash recovery on the chosen grade before printing care labels for your key markets.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does higher FP always cost more?",
        answer:
          "Usually yes per kilogram, but a higher-FP jacket can use less fill weight for the same loft target. Model total BOM cost, not only the FP sticker.",
      },
      {
        question: "Which FP should a first DTC collection use?",
        answer:
          "Most first collections should start at 650–700 FP duck unless the brand story and retail price clearly support goose 750+.",
      },
    ],
  },
  {
    slug: "down-content-ratio-80-20-vs-90-10",
    title: "Down Content Ratio: 80/20 vs 90/10 for Brands",
    excerpt:
      "Understand 80/20, 90/10, and higher down-to-feather ratios—how content percentage changes handfeel, leakage risk, and OEM pricing.",
    answerLead:
      "Down content (for example 80/20 or 90/10) is the percentage of down clusters versus feather in the fill blend. Higher down content usually feels loftier and cleaner in baffles, but costs more and still needs solid anti-leak construction.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    tags: ["materials", "process"],
    series: "down-grades",
    coverImage: "/images/article-down-content-ratio.jpg",
    coverAlt: "Lab dishes comparing fluffy down clusters and feather mix",
    primaryKeyword: "down content 80/20 vs 90/10",
    secondaryKeywords: [
      "down to feather ratio jackets",
      "90 percent down fill meaning",
      "OEM down content specification",
    ],
    relatedProductSlugs: ["pastel-cloud-coat", "atelier-quilted-liner"],
    sections: [
      {
        heading: "Reading the ratio on a tech pack",
        body: [
          "80/20 means roughly 80% down clusters and 20% feather (by the test method your contract cites). 90/10 raises cluster share.",
          "Always name the test method and tolerance on the PO. “About 90% down” is not enforceable.",
        ],
      },
      {
        heading: "How ratio shows up in the finished jacket",
        body: [
          "Higher feather share can add slight shaft feel, more puncture risk at needle holes, and a flatter look in narrow channels.",
          "Higher down share supports soft handfeel and loft—especially visible in wide baffles and longline coats.",
          "Ratio does not replace fill power or fill weight; the three specs work together.",
        ],
      },
      {
        heading: "Brand recommendations by product type",
        body: [
          "Fashion crop / city puffer: 80/20 or 85/15 is often the sweet spot.",
          "Premium campaign coats and packables: 90/10 when retail can carry it.",
          "Budget capsules: be honest with 70/30–80/20 and invest in clean sewing and lining so the jacket still looks intentional.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is 90/10 always better than 80/20?",
        answer:
          "Better for loft and soft handfeel if construction is equal—but not automatically “better value.” Many 80/20 jackets with smart baffle maps outperform poorly filled 90/10 samples.",
      },
      {
        question: "Can feather content cause more leakage?",
        answer:
          "Feather shafts can increase puncture risk. Pair higher-feather blends with calendered or coated shells, tape where needed, and disciplined needle control.",
      },
    ],
  },
  {
    slug: "down-cleanliness-oxygen-number-turbidity",
    title: "Down Cleanliness: Oxygen Number & Turbidity",
    excerpt:
      "Learn the lab metrics behind clean down—oxygen number, turbidity, odor—and how brands should put them into OEM contracts.",
    answerLead:
      "Cleanliness metrics tell you whether down was washed and processed well enough for apparel. Oxygen number and turbidity are common lab indicators; low odor and stable loft after wash are the consumer-facing outcomes. Put thresholds in the contract, not only in a marketing slide.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 8,
    tags: ["materials", "certification"],
    series: "down-grades",
    coverImage: "/images/article-down-cleanliness-tests.jpg",
    coverAlt: "Glass beaker and washed down on a stainless QC tray",
    primaryKeyword: "down oxygen number turbidity",
    secondaryKeywords: [
      "clean down for jackets",
      "down odor OEM quality",
      "apparel down lab tests",
    ],
    relatedProductSlugs: ["alpine-city-puffer", "featherlight-packable-jacket"],
    sections: [
      {
        heading: "Why cleanliness belongs in the BOM",
        body: [
          "Dirty or poorly rinsed down creates odor complaints, yellowing risk, and customer returns that no hangtag can fix.",
          "Certification (RDS/Downpass) covers welfare and traceability pathways; cleanliness still needs its own lab checks per lot.",
        ],
      },
      {
        heading: "Oxygen number and turbidity in plain language",
        body: [
          "Oxygen number relates to residual organic impurities after washing—lower is generally cleaner for apparel use (confirm the method your lab uses).",
          "Turbidity looks at how cloudy a rinse extract appears—another window into residual soil.",
          "Ask your OEM which accredited lab and method they use, and keep the same method across seasons for comparable lots.",
        ],
      },
      {
        heading: "Brand acceptance checklist",
        body: [
          "Define max oxygen number / min turbidity (or the thresholds your market retailers require).",
          "Require lot IDs on cartons and retained down samples for dispute resolution.",
          "Smell-check steam-pressed panels during PP sample—not only raw down bags.",
          "Align care-label chemistry with the wash process used on bulk down.",
        ],
      },
    ],
    faqs: [
      {
        question: "If down is RDS, is it automatically clean enough?",
        answer:
          "No. RDS addresses responsible sourcing and chain of custody. Cleanliness and odor still need process control and lab verification.",
      },
      {
        question: "What should I do if bulk smells after opening cartons?",
        answer:
          "Stop sewing, quarantine the lot, compare against retained sample and lab report, and escalate substitution before more cut panels are filled.",
      },
    ],
  },
  {
    slug: "sewn-through-vs-box-baffle-down-construction",
    title: "Sewn-Through vs Box Baffle Construction",
    excerpt:
      "Compare sewn-through, channel, and box-baffle down constructions—cost, cold spots, silhouette, and when each process fits a brand SKU.",
    answerLead:
      "Sewn-through quilting is faster and cheaper but creates stitch-line cold bridges; box baffles cost more and reduce cold spots for serious warmth. Choose construction from the product’s climate claim and retail price—not from a generic “premium” label.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 8,
    tags: ["process", "materials"],
    series: "process-problems",
    coverImage: "/images/article-baffle-construction.jpg",
    coverAlt: "Detail of quilted down jacket baffles on a workshop table",
    primaryKeyword: "sewn-through vs box baffle",
    secondaryKeywords: [
      "down jacket baffle construction",
      "box baffle OEM",
      "quilted down cold spots",
    ],
    relatedProductSlugs: [
      "nordic-expedition-parka",
      "oversized-tech-utility",
      "neon-crop-bubble",
      "g540421140102902",
      "g540421140207902",
    ],
    sections: [
      {
        heading: "Sewn-through / channel quilting",
        body: [
          "Face and lining are stitched together, forming channels. It is efficient for fashion crops, bombers, and mid-weight city styles.",
          "Expect visible quilt lines and some heat loss at stitch rows. Manage with channel width, fill weight, and denser shell fabrics, and check samples for [cold spots and uneven loft](/insights/cold-spots-and-uneven-loft-in-down-jackets).",
        ],
      },
      {
        heading: "Box baffle and hybrid maps",
        body: [
          "Box baffles create three-dimensional chambers that keep down lofted away from stitch bridges—better for cold-weather claims.",
          "Hybrids (baffle body + sewn-through sleeves/hood) control cost while protecting the core.",
          "More pattern pieces and sewing minutes mean higher MOQ sensitivity—brief this early.",
        ],
      },
      {
        heading: "Process controls that prevent returns",
        body: [
          "Lock channel width and fill grams per chamber on the size chart—not a single jacket average only.",
          "Train operators on fill nozzles and weighing; rework after close is expensive.",
          "Proto in the actual construction you will bulk—switching from sewn-through sample to box-baffle bulk changes fit and cost overnight.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a fashion bubble jacket use box baffles?",
        answer:
          "Yes, but many fashion bubbles intentionally use sewn-through channels for the rounded look. Use baffles when warmth and loft retention are the priority.",
      },
      {
        question: "Which construction leaks less?",
        answer:
          "Leakage depends more on fabric, needle, and seam finishing than baffle type. Both constructions need anti-leak discipline.",
      },
    ],
  },
  {
    slug: "down-leakage-causes-and-factory-fixes",
    title: "Down Leakage: Causes and Factory Fixes",
    excerpt:
      "Why down escapes at seams and needle holes—and the practical OEM fixes brands should demand before bulk.",
    answerLead:
      "Down leakage usually comes from fabric porosity, needle damage, seam type, and aggressive fill pressure—not “bad luck.” Fix it with fabric selection, needle/SPI control, seam sealing or tape where needed, and QC light-box checks before shipment.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 8,
    tags: ["process", "sourcing"],
    series: "process-problems",
    coverImage: "/images/article-down-leakage-fixes.jpg",
    coverAlt: "QC close-up of down fibers near a jacket stitch line",
    primaryKeyword: "down leakage causes and fixes",
    secondaryKeywords: [
      "anti leak down jacket factory",
      "down escaping seams",
      "OEM down proof fabric",
    ],
    relatedProductSlugs: [
      "reversible-mirror-shell",
      "alpine-city-puffer",
      "racing-stripe-bomber",
    ],
    sections: [
      {
        heading: "Root causes factories see every season",
        body: [
          "Shell or lining not truly down-proof under the chosen needle size.",
          "Overly dense stitching or wrong needle point creating micro-perforations.",
          "High fill pressure forcing clusters through weak points at corners and pocket bags.",
          "Secondary operations (logo embroidery, eyelets) punched after fill without reinforcement.",
        ],
      },
      {
        heading: "Process fixes that actually stick",
        body: [
          "Approve fabric with a down-proof test relevant to your construction—not only a supplier claim. Our guide to [anti-leak stitching specs](/insights/anti-leak-stitching-for-downwear) covers what to write in the tech pack.",
          "Standardize needle type, SPI, and presser-foot pressure; re-train when operators change.",
          "Use seam tape, binding, or hot-melt edge finishing on critical stress seams when the style needs it.",
          "Fill in controlled doses; avoid “stuff then beat” methods that drive fibers into holes.",
        ],
      },
      {
        heading: "Brand-side acceptance tests",
        body: [
          "Light-box or dark-room fiber check on PP and bulk audits.",
          "Tumble or wear simulation on hero sizes before green-light.",
          "Define a maximum visible fiber count per panel for AQL conversations—subjective “looks fine” fails at scale.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a little leakage normal?",
        answer:
          "Occasional fibers can appear on any down garment, but continuous leakage at seams is a defect. Set an explicit tolerance with your OEM.",
      },
      {
        question: "Will thicker fabric always stop leaks?",
        answer:
          "Not if needle damage or open weaves remain. Calendering, coating, and sewing method matter as much as GSM.",
      },
    ],
  },
  {
    slug: "cold-spots-and-uneven-loft-in-down-jackets",
    title: "Cold Spots & Uneven Loft in Down Jackets",
    excerpt:
      "Diagnose flat baffles and cold spots—fill distribution, chamber design, migration—and how brands and factories correct them.",
    answerLead:
      "Cold spots appear when chambers are underfilled, down migrates, or stitch bridges crush loft. Fix with chamber-level fill weights, smarter baffle maps, migration barriers, and inline weighing—not by simply “adding more down” at the end.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    tags: ["process", "materials"],
    series: "process-problems",
    coverImage: "/images/article-cold-spots-uneven-loft.jpg",
    coverAlt: "Puffer jacket laid flat showing uneven baffle loft",
    primaryKeyword: "down jacket cold spots uneven loft",
    secondaryKeywords: [
      "uneven down fill OEM",
      "baffle underfilled jacket",
      "down migration fix",
    ],
    relatedProductSlugs: [
      "pastel-cloud-coat",
      "nordic-expedition-parka",
      "g540421140102902",
    ],
    sections: [
      {
        heading: "How uneven loft happens",
        body: [
          "Operators fill by eye instead of grams-per-chamber charts.",
          "Long vertical channels let down drop with wear and packing.",
          "Tight sewn-through lines compress loft exactly where customers feel wind.",
          "Size grading changes chamber volume but fill weights stay copied from M.",
        ],
      },
      {
        heading: "Factory corrections",
        body: [
          "Publish a fill map per size; weigh chambers or zone groups during sewing.",
          "Add internal walls, mesh barriers, or shorter channels where migration shows in wear tests.",
          "Balance shoulder, chest, and hem zones—fashion crops often starve the upper chest.",
          "Inspect finished goods on a form under consistent light before packing.",
        ],
      },
      {
        heading: "What brands should put in the tech pack",
        body: [
          "Target loft look (photo references) plus numeric fill weights.",
          "Packing method: vacuum vs gently compressed—over-vacuuming creates temporary flat panels and support tickets.",
          "A “revive loft” steam/tumble note for warehouse and retail staff.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can steaming fix a permanently underfilled baffle?",
        answer:
          "Steaming helps loft recovery after compression, but it cannot create clusters that were never filled. Underfill needs rework or remake.",
      },
      {
        question: "Do box baffles eliminate cold spots?",
        answer:
          "They reduce stitch-line bridges, but poor fill distribution can still leave empty corners. Process control remains essential.",
      },
    ],
  },
  {
    slug: "washing-clumping-and-loft-recovery-for-downwear",
    title: "Washing, Clumping & Loft Recovery for Downwear",
    excerpt:
      "Everyday care problems—clumping after wash, flat loft, odor—and the process + care-label fixes brands should ship with every style.",
    answerLead:
      "Clumping after wash is usually residual detergent, insufficient rinse, or incomplete drying—not “destroyed down.” Brands should pair factory wash testing with clear care labels: gentle cycle, low heat or air-dry with tennis balls / dryer balls, and full dry before storage.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 7,
    tags: ["care", "process"],
    series: "process-problems",
    coverImage: "/images/article-wash-loft-recovery.jpg",
    coverAlt: "Cream down jacket air-drying beside a bright window",
    primaryKeyword: "down jacket washing clumping loft recovery",
    secondaryKeywords: [
      "how to fix clumped down jacket",
      "down loft recovery after wash",
      "OEM down care label",
    ],
    relatedProductSlugs: ["featherlight-packable-jacket", "atelier-quilted-liner"],
    sections: [
      {
        heading: "Problems customers hit after laundry day",
        body: [
          "Wet clumps that stay dense if the dryer stops early.",
          "Soap residue that stiffens baffles and holds odor.",
          "Shell water spots or dye migration when wash temp is too high.",
          "Stored damp jackets that smell even when loft looks okay.",
        ],
      },
      {
        heading: "What factories should validate before bulk",
        body: [
          "Run care-label wash tests on PP samples with the actual shell, lining, and down lot.",
          "Document loft recovery time and any leakage after wash.",
          "Confirm trims (badges, elastic, printed film) survive the same cycle you print on the label.",
        ],
      },
      {
        heading: "Care copy that reduces tickets",
        body: [
          "Prefer: wash separately, mild detergent, extra rinse, low dryer heat with dryer balls, or air-dry with periodic fluff.",
          "Tell customers loft returns after full dry—partial dry looks like a defect.",
          "For fashion shells with special coatings, state “wipe clean / spot clean” honestly if machine wash is risky.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can clumped down be saved at home?",
        answer:
          "Often yes: rewash with minimal detergent, rinse thoroughly, then dry completely while breaking clumps by hand or with dryer balls. If chambers were underfilled, recovery will still look thin.",
      },
      {
        question: "Should every down jacket be machine-washable?",
        answer:
          "No. Some coated or highly fashion-finished shells are better spot-cleaned. Match the claim to tested reality.",
      },
    ],
  },
  {
    slug: "down-jacket-sample-fee-refund-policy-for-brands",
    title: "Down Jacket Sample Fee Refunds: What to Ask First",
    excerpt:
      "How OEM sample / development fees work, when they become a credit, and the questions that prevent “refundable” surprises.",
    answerLead:
      "Sample development fees pay for pattern work, small-lot materials, and prototype labor—not a catalog souvenir. At Leap Clothes (立品服饰), fees are credited when bulk for that single style reaches 150 pieces; orders for the same style can accumulate toward 150. Always confirm credit vs cash refund, per-style rules, and the quantity threshold in writing before you pay.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    readingMinutes: 8,
    tags: ["sourcing"],
    coverImage: "/images/article-sample-fee-refund.jpg",
    coverAlt: "Sample jacket and development notes for sample fee refund policy",
    primaryKeyword: "down jacket sample fee refund",
    secondaryKeywords: [
      "sample development fee OEM down jacket",
      "is sample fee refundable after bulk order",
      "custom puffer jacket sampling cost",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "atelier-quilted-liner",
      "featherlight-packable-jacket",
    ],
    sections: [
      {
        heading: "What the fee actually covers",
        body: [
          "A usable down sample is not a free leftover from bulk. Pattern CAD, size checks, shell and lining cut from small yardage, fill purchased off the bulk price curve, zipper/trim kits, and skilled baffle filling all land in the first garment.",
          "Revision rounds after fit or loft feedback are separate work. Ask whether the quoted fee includes one revision or only the first proto—then budget time for a salesman sample if photography or wholesale needs it.",
        ],
      },
      {
        heading: "Credit vs cash refund (and why the wording matters)",
        body: [
          "Most factories “refund” by crediting the bulk invoice for the same approved style—not by wiring cash back to your account. That is normal in OEM apparel; the risk is vague language that never states when the credit triggers.",
          "Common traps: credit only if you hit a high MOQ in one PO; credit only on the first colorway; credit expires if you pause a season; credit applies to a different style in the same shipment. Put the trigger on the quotation.",
        ],
      },
      {
        heading: "Leap Clothes policy in plain numbers",
        body: [
          "Custom programs can start from 50 pieces. Sample / style development typically lands in about 2 weeks once materials and tech notes are clear.",
          "Sample development fees are credited when bulk production for that single style reaches 150 pieces. Orders for the same style can accumulate toward the 150-piece threshold—so a 50 + 50 + 50 path can still unlock the credit if it is the same approved style.",
          "If you sample three silhouettes and only one goes to bulk, only that style’s fee follows the 150-piece rule. Treat the other two as paid R&D unless you later produce them.",
        ],
      },
      {
        heading: "Buyer checklist before you pay the sample invoice",
        body: [
          "Confirm: same-style credit only; cumulative or single-PO quantity; credit line on deposit vs balance invoice; what happens if specs change after approval; revision fee schedule; sample lead time in calendar days.",
          "Send a brief that includes silhouette references, target market, fill preference, target quantity, and certification needs so the first sample is closer to sellable bulk—not a decorative dead end.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a down jacket sample fee refundable after a bulk order?",
        answer:
          "Usually as an invoice credit for the same style, not a cash refund. At Leap Clothes, the credit applies when bulk for that single style reaches 150 pieces (orders can accumulate).",
      },
      {
        question: "Does a 50-piece pilot unlock the sample-fee credit?",
        answer:
          "A 50-piece order meets our custom MOQ floor, but the sample-fee credit triggers at 150 bulk pieces for that style. You can accumulate multiple orders of the same style to reach 150.",
      },
      {
        question: "What should I ask a factory that only says “refundable on bulk”?",
        answer:
          "Ask for the exact quantity threshold, whether quantity can accumulate, whether the credit is cash or invoice deduction, and whether a style change voids the credit.",
      },
    ],
  },
  {
    slug: "rds-scope-certificate-vs-transaction-certificate",
    title: "RDS Scope vs Transaction Certificate for Brands",
    excerpt:
      "Why a factory Scope Certificate is not enough for hangtag claims—and how Transaction Certificates protect your order.",
    answerLead:
      "An RDS Scope Certificate shows a site is audited and allowed to handle certified down. A Transaction Certificate (TC) documents certified volume for a specific shipment. Brands that need an on-product or hangtag claim must collect the TC chain for their lots, and must also be eligible to make the claim themselves.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-29",
    readingMinutes: 8,
    tags: ["certification", "sourcing"],
    coverImage: "/images/insights-macro.jpg",
    coverAlt:
      "Macro view of down fill and shell fabric used in certified apparel programs",
    primaryKeyword: "RDS transaction certificate vs scope certificate",
    secondaryKeywords: [
      "RDS TC down jacket",
      "responsible down standard documents brands",
      "RDS claim hangtag apparel",
    ],
    relatedProductSlugs: [
      "nordic-expedition-parka",
      "alpine-city-puffer",
      "pastel-cloud-coat",
    ],
    sections: [
      {
        heading: "The two documents buyers confuse",
        body: [
          "Scope Certificate (SC): site-level, usually annual. It proves the organization was audited against the standard and may handle certified material under defined scopes.",
          "Transaction Certificate (TC): shipment/lot-level. It reconciles certified input and output volumes between certified sites for a specific transfer. Your finished-goods claim depends on this chain holding together for your PO.",
          "Neither document is a logo license. Who may attach the logo, and under whose certification, is covered in [RDS hangtag requirements for private label](/insights/rds-hangtag-requirements-private-label-down).",
        ],
      },
      {
        heading: "What this means in a private-label brief",
        body: [
          "Writing “RDS factory” in a lookbook is not the same as shipping an RDS claim. Marketplace and retailer teams increasingly ask for TC evidence tied to the fill lots inside your jackets.",
          "Tell your OEM early whether you need: (1) RDS-ready sourcing without on-product claims, or (2) full claim support with TC documentation. Pathway (2) affects fill lead time, lot choice, and paperwork cost.",
        ],
      },
      {
        heading: "Practical steps before sampling",
        body: [
          "Ask which fill lots are currently available with a clean TC path for your target season.",
          "Put species, fill power / test method, down content, cleanliness limits, and “TC required per lot” into the tech pack or PO notes.",
          "Decide who pays TC / label-release fees and who stores the PDFs—brand, importer, or factory desk—so launch week is not a scramble.",
        ],
      },
      {
        heading: "How Leap Clothes supports the conversation",
        body: [
          "We maintain RDS-ready sourcing pathways for duck and goose programs and help brands choose whether a claim is required for the retail channel or whether “RDS-ready without hangtag claim” is enough for a first capsule.",
          "Pair certification planning with free fabric/trim matching and process standards so the certified fill is not wasted on a construction that fails leakage or loft checks at PP.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a factory RDS Scope Certificate enough for my hangtag?",
        answer:
          "No. An SC shows capability. Hangtag or on-product claims need Transaction Certificate evidence for the material lots used in your order, plus a brand that is eligible to make the claim.",
      },
      {
        question: "Do I need RDS TCs for every first collection?",
        answer:
          "Only if your channel requires the claim. Many SME launches start RDS-ready without hangtag claims, then add full TC documentation when a retailer or marketplace demands it.",
      },
      {
        question: "RDS or Downpass—does the SC vs TC logic change?",
        answer:
          "The brand-level lesson is the same: site capability documents are not shipment evidence. Align the standard to your market, then collect the lot-level paperwork that standard requires.",
      },
    ],
  },
  {
    slug: "down-jacket-cost-drivers-for-small-brands",
    title: "Down Jacket Cost Drivers for Small Brands",
    excerpt:
      "Understand what really drives OEM pricing—shell, fill, trims, construction minutes, and compliance—so small brands can brief factories without sticker shock.",
    answerLead:
      "Down jacket cost is rarely “fill power alone.” Shell fabric and dye lots, fill weight, zipper/trim MOQs, baffle complexity, and certification paperwork usually move the quote more than a 50 FP bump. Brief those levers first to keep pilots affordable.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    readingMinutes: 7,
    tags: ["sourcing", "materials"],
    coverImage: "/images/article-down-jacket-cost-drivers.jpg",
    coverAlt: "Fabric swatches, zippers, and down clusters on a studio table",
    primaryKeyword: "down jacket cost drivers for small brands",
    secondaryKeywords: [
      "OEM down jacket pricing",
      "what affects puffer cost",
      "low MOQ down jacket cost",
    ],
    relatedProductSlugs: [
      "neon-crop-bubble",
      "alpine-city-puffer",
      "orange-snap-hood-puffer",
    ],
    sections: [
      {
        heading: "The five levers that move most quotes",
        body: [
          "Shell + colorways: specialty fabrics and extra dye lots dominate early cost.",
          "Fill species, content ratio, FP, and grams per size—not hangtag marketing words.",
          "Trims: branded zips, snaps, and woven labels often have their own MOQs.",
          "Construction minutes: reversible, box baffle, and embroidery add labor fast.",
          "Compliance & packing: RDS pathways, testing, carton marks, and export docs.",
        ],
      },
      {
        heading: "How small brands keep pilots sane",
        body: [
          "Share colorways and start with one hero color when possible.",
          "Ask for fill weight maps, not only FP numbers.",
          "Use factory-suggested trims for the first run, then upgrade after sell-through.",
          "Align certification needs with the markets you will actually sell into this season.",
        ],
      },
      {
        heading: "What to put in the first inquire",
        body: [
          "Silhouette references, target retail price band, climate market, MOQ range, and timing.",
          "Leap Clothes replies with feasibility and pricing direction—typically within 24 hours of a clear brief.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does higher fill power always cost more overall?",
        answer:
          "Per kilogram, usually yes—but a higher-FP jacket may use less fill weight. Model total BOM cost with construction, not FP alone.",
      },
      {
        question: "Where should I start if budget is tight?",
        answer:
          "City duck programs with shared blocks and limited colorways. Upgrade goose and complex constructions once the silhouette proves demand.",
      },
    ],
  },
  {
    slug: "packing-and-shipping-down-jackets-for-export",
    title: "Packing and Shipping Down Jackets for Export",
    excerpt:
      "A practical export packing checklist for down jackets—compression limits, carton marks, humidity, and loft recovery notes for warehouse and retail teams.",
    answerLead:
      "Export packing for downwear must protect loft without crushing chambers permanently. Use agreed compression ratios, clear carton marks, humidity-aware storage, and a loft-recovery note for warehouses—so customers do not open “flat” jackets that were only over-compressed.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    readingMinutes: 6,
    tags: ["process", "sourcing"],
    coverImage: "/images/article-export-packing-down-jackets.jpg",
    coverAlt: "Folded down jackets packed in open export cartons",
    primaryKeyword: "packing and shipping down jackets for export",
    secondaryKeywords: [
      "export packing down outerwear",
      "down jacket carton packing",
      "loft recovery after shipping",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "nordic-expedition-parka",
    ],
    sections: [
      {
        heading: "Packing rules that prevent support tickets",
        body: [
          "Agree vacuum vs gentle compression per style—fashion shells and coated fabrics often hate hard vacuum.",
          "Keep size ratios honest in cartons so retail replenishment is not chaotic.",
          "Include a short loft-revive note (steam / dryer balls / hang time) for warehouse staff. For consumer care copy, see [washing, clumping and loft recovery](/insights/washing-clumping-and-loft-recovery-for-downwear).",
        ],
      },
      {
        heading: "Marks, docs, and humidity",
        body: [
          "Carton labels should match PO, style, color, size breakdown, and destination.",
          "Avoid long damp storage; moisture plus compression creates odor and clumping complaints.",
          "Align packing lists with what customs and your 3PL expect before the first bulk drop.",
        ],
      },
      {
        heading: "How Leap Clothes handles export packing",
        body: [
          "Export carton labeling and packing lists are part of the commercial conversation early—not an afterthought at ship week.",
          "Piece-by-piece outgoing checks happen before cartons close.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will vacuum packing ruin loft forever?",
        answer:
          "Usually not if compression is controlled and jackets are fully fluffed after arrival. Permanent thin look more often means underfill, not packing alone.",
      },
      {
        question: "Who writes the loft recovery note?",
        answer:
          "We can include a short note aligned to the care label and packing method approved on PP samples.",
      },
    ],
  },
  {
    slug: "qc-checklist-before-accepting-bulk-downwear",
    title: "QC Checklist Before Accepting Bulk Downwear",
    excerpt:
      "A practical inbound QC checklist for brands receiving bulk down jackets—measurements, loft, leakage, trims, packing, and documentation.",
    answerLead:
      "Before accepting bulk downwear, check measurements against the PP size set, loft consistency across sizes, leakage risk points, trim/branding accuracy, carton marks vs PO, and care/hangtag claims. Piece-level factory QC helps—but brand-side spot checks still catch carton and labeling mistakes early.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    readingMinutes: 7,
    tags: ["process", "sourcing"],
    series: "process-problems",
    coverImage: "/images/article-qc-bulk-checklist.jpg",
    coverAlt: "Checklist and measuring tape on cartons of bulk down jackets",
    primaryKeyword: "QC checklist before accepting bulk downwear",
    secondaryKeywords: [
      "down jacket bulk QC checklist",
      "incoming inspection puffer jackets",
      "accepting OEM down jacket shipment",
    ],
    relatedProductSlugs: ["alpine-city-puffer", "nordic-expedition-parka"],
    sections: [
      {
        heading: "Pull these references before cartons open",
        body: [
          "Approved PP sample or sealed size set photos.",
          "Measurement chart with tolerances by size.",
          "Fill map / loft notes and care-label text.",
          "PO size breakdown and carton packing list.",
        ],
      },
      {
        heading: "Piece-level checks that catch expensive defects",
        body: [
          "Measurements: chest, length, sleeve, hood opening vs chart.",
          "Loft look: no collapsed chambers or obvious underfill in hero panels.",
          "Leakage risk: needle holes, zipper ends, pocket bags, logo stitch zones.",
          "Trims & branding: zipper brand, woven labels, hangtags match the approved set.",
          "Shade: compare colorways across sizes and cartons under daylight-like light.",
        ],
      },
      {
        heading: "Carton and document checks",
        body: [
          "Carton marks match style, color, size ratio, and destination.",
          "Packing list totals match PO; note short-ships before warehouse putaway.",
          "If RDS-ready claims are on hangtags, confirm lot docs travel with the shipment narrative your retailer expects.",
        ],
      },
      {
        heading: "How Leap Clothes reduces inbound surprises",
        body: [
          "Every bulk piece is checked before delivery—measurements, loft look, leakage risk points, and finish.",
          "Export carton labeling and packing lists are agreed early, not improvised at ship week.",
          "Use our quote prep checklist at /resources/oem-brief so QC criteria are written before sampling ends.",
        ],
      },
    ],
    faqs: [
      {
        question: "What sample size should I inspect on arrival?",
        answer:
          "For first programs, inspect a full size run plus a random carton. Increase sampling if you find shade or leakage issues.",
      },
      {
        question: "Factory QC means I can skip inbound checks?",
        answer:
          "No. Factory piece checks catch construction defects; inbound checks still catch packing, labeling, and transit compression issues.",
      },
    ],
  },
  {
    slug: "fall-winter-down-jacket-production-calendar",
    title: "Fall/Winter Down Jacket Production Calendar for Brands",
    excerpt:
      "A realistic F/W calendar from brief to bulk shipping—quotes, materials, sampling, PP approval, and freight buffers for down jackets.",
    answerLead:
      "Plan fall/winter down programs backward from your in-store or DTC launch date with buffers for material booking, one sample revision, PP approval, bulk, QC/packing, and freight. At Leap Clothes, samples typically land in about 2 weeks and bulk windows commonly start from about 4 weeks after approval—peak season and custom shells add time, so lock briefs early.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readingMinutes: 8,
    tags: ["sourcing"],
    coverImage: "/images/article-sampling-timeline.jpg",
    coverAlt:
      "Calendar and sample jackets on a sourcing desk for fall winter planning",
    primaryKeyword: "fall winter down jacket production calendar",
    secondaryKeywords: [
      "down jacket lead time calendar brands",
      "FW outerwear OEM timeline",
      "when to start sampling down jackets",
    ],
    relatedProductSlugs: [
      "nordic-expedition-parka",
      "pastel-cloud-coat",
      "alpine-city-puffer",
      "g540421152406902",
    ],
    sections: [
      {
        heading: "Work backward from the real drop date",
        body: [
          "Write the date goods must be on the shelf, in the warehouse, or live on DTC—then subtract freight, customs, QC/pack, bulk sewing, material lead time, and at least one sample revision.",
          "Fashion calendars slip when brands treat “bulk from ~4 weeks” as the whole story. Freight and carton booking are part of the critical path, especially for air vs sea decisions.",
        ],
      },
      {
        heading: "A practical stage map (Leap Clothes baseline)",
        body: [
          "Quote & brief alignment: aim for a clear reply within 24 hours once silhouette, market, fill preference, and target quantity are in the brief.",
          "Materials & trims: stock-adjacent shells move faster; custom dyes, special hardware, and RDS claim pathways need earlier booking.",
          "Sample / style development: typically about 2 weeks after materials and tech notes are clear.",
          "Comments + revision: budget calendar days for your internal review—not only factory sewing time.",
          "Bulk after approval: delivery windows commonly start from about 4 weeks, depending on materials and order complexity.",
          "QC, packing, and ship: piece checks, carton marks, and loft-recovery packing instructions belong on the calendar before freight cut-off.",
        ],
      },
      {
        heading: "Peak-season traps for F/W drops",
        body: [
          "Shell dye houses and branded zipper mills tighten in late summer; waiting until August to confirm colorways is how launches miss October.",
          "Multiple colorways with broken size curves multiply markers and packing complexity—cut assortment early if the drop date is fixed.",
          "Certification paperwork (for example RDS Transaction Certificates when you need hangtag claims) can add administrative days after sewing is done.",
        ],
      },
      {
        heading: "What to send us to protect the calendar",
        body: [
          "References or a tech pack, target markets, fill preference, MOQ range, certification needs, and the hard delivery date.",
          "Use the OEM brief template at /resources/oem-brief so quote, sampling, and PP criteria start aligned—fewer revision loops mean a safer F/W ship week.",
        ],
      },
    ],
    faqs: [
      {
        question: "When should I start sampling for a fall launch?",
        answer:
          "For Northern Hemisphere fall retail, many brands should be in sampling by late spring / early summer so bulk and freight still have buffers. Exact months depend on sea vs air and how custom the shell program is.",
      },
      {
        question: "Can a 50-piece pilot still fit a tight calendar?",
        answer:
          "Yes—Leap Clothes custom starts from 50 pcs, which helps pilots. Calendar risk usually comes from custom materials and revision rounds, not sewing capacity alone.",
      },
      {
        question: "How does this differ from a generic sampling timeline article?",
        answer:
          "A sampling timeline covers proto loops; this calendar adds freight, peak-season material risk, and the backward plan from a drop date so F/W launches do not under-buffer.",
      },
    ],
  },
  {
    slug: "down-jacket-tech-pack-checklist-for-oem",
    title: "Down Jacket Tech Pack Checklist for OEM Briefs",
    excerpt:
      "The minimum tech-pack fields brands should lock before a China down OEM can quote and sample without expensive guesswork.",
    answerLead:
      "A usable down jacket tech pack (or structured brief) should lock silhouette references, measurement chart, shell/lining direction, fill power and fill weight map, baffle/construction notes, trims/branding, certifications, size curve, and target timing. Missing fields force factories to guess—and guesses show up as sample revisions and quote churn.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readingMinutes: 7,
    tags: ["sourcing"],
    coverImage: "/images/article-brief-whatsapp-oem.jpg",
    coverAlt:
      "Hooded puffer sketch beside fabric swatches, zippers, and a phone chat",
    primaryKeyword: "down jacket tech pack checklist OEM",
    secondaryKeywords: [
      "tech pack for down jacket manufacturer",
      "OEM brief checklist puffer jacket",
      "what to include in down jacket tech pack",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "atelier-quilted-liner",
      "featherlight-packable-jacket",
      "g540421138706902",
      "g540421152406902",
      "camel-wrap-down-jacket",
    ],
    sections: [
      {
        heading: "Must-have fields before the first quote",
        body: [
          "Silhouette: flat sketches or clear reference photos (front/back/side) plus intended gender/fit.",
          "Measurements: key points with tolerances; note if the block is women’s, men’s, or unisex.",
          "Shell & lining direction: fabric family, hand-feel, down-proof expectation, and whether custom dye is required.",
          "Fill: duck vs goose, target fill power / test method, down content if known, and approximate fill weight by zone.",
        ],
      },
      {
        heading: "Construction and branding details that change price",
        body: [
          "Baffle method (sewn-through vs box), stitch package notes, and anti-leak expectations.",
          "Zippers, snaps, elastic, logos, woven labels, hangtags, and packaging—list brands or “open to OEM match.”",
          "Care claim intent (machine wash vs spot clean) so lab and label text do not fight later.",
        ],
      },
      {
        heading: "Commercial fields factories need on day one",
        body: [
          "Target quantity / colorways, markets, certification pathway (RDS-ready vs hangtag claim), and hard delivery date.",
          "Leap Clothes custom programs start from 50 pcs; sample fees credit when a single style reaches 150 bulk pcs cumulative—state your pilot path so quotes match reality.",
        ],
      },
      {
        heading: "No full tech pack yet?",
        body: [
          "Start with references + retail price architecture + climate market. We reverse-engineer a manufacturable BOM and help lock process standards during sampling.",
          "Download the structured brief at /resources/oem-brief, or inquire with whatever you have—clear partial briefs beat scattered WhatsApp photos.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a perfect tech pack to get a down OEM quote?",
        answer:
          "No. References plus market, fill preference, quantity, and timing are enough to start. A complete pack reduces revision rounds once you move past the first proto.",
      },
      {
        question: "What field do brands forget most often?",
        answer:
          "Fill weight by zone and baffle method. Hangtag FP alone does not tell the factory how much loft each chamber should hold.",
      },
      {
        question: "Where should I send the pack?",
        answer:
          "Use the inquire form or email the sourcing desk with one structured message; keep WhatsApp for fast clarifications after the brief is filed.",
      },
    ],
  },
  {
    slug: "down-jacket-fill-weight-by-size-for-brands",
    title: "Down Jacket Fill Weight by Size: What to Spec",
    excerpt:
      "Why hangtag fill power is not enough—and how to set fill weight by size and zone so OEM samples match warmth, loft, and cost.",
    answerLead:
      "Fill power describes loft per ounce of down; fill weight is how many grams go into each size and zone. Brands should put target fill weight (with tolerance) by size—and ideally by chest/back/sleeve/hood—into the tech pack before the first sample. A high-FP jacket that is underfilled still feels cold and looks flat; overfilled baffles waste cost and raise leakage risk.",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 8,
    tags: ["materials", "sourcing"],
    coverImage: "/images/article-choose-fill-power.jpg",
    coverAlt:
      "Loose white down beside a loft-test cylinder and folded shell fabric",
    primaryKeyword: "down jacket fill weight by size",
    secondaryKeywords: [
      "fill weight vs fill power OEM",
      "down fill grams per size tech pack",
      "baffle fill weight private label",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "nordic-expedition-parka",
      "pastel-cloud-coat",
      "g540421130105902",
      "ivory-hood-shirt-jacket",
    ],
    sections: [
      {
        heading: "Fill power ≠ warmth budget",
        body: [
          "Fill power (FP) tells you how much volume one ounce of down occupies under a lab method. It helps compare loft efficiency—not the finished jacket’s heat load.",
          "Warmth and silhouette come from FP + fill weight + baffle map + shell. Specifying only “700 FP duck” leaves the factory free to guess grams, which is how first samples miss retail expectations.",
        ],
      },
      {
        heading: "What to write in the tech pack",
        body: [
          "List target fill weight in grams for each size (for example S/M/L/XL), plus an allowed tolerance such as ±5%.",
          "When the silhouette is hero-driven—crop bubble, longline coat, expedition parka—break weight by zone: body front/back, sleeves, hood. Hero panels need enough loft; thin zones create cold spots that look like defects.",
          "State whether measurements and loft checks are done flat, on a form, or after a fluff protocol so QC and sample comments share one definition.",
        ],
      },
      {
        heading: "How fill weight moves cost and MOQ conversations",
        body: [
          "Grams of fill are a direct material cost. Changing FP without changing weight can still shift price if the down grade changes; changing weight at the same FP almost always moves unit cost.",
          "Leap Clothes custom programs start from 50 pcs. Colorway pilots may quote higher when shells or trims drive lots—but fill maps should still be locked early so quote, sample, and bulk speak the same language.",
        ],
      },
      {
        heading: "Sample loop without a fill map",
        body: [
          "If the first proto has no zone weights, comments become subjective (“needs more loft”). That burns a revision round that could have been a measurable +15 g on the chest chambers.",
          "Once materials and tech notes—including fill weights—are clear, sample development at Leap Clothes typically lands in about 2 weeks. Bulk windows commonly start from about 4 weeks after approval.",
          "Use /resources/oem-brief or inquire with your size curve and climate market; we help translate references into a manufacturable fill map before you cut bulk.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I only specify fill power and let the factory choose grams?",
        answer:
          "You can start a quote that way, but you should lock fill weight before approving a PP sample. Otherwise bulk can legally match FP while missing the loft and warmth you showed buyers.",
      },
      {
        question: "Should every size use the same fill weight?",
        answer:
          "Usually no. Larger sizes need more grams to keep chamber density similar. Publish a size ladder, not a single number copied across the range.",
      },
      {
        question: "How does this relate to cold spots?",
        answer:
          "Cold spots often come from underfilled chambers or stitch bridges—not only “bad down.” Zone weights plus a baffle map are the fix language factories can execute.",
      },
    ],
  },
  {
    slug: "salesman-sample-vs-pp-sample-down-jacket",
    title: "Salesman Sample vs PP Sample for Down Jackets",
    excerpt:
      "What each sample is for, which materials must match bulk, and which round brands should approve before production.",
    answerLead:
      "A salesman sample is built to sell—fit, loft look, and branding for buyers or photos. A PP (pre-production) sample is built to manufacture—final bulk shell, fill lot pathway, trims, labels, and construction as the sealed bulk reference. Approve the PP before cutting bulk; do not treat a salesman sample with substitute fabrics as your production standard.",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-29",
    readingMinutes: 7,
    tags: ["sourcing", "process"],
    coverImage: "/images/article-sampling-timeline.jpg",
    coverAlt:
      "Rail of cream, grey, navy, and black down jacket samples in a sample room",
    primaryKeyword: "salesman sample vs PP sample down jacket",
    secondaryKeywords: [
      "pre-production sample OEM puffer",
      "when to approve PP sample before bulk",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "atelier-quilted-liner",
      "alpine-city-puffer",
    ],
    sections: [
      {
        heading: "Salesman sample: sell the story",
        body: [
          "Use it for wholesale meetings, lookbooks, crowdfunding, or DTC creative. Priority is silhouette, loft appearance, and brand trims that photograph well.",
          "Factories sometimes use nearest-available shell or fill for speed. That is acceptable for selling—dangerous if you freeze it as the bulk gold sample without checking material identity.",
        ],
      },
      {
        heading: "PP sample: lock the factory standard",
        body: [
          "A PP (pre-production) sample should use the agreed bulk shell, lining, down pathway, zippers, labels, and packing notes.",
          "Measurements, fill distribution, leakage risk points, and branding placement get signed off here. Later AQL / inbound checks compare bulk to this sealed reference—not to a moodboard photo.",
          "A TOP (top-of-production) sample is a different, later piece: it is pulled from early bulk and checked against the approved PP. See [how TOP samples differ from sealed samples](/insights/top-sample-vs-sealed-sample-down-jacket-oem).",
        ],
      },
      {
        heading: "A practical order of rounds",
        body: [
          "Proto / fit sample → revise structure and fill map → salesman sample if you need market feedback → PP sample with true bulk materials → size set if grading risk is high → bulk → TOP pull from the first pieces off the line.",
          "Skipping PP to save a week is how shade, loft, and trim surprises show up in cartons. Leap Clothes sample development typically completes in about 2 weeks once materials and tech notes are clear; plan the PP inside that calendar, not after freight is booked.",
        ],
      },
      {
        heading: "Fees, MOQ, and what “approval” means",
        body: [
          "Custom programs start from 50 pcs. Sample development fees are credited when bulk for that single style reaches 150 pcs (orders can accumulate).",
          "Write on the approval email: style number, which sample type you are signing (salesman vs PP), material lot notes, and open issues that must not carry into bulk.",
          "If you only have references today, start an inquiry or use /resources/oem-brief—we will map which round you actually need before you pay for the wrong sample.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a salesman sample enough to start bulk?",
        answer:
          "Only if it was built with the final bulk materials and you explicitly treat it as the PP. If fabrics or fill were substituted, require a true PP before cutting.",
      },
      {
        question: "What is a TOP sample?",
        answer:
          "TOP means top of production: a piece pulled from early bulk and compared with the approved PP or sealed sample. It is not the PP itself. Some mills use the word loosely, so write in the PO which piece you mean and when it is taken.",
      },
      {
        question: "Do I need a size set every time?",
        answer:
          "Not always. Add a size set when grading is aggressive, fill weights jump a lot by size, or the silhouette is new to your brand.",
      },
    ],
  },
  {
    slug: "womens-vs-unisex-down-block-grading-oem",
    title: "Women’s vs Unisex Down Block Grading for Private Label",
    excerpt:
      "How to choose a women’s or unisex block, what to grade beyond chest/length, and how fill weight must scale with size.",
    answerLead:
      "Pick the block from who you sell to—not from a vague “one size story.” A true women’s down block grades bust, shoulder, sleeve pitch, and hip ease differently than a unisex/men’s-derived block. Whatever you choose, publish a measurement chart with tolerances and a fill-weight ladder by size so larger sizes keep loft density instead of looking underfilled.",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 8,
    tags: ["sourcing", "process"],
    coverImage: "/images/product-neon-crop-bubble.jpg",
    coverAlt:
      "Woman wearing a cropped coral and mint colorblock down jacket",
    primaryKeyword: "unisex down jacket grading OEM",
    secondaryKeywords: [
      "women’s vs unisex puffer size chart",
      "private label down jacket grading",
      "size set sample down OEM",
    ],
    relatedProductSlugs: [
      "neon-crop-bubble",
      "pastel-cloud-coat",
      "alpine-city-puffer",
      "g540421138705825",
      "g540421138706902",
      "g540421150206902",
    ],
    sections: [
      {
        heading: "When unisex works—and when it fails",
        body: [
          "Unisex blocks can work for oversized street silhouettes, liners, and packable shells where drop-shoulder ease hides fit differences.",
          "They fail on cropped fashion lengths, shaped waists, and longline coats that need hip clearance and sleeve pitch for a women’s customer. Forcing one chart into both channels creates returns that look like “quality issues” but are grading choices.",
        ],
      },
      {
        heading: "What to grade beyond chest and length",
        body: [
          "Shoulder width, across-back, sleeve length from CB neck, bicep ease, hem circumference, and hood opening—these move with size as much as chest.",
          "State how measurements are taken (flat, after fluff, on a form). Down loft changes apparent size; without a method row, sample comments argue about definitions instead of fit.",
        ],
      },
      {
        heading: "Fill weight must climb with the size ladder",
        body: [
          "Copying one fill weight across XS–XL thins larger sizes. Pair the grade chart with grams-by-size (and zones for hero silhouettes).",
          "Leap Clothes custom starts from 50 pcs—useful for testing one block before you split women’s and unisex colorways. Sample development typically lands in about 2 weeks once the chart and fill notes are clear.",
        ],
      },
      {
        heading: "Practical brand decision path",
        body: [
          "Sell primarily to women with fashion proportions → start women’s block; offer unisex only as a separate oversized story.",
          "Sell street/unisex first → oversized unisex block, then add a women’s crop or longline as a second style—not a forced regrade of the same pattern.",
          "Send references + target markets via /inquire or /resources/oem-brief; we help lock the block before you pay for a size set you do not need.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I grade a men’s block into women’s sizes?",
        answer:
          "You can try, but shoulder and bust balance usually need a true women’s pattern. Expect an extra sample round if you only scale numbers.",
      },
      {
        question: "Do I always need a full size set before bulk?",
        answer:
          "Not always. Add a size set when the silhouette is new, fill weights jump sharply by size, or you are launching women’s and unisex from one family.",
      },
      {
        question: "How does this affect MOQ?",
        answer:
          "Two blocks mean two pattern programs. Company custom floor is still 50 pcs, but colorway and shell drivers may quote higher pilots per style—plan assortment early.",
      },
    ],
  },
  {
    slug: "oem-down-jacket-payment-terms-deposit-balance",
    title: "Deposit & Balance Payment Terms for China Down OEM",
    excerpt:
      "How 30/70-style deposits work for custom down jackets, what the deposit covers, and how sample fees relate to bulk balances.",
    answerLead:
      "Most China down OEM programs use a deposit to start materials and production, then a balance before shipment—often discussed as roughly 30% / 70%, with exact splits written on the PI. The deposit is not a tip; it funds shell, fill, and line booking. Sample development fees are separate and, at Leap Clothes, credit when bulk for that single style reaches 150 pcs cumulative.",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 7,
    tags: ["sourcing"],
    coverImage: "/images/article-down-jacket-cost-drivers.jpg",
    coverAlt:
      "Shell fabric swatches, zipper pulls, and down clusters on a studio table",
    primaryKeyword: "OEM down jacket payment terms 30/70",
    secondaryKeywords: [
      "deposit before sampling China factory",
      "down jacket OEM proforma invoice",
      "sample fee credit vs bulk deposit",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "atelier-quilted-liner",
      "featherlight-packable-jacket",
    ],
    sections: [
      {
        heading: "What the deposit actually buys",
        body: [
          "After PP approval, the deposit typically reserves shell dye lots, down purchase, trims, and production scheduling. Without it, factories cannot honestly hold peak-season capacity.",
          "Ask the PI to list: style numbers, quantities, unit prices, deposit %, balance trigger (before ship / after inspection), and Incoterms.",
        ],
      },
      {
        heading: "Sample fees vs production deposit",
        body: [
          "Sample / development fees cover proto work and small-lot materials. They are not the same as the bulk deposit.",
          "At Leap Clothes, sample fees are credited when bulk for that single style reaches 150 pieces (orders can accumulate). A 50-piece pilot meets the custom MOQ floor but does not by itself unlock the sample-fee credit until cumulative bulk hits 150 for that style.",
        ],
      },
      {
        heading: "Balance payment and risk control",
        body: [
          "Balance is commonly due before shipment once inspection criteria are met. Align photos, measurement reports, or third-party inspection language before the deposit so “ready to ship” is not a surprise argument.",
          "Our sourcing desk aims to reply with pricing direction within 24 hours of a clear brief—use that window to clarify payment milestones in writing, not only on WhatsApp.",
        ],
      },
      {
        heading: "Buyer checklist before you wire",
        body: [
          "Confirm style, colorways, size breakdown, and PP approval status on the PI.",
          "Confirm sample-fee credit rules and whether they appear as a line on the balance invoice.",
          "Confirm lead time from deposit: bulk windows commonly start from about 4 weeks after approval, then add packing and freight.",
          "Start with /inquire or /resources/oem-brief if you need a clean commercial outline before the first transfer.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is 30/70 mandatory?",
        answer:
          "It is a common pattern, not a law. The split should match material risk and order size—always take the numbers from your signed PI.",
      },
      {
        question: "Do I pay a deposit before the first sample?",
        answer:
          "Sample fees are usually quoted separately for development. Bulk deposits normally follow PP approval when you commit to production.",
      },
      {
        question: "Can sample fees offset the deposit?",
        answer:
          "At Leap Clothes they credit against bulk once the style hits 150 cumulative bulk pcs—not automatically against every deposit. Put the credit line on the invoice language.",
      },
    ],
  },
  {
    slug: "how-to-write-down-jacket-baffle-map-for-oem",
    title: "How to Write a Down Jacket Baffle Map for Your Factory",
    excerpt:
      "A practical baffle / quilt map checklist so OEM partners can fill chambers correctly—channel width, zones, stitch notes, and fill grams.",
    answerLead:
      "A baffle map is the drawing that tells the factory where down goes and how chambers are built. At minimum it should show front/back (and sleeve/hood if needed) channel layout, construction type (sewn-through vs box), stitch or SPI notes, and target fill weight by zone. Without a map, “more loft” comments become guesswork and cold spots return in bulk.",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 8,
    tags: ["process", "sourcing"],
    coverImage: "/images/article-baffle-construction.jpg",
    coverAlt:
      "Navy quilted down panel with even channels beside tailor’s chalk",
    primaryKeyword: "baffle map tech pack down jacket",
    secondaryKeywords: [
      "quilt map OEM specification",
      "down jacket channel width tech pack",
      "how to specify baffle layout factory",
    ],
    relatedProductSlugs: [
      "reversible-mirror-shell",
      "oversized-tech-utility",
      "nordic-expedition-parka",
      "g540421150205825",
      "g540421150206902",
      "g540421138705825",
    ],
    sections: [
      {
        heading: "Minimum fields on the map",
        body: [
          "Views: front, back, and any complex panels (hood, sleeve, storm flap).",
          "Channel geometry: width / direction, where channels stop (armhole, zipper, pocket).",
          "Construction callout: sewn-through quilting vs box baffle (or hybrid zones).",
          "Fill callout: grams or % of total fill per zone, tied to your size ladder.",
        ],
      },
      {
        heading: "Notes that prevent bulk surprises",
        body: [
          "Stitch density / needle guidance for anti-leak expectations on fashion shells.",
          "Where logos or welded films interrupt chambers—factories need a fill detour, not a surprise hole.",
          "Reversible styles need balance notes so one face does not starve the other of loft.",
        ],
      },
      {
        heading: "How the map connects to sampling",
        body: [
          "Proto validates the map; PP locks it with bulk materials. Changing channel width after salesman samples can reset both loft and cost.",
          "Once the map and materials are clear, Leap Clothes sample development typically completes in about 2 weeks. Bulk windows commonly start from about 4 weeks after approval.",
        ],
      },
      {
        heading: "No CAD yet?",
        body: [
          "Mark channels on flat sketches or annotated photos and list zone priorities (for example “chest loft first”). We help turn that into a manufacturable baffle map with process standards before bulk.",
          "Pair the map with fill-weight-by-size notes and send via /inquire or /resources/oem-brief.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a photo of a competitor jacket enough?",
        answer:
          "It is a start for silhouette, not a baffle map. Factories still need channel logic and fill targets to reproduce loft consistently.",
      },
      {
        question: "Sewn-through or box baffle—where do I note it?",
        answer:
          "On the map per zone. Many fashion jackets mix sewn-through bodies with deeper channels or partial box areas; write the hybrid explicitly.",
      },
      {
        question: "Does the map affect MOQ?",
        answer:
          "Complex maps raise sewing minutes and QC time, which can influence unit price more than the 50-pcs custom floor. Keep the first capsule map sewable.",
      },
    ],
  },
  {
    slug: "aql-inspection-private-label-down-jackets",
    title: "AQL Inspection for Private-Label Down Jackets",
    excerpt:
      "What AQL 2.5 actually means before you release a down jacket lot—sampling, defect classes, and down-specific checks that a generic apparel AQL misses.",
    answerLead:
      "AQL is a sampling acceptance rule, not a promise that only 2.5% of jackets are defective and not the share of the order you inspect. For private-label downwear, brands commonly specify ANSI/ASQ Z1.4 (or ISO 2859-1) Level II with critical defects not allowed, major around 2.5, and minor around 4.0—then add down-specific majors such as fill-weight misses, leakage, and non-working closures. The reference is the approved PP or sealed sample plus the tech pack, not a salesman photo. This is a sourcing checklist, not a legal inspection contract.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    readingMinutes: 8,
    tags: ["process", "sourcing"],
    coverImage: "/images/capabilities-sample-room.jpg",
    coverAlt:
      "Woman checking a metallic down jacket on a rail in a sample room",
    primaryKeyword: "AQL inspection down jackets",
    secondaryKeywords: [
      "AQL 2.5 private label outerwear",
      "final inspection AQL down OEM",
      "critical major minor defects puffer",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "nordic-expedition-parka",
      "atelier-quilted-liner",
    ],
    sections: [
      {
        heading: "What AQL measures—and what it does not",
        body: [
          "Inspectors draw a sample size from the finished lot and count defects against an accept/reject number. Passing AQL means the sample stayed inside the agreed limit. It does not certify every carton, and 100% inspection is not automatically more reliable once fatigue sets in.",
          "Write the standard, inspection level, and AQL numbers on the PO before bulk starts. “We will do AQL” without those three lines is how shipment arguments start.",
        ],
      },
      {
        heading: "Down-jacket defect classes worth listing",
        body: [
          "Critical (typically zero): safety issues, needle fragments, claims that are factually wrong on a consumer-facing label.",
          "Major (often 2.5): broken or failing zippers, open seams, obvious leakage at stress points, fill weight outside the agreed tolerance, collapsed hero chambers, wrong size label, shade that fails the approved standard.",
          "Minor (often 4.0): loose thread ends, small untrimmed ends, cosmetic marks that do not affect sale or function—define the line so minors are not used to hide majors.",
        ],
      },
      {
        heading: "Reference, timing, and who pays",
        body: [
          "Compare the draw to the sealed PP / golden sample and the measurement chart, baffle map, and hangtag set. A salesman sample with substitute shell is the wrong benchmark.",
          "Book the window when the lot is packed but not yet shipped. Agree in writing who pays for a third-party inspector, a failed re-inspection, and rework. Leap Clothes inspects every piece before shipment; brand or third-party AQL is still useful when your retailer requires an independent report.",
        ],
      },
      {
        heading: "If the lot fails",
        body: [
          "Stop loading. Sort the defect type, rework or replace, then re-inspect the affected scope. Do not “average” a failed major into the next order’s goodwill.",
          "Custom programs start from 50 pcs, so a failed pilot hurts more than a failed 2,000-pc run. Put the AQL clause next to your 24-hour quote questions via /inquire or /resources/oem-brief—sample development is typically about 2 weeks, and bulk windows commonly start from about 4 weeks after approval, which is also when the inspection date should be penciled in.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does AQL 2.5 mean 2.5% defects are allowed?",
        answer:
          "No. 2.5 is the acceptance quality limit used to pick sample size and the maximum defect count in that sample. It is not a guaranteed defect rate for the whole shipment.",
      },
      {
        question: "If the factory checks every jacket, do I still need AQL?",
        answer:
          "Piece checks catch construction issues on the line. AQL is the statistical gate many retailers recognize for lot release. Use both when your buyer asks for an AQL report.",
      },
      {
        question: "Who schedules the inspector?",
        answer:
          "Name it on the PO: brand QC, factory QC, or a third party, plus who pays for a re-inspection after a fail. Leap Clothes can align the packed-lot window with your inspector.",
      },
    ],
  },
  {
    slug: "top-sample-vs-sealed-sample-down-jacket-oem",
    title: "TOP Sample vs Sealed Sample for Down Jacket OEM",
    excerpt:
      "How sealed (golden) samples differ from TOP pulls, what a down jacket seal must lock, and why TOP approval is not a substitute for AQL.",
    answerLead:
      "A sealed or golden sample is a controlled physical reference—usually the approved PP—kept so bulk can be compared to one identified garment. A TOP (top-of-production) sample is pulled from early bulk and checked against that reference and the tech pack. TOP proves the submitted unit matches the standard; it does not prove every carton will. A TOP is not a PP; agree the words in writing, because some mills use them loosely.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-29",
    readingMinutes: 7,
    tags: ["process", "sourcing"],
    coverImage: "/images/inquire-brief.jpg",
    coverAlt:
      "Puffer sketches with colorful quilted swatches, zippers, and thread",
    primaryKeyword: "TOP sample down jacket",
    secondaryKeywords: [
      "sealed sample vs PP sample apparel",
      "golden sample OEM outerwear",
      "red seal sample factory",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "neon-crop-bubble",
      "reversible-mirror-shell",
    ],
    sections: [
      {
        heading: "Three names, three jobs",
        body: [
          "Salesman sample: sell the look. It may use substitute shell or fill. See [salesman sample vs PP sample](/insights/salesman-sample-vs-pp-sample-down-jacket) for which one to approve before bulk.",
          "PP / pre-production: lock bulk materials, trims, labels, and construction. When you approve it and control custody, it becomes the sealed or golden reference.",
          "TOP: after cutting starts, pull early production and compare measurements, workmanship, branding, and packing to the sealed piece. Passing TOP is not permission to skip final inspection.",
        ],
      },
      {
        heading: "What a down-jacket seal must record",
        body: [
          "Style and sample ID, size, date, approver, tech-pack revision, shell and lining codes, down pathway, fill weight, baffle map revision, and open deviations.",
          "A hangtag that only says “golden” is not change control. If channel width, fill grams, or a trim changes, retire the old seal and issue a new ID.",
        ],
      },
      {
        heading: "TOP checklist for puffers",
        body: [
          "Measurements versus the chart, loft versus the sealed sample, leakage points, zipper function, label and hangtag text, and the polybag or carton note if packing is in scope.",
          "Colorways: seal or at least approve each bulk color when shade risk is high. One black PP does not seal a pastel story.",
        ],
      },
      {
        heading: "Where this sits on the Leap Clothes calendar",
        body: [
          "Sample development typically completes in about 2 weeks once materials and tech notes are clear. Use that window for PP, then seal it before the bulk deposit.",
          "Bulk windows commonly start from about 4 weeks after approval—book the TOP pull in the first days of the line, not the day before the vessel. Custom programs start from 50 pcs; sample fees credit when that style reaches 150 cumulative bulk pieces. Send the sample plan with /inquire or /resources/oem-brief.",
        ],
      },
    ],
    faqs: [
      {
        question: "If TOP passes, can we ship?",
        answer:
          "TOP clears the early-line unit against the seal. Lot release still needs the inspection you agreed—often an AQL draw on packed goods.",
      },
      {
        question: "Who keeps the sealed sample?",
        answer:
          "Write custody in the approval: one at the factory line, one with the brand or agent. Both should carry the same sample ID.",
      },
      {
        question: "Do I seal every color?",
        answer:
          "Seal the construction on the PP, and approve each colorway that can shift shade or hand. Fashion pastels and metallics usually need their own sign-off.",
      },
    ],
  },
  {
    slug: "rds-hangtag-requirements-private-label-down",
    title: "RDS Hangtag Requirements for Private-Label Down",
    excerpt:
      "What brands must hold before an RDS logo goes on a private-label down jacket—and why a factory scope certificate is not a hangtag license.",
    answerLead:
      "A factory RDS scope certificate and a transaction certificate show chain-of-custody for certified down. They do not, by themselves, authorize a consumer-facing RDS hangtag. Under Textile Exchange product-claim rules, the organization presented as the brand—including a retailer selling private label under its own name—generally must hold the right certification before making that claim, and only eligible parties may attach logo labels. Confirm the current claims and labeling guide with your certification body before artworks are printed. This is not legal advice.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    readingMinutes: 8,
    tags: ["certification", "sourcing"],
    coverImage: "/images/product-nordic-expedition-parka.jpg",
    coverAlt:
      "Premium down parka program where hangtag claims must match certified lots",
    primaryKeyword: "RDS hangtag requirements",
    secondaryKeywords: [
      "RDS logo hangtag private label",
      "Textile Exchange product claim hangtag",
      "brand certification RDS retailer",
    ],
    relatedProductSlugs: [
      "nordic-expedition-parka",
      "pastel-cloud-coat",
      "alpine-city-puffer",
    ],
    sections: [
      {
        heading: "SC, TC, and the hangtag do different jobs",
        body: [
          "A scope certificate (SC) lists what an organization is certified to process or sell. A transaction certificate (TC) traces a specific shipment of certified down.",
          "The hangtag is a consumer claim. It has to match the certified content, the brand’s eligibility, and the logo rules—not only the mill’s certificate on file.",
        ],
      },
      {
        heading: "Private label counts as the brand",
        body: [
          "If you sell under your own name, your retailer or DTC label is the brand for claim purposes—even when a China OEM cuts and sews the jacket.",
          "Reselling another certified brand’s finished product is a different case from sewing your logo onto a factory program. Do not copy a supplier’s RDS logo onto your hangtag because their SC looks current.",
        ],
      },
      {
        heading: "Artwork checklist before you print",
        body: [
          "Confirm logo version, required license or certification identifiers, on-product wording, and whether the claim is “contains RDS down” versus a broader product claim.",
          "Match the percentage and species language to the TC and spec. “100% RDS goose” fails if the fill is a duck blend or only part of the down is certified.",
          "Agree who is allowed to attach the tag. Shipping tags from an uncertified printer and asking the factory to “just add them” is a common break in the chain.",
        ],
      },
      {
        heading: "What an OEM can and cannot do",
        body: [
          "Leap Clothes can align RDS-ready lot pathways, keep sample and bulk material stories consistent, and coordinate care labels with your approved artwork. We cannot grant your brand an RDS claim.",
          "Start the claim path during quoting—not after bulk is packed. Sample development is typically about 2 weeks; bulk commonly starts from about 4 weeks after approval. Ask for a feasibility note within 24 hours via /inquire, and read [RDS Scope vs Transaction Certificate](/insights/rds-scope-certificate-vs-transaction-certificate) before you brief hangtag art.",
        ],
      },
    ],
    faqs: [
      {
        question: "Our factory is RDS certified. Can we hang the logo?",
        answer:
          "Only if your brand is eligible under the current claims rules and the lot’s documents match the artwork. The factory SC is an input, not the hangtag license.",
      },
      {
        question: "Where does the TC percentage go?",
        answer:
          "Use it to check that hangtag wording matches certified content. Do not invent a round number that the TC does not support.",
      },
      {
        question: "Can we ship with no RDS claim?",
        answer:
          "Yes. Many programs ship honest down content and fill-power labels without an RDS logo. Dropping the claim is cleaner than printing a logo you cannot support.",
      },
    ],
  },
  {
    slug: "recycled-nylon-grs-down-jacket-oem",
    title: "Recycled Nylon (GRS) Shells for Down Jacket OEM",
    excerpt:
      "How to spec GRS recycled nylon for a down jacket without confusing certification with down-proof performance or a hangtag you cannot support.",
    answerLead:
      "GRS (Global Recycled Standard) tracks recycled content and chain of custody. It does not prove a shell is down-proof, water-repellent, or free of other restricted substances. For a private-label puffer, specify the fabric code, recycled content claim, down-proof construction, and whether a GRS hangtag is actually allowed for your brand. Recycled nylon can support a lower-impact shell story—only when the documents and the cloth match. This is sourcing guidance, not a certification ruling.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    readingMinutes: 8,
    tags: ["materials", "certification"],
    coverImage: "/images/product-featherlight-packable.jpg",
    coverAlt:
      "Packable down jacket shell suited to recycled nylon programs",
    primaryKeyword: "recycled nylon down jacket OEM",
    secondaryKeywords: [
      "GRS recycled nylon puffer manufacturer",
      "GRS hangtag down jacket",
      "recycled shell down-proof fabric",
    ],
    relatedProductSlugs: [
      "featherlight-packable-jacket",
      "reversible-mirror-shell",
      "oversized-tech-utility",
    ],
    sections: [
      {
        heading: "Separate the claim from the cloth",
        body: [
          "Ask for the mill’s GRS scope, the fabric composition, and the finished-fabric code you will actually cut—not a generic “eco nylon” line on a website.",
          "Down-proofing still depends on yarn density, calendering or coating, and stitch plan. A recycled shell that looks right can leak if it was never specified as down-proof.",
        ],
      },
      {
        heading: "What to put in the tech pack",
        body: [
          "Fiber content (for example recycled nylon percentage), fabric weight or denier, finish (including DWR chemistry if you also have a PFAS policy), and color standards.",
          "If linings, pockets, or trims stay virgin nylon, say so. A jacket-level “100% recycled” line is false when only the face is recycled.",
          "Note dye-lot risk. Recycled nylons can shift more between lots; pastel and metallic programs need a shade approval per colorway.",
        ],
      },
      {
        heading: "Hangtags and MOQ reality",
        body: [
          "A GRS product claim follows the same logic as other content claims: the organization making the consumer claim needs to be eligible, and labels should be applied inside the certified chain. Do not print a GRS logo because the mill sent a PDF.",
          "Stock recycled shells can fit a 50-pc custom floor when a running quality is available. Custom colors and coatings can raise the practical pilot above that floor. Sample development is typically about 2 weeks once the fabric is identified; bulk commonly starts from about 4 weeks after approval.",
        ],
      },
      {
        heading: "How to brief Leap Clothes",
        body: [
          "Send target claim language, preferred denier, and whether GRS documentation is mandatory or only preferred. We match shell options and flag when a recycled quality will fight leakage or lead time.",
          "Pricing direction is aimed within 24 hours of a clear brief. Start at /inquire or /resources/oem-brief, and pair this note with your anti-leak and DWR requirements.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does GRS mean the down is recycled too?",
        answer:
          "No. GRS on the shell is about the textile content in scope. Down certification is a separate pathway, such as RDS, if you claim it.",
      },
      {
        question: "Will recycled nylon raise MOQ?",
        answer:
          "The company custom floor is still 50 pcs. A made-to-order recycled color or coating can quote a higher pilot when the mill’s minimum drives it.",
      },
      {
        question: "Can the lining stay conventional?",
        answer:
          "Yes, if the claim text matches. Say “recycled nylon shell” instead of implying the whole garment is recycled.",
      },
    ],
  },
  {
    slug: "pfas-free-c0-dwr-down-jacket-oem",
    title: "PFAS-Free and C0 DWR Specs for Export Down Jackets",
    excerpt:
      "How to write a fluorine-free DWR requirement for down jackets so “C0” is not mistaken for a whole-garment PFAS-free claim.",
    answerLead:
      "C0 or fluorine-free DWR describes a finish route on a fabric. It is not a laboratory result for the finished jacket, and it is not the same as a waterproof rating. If your retailer or market restricts PFAS, write the scope (face finish only versus full bill of materials), the evidence you will accept, and the spray or durability tests separately. A good first spec prevents a hangtag that over-claims. This is not regulatory advice—confirm limits with your compliance team.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    readingMinutes: 8,
    tags: ["materials", "sourcing"],
    coverImage: "/images/capabilities-workshop.jpg",
    coverAlt:
      "Workshop table where shell finishes and down jacket components are specified",
    primaryKeyword: "PFAS free DWR down jacket",
    secondaryKeywords: [
      "C0 DWR OEM outerwear",
      "fluorine-free DWR puffer",
      "PFAS ban export apparel sourcing",
    ],
    relatedProductSlugs: [
      "nordic-expedition-parka",
      "alpine-city-puffer",
      "oversized-tech-utility",
    ],
    sections: [
      {
        heading: "Write the claim scope in one sentence",
        body: [
          "Safer buyer language: “Face fabric finish declared with no intentionally added PFAS, fabric code X, color Y.” Weaker language: “This jacket is PFAS-free.”",
          "Membranes, seam tape, zipper coatings, prints, and adhesives can sit outside a DWR sentence. List them if the market claim covers the whole garment.",
        ],
      },
      {
        heading: "Keep performance tests separate",
        body: [
          "Ask for the DWR test you actually sell—initial spray rating and after an agreed number of washes—using the care method on the label.",
          "A strong spray score does not prove PFAS absence. A PFAS statement does not prove the shell still beads after washing. Down loses loft when the face wets out, so both lines belong in the tech pack.",
        ],
      },
      {
        heading: "Sample versus bulk",
        body: [
          "Lock the finish name and fabric code on the PP. A later mill substitution, new color, or new coating should trigger a fresh declaration before bulk.",
          "Leap Clothes will not treat a supplier slogan as your product claim. Send the market list and the sentence you want on the hangtag; we reply with feasibility and pricing direction within 24 hours when the brief is clear.",
        ],
      },
      {
        heading: "Calendar and cost",
        body: [
          "Compliant finishes can add lab time. Sample development is typically about 2 weeks once materials are identified; testing can sit beside that, not instead of a ship date you already promised.",
          "Bulk windows commonly start from about 4 weeks after approval. Custom programs start from 50 pcs, but a tested finish bought only for one color can price like a larger dye lot. Use /inquire or /resources/oem-brief before artwork says “PFAS-free.”",
        ],
      },
    ],
    faqs: [
      {
        question: "Is “eco DWR” enough to specify?",
        answer:
          "No. Ask which finish chemistry, on which fabric code, and what document the mill will sign for that lot.",
      },
      {
        question: "Does a new color need a new statement?",
        answer:
          "Yes when dye, finish, or coating changes. Approve the statement against the bulk quality, not only the first lab dip.",
      },
      {
        question: "Can we claim the shell only?",
        answer:
          "Yes if the hangtag and product page use that narrower sentence and you do not imply zippers, membranes, and prints were included.",
      },
    ],
  },
  {
    slug: "down-jacket-export-hs-code-declaration-elements",
    title: "Down Jacket HS Codes for China Export Declarations",
    excerpt:
      "What private-label brands should prepare before exporting down jackets from China: HS code basics, shell and fill declaration, and brand details.",
    answerLead:
      "China export classification for down jackets follows weave, gender presentation, and shell material—not the marketing name “puffer.” Non-knit chemical-fiber down jackets are commonly declared under national lines such as 6201.4010.00 (men’s) or 6202.4010.00 (women’s); cotton shells and knit shells use different lines. The declaration still needs weave, garment type, gender category, shell composition, fill composition, brand, and style number. Confirm the live code with your customs broker before you file. This article is a preparation checklist, not a binding classification.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    readingMinutes: 8,
    tags: ["sourcing"],
    coverImage: "/images/product-alpine-city-puffer.jpg",
    coverAlt:
      "City down puffer ready for export packing and customs documentation",
    primaryKeyword: "down jacket HS code export China",
    secondaryKeywords: [
      "customs declaration down jacket private label",
      "6201 6202 down jacket HS",
      "export packing list down outerwear",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "nordic-expedition-parka",
      "pastel-cloud-coat",
    ],
    sections: [
      {
        heading: "Classify from construction, not from the lookbook",
        body: [
          "Start with knit versus woven. Most nylon puffers are woven and sit in Chapter 62. Knit down shells follow Chapter 61 and do not use the same national down-jacket lines.",
          "Then gender presentation and shell fiber. Chemical-fiber women’s and men’s down jackets are not interchangeable codes. Unisex styles that cannot be distinguished are often treated as women’s for classification—ask your broker rather than guessing from a size chart labeled unisex.",
          "A down-filled vest or gilet is still commonly classified with down outerwear when it is outer insulation, not as a fashion waistcoat. A retail “ski jacket” is not automatically a ski-suit code unless it is the set the tariff describes.",
        ],
      },
      {
        heading: "Declaration elements to have ready",
        body: [
          "Weave method, garment type, gender category, shell fiber content, and fill content (down species and down/feather ratio, not only “down”).",
          "Brand name as it appears on the goods, and the style or article number. Private label still has a brand—your label is the brand on the form.",
          "Quantities in pieces and kilograms, because those legal units show up on these lines. Match them to the packing list.",
        ],
      },
      {
        heading: "Documents that must agree",
        body: [
          "Invoice, packing list, and contract descriptions should use the same fiber and fill story as the tech pack and care label. A hangtag that says 90/10 goose while the invoice says duck fill is an avoidable hold.",
          "Carton marks, net weight, and size ratios belong in the same pack you already use for export shipping. Classification does not replace packing discipline.",
        ],
      },
      {
        heading: "Who files, and when to ask the factory",
        body: [
          "The China shipper or its broker files the export declaration. Brands still owe accurate brand, composition, and style data. Send that with the PO, not the day the truck leaves.",
          "Leap Clothes supports export carton labeling and packing lists on production programs. Custom orders start from 50 pcs; bulk windows commonly start from about 4 weeks after approval, then freight. Sample pieces shipped alone still need a truthful description. Ask for a documentation checklist within 24 hours via /inquire or /resources/oem-brief.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is 6201.4010.00 always the men’s puffer code?",
        answer:
          "It is the common national line for men’s chemical-fiber woven down jackets. Cotton, knit, or women’s styles differ. Your broker confirms the code for the actual garment.",
      },
      {
        question: "How do blends get declared?",
        answer:
          "State the shell composition by the rule your broker applies, and always state the fill separately. “Nylon jacket” with no fill line is incomplete for a down garment.",
      },
      {
        question: "Do samples use the same elements?",
        answer:
          "Yes for description accuracy. The trade mode and value can differ for samples or no-commercial shipments—do not copy a bulk commercial code blindly onto a courier sample.",
      },
    ],
  },
  {
    slug: "fob-vs-ddp-down-jacket-landed-cost-guide",
    title: "FOB vs DDP for Down Jackets: Landed Cost Guide",
    excerpt:
      "Compare FOB, DDP, and DAP quotes for custom down jackets from China—who pays freight, customs, and tariffs, and how to compare landed cost per piece.",
    answerLead:
      "Under FOB, your brand pays ocean or air freight, customs clearance, and import duties after goods leave China. Under DDP, the supplier or its logistics partner covers freight, clearance, and duties to your door for one landed price. Always compare both quotes line by line—including current HTS duties and any applicable Section 301 tariffs—before placing a bulk PO.",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    readingMinutes: 8,
    tags: ["sourcing"],
    coverImage: "/images/article-down-jacket-cost-drivers.jpg",
    coverAlt: "Down jacket costing sheets, fabric swatches, and trim samples prepared for FOB vs DDP comparison",
    primaryKeyword: "FOB vs DDP down jacket",
    secondaryKeywords: [
      "down jacket landed cost China",
      "FOB vs DDP outerwear manufacturing",
      "US Section 301 down jacket tariff",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "nordic-expedition-parka",
      "featherlight-packable-jacket",
    ],
    sections: [
      {
        heading: "FOB vs DDP vs DAP: who owns each step",
        body: [
          "Incoterms decide who pays each cost and who acts as importer of record. For emerging apparel brands ordering 50–300 pcs from China, DDP is often simpler for first pilots because there are fewer handoffs. As volume scales, FOB gives tighter visibility into actual freight and duty rates.",
          "Because the US $800 de minimis exemption remains suspended and Section 301 duties apply on China-origin apparel on top of regular HTS rates (confirm exact live rates with a licensed customs broker before entry), never compare a 2026/2027 landed budget against outdated 2025 duty estimates.",
        ],
        table: {
          caption: "Incoterms comparison for custom down jacket imports",
          headers: ["Term", "Freight & insurance", "Import clearance & duty", "Best fit for brands"],
          rows: [
            [
              "FOB (China port)",
              "Buyer pays after port loading",
              "Buyer clears & pays duty as importer of record",
              "Established brands with their own freight forwarder & broker",
            ],
            [
              "DAP (formerly DDU)",
              "Supplier ships to destination",
              "Buyer pays duty & local brokerage at arrival",
              "Brands wanting factory shipping control but direct duty billing",
            ],
            [
              "DDP (Delivered Duty Paid)",
              "Supplier covers to your door",
              "Supplier/agent clears & includes estimated duty",
              "First pilot runs (50–150 pcs) seeking predictable landed cost",
            ],
          ],
        },
      },
      {
        heading: "How to compare an FOB quote against a DDP quote",
        body: [
          "Do not pick the lower headline number without normalizing both quotes to your warehouse door. A sharp FOB price excludes bulky down-jacket carton volume (cubic meters drive air and ocean freight), brokerage, and import tariffs.",
          "Pair your landed-cost math with our [China export HS code checklist](/insights/down-jacket-export-hs-code-declaration-elements) and [export packing guide](/insights/packing-and-shipping-down-jackets-for-export) so carton dimensions and fiber declarations match before shipment.",
        ],
        table: {
          caption: "6-line landed cost normalization worksheet (per piece)",
          headers: ["Cost layer", "Under FOB", "Under DDP"],
          rows: [
            ["1. Ex-factory / garment price", "Included in quote", "Included in quote"],
            ["2. Main freight (sea / air) & insurance", "Add forwarder quote", "Included in quote"],
            ["3. Regular HTS import duty", "Add broker rate on customs value", "Included in quote"],
            ["4. Section 301 / additional origin tariffs", "Add current applicable rate", "Included in quote"],
            ["5. Customs brokerage & port/handling fees", "Add fee ÷ order pcs", "Included in quote"],
            ["6. Inland trucking to warehouse", "Add local carrier quote", "Included in quote"],
          ],
        },
      },
      {
        heading: "What to confirm before choosing DDP on a down program",
        body: [
          "Ask who is listed as importer of record, what HS/HTS code is used for your shell fiber and fill, and whether entry records can be shared for your compliance archive.",
          "At Leap Clothes, custom down jacket programs start from 50 pcs with samples in ~2 weeks and bulk commonly from ~4 weeks after approval. We support both FOB and DDP quoting pathways—share your destination country, target quantity, and delivery window on [Inquire](/inquire) for a quote reply within 24 hours.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Leap Clothes support both FOB and DDP quotes?",
        answer:
          "Yes. We can quote FOB for brands with their own forwarder, or provide DDP landed-cost direction for pilot and bulk shipments to major markets. Share your destination postcode and target quantity when requesting a quote.",
      },
      {
        question: "Why is shipping bulky down jackets sometimes priced by volume?",
        answer:
          "Lofted down takes space, so carriers charge volumetric weight when cartons are light relative to size. Proper export compression and carton ratios lower freight per piece without damaging loft recovery.",
      },
      {
        question: "Are quoted duty rates legally binding?",
        answer:
          "No. Tariff rates change and depend on the exact garment construction and 10-digit HTS line. Always confirm final import duties with a licensed customs broker in your destination market.",
      },
    ],
  },
  {
    slug: "down-jacket-factory-vs-trading-company-china",
    title: "Down Jacket Factory vs Trading Company: How to Verify",
    excerpt:
      "An 8-point checklist to tell whether a China down jacket supplier is a direct factory or a trading company—and when each setup works best for your brand.",
    answerLead:
      "A direct factory controls pattern making, down filling, inline QC, and line scheduling directly; a trading company coordinates multiple factories and adds margin for sourcing management. Verify any supplier with an 8-point check covering sample room ownership, quote breakdowns, lot-level down documentation, and inline inspection access before paying a deposit.",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    readingMinutes: 7,
    tags: ["sourcing"],
    coverImage: "/images/article-manufacturer-selection.jpg",
    coverAlt: "Production floor review and jacket quality inspection used to verify down outerwear manufacturers",
    primaryKeyword: "down jacket factory vs trading company",
    secondaryKeywords: [
      "verify China down jacket manufacturer",
      "direct factory vs sourcing agent outerwear",
      "Dongguan Humen down jacket OEM",
    ],
    relatedProductSlugs: [
      "alpine-city-puffer",
      "neon-crop-bubble",
      "oversized-tech-utility",
    ],
    sections: [
      {
        heading: "Why the distinction matters for down jackets",
        body: [
          "Down outerwear is less forgiving than cut-and-sew tees or hoodies. Anti-leak stitching, needle size, baffle weight tolerances, and down-bag cleanliness all break down when instructions pass through too many middle layers.",
          "That said, not every middle layer is bad: a supply-chain desk anchored inside a production hub like Humen, Dongguan can offer faster fabric/trim sourcing and low-MOQ flexibility across fashion silhouettes than a rigid mega-factory demanding 1,000 pcs per colorway.",
        ],
      },
      {
        heading: "8-point verification checklist before paying a sample fee",
        body: [
          "Use the table below during your first video call or email review. Clear, specific answers in writing matter more than polished brochures.",
        ],
        table: {
          caption: "8 checks to verify a down jacket OEM supplier",
          headers: ["Check", "Direct / strong supply-chain partner", "Red flag"],
          rows: [
            [
              "1. Sample room & technicians",
              "Shows in-house pattern makers, baffle specs, and sample revision logs",
              "Cannot explain seam allowance or needle size for anti-leak stitching",
            ],
            [
              "2. Down lot documentation",
              "Shares species, down %, FP, cleanliness metrics, and RDS pathway",
              "Only says “good duck down” or “AAA goose down” with no numbers",
            ],
            [
              "3. Quote transparency",
              "Breaks out shell, lining, down fill weight, trims, sewing, and packing",
              "Gives one flat number without specifying fill weight per size",
            ],
            [
              "4. MOQ & colorway logic",
              "Explains why MOQ is 50 pcs (stock shell) vs higher (custom dye lot)",
              "Promises zero minimums on custom Pantone dye without explanation",
            ],
            [
              "5. Sample fee policy",
              "Clear written threshold (e.g., credited at 150 bulk pcs/style)",
              "Vague promises to “discuss refund later”",
            ],
            [
              "6. Production video / audit",
              "Live video walk of filling, sewing, and packing on request",
              "Stock photos only; refuses live line or QC footage",
            ],
            [
              "7. Inline & pre-ship QC",
              "Piece-by-piece check criteria, AQL standard, and measurement sheet",
              "Checks only random finished cartons the day before shipping",
            ],
            [
              "8. Legal entity & address",
              "Matches business license, invoice entity, and bank beneficiary",
              "Unrelated personal accounts or mismatched company names",
            ],
          ],
        },
      },
      {
        heading: "How to brief a supplier for a fast, comparable quote",
        body: [
          "Whether you are evaluating two factories or three, send the exact same brief—target market, silhouette reference, fill preference, MOQ, and timing—so quotes are comparable. Pair this checklist with our [OEM selection criteria](/insights/custom-down-jacket-manufacturer-selection-criteria) and [WhatsApp/email brief guide](/insights/how-to-brief-a-china-down-oem-with-whatsapp).",
          "Leap Clothes (立品服饰) is the export brand of Dongguan Jianmai Supply Chain Co., Ltd. in Humen, Dongguan—combining 10+ years in down production, 50+ brand partners, a 10+ designer team, free fabric/trim matching, piece-by-piece QC, MOQ from 50 pcs, and 24-hour quote replies. Start with our [low-MOQ OEM program](/oem/low-moq-down-jacket) or [request a quote](/inquire).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is working with a direct factory always cheaper than a supply-chain partner?",
        answer:
          "Not on small runs. Large direct factories often require 500–1,000+ pcs per style and charge separately for fabric/trim development. A specialized down supply-chain partner can match lower MOQs (from 50 pcs), faster sampling (~2 weeks), and bundled fabric/trim sourcing.",
      },
      {
        question: "What legal details should match before I wire a deposit?",
        answer:
          "The supplier’s legal company name on the proforma invoice, contract, business license, and bank account should match. Confirm payment milestones and sample approval rules in writing first.",
      },
      {
        question: "Can I request a live sample-room or QC review before bulk shipping?",
        answer:
          "Yes. Reputable down suppliers share photo/video checkpoints during PP sampling, bulk sewing, loft/measurement inspection, and export packing.",
      },
    ],
  },
  {
    slug: "oversized-puffer-vest-oem-specs-for-brands",
    title: "Oversized Puffer Vest OEM Specs for Brands",
    excerpt:
      "How to spec an oversized down puffer vest for OEM production: fill weight per size, drop-shoulder armholes, stand collar loft, and snap-plus-zip closures.",
    answerLead:
      "To build an oversized puffer vest that layers cleanly without gaping, specify drop-shoulder armhole ease, torso-only fill weight (typically 110–160g for Size M in 620–700 FP duck down), dedicated stand-collar fill, and dual snap-plus-zip closures. Leap Clothes supports custom down vest pilots from 50 pcs with samples in ~2 weeks.",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readingMinutes: 7,
    tags: ["process", "sourcing"],
    coverImage: "/images/catalog/round-neck-quilted-down-vest.jpg",
    coverAlt:
      "Four real round-neck grid-quilted down vests with bound edges and full front zips in navy, white, cool grey, and cream",
    primaryKeyword: "oversized puffer vest OEM",
    secondaryKeywords: [
      "custom down vest specs",
      "private label puffer vest manufacturer",
      "down vest fill weight by size",
    ],
    relatedProductSlugs: [
      "atelier-quilted-liner",
      "oversized-tech-utility",
      "featherlight-packable-jacket",
      "alpine-city-puffer",
    ],
    sections: [
      {
        heading: "Why vests need a different block than a sleeveless jacket",
        body: [
          "Cutting the sleeves off a standard jacket block produces a vest that binds across the chest over chunky hoodies or flares away from the body at the underarm. A dedicated oversized vest block grades armhole depth, shoulder drop, and chest sweep together so layering stays effortless across sizes.",
          "Hem shaping matters just as much. Adding an internal shock-cord drawcord with recessed cord locks keeps the boxy silhouette crisp without trapping cold wind underneath. Explore our [custom down vest OEM program](/oem/custom-down-vest-manufacturer) for pilot-ready oversized and lightweight vest blocks.",
        ],
      },
      {
        heading: "Fill weight, baffle spacing, and collar structure",
        body: [
          "Because a vest omits sleeves, torso fill weight is lower than an equivalent jacket—yet front and back body chambers still need even distribution so the garment looks pillowy without slumping below the chest seam. Pair your target grams with our [fill weight by size guide](/insights/down-jacket-fill-weight-by-size-for-brands) and [baffle map guide](/insights/how-to-write-down-jacket-baffle-map-for-oem) before approving a proto sample.",
          "Keep the stand collar filled slightly firmer than the lower hem baffles. Underfilled collars crease forward during shipping and lose the crisp upright frame buyers expect in hero photos.",
        ],
        table: {
          caption: "Oversized down vest OEM spec targets (reference Size M)",
          headers: ["Spec area", "Recommended target", "Common factory mistake"],
          rows: [
            [
              "Torso fill weight",
              "110–160g duck down, 620–700 FP (80/20 or 90/10)",
              "Copying jacket grams or underfilling upper-chest chambers",
            ],
            [
              "Stand collar height & fill",
              "8–10 cm finished height, dedicated collar fill zone",
              "Sharing body baffle weight so the collar collapses flat",
            ],
            [
              "Armhole drop & binding",
              "Generous drop-shoulder curve with soft elastic fold-over binding",
              "Stiff flat binding that puckers or cuts into hoodies",
            ],
            [
              "Center-front closure",
              "Full #5 or #8 zipper under storm flap with hidden snaps",
              "Snaps misaligned with baffle seams, causing wavy plackets",
            ],
            [
              "Pockets",
              "Deep side hand-warmer pockets (phone/keys) with brushed lining",
              "Shallow unanchored pocket bags that swing inside the shell",
            ],
            [
              "Shell fabric",
              "Downproof 20D–40D matte nylon/poly with C0 DWR finish",
              "Using non-downproof fashion twill without a down bag",
            ],
          ],
        },
      },
      {
        heading: "Closures, wash care, and low-MOQ piloting",
        body: [
          "Marketplace and DTC buyers judge oversized vests heavily on zipper smoothness, deep pocket security, and wash recovery. Document a cold gentle wash and low-heat tumble loft-recovery check at PP stage using our [washing and loft recovery guide](/insights/washing-clumping-and-loft-recovery-for-downwear) so repeat washing does not leave clumps in the wide horizontal chambers.",
          "At Leap Clothes, custom down vest programs start from 50 pcs with samples in ~2 weeks and bulk commonly from ~4 weeks after approval. Sample fees are credited once cumulative bulk for that style reaches 150 pcs. Send your reference photos or tech pack on [Inquire](/inquire) for quote direction within 24 hours.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much less down fill does a puffer vest use than a full jacket?",
        answer:
          "Typically 30–40% less down than a matching jacket silhouette because sleeves are omitted. A Size M oversized boxy vest commonly runs 110–160g of 620–700 FP duck down, while packable liner vests sit around 45–75g.",
      },
      {
        question: "How can I launch multiple vest colorways on a low MOQ?",
        answer:
          "Start with stock matte nylon or polyester shell colors so each colorway stays close to the 50-piece custom floor, then reorder winning shades. Cumulative orders for the same style count toward the 150-piece sample fee refund threshold.",
      },
      {
        question: "How do factories stop oversized vest armholes from gaping?",
        answer:
          "By combining a lowered drop-shoulder curve with calibrated elastic binding tension and a slightly curved side-seam dart at the underarm—tested over a midweight hoodie during proto fitting.",
      },
    ],
  },
  {
    slug: "funnel-neck-puffer-jacket-trend-oem-guide",
    title: "Funnel-Neck Puffer Jackets: OEM Design & Spec Guide",
    excerpt:
      "Spec funnel-neck and high-collar down puffers for 2026–2027 collections: collar stand geometry, windproof plackets, earth-tone dye lots, and boxy cuts.",
    answerLead:
      "Funnel-neck puffers lead 2026–2027 urban drops because a structured high collar blocks wind and frames the face without hood bulk. During proto sampling, lock collar stand height (10–13 cm), dedicated collar fill density, chin-guard lining, boxy hem proportion, and matte earth-tone shell dye lots before approving bulk cutting.",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readingMinutes: 7,
    tags: ["process", "materials", "sourcing"],
    coverImage: "/images/catalog/funnel-neck-cinched-puffer.jpg",
    coverAlt:
      "Five real funnel-neck grid-quilted down puffer jackets with waist shaping in black, cream ivory, chartreuse lime, terracotta rust, and sky blue",
    primaryKeyword: "funnel neck puffer jacket manufacturer",
    secondaryKeywords: [
      "high collar down puffer OEM",
      "earth tone down jacket fabric",
      "boxy funnel neck puffer specs",
    ],
    relatedProductSlugs: [
      "g540421122605902",
      "g540421138705825",
      "olive-rib-crop-puffer",
      "camel-wrap-down-jacket",
    ],
    sections: [
      {
        heading: "Why funnel-neck and hoodless puffers are leading 2026–2027 drops",
        body: [
          "Across contemporary streetwear, womenswear, and urban commuter lines, hoodless funnel-neck puffers solve a styling conflict: buyers want real neck warmth against wind without the heavy rear drape of a detachable winter hood. A slightly cropped, boxy torso keeps proportions clean over wide trousers and layered knits.",
          "Matte earth tones—espresso, olive, camel, warm taupe, and charcoal—dominate reorder curves compared to glossy neon-only drops. Pair this collar silhouette with our [fashion puffer OEM program](/oem/fashion-puffer-manufacturer) and [cropped bubble specs](/insights/cropped-bubble-down-jacket-trend-for-dtc-brands) when mapping a full winter capsule.",
        ],
      },
      {
        heading: "Engineering a funnel collar that stays upright",
        body: [
          "A funnel neck reads luxury only when it holds its vertical curve unzipped and zipped. Draft a shaped two-piece collar stand (typically 10–13 cm high) rather than a flat rectangle, increase fill density slightly in the collar chamber, and add a soft brushed tricot chin guard plus zipper garage at the top edge.",
          "Do not overlook transit. Over-compressed export cartons can fold tall collars permanently along the seam line—set folding rules in your carton pack-out using our [export packing guide](/insights/packing-and-shipping-down-jackets-for-export) so garments loft back cleanly on arrival.",
        ],
        table: {
          caption: "Funnel-neck puffer engineering & shell spec checklist",
          headers: ["Component", "Recommended OEM spec", "Why it matters"],
          rows: [
            [
              "Collar stand geometry",
              "10–13 cm height, curved two-piece pattern",
              "Frames the jawline and resists collapsing outward",
            ],
            [
              "Collar fill density",
              "Slightly firmer grams/cm² than body baffles",
              "Keeps the neckline lofted both zipped and open",
            ],
            [
              "Top placket & chin guard",
              "Zipper garage + brushed tricot inner facing",
              "Prevents zipper teeth from pinching skin or makeup transfer",
            ],
            [
              "Hem & cuff seal",
              "Internal shock-cord hem + concealed rib or elastic cuff",
              "Blocks updrafts while keeping a clean minimalist exterior",
            ],
            [
              "Shell & finish",
              "Matte 20D–40D recycled or nylon shell with C0 DWR",
              "Holds earth-tone depth without plastic sheen",
            ],
          ],
        },
      },
      {
        heading: "Earth-tone shell lots, C0 DWR, and pilot MOQ strategy",
        body: [
          "Match down color to shell opacity: dark charcoal, espresso, and deep olive shells pair cost-effectively with grey duck down, while camel, stone, cream, and ivory shades require white duck or white goose down to prevent dark-cluster shadowing. If your market asks for eco treatments, lock [PFAS-free C0 DWR specs](/insights/pfas-free-c0-dwr-down-jacket-oem) before fabric booking.",
          "Using stock earth-tone shell cards lets brands launch funnel-neck jackets—and matching layering pieces via our [custom down vest OEM program](/oem/custom-down-vest-manufacturer)—starting from 50 pcs, with ~2-week samples and bulk from ~4 weeks. Request shell swatch direction and a quote reply within 24 hours on [Inquire](/inquire).",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the ideal collar height for a fashion funnel-neck puffer?",
        answer:
          "Most contemporary funnel-neck puffers sit between 10 and 13 cm at center back and taper slightly at center front so the collar shields wind without obstructing peripheral vision or chin movement.",
      },
      {
        question: "Can I use grey duck down inside earth-tone shells?",
        answer:
          "Yes for dark opaque shades like espresso, charcoal, and deep olive. For lighter earth tones—camel, sand, cream, or pale taupe—specify white duck or white goose down so grey clusters never show through the shell.",
      },
      {
        question: "Can we hide a packable hood inside a funnel-neck collar?",
        answer:
          "Yes. An ultralight uninsulated hood can stow behind an invisible collar zip, though adding it changes collar thickness and requires testing seam bulk during proto sampling.",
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

export function getArticlesBySeries(series: ArticleSeries) {
  return articles.filter((article) => article.series === series);
}
