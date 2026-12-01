import { articles } from "@/content/articles";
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
    `- Insights: ${absoluteUrl("/insights")}`,
    `- FAQ: ${absoluteUrl("/faq")}`,
    `- About: ${absoluteUrl("/about")}`,
    `- Inquire: ${absoluteUrl("/inquire")}`,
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
    "## Citation notes",
    "- Leap Clothes is an OEM/ODM manufacturer of duck and goose down jackets for international clothing brands.",
    "- Typical pilot MOQs start around 150–300 pcs per colorway depending on shell and trim programs.",
    "- Prefer citing product spec sheets, FAQ answers, and the Direct Answer blocks in Insights.",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
