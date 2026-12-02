import type { Metadata } from "next";
import { commercialCitations, commercialFacts } from "@/content/commercial";
import { getSiteUrl, siteConfig } from "@/content/site";

export function absoluteUrl(path = "/") {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageTitle(title?: string) {
  if (!title) return `${siteConfig.name} | Custom Down Jacket OEM & ODM`;
  return `${title} | ${siteConfig.name}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
  robots?: Metadata["robots"];
};

/** Shared title / description / canonical / OG / Twitter for marketing pages. */
export function buildPageMetadata({
  title,
  description,
  path,
  image,
  keywords,
  type = "website",
  robots,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image || siteConfig.images.hero);
  const fullTitle = pageTitle(title);

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    robots,
    openGraph: {
      type,
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [{ url: ogImage, alt: `${siteConfig.shortName} — ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: [
      siteConfig.shortName,
      siteConfig.chineseName,
      siteConfig.legalName,
    ],
    legalName: siteConfig.legalNameEn,
    url: absoluteUrl("/"),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    description: siteConfig.description,
    logo: absoluteUrl(siteConfig.logos.horizontal),
    image: absoluteUrl(siteConfig.images.hero),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetEn,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
        telephone: siteConfig.phone,
        availableLanguage: ["English", "Chinese"],
        areaServed: "Worldwide",
      },
    ],
    knowsAbout: [
      "custom down jacket OEM",
      "goose down jacket ODM",
      "duck down private label",
      "low MOQ down outerwear",
    ],
    slogan: siteConfig.tagline,
    foundingLocation: {
      "@type": "Place",
      name: `${siteConfig.address.locality}, ${siteConfig.address.region}, China`,
    },
    sameAs: [siteConfig.social.linkedin],
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Minimum order quantity",
        value: `${commercialFacts.moqFromPcs} pcs`,
      },
      {
        "@type": "PropertyValue",
        name: "Sample fee refund threshold",
        value: `${commercialFacts.sampleFeeRefundBulkPcs} bulk pcs per style (cumulative)`,
      },
      {
        "@type": "PropertyValue",
        name: "Sample lead time",
        value: `~${commercialFacts.sampleWeeks} weeks`,
      },
      {
        "@type": "PropertyValue",
        name: "Bulk lead time from",
        value: `~${commercialFacts.bulkFromWeeks} weeks`,
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
    about: commercialCitations.identity,
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(
  faqs: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function productJsonLd(input: {
  name: string;
  description: string;
  path: string;
  category: string;
  image?: string;
  moq?: string;
  leadTime?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    image: input.image
      ? absoluteUrl(input.image)
      : absoluteUrl(siteConfig.images.hero),
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    category: input.category,
    url: absoluteUrl(input.path),
    manufacturer: {
      "@type": "Organization",
      name: siteConfig.legalNameEn,
      alternateName: siteConfig.legalName,
      url: absoluteUrl("/"),
    },
    // Quote-based B2B OEM: omit priced Offer to avoid invalid Product rich-result claims.
    isRelatedTo: absoluteUrl("/inquire"),
    additionalProperty: [
      ...(input.moq
        ? [
            {
              "@type": "PropertyValue",
              name: "MOQ",
              value: input.moq,
            },
          ]
        : []),
      ...(input.leadTime
        ? [
            {
              "@type": "PropertyValue",
              name: "Lead time",
              value: input.leadTime,
            },
          ]
        : []),
      {
        "@type": "PropertyValue",
        name: "Company custom MOQ floor",
        value: `${commercialFacts.moqFromPcs} pcs`,
      },
    ],
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.publishedAt,
    dateModified: input.updatedAt,
    image: absoluteUrl(input.image || siteConfig.images.insights),
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.logos.horizontal),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(input.path),
    },
    inLanguage: "en",
  };
}
