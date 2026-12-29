import Link from "next/link";
import { siteConfig } from "@/content/site";
import { SiteImage } from "@/components/ui/site-image";

function whatsappHref() {
  const text = encodeURIComponent(siteConfig.whatsappMessage);
  return `${siteConfig.whatsappUrl}?text=${text}`;
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[color:var(--ad-navy)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <SiteImage
            src={siteConfig.logos.horizontal}
            alt={siteConfig.name}
            width={180}
            height={45}
            sizes="160px"
            className="h-10 w-auto brightness-0 invert"
          />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            {siteConfig.chineseName} · 10+ years in down OEM/ODM, 50+ brands,
            custom from 50 pcs, samples in ~2 weeks, sample fees refunded at
            150 bulk pcs/style, quotes within 24 hours.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cases" className="hover:text-white">
                Cases
              </Link>
            </li>
            <li>
              <Link href="/resources/oem-brief" className="hover:text-white">
                OEM brief
              </Link>
            </li>
            <li>
              <Link href="/inquire" className="hover:text-white">
                Inquire
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
            Sourcing desk
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref()}
                className="hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {siteConfig.whatsapp} · {siteConfig.contactPerson}
              </a>
            </li>
            <li className="break-words">{siteConfig.address.fullEn}</li>
            <li className="break-words text-white/55">{siteConfig.legalNameEn}</li>
            <li>
              <a
                href={siteConfig.url}
                className="text-[color:var(--ad-mint)] hover:underline"
              >
                leapclothes.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalNameEn}
          </p>
          <p>Cloudflare Workers · SEO / GEO / AEO ready</p>
        </div>
      </div>
    </footer>
  );
}
