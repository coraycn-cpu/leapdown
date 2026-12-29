import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import { AttributionCapture } from "@/components/analytics/attribution-capture";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsappFloat } from "@/components/layout/whatsapp-float";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteImage } from "@/components/ui/site-image";
import { siteConfig } from "@/content/site";
import {
  absoluteUrl,
  organizationJsonLd,
  pageTitle,
  websiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    default: pageTitle(),
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Leap Clothes",
    "立品服饰",
    "custom down jacket manufacturer",
    "goose down jacket OEM",
    "duck down OEM China",
    "private label down outerwear",
    "low MOQ down jacket factory",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    title: pageTitle(),
    description: siteConfig.description,
    images: [{ url: absoluteUrl(siteConfig.images.hero) }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle(),
    description: siteConfig.description,
    images: [absoluteUrl(siteConfig.images.hero)],
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden font-[family-name:var(--font-body)]">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <AttributionCapture />
        <SiteHeader
          logo={
            <SiteImage
              src={siteConfig.logos.horizontal}
              alt={`${siteConfig.name} / ${siteConfig.chineseName}`}
              width={160}
              height={40}
              sizes="143px"
              loading="eager"
              className="h-8 w-auto sm:h-9"
            />
          }
        />
        <main className="flex-1 pb-16 sm:pb-14">{children}</main>
        <SiteFooter />
        <WhatsappFloat />
      </body>
    </html>
  );
}
