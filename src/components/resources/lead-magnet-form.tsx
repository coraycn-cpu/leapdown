"use client";

import { useState } from "react";
import { readStoredAttribution } from "@/lib/attribution";
import { LEAD_MAGNET } from "@/content/resources";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LeadMagnetForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const attribution = readStoredAttribution();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          company,
          website,
          magnet: LEAD_MAGNET.slug,
          attribution,
        }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        errors?: string[];
        error?: string;
        downloadUrl?: string;
        downloadFileName?: string;
      };
      if (!response.ok || !payload.ok || !payload.downloadUrl) {
        setError(payload.errors?.[0] || payload.error || "Could not unlock download.");
        return;
      }
      setDownloadUrl(payload.downloadUrl);
      const link = document.createElement("a");
      link.href = payload.downloadUrl;
      link.download = payload.downloadFileName || LEAD_MAGNET.downloadFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (downloadUrl) {
    return (
      <div className="rounded-2xl border border-[color:var(--ad-line)] bg-white/90 p-5">
        <p className="text-sm font-semibold text-[color:var(--ad-ink)]">
          Template unlocked
        </p>
        <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
          If the download did not start,{" "}
          <a
            href={downloadUrl}
            download={LEAD_MAGNET.downloadFileName}
            className="text-[color:var(--ad-teal)] underline"
          >
            click here
          </a>
          .
        </p>
        <a
          href="/inquire"
          className={cn(buttonVariants({ size: "sm" }), "mt-4 inline-flex")}
        >
          Continue to inquire
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-[color:var(--ad-line)] bg-white/90 p-5"
    >
      <p className="text-sm font-semibold text-[color:var(--ad-ink)]">
        Email unlock — {LEAD_MAGNET.title}
      </p>
      <p className="mt-1 text-sm text-[color:var(--ad-muted)]">
        Get the Markdown brief template. We will not replace the inquire form;
        this is an optional top-of-funnel asset.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-xs sm:col-span-2">
          <span className="tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
            Work email *
          </span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-md border border-[color:var(--ad-line)] bg-white px-2 py-1.5 text-sm"
            placeholder="you@brand.com"
          />
        </label>
        <label className="block text-xs">
          <span className="tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
            Name
          </span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-1 w-full rounded-md border border-[color:var(--ad-line)] bg-white px-2 py-1.5 text-sm"
          />
        </label>
        <label className="block text-xs">
          <span className="tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
            Company
          </span>
          <input
            type="text"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            className="mt-1 w-full rounded-md border border-[color:var(--ad-line)] bg-white px-2 py-1.5 text-sm"
          />
        </label>
        {/* honeypot */}
        <label className="hidden">
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </label>
      </div>
      {error ? <p className="mt-3 text-xs text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className={cn(
          buttonVariants({ size: "sm" }),
          "mt-4 bg-[color:var(--ad-navy)] text-white disabled:opacity-60",
        )}
      >
        {pending ? "Unlocking…" : "Unlock template download"}
      </button>
    </form>
  );
}
