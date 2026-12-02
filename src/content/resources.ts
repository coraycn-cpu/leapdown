import { commercialFacts } from "@/content/commercial";

export const oemBriefChecklist = [
  {
    title: "Silhouette & references",
    items: [
      "Style family (crop, city, packable, parka, bomber, hybrid, liner)",
      "2–5 reference photos or a tech pack",
      "Must-have details: hood, pockets, branding, reversible, embroidery",
    ],
  },
  {
    title: "Fill & warmth",
    items: [
      "Duck / goose / hybrid preference (or undecided)",
      "Target fill power and climate market",
      "Any RDS-ready / Downpass retailer requirement",
    ],
  },
  {
    title: "Shell, colorways, trims",
    items: [
      "Handfeel notes and preferred shell types",
      "Pilot colorways (one hero color keeps dye cost sane)",
      "Zipper / label / woven brand requirements",
    ],
  },
  {
    title: "Quantity & timing",
    items: [
      `Pilot MOQ target (company floor from ${commercialFacts.moqFromPcs} pcs)`,
      `Sample timing (~${commercialFacts.sampleWeeks} weeks) and bulk window (~${commercialFacts.bulkFromWeeks}+ weeks)`,
      "First delivery / drop date if fixed",
    ],
  },
] as const;

export const LEAD_MAGNET = {
  slug: "oem-brief",
  title: "Down OEM Brief Template",
  downloadPath: "/downloads/leap-clothes-oem-brief-template.md",
  downloadFileName: "leap-clothes-oem-brief-template.md",
  description:
    "A one-page brief brands can fill before inquiring—silhouette, fill, colorways, MOQ, and attachments—so Leap Clothes can quote faster.",
} as const;
