import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "This page does not exist or has moved. Browse Leap Clothes down jacket programs, sourcing guides, or send an inquiry.",
};

const destinations = [
  {
    href: "/products",
    label: "Product programs",
    body: "Duck, goose, and hybrid down styles with fill, MOQ, and lead-time guidance.",
  },
  {
    href: "/oem",
    label: "OEM paths",
    body: "Low MOQ, goose private label, RDS-ready, and fashion puffer manufacturing.",
  },
  {
    href: "/insights",
    label: "Sourcing insights",
    body: "Guides on fill power, construction, sampling, inspection, and export.",
  },
  {
    href: "/faq",
    label: "Buyer FAQ",
    body: "Short answers on MOQ, samples, timing, and certifications.",
  },
];

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Error 404"
        title="We could not find that page"
        description="The link may be out of date, or the address may have a typo. Pick a section below, or tell us what you were looking for."
        primaryCta={{ href: "/inquire", label: "Send an inquiry" }}
        secondaryCta={{ href: "/", label: "Back to home" }}
      />
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <ul className="grid gap-4 sm:grid-cols-2">
          {destinations.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group block h-full rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-5 transition hover:border-[color:var(--ad-teal)]/50"
              >
                <span className="font-[family-name:var(--font-display)] text-xl text-[color:var(--ad-ink)] group-hover:underline">
                  {item.label}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-[color:var(--ad-muted)]">
                  {item.body}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
