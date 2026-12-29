import { lookbookProducts } from "@/content/catalog-lookbook";

/** "custom" marks styles whose down species is chosen at sampling. */
export type FillType = "duck" | "goose" | "hybrid" | "custom";

export type Product = {
  slug: string;
  /** Factory style number, shown for inquiry reference. */
  styleCode?: string;
  name: string;
  shortName: string;
  fill: FillType;
  summary: string;
  description: string;
  fillPower: string;
  shell: string;
  moq: string;
  leadTime: string;
  certifications: string[];
  useCases: string[];
  highlights: string[];
  relatedArticleSlugs: string[];
  primaryKeyword: string;
  image: string;
  /** Describes what the photo shows, not the product name. */
  imageAlt: string;
};

export const products: Product[] = [
  {
    slug: "neon-crop-bubble",
    name: "Neon Crop Bubble — Colorblock Down Jacket",
    shortName: "Neon Crop Bubble",
    fill: "duck",
    summary:
      "Cropped Y2K bubble puffer with coral–mint colorblock energy for DTC drops that need scroll-stopping shape, not another black parka.",
    description:
      "Built for labels chasing micro-trend velocity: short cropped length, exaggerated loft, and high-chroma panels that photograph hard on mobile. We engineer baffle maps so the bubble silhouette stays round after packing and washing, with optional matte/shine shell mixes per colorway. Ideal for women’s and unisex Gen-Z capsules where silhouette is the hero SKU.",
    fillPower: "650–700 FP duck down",
    shell: "High-chroma nylon with optional gloss face",
    moq: "200 pcs / colorway (pilot from 120)",
    leadTime: "Samples 10–16 days · Bulk 40–55 days",
    certifications: ["RDS-ready fill sourcing", "OEKO-TEX fabric options"],
    useCases: ["Y2K / street capsules", "Influencer drops", "Festival winter merch"],
    highlights: [
      "Cropped bubble block with stable loft",
      "Colorblock panel kits ready for brand palettes",
      "Mobile-first proportions for social commerce",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "private-label-down-outerwear-moq-guide",
      "womens-vs-unisex-down-block-grading-oem",
      "top-sample-vs-sealed-sample-down-jacket-oem",
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
    ],
    primaryKeyword: "cropped bubble down jacket OEM",
    image: "/images/product-neon-crop-bubble.jpg",
    imageAlt:
      "Woman wearing a glossy coral and mint colorblock cropped down jacket with a stand collar",
  },
  {
    slug: "reversible-mirror-shell",
    name: "Reversible Mirror Shell — Goose Down Jacket",
    shortName: "Reversible Mirror Shell",
    fill: "goose",
    summary:
      "Two jackets in one: metallic mirror face + matte stealth face with goose loft for nightlife and city brands that sell versatility.",
    description:
      "Reversible construction with bonded edges, hidden zippers, and balanced fill so neither face looks like a cheap liner. The mirror face uses metallic film nylon; the matte face stays clean for daytime. Strong for brands that want fewer SKUs with higher perceived value and Instagram transformation moments.",
    fillPower: "700–780 FP goose down",
    shell: "Metallic film nylon + matte softshell nylon",
    moq: "180 pcs / colorway",
    leadTime: "Samples 14–20 days · Bulk 50–65 days",
    certifications: ["RDS / Downpass pathways", "OEKO-TEX fabric options"],
    useCases: ["Nightlife fashion", "City evening wear", "Dual-look capsules"],
    highlights: [
      "True reversible patterning with clean finish",
      "Mirror vs matte storytelling for campaigns",
      "Goose loft without outdoor-extreme bulk",
    ],
    relatedArticleSlugs: [
      "anti-leak-stitching-for-downwear",
      "rds-vs-downpass-for-apparel-brands",
      "how-to-write-down-jacket-baffle-map-for-oem",
      "top-sample-vs-sealed-sample-down-jacket-oem",
      "recycled-nylon-grs-down-jacket-oem",
      "reversible-down-jacket-manufacturing-checklist",
    ],
    primaryKeyword: "reversible down jacket manufacturer",
    image: "/images/product-reversible-mirror-shell.jpg",
    imageAlt:
      "Reversible down jacket shown half in mirror silver and half in matte black",
  },
  {
    slug: "oversized-tech-utility",
    name: "Oversized Tech Utility — Techwear Down Puffer",
    shortName: "Oversized Tech Utility",
    fill: "duck",
    summary:
      "Oversized techwear puffer with strap hardware, cargo logic, and acid accents for brands between street and softshell outdoor.",
    description:
      "An oversized block with modular webbing, D-rings, and reinforced stress points that still sews like fashion outerwear—not hard mountaineering gear. Duck down keeps cost workable while the silhouette sells the ‘utility fashion’ story. Good bridge SKU for street labels expanding into technical aesthetics.",
    fillPower: "620–680 FP duck down",
    shell: "Matte ripstop nylon with reinforced panels",
    moq: "220 pcs / colorway",
    leadTime: "Samples 12–18 days · Bulk 45–60 days",
    certifications: ["RDS-ready fill", "Optional bluesign fabrics"],
    useCases: ["Techwear street", "Festival utility", "Urban commuting lines"],
    highlights: [
      "Hardware-ready patterning without bulk chaos",
      "Oversized drop-shoulder young fit blocks",
      "Accent color kits for limited drops",
    ],
    relatedArticleSlugs: [
      "down-jacket-sampling-timeline-for-startups",
      "anti-leak-stitching-for-downwear",
      "how-to-write-down-jacket-baffle-map-for-oem",
      "recycled-nylon-grs-down-jacket-oem",
      "pfas-free-c0-dwr-down-jacket-oem",
      "techwear-down-puffer-oem-for-street-brands",
    ],
    primaryKeyword: "techwear down jacket OEM China",
    image: "/images/product-oversized-tech-utility.jpg",
    imageAlt:
      "Black oversized down puffer with webbing straps and neon green drawcords, laid flat",
  },
  {
    slug: "denim-hybrid-trucker",
    name: "Denim Hybrid Trucker — Quilted Down Jacket",
    shortName: "Denim Hybrid Trucker",
    fill: "hybrid",
    summary:
      "Indigo denim trucker attitude with quilted down torso—western-street fusion that stands out from all-nylon catalogs.",
    description:
      "Denim yoke and sleeves meet a quilted down body so brands can sell a familiar trucker shape with real winter warmth. Hybrid fill softens wash-care messaging while the denim face carries heritage storytelling. Complex for factories that only do pure nylon puffers—our program is tuned for denim + down junctions, needle choice, and shrink control.",
    fillPower: "600 FP duck + synthetic assist zones",
    shell: "Indigo denim + nylon quilt panels",
    moq: "250 pcs / colorway",
    leadTime: "Samples 14–22 days · Bulk 50–70 days",
    certifications: ["RDS-ready duck zones", "OEKO-TEX denim options"],
    useCases: ["Western-street hybrids", "Fall transitional drops", "Music / tour merch"],
    highlights: [
      "Denim–down junction engineering",
      "Trucker block familiar to fashion buyers",
      "Hybrid fill for easier care claims",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "private-label-down-outerwear-moq-guide",
      "denim-down-hybrid-jacket-production-guide",
    ],
    primaryKeyword: "denim down jacket manufacturer",
    image: "/images/product-denim-hybrid-trucker.jpg",
    imageAlt:
      "Denim trucker jacket with a brown quilted body and indigo yoke and sleeves, laid flat",
  },
  {
    slug: "pastel-cloud-coat",
    name: "Pastel Cloud Coat — Longline Duck Down",
    shortName: "Pastel Cloud Coat",
    fill: "duck",
    summary:
      "Marshmallow longline cloud coat in soft pastels—maximum loft, soft-girl / quiet-luxe youth energy for campaign heroes.",
    description:
      "A longer marshmallow silhouette with controlled channel depth so pastel shells don’t show cold spots. Soft handfeel nylons and cream/lilac palettes make this a campaign hero rather than a basic black coat. We tune hem weight and hood volume so the ‘cloud’ look stays intentional on hangers and on body.",
    fillPower: "680–720 FP duck down",
    shell: "Soft-touch pastel nylon / recycled options",
    moq: "180 pcs / colorway",
    leadTime: "Samples 12–18 days · Bulk 45–60 days",
    certifications: ["RDS-ready fill", "OEKO-TEX fabric options"],
    useCases: ["Soft-girl / pastel capsules", "Campaign hero coats", "Gift-season DTC"],
    highlights: [
      "Longline cloud proportions with stable loft",
      "Pastel shell QC for shade consistency",
      "Campaign-ready hanger presence",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "down-jacket-sampling-timeline-for-startups",
      "womens-vs-unisex-down-block-grading-oem",
      "down-jacket-fill-weight-by-size-for-brands",
      "rds-hangtag-requirements-private-label-down",
      "down-jacket-export-hs-code-declaration-elements",
      "pastel-longline-down-coat-for-campaign-heroes",
    ],
    primaryKeyword: "pastel long down coat OEM",
    image: "/images/product-pastel-cloud-coat.jpg",
    imageAlt:
      "Woman in an oversized lilac and cream longline down coat with a hood",
  },
  {
    slug: "racing-stripe-bomber",
    name: "Racing Stripe Bomber — Sport Duck Down",
    shortName: "Racing Stripe Bomber",
    fill: "duck",
    summary:
      "Short racing-stripe down bomber with neon contrast panels—sport-lifestyle energy without full track-jacket cliché.",
    description:
      "Bomber length with diagonal or vertical racing panels, ribbed cuffs/hem options, and duck down warmth for fall–winter sport-lifestyle collections. Patterned for clean stripe alignment across sizes—the usual pain point when fashion brands try racing graphics on puffers. Strong for tennis-adjacent, motorsport-inspired, and campus athletic fashion lines.",
    fillPower: "620–680 FP duck down",
    shell: "Matte nylon with high-contrast stripe kits",
    moq: "240 pcs / colorway",
    leadTime: "Samples 10–15 days · Bulk 40–55 days",
    certifications: ["RDS-ready fill", "GRS recycled options"],
    useCases: ["Sport-lifestyle", "Campus athletic fashion", "Limited racing capsules"],
    highlights: [
      "Stripe alignment engineered across sizes",
      "Bomber block with down warmth",
      "Fast sample loop for seasonal graphics",
    ],
    relatedArticleSlugs: [
      "down-jacket-sampling-timeline-for-startups",
      "anti-leak-stitching-for-downwear",
      "down-bomber-jacket-oem-sport-lifestyle",
    ],
    primaryKeyword: "down bomber jacket OEM",
    image: "/images/product-racing-stripe-bomber.jpg",
    imageAlt:
      "Black and neon yellow down bomber jacket with racing stripes on the chest and sleeves",
  },
  {
    slug: "alpine-city-puffer",
    name: "Alpine City Puffer — Duck Down OEM",
    shortName: "Alpine City Puffer",
    fill: "duck",
    summary:
      "Street-ready duck down puffer with clean silhouettes, everyday warmth, and private-label friendly MOQs for young labels.",
    description:
      "Designed for lifestyle and city brands that need dependable mid-weight warmth without outdoor-extreme bulk. The Alpine City Puffer uses RDS-ready duck down, tightly woven shell fabric, and factory-standard baffle construction to reduce cold spots. Ideal for first collections and seasonal capsules.",
    fillPower: "650–700 FP duck down",
    shell: "20D–40D nylon / recycled options",
    moq: "300 pcs / colorway (pilot runs from 150)",
    leadTime: "Samples 12–18 days · Bulk 45–60 days",
    certifications: ["RDS-ready fill sourcing", "OEKO-TEX fabric options"],
    useCases: ["City lifestyle", "Fashion capsules", "Private label basics"],
    highlights: [
      "Balanced warmth-to-weight for daily wear",
      "Anti-leak stitching package available",
      "Fits women’s, men’s, and unisex blocks",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "down-jacket-fill-weight-by-size-for-brands",
      "down-jacket-sampling-timeline-for-startups",
      "salesman-sample-vs-pp-sample-down-jacket",
      "oem-down-jacket-payment-terms-deposit-balance",
      "womens-vs-unisex-down-block-grading-oem",
      "down-jacket-sample-fee-refund-policy-for-brands",
      "rds-scope-certificate-vs-transaction-certificate",
      "fall-winter-down-jacket-production-calendar",
      "down-jacket-tech-pack-checklist-for-oem",
      "aql-inspection-private-label-down-jackets",
      "pfas-free-c0-dwr-down-jacket-oem",
      "down-jacket-export-hs-code-declaration-elements",
    ],
    primaryKeyword: "duck down jacket OEM",
    image: "/images/product-alpine-city-puffer.jpg",
    imageAlt:
      "Woman wearing a glossy navy down puffer with a stand collar and zip front",
  },
  {
    slug: "nordic-expedition-parka",
    name: "Nordic Expedition Parka — Goose Down ODM",
    shortName: "Nordic Expedition Parka",
    fill: "goose",
    summary:
      "High-fill goose down parka with bold winter energy for outdoor-leaning fashion labels.",
    description:
      "A longer silhouette with high-loft goose down for brands selling cold-climate collections. We support custom hood systems, storm flaps, and reinforced stress points. Built for labels that need technical credibility without owning a full outdoor factory.",
    fillPower: "750–850 FP goose down",
    shell: "Ripstop nylon with DWR options",
    moq: "200 pcs / colorway",
    leadTime: "Samples 15–22 days · Bulk 50–70 days",
    certifications: ["RDS / Downpass pathways", "Bluesign fabric options"],
    useCases: ["Outdoor lifestyle", "Nordic retail", "Premium winter lines"],
    highlights: [
      "High loft with controlled baffle mapping",
      "Optional recycled shell packages",
      "Export packing & carton labeling support",
    ],
    relatedArticleSlugs: [
      "rds-vs-downpass-for-apparel-brands",
      "rds-scope-certificate-vs-transaction-certificate",
      "how-to-choose-fill-power-for-brand-jackets",
      "down-jacket-fill-weight-by-size-for-brands",
      "how-to-write-down-jacket-baffle-map-for-oem",
      "fall-winter-down-jacket-production-calendar",
      "aql-inspection-private-label-down-jackets",
      "rds-hangtag-requirements-private-label-down",
      "pfas-free-c0-dwr-down-jacket-oem",
      "down-jacket-export-hs-code-declaration-elements",
    ],
    primaryKeyword: "goose down parka ODM",
    image: "/images/product-nordic-expedition-parka.jpg",
    imageAlt:
      "Woman walking through snow in a long black hooded down parka",
  },
  {
    slug: "featherlight-packable-jacket",
    name: "Featherlight Packable Jacket — Hybrid Fill",
    shortName: "Featherlight Packable",
    fill: "hybrid",
    summary:
      "Packable hybrid-fill jacket for travel drops and shoulder-season capsules with low shipping weight.",
    description:
      "A compressible silhouette combining duck down clusters with synthetic assist zones at shoulders and cuffs. Built for brands that want packable SKUs with easier care messaging and competitive freight costs.",
    fillPower: "600 FP duck + synthetic assist",
    shell: "Ultralight 10D–20D nylon",
    moq: "400 pcs / colorway",
    leadTime: "Samples 10–16 days · Bulk 40–55 days",
    certifications: ["RDS-ready duck zones", "GRS recycled options"],
    useCases: ["Travel collections", "Gift / DTC bundles", "Shoulder seasons"],
    highlights: [
      "Stuff-sack compatible patterning",
      "Lower return risk with hybrid care story",
      "Fast sample loop for DTC brands",
    ],
    relatedArticleSlugs: [
      "anti-leak-stitching-for-downwear",
      "down-jacket-sampling-timeline-for-startups",
      "salesman-sample-vs-pp-sample-down-jacket",
      "oem-down-jacket-payment-terms-deposit-balance",
      "down-jacket-sample-fee-refund-policy-for-brands",
      "top-sample-vs-sealed-sample-down-jacket-oem",
      "recycled-nylon-grs-down-jacket-oem",
    ],
    primaryKeyword: "packable down jacket manufacturer",
    image: "/images/product-featherlight-packable.jpg",
    imageAlt:
      "Traveler packing a light blue down jacket into its stuff sack at an airport window",
  },
  {
    slug: "atelier-quilted-liner",
    name: "Atelier Quilted Liner — Duck Down Layering",
    shortName: "Atelier Quilted Liner",
    fill: "duck",
    summary:
      "Slim quilted liner for layering looks, street hybrids, and fashion outer shells.",
    description:
      "A low-profile duck down liner that brands can sell alone or pair with shell programs. Narrow channel quilting keeps a tailored look while maintaining loft. Strong fit for European fashion buyers seeking under-layer SKUs.",
    fillPower: "620–680 FP duck down",
    shell: "Soft-touch nylon or recycled polyester",
    moq: "350 pcs / colorway",
    leadTime: "Samples 10–14 days · Bulk 40–50 days",
    certifications: ["RDS-ready fill", "OEKO-TEX fabric options"],
    useCases: ["Layering systems", "Fashion retail", "Corporate uniforms"],
    highlights: [
      "Clean channel quilting for brand logos",
      "Compatible with shell + liner programs",
      "Stable sizing blocks across seasons",
    ],
    relatedArticleSlugs: [
      "private-label-down-outerwear-moq-guide",
      "anti-leak-stitching-for-downwear",
      "salesman-sample-vs-pp-sample-down-jacket",
      "oem-down-jacket-payment-terms-deposit-balance",
      "down-jacket-sample-fee-refund-policy-for-brands",
      "aql-inspection-private-label-down-jackets",
    ],
    primaryKeyword: "private label down liner factory",
    image: "/images/product-atelier-quilted-liner.jpg",
    imageAlt:
      "Man wearing a slim navy quilted down liner under a grey wool coat",
  },
  ...lookbookProducts,
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Product label carried through the inquiry form, so the desk sees the style number. */
export function inquiryLabel(product: Product) {
  return product.styleCode
    ? `${product.shortName} (${product.styleCode})`
    : product.shortName;
}

/** Maps a `?product=` value to a form option, including links that predate a rename. */
export function resolveInquiryLabel(value?: string) {
  if (!value) return undefined;
  const match = products.find(
    (product) =>
      inquiryLabel(product) === value ||
      product.shortName === value ||
      (product.styleCode && value.includes(product.styleCode)),
  );
  return match && inquiryLabel(match);
}

export function getProductsByFill(fill?: FillType) {
  if (!fill) return products;
  return products.filter((p) => p.fill === fill);
}
