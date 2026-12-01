export type FillType = "duck" | "goose" | "hybrid";

export type Product = {
  slug: string;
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
};

export const products: Product[] = [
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
      "down-jacket-sampling-timeline-for-startups",
    ],
    primaryKeyword: "duck down jacket OEM",
    image: "/images/product-alpine-city-puffer.jpg",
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
      "how-to-choose-fill-power-for-brand-jackets",
    ],
    primaryKeyword: "goose down jacket manufacturer",
    image: "/images/product-nordic-expedition-parka.jpg",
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
    ],
    primaryKeyword: "packable down jacket manufacturer",
    image: "/images/product-featherlight-packable.jpg",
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
    ],
    primaryKeyword: "private label down liner factory",
    image: "/images/product-atelier-quilted-liner.jpg",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByFill(fill?: FillType) {
  if (!fill) return products;
  return products.filter((p) => p.fill === fill);
}
