export const siteConfig = {
  name: "LEAP CLOTHES",
  shortName: "Leap Clothes",
  chineseName: "立品服饰",
  legalName: "东莞市捡麦供应链有限公司",
  legalNameEn: "Dongguan Jianmai Supply Chain Co., Ltd.",
  tagline: "Custom duck & goose down for brands that move fast",
  description:
    "Leap Clothes (立品服饰) is the export brand of Dongguan Jianmai Supply Chain Co., Ltd. (东莞市捡麦供应链有限公司). With 10+ years in down production, 50+ brand partners, and a 10+ designer team, we offer free fabric/trim matching, process-standard support, piece-by-piece QC, custom MOQs from 50 pcs, samples in ~2 weeks, bulk from ~4 weeks, sample fees refundable once a style reaches 150 bulk pcs (cumulative), and 24-hour quote replies.",
  /** Search snippet for the homepage; `description` is the full company summary. */
  metaDescription:
    "Custom duck and goose down jackets for clothing brands. OEM/ODM from 50 pcs, samples in ~2 weeks, bulk from ~4 weeks, quote replies within 24 hours.",
  url: "https://leapclothes.com",
  locale: "en_US",
  email: "corayusa@gmail.com",
  contactPerson: "Yam",
  phone: "+8613392382888",
  whatsapp: "+8613392382888",
  whatsappUrl: "https://wa.me/8613392382888",
  address: {
    street: "虎门太沙路39号2楼201",
    streetEn: "Room 201, 2nd Floor, No. 39 Taisha Road, Humen",
    locality: "Dongguan",
    localityZh: "东莞市",
    region: "Guangdong",
    regionZh: "广东省",
    country: "CN",
    fullZh: "东莞市虎门太沙路39号2楼201",
    fullEn: "Room 201, 2nd Floor, No. 39 Taisha Road, Humen, Dongguan, Guangdong, China",
  },
  whatsappMessage:
    "Hi Leap Clothes — I’d like to inquire about a custom down jacket OEM/ODM project.",
  social: {
    linkedin: "https://www.linkedin.com/company/leapclothes",
  },
  logos: {
    horizontal: "/brand/logo-horizontal.png",
    vertical: "/brand/logo-vertical.png",
    mark: "/brand/logo-mark-dark.png",
  },
  images: {
    hero: "/images/catalog/hooded-grid-puffer-6color.jpg",
    workshop: "/images/catalog/chevron-packable-hooded-6color.jpg",
    sampleRoom: "/images/capabilities-sample-room.jpg",
    inquire: "/images/catalog/tech-chest-zip-hooded-puffer.jpg",
    insights: "/images/catalog/glossy-bubble-snap-puffer.jpg",
    about: "/images/about-studio.jpg",
  },
  nav: [
    { href: "/capabilities", label: "Capabilities" },
    { href: "/oem", label: "OEM" },
    { href: "/products", label: "Products" },
    { href: "/cases", label: "Cases" },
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
