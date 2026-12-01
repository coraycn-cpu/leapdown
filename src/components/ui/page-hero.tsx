import type { ReactNode } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  children?: ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "border-b border-[color:var(--ad-line)] bg-[radial-gradient(circle_at_top_left,rgba(126,240,216,0.28),transparent_40%),radial-gradient(circle_at_85%_10%,rgba(255,107,74,0.16),transparent_32%),linear-gradient(180deg,#eef3f8_0%,#f4f7fb_100%)]",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {eyebrow ? (
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[color:var(--ad-teal)] uppercase sm:text-xs">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-3xl leading-[1.08] text-[color:var(--ad-ink)] sm:text-4xl md:text-[2.75rem]">
          {title}
        </h1>
        <div className="mt-3 h-1 w-24 rounded-full bg-[linear-gradient(90deg,var(--ad-coral),var(--ad-mint))]" />
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:var(--ad-muted)] sm:text-base">
          {description}
        </p>
        {(primaryCta || secondaryCta) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {primaryCta ? (
              <Link
                href={primaryCta.href}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-[color:var(--ad-coral)] text-white hover:bg-[color:var(--ad-ink)]",
                )}
              >
                {primaryCta.label}
              </Link>
            ) : null}
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        )}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}
