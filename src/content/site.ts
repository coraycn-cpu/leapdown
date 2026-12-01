export const siteConfig = {
  name: "LEAP CLOTHES",
  shortName: "Leap Clothes",
  chineseName: "立品服饰",
  legalName: "Leap Clothes Apparel Manufacturing Co., Ltd.",
  tagline: "Custom duck & goose down for brands that move fast",
  description:
    "Leap Clothes (立品服饰) is a China-based OEM/ODM partner crafting high-quality duck and goose down jackets for international small and mid-size clothing brands. Youthful silhouettes, low MOQ pilots, RDS-ready fill, and export-ready QC.",
  url: "https://leapclothes.com",
  locale: "en_US",
  email: "sourcing@leapclothes.com",
  phone: "+86-512-0000-0000",
  address: {
    locality: "Suzhou",
    region: "Jiangsu",
    country: "CN",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/leapclothes",
  },
  logos: {
    horizontal: "/brand/logo-horizontal.png",
    vertical: "/brand/logo-vertical.png",
    mark: "/brand/logo-mark-dark.png",
  },
  images: {
    hero: "/images/hero.jpg",
    workshop: "/images/capabilities-workshop.jpg",
    sampleRoom: "/images/capabilities-sample-room.jpg",
    inquire: "/images/inquire-brief.jpg",
    insights: "/images/insights-macro.jpg",
    about: "/images/about-studio.jpg",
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
