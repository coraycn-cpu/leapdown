"use client";

import { useEffect, useState, type FormEvent } from "react";
import { inquiryLabel, products } from "@/content/products";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import {
  captureAttributionFromLocation,
  readStoredAttribution,
  type StoredAttribution,
} from "@/lib/attribution";

type InquiryFormProps = {
  defaultProduct?: string;
};

type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; id: string }
  | { status: "error"; messages: string[] };

function whatsappFollowUpHref(inquiryId: string) {
  const text = encodeURIComponent(
    `Hi Leap Clothes — following up on inquiry ${inquiryId}. ${siteConfig.whatsappMessage}`,
  );
  return `${siteConfig.whatsappUrl}?text=${text}`;
}

export function InquiryForm({ defaultProduct = "Custom / Other" }: InquiryFormProps) {
  const [state, setState] = useState<FormState>({ status: "idle" });
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [attribution, setAttribution] = useState<StoredAttribution | null>(null);

  useEffect(() => {
    const captured = captureAttributionFromLocation(
      window.location.search,
      window.location.pathname,
      document.referrer || "",
    );
    setAttribution(captured);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const latest = readStoredAttribution() || attribution;
    if (latest) {
      data.set("utm_source", latest.utmSource || "");
      data.set("utm_medium", latest.utmMedium || "");
      data.set("utm_campaign", latest.utmCampaign || "");
      data.set("utm_content", latest.utmContent || "");
      data.set("utm_term", latest.utmTerm || "");
      data.set("landing_path", latest.landingPath || window.location.pathname);
      data.set("referrer", latest.referrer || document.referrer || "");
    } else {
      data.set("landing_path", window.location.pathname);
      data.set("referrer", document.referrer || "");
    }

    setState({ status: "submitting" });

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        body: data,
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        id?: string;
        errors?: string[];
      };

      if (!response.ok || !payload.ok || !payload.id) {
        setState({
          status: "error",
          messages: payload.errors ?? ["Something went wrong. Please try again."],
        });
        return;
      }

      trackEvent("inquire_submit", {
        inquiryId: payload.id,
        path: window.location.pathname,
        attribution: {
          utmSource: latest?.utmSource,
          utmMedium: latest?.utmMedium,
          utmCampaign: latest?.utmCampaign,
          landingPath: latest?.landingPath || window.location.pathname,
        },
      });

      setState({ status: "success", id: payload.id });
      setFileNames([]);
      form.reset();
    } catch {
      setState({
        status: "error",
        messages: ["Network error. Please check your connection and retry."],
      });
    }
  }

  if (state.status === "success") {
    const wa = whatsappFollowUpHref(state.id);
    return (
      <div className="rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-8 shadow-[0_20px_60px_-40px_rgba(11,31,51,0.45)]">
        <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
          Inquiry received
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
          Thanks — next steps are clear.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[color:var(--ad-muted)]">
          Your inquiry ID is{" "}
          <span className="font-semibold text-[color:var(--ad-ink)]">{state.id}</span>.
          Keep it for follow-up. Yam aims to reply with pricing direction within{" "}
          <strong className="text-[color:var(--ad-ink)]">24 hours</strong>.
        </p>
        <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm text-[color:var(--ad-muted)]">
          <li>We review silhouette, fill preference, and MOQ.</li>
          <li>You receive a feasibility + pricing direction note.</li>
          <li>Optional: continue on WhatsApp with your inquiry ID for faster clarifications.</li>
        </ol>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                label: "inquiry_success",
                inquiryId: state.id,
                href: wa,
              })
            }
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#25D366] px-4 text-sm font-medium text-white hover:bg-[#1ebe57]"
          >
            Continue on WhatsApp
          </a>
          <Button type="button" variant="outline" onClick={() => setState({ status: "idle" })}>
            Submit another inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      encType="multipart/form-data"
      className="relative rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-4 shadow-[0_20px_60px_-40px_rgba(11,31,51,0.45)] sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company" htmlFor="company">
          <Input id="company" name="company" autoComplete="organization" />
        </Field>
        <Field label="Contact name *" htmlFor="contactName">
          <Input id="contactName" name="contactName" required autoComplete="name" />
        </Field>
        <Field label="Work email *" htmlFor="email">
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </Field>
        <Field label="Country / region" htmlFor="country">
          <Input id="country" name="country" autoComplete="country-name" />
        </Field>
        <Field label="Product interest" htmlFor="productInterest">
          <select
            id="productInterest"
            name="productInterest"
            defaultValue={defaultProduct}
            className="h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="Custom / Other">Custom / Other</option>
            {products.map((product) => (
              <option key={product.slug} value={inquiryLabel(product)}>
                {inquiryLabel(product)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Target MOQ" htmlFor="moq">
          <Input id="moq" name="moq" placeholder="e.g. 50+ pcs (our custom floor)" />
        </Field>
        <Field label="Fill preference" htmlFor="fillPreference">
          <select
            id="fillPreference"
            name="fillPreference"
            defaultValue="Undecided"
            className="h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option>Undecided</option>
            <option>Duck down</option>
            <option>Goose down</option>
            <option>Hybrid</option>
          </select>
        </Field>
        <Field label="Timeline" htmlFor="timeline">
          <Input id="timeline" name="timeline" placeholder="e.g. sample by March" />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Project details *" htmlFor="message">
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Share silhouette, target market, shell preference, certification needs, or reference links."
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Design drafts (images / PDF)" htmlFor="files">
          <div className="rounded-xl border border-dashed border-[color:var(--ad-line)] bg-[color:var(--ad-mist)]/70 px-4 py-4">
            <Input
              id="files"
              name="files"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/gif,application/pdf,.pdf,.jpg,.jpeg,.png,.webp,.gif"
              className="cursor-pointer border-0 bg-transparent px-0 shadow-none file:mr-3 file:rounded-md file:border-0 file:bg-[color:var(--ad-ink)] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-white"
              onChange={(event) => {
                const list = event.target.files
                  ? Array.from(event.target.files).map((file) => file.name)
                  : [];
                setFileNames(list);
              }}
            />
            <p className="mt-2 text-xs text-[color:var(--ad-muted)]">
              Optional. Up to 5 files, 3MB each — JPG, PNG, WEBP, GIF, or PDF tech packs /
              sketches.
            </p>
            {fileNames.length > 0 ? (
              <ul className="mt-2 space-y-1 text-xs text-[color:var(--ad-ink)]">
                {fileNames.map((name) => (
                  <li key={name}>• {name}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </Field>
      </div>

      {/* Attribution + honeypot */}
      <input type="hidden" name="utm_source" value={attribution?.utmSource || ""} />
      <input type="hidden" name="utm_medium" value={attribution?.utmMedium || ""} />
      <input type="hidden" name="utm_campaign" value={attribution?.utmCampaign || ""} />
      <input type="hidden" name="utm_content" value={attribution?.utmContent || ""} />
      <input type="hidden" name="utm_term" value={attribution?.utmTerm || ""} />
      <input type="hidden" name="landing_path" value={attribution?.landingPath || ""} />
      <input type="hidden" name="referrer" value={attribution?.referrer || ""} />
      <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" ? (
        <ul className="mt-4 space-y-1 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.messages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[color:var(--ad-muted)]">
          Required: name, email, project details. 24h quote direction after submit.
        </p>
        <Button type="submit" disabled={state.status === "submitting"} size="lg">
          {state.status === "submitting" ? "Sending…" : "Send inquiry"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
