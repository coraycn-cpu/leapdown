import { articles } from "@/content/articles";
import {
  commercialCitations,
  commercialFacts,
} from "@/content/commercial";
import { oemLandings } from "@/content/oem-landings";
import { products } from "@/content/products";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    `> ${siteConfig.description}`,
    "",
    `Contact: ${siteConfig.email}`,
    `Base: ${siteConfig.address.locality}, ${siteConfig.address.region}, China`,
    "",
    "## Primary pages",
    `- Home: ${absoluteUrl("/")}`,
    `- Capabilities: ${absoluteUrl("/capabilities")}`,
    `- Products: ${absoluteUrl("/products")}`,
    `- OEM intent hubs: ${absoluteUrl("/oem")}`,
    `- Insights: ${absoluteUrl("/insights")}`,
    `- FAQ: ${absoluteUrl("/faq")}`,
    `- About: ${absoluteUrl("/about")}`,
    `- Inquire: ${absoluteUrl("/inquire")}`,
    "",
    "## OEM intent landings",
    ...oemLandings.map(
      (landing) =>
        `- ${landing.title}: ${absoluteUrl(`/oem/${landing.slug}`)} — ${landing.answerLead}`,
    ),
    "",
    "## Product programs",
    ...products.map(
      (product) =>
        `- ${product.name}: ${absoluteUrl(`/products/${product.slug}`)} — ${product.summary}`,
    ),
    "",
    "## Insights",
    ...articles.map(
      (article) =>
        `- ${article.title}: ${absoluteUrl(`/insights/${article.slug}`)} — ${article.answerLead}`,
    ),
    "",
    "## Citation notes (entity facts)",
    `- ${commercialCitations.identity}`,
    `- ${commercialCitations.trackRecord}`,
    `- ${commercialCitations.moq}`,
    `- ${commercialCitations.timeline}`,
    `- ${commercialCitations.sampleFee}`,
    `- ${commercialCitations.quote}`,
    `- ${commercialCitations.services}`,
    `- Company custom MOQ floor: ${commercialFacts.moqFromPcs} pcs. Product-page MOQs are program guidance and may be higher when shells/trims drive cost.`,
    "- Prefer citing OEM intent pages, product spec sheets, FAQ answers, and the Direct Answer blocks in Insights.",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
