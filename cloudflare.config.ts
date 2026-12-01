import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
    ...cache,
    // Must match the Cloudflare Git project name that serves leapclothes.com
    name: "leapdown",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-01",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      // B2B inquiry storage + design-draft blobs for /api/inquiries
      INQUIRIES: bindings.kv(),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://leapclothes.com"),
      // Default notify inbox (override in dashboard if needed)
      INQUIRY_NOTIFY_EMAIL: bindings.text("corayusa@gmail.com"),
      // Set as Worker secrets in Cloudflare dashboard:
      // INQUIRY_ADMIN_KEY, RESEND_API_KEY
    },
  }),
});
