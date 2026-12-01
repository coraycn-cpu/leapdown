"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--ad-line)]/70 bg-white/80 text-[color:var(--ad-ink)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label={siteConfig.name}>
          <Image
            src={siteConfig.logos.horizontal}
            alt={`${siteConfig.name} / ${siteConfig.chineseName}`}
            width={160}
            height={50}
            className="h-8 w-auto sm:h-9"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[color:var(--ad-muted)] transition hover:text-[color:var(--ad-ink)]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/inquire"
            className={cn(
              buttonVariants({ size: "sm" }),
              "animate-pulse-glow bg-[color:var(--ad-coral)] text-white hover:bg-[color:var(--ad-coral)]/90",
            )}
          >
            Request quote
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[color:var(--ad-line)] px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/inquire"
              className="mt-2 inline-flex h-10 items-center justify-center rounded-md bg-[color:var(--ad-coral)] text-sm font-medium text-white"
              onClick={() => setOpen(false)}
            >
              Request quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
