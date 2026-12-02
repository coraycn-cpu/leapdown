"use client";

import { useEffect } from "react";
import { captureAttributionFromLocation } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";

/** Capture first-touch UTM once per session and log a page_view. */
export function AttributionCapture() {
  useEffect(() => {
    captureAttributionFromLocation(
      window.location.search,
      window.location.pathname,
      document.referrer || "",
    );
    trackEvent("page_view", { path: window.location.pathname });
  }, []);

  return null;
}
