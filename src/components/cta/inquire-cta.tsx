"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { servicePitch } from "@/content/services";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type InquireCtaProps = {
  title?: string;
  description?: string;
  product?: string;
  tone?: "dark" | "light";
  className?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function InquireCta({
  title = "Ready to brief the factory?",
  description = "Share silhouette, market, and MOQ. We aim to reply with pricing direction within 24 hours.",
  product,
  tone = "dark",
  className,
  primaryLabel = servicePitch.ctaLabel,
  secondaryHref,
  secondaryLabel,
}: InquireCtaProps) {
  const inquireHref = product
    ? `/inquire?product=${encodeURIComponent(product)}`
    : "/inquire";

  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "rounded-2xl p-6 sm:p-8",
        dark
          ? "bg-[color:var(--ad-ink)] text-white"
          : "border border-[color:var(--ad-line)] bg-white/80 text-[color:var(--ad-ink)]",
        className,
      )}
    >
      <h2
        className={cn(
          "font-[family-name:var(--font-display)] text-2xl",
          dark ? "text-white" : "text-[color:var(--ad-ink)]",
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-2 max-w-2xl text-sm leading-relaxed",
          dark ? "text-white/70" : "text-[color:var(--ad-muted)]",
        )}
      >
        {description}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={inquireHref}
          onClick={() =>
            trackEvent("cta_click", {
              label: primaryLabel,
              path: typeof window !== "undefined" ? window.location.pathname : undefined,
              href: inquireHref,
            })
          }
          className={cn(
            buttonVariants({ size: "lg" }),
            dark
              ? "bg-[color:var(--ad-mint)] text-[color:var(--ad-ink)] hover:bg-white"
              : "bg-[color:var(--ad-coral)] text-white hover:bg-[color:var(--ad-ink)]",
          )}
        >
          {primaryLabel}
        </Link>
        {secondaryHref && secondaryLabel ? (
          <Link
            href={secondaryHref}
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              dark && "border-white/40 bg-transparent text-white hover:bg-white/10",
            )}
          >
            {secondaryLabel}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
