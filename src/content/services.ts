/**
 * Leap Clothes / 立品服饰 commercial service promises.
 * Keep pages in sync from this module instead of hardcoding copy.
 */
export const serviceStats = [
  {
    value: "10+",
    label: "Years in downwear",
    detail: "Dedicated duck & goose down production experience",
  },
  {
    value: "50+",
    label: "Brands served",
    detail: "Domestic and international private-label partners",
  },
  {
    value: "10+",
    label: "Design specialists",
    detail: "In-house team protecting fit, loft, and finish",
  },
  {
    value: "50",
    label: "pcs MOQ from",
    detail: "Low-risk custom starts for emerging labels",
  },
] as const;

export const serviceOffers = [
  {
    title: "Free fabric & trim matching",
    body: "We match shell, lining, zippers, and labels to your style so the BOM is manufacturable before you cut.",
  },
  {
    title: "Process standards with you",
    body: "Our technicians help lock stitch packages, fill maps, and QC criteria into clear process standards.",
  },
  {
    title: "Piece-by-piece outgoing check",
    body: "Every bulk piece is inspected before delivery—loft, leakage risk, measurements, and finish.",
  },
  {
    title: "Sample fee refundable",
    body: "Sample fees are credited when bulk for that single style reaches 150 pcs (orders can accumulate toward 150).",
  },
] as const;

export const serviceTimeline = [
  {
    title: "Quote in 24 hours",
    body: "Send a brief or references—our desk aims to reply with feasibility and pricing direction within 24 hours.",
  },
  {
    title: "Samples in 2 weeks",
    body: "Style development / sample garments typically complete in about 2 weeks after materials and tech notes are clear.",
  },
  {
    title: "Bulk from 4 weeks",
    body: "Approved styles move into bulk with delivery windows starting from about 4 weeks, depending on materials.",
  },
  {
    title: "Custom from 50 pcs",
    body: "Minimum custom runs start at 50 pieces—ideal for pilots, capsules, and first market tests.",
  },
] as const;

export const servicePitch = {
  headline: "Technical partners for brands that need real downwear quality",
  summary:
    "Leap Clothes (立品服饰) has focused on down production for 10+ years, serving 50+ domestic and international brands with a 10+ designer team. We protect product quality with free fabric/trim matching, process-standard support, and piece-by-piece outgoing inspection—then invite you to start an inquiry today.",
  ctaLabel: "Start an inquiry now",
  ctaHref: "/inquire",
} as const;
