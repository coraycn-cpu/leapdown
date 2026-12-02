export type InquiryAttribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  landingPath?: string;
  referrer?: string;
  userAgent?: string;
};

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

const STORAGE_KEY = "lc_attribution_v1";

export type StoredAttribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  landingPath?: string;
  referrer?: string;
  capturedAt: string;
};

function firstNonEmpty(...values: Array<string | null | undefined>) {
  for (const value of values) {
    const trimmed = value?.trim();
    if (trimmed) return trimmed;
  }
  return undefined;
}

/** Capture first-touch UTM/landing in sessionStorage (browser only). */
export function captureAttributionFromLocation(
  search: string,
  pathname: string,
  referrer: string,
): StoredAttribution {
  const params = new URLSearchParams(search);
  const fromQuery: StoredAttribution = {
    utmSource: firstNonEmpty(params.get("utm_source")),
    utmMedium: firstNonEmpty(params.get("utm_medium")),
    utmCampaign: firstNonEmpty(params.get("utm_campaign")),
    utmContent: firstNonEmpty(params.get("utm_content")),
    utmTerm: firstNonEmpty(params.get("utm_term")),
    landingPath: pathname || "/",
    referrer: firstNonEmpty(referrer) || undefined,
    capturedAt: new Date().toISOString(),
  };

  try {
    const existingRaw = sessionStorage.getItem(STORAGE_KEY);
    if (existingRaw) {
      const existing = JSON.parse(existingRaw) as StoredAttribution;
      const merged: StoredAttribution = {
        utmSource: firstNonEmpty(existing.utmSource, fromQuery.utmSource),
        utmMedium: firstNonEmpty(existing.utmMedium, fromQuery.utmMedium),
        utmCampaign: firstNonEmpty(existing.utmCampaign, fromQuery.utmCampaign),
        utmContent: firstNonEmpty(existing.utmContent, fromQuery.utmContent),
        utmTerm: firstNonEmpty(existing.utmTerm, fromQuery.utmTerm),
        landingPath: firstNonEmpty(existing.landingPath, fromQuery.landingPath),
        referrer: firstNonEmpty(existing.referrer, fromQuery.referrer),
        capturedAt: existing.capturedAt || fromQuery.capturedAt,
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      return merged;
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromQuery));
  } catch {
    // ignore storage failures
  }
  return fromQuery;
}

export function readStoredAttribution(): StoredAttribution | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredAttribution;
  } catch {
    return null;
  }
}

export function attributionFromFormData(form: FormData): InquiryAttribution {
  return {
    utmSource: firstNonEmpty(asString(form.get("utm_source"))),
    utmMedium: firstNonEmpty(asString(form.get("utm_medium"))),
    utmCampaign: firstNonEmpty(asString(form.get("utm_campaign"))),
    utmContent: firstNonEmpty(asString(form.get("utm_content"))),
    utmTerm: firstNonEmpty(asString(form.get("utm_term"))),
    landingPath: firstNonEmpty(asString(form.get("landing_path"))),
    referrer: firstNonEmpty(asString(form.get("referrer"))),
  };
}

function asString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value : "";
}

export function formatAttribution(attr?: InquiryAttribution | null) {
  if (!attr) return "—";
  const parts = [
    attr.utmSource && `src=${attr.utmSource}`,
    attr.utmMedium && `med=${attr.utmMedium}`,
    attr.utmCampaign && `camp=${attr.utmCampaign}`,
    attr.landingPath && `land=${attr.landingPath}`,
    attr.referrer && `ref=${attr.referrer}`,
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : "direct / none";
}

export { UTM_KEYS };
