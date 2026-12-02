export type AnalyticsEventName =
  | "inquire_submit"
  | "whatsapp_click"
  | "cta_click"
  | "page_view";

export type AnalyticsEvent = {
  name: AnalyticsEventName;
  path?: string;
  label?: string;
  inquiryId?: string;
  href?: string;
  ts: string;
  attribution?: {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    landingPath?: string;
  };
};

/** Fire-and-forget browser event to /api/events */
export function trackEvent(
  name: AnalyticsEventName,
  payload: Omit<AnalyticsEvent, "name" | "ts"> = {},
) {
  if (typeof window === "undefined") return;
  const body: AnalyticsEvent = {
    name,
    ts: new Date().toISOString(),
    path: payload.path || window.location.pathname,
    ...payload,
  };
  try {
    const json = JSON.stringify(body);
    if (navigator.sendBeacon) {
      const blob = new Blob([json], { type: "application/json" });
      navigator.sendBeacon("/api/events", blob);
      return;
    }
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: json,
      keepalive: true,
    });
  } catch {
    // ignore
  }
}
