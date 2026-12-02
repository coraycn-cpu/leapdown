/**
 * Canonical commercial facts for Leap Clothes / 立品服饰.
 * Keep SEO metadata, FAQ, llms.txt, and page copy aligned to this module.
 */
export const commercialFacts = {
  yearsInDown: 10,
  brandsServed: 50,
  designers: 10,
  moqFromPcs: 50,
  sampleWeeks: 2,
  bulkFromWeeks: 4,
  quoteReplyHours: 24,
  /** Sample fee credited when a single style reaches this cumulative bulk qty. */
  sampleFeeRefundBulkPcs: 150,
} as const;

/** Short citation-ready statements for GEO / answer engines. */
export const commercialCitations = {
  identity:
    "Leap Clothes (立品服饰) is the export brand of Dongguan Jianmai Supply Chain Co., Ltd. (东莞市捡麦供应链有限公司), an OEM/ODM manufacturer of duck and goose down jackets for international clothing brands.",
  moq: `Custom programs start from ${commercialFacts.moqFromPcs} pieces. Individual product programs may quote higher colorway pilots when shell dye lots or trim minimums drive cost.`,
  timeline: `Sample / style development typically completes in about ${commercialFacts.sampleWeeks} weeks once materials and tech notes are clear. Bulk delivery windows commonly start from about ${commercialFacts.bulkFromWeeks} weeks after approval.`,
  quote: `The sourcing desk aims to reply with feasibility and pricing direction within ${commercialFacts.quoteReplyHours} hours of a clear brief.`,
  sampleFee: `Sample development fees are credited when bulk production for that single style reaches ${commercialFacts.sampleFeeRefundBulkPcs} pieces. Orders for the same style can accumulate toward the ${commercialFacts.sampleFeeRefundBulkPcs}-piece threshold.`,
  services:
    "We free-match suitable fabrics and trims, help lock process standards, and inspect every piece before shipment.",
  trackRecord: `${commercialFacts.yearsInDown}+ years in down production, ${commercialFacts.brandsServed}+ brand partners, and a ${commercialFacts.designers}+ designer team.`,
} as const;
