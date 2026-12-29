import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { caseStudies } from "@/content/cases";
import { oemLandings } from "@/content/oem-landings";
import { products } from "@/content/products";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified is only set where content carries a maintained date. A build or
  // request timestamp would teach Google to ignore the field.
  const latestArticleUpdate = articles
    .map((article) => article.updatedAt)
    .sort()
    .at(-1);

  const staticRoutes = [
    "",
    "/capabilities",
    "/products",
    "/oem",
    "/cases",
    "/resources/oem-brief",
    "/insights",
    "/faq",
    "/about",
    "/inquire",
  ].map((path) => ({
    url: absoluteUrl(path || "/"),
    ...(path === "/insights" && latestArticleUpdate
      ? { lastModified: latestArticleUpdate }
      : {}),
    changeFrequency: "weekly" as const,
    priority:
      path === ""
        ? 1
        : path === "/oem" || path === "/cases" || path === "/resources/oem-brief"
          ? 0.85
          : 0.8,
  }));

  const oemRoutes = oemLandings.map((landing) => ({
    url: absoluteUrl(`/oem/${landing.slug}`),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const caseRoutes = caseStudies.map((item) => ({
    url: absoluteUrl(`/cases/${item.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const productRoutes = products.map((product) => ({
    url: absoluteUrl(`/products/${product.slug}`),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const articleRoutes = articles.map((article) => ({
    url: absoluteUrl(`/insights/${article.slug}`),
    lastModified: article.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...oemRoutes,
    ...caseRoutes,
    ...productRoutes,
    ...articleRoutes,
  ];
}
