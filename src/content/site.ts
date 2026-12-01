export const siteConfig = {
  name: "AURORA DOWN",
  legalName: "Aurora Down Apparel Manufacturing Co., Ltd.",
  tagline: "Custom duck & goose down outerwear for emerging clothing brands",
  description:
    "AURORA DOWN is a China-based OEM/ODM factory specializing in high-quality duck and goose down jackets for international small and mid-size clothing brands. Low MOQ sampling, RDS-ready fill, and export-ready QC.",
  url: "https://auroradown.example",
  locale: "en_US",
  email: "sourcing@auroradown.example",
  phone: "+86-512-0000-0000",
  address: {
    locality: "Suzhou",
    region: "Jiangsu",
    country: "CN",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/aurora-down",
  },
  nav: [
    { href: "/capabilities", label: "Capabilities" },
    { href: "/products", label: "Products" },
    { href: "/insights", label: "Insights" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "About" },
  ],
} as const;

export function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    siteConfig.url.replace(/\/$/, "")
  );
}

export type NavItem = (typeof siteConfig.nav)[number];
