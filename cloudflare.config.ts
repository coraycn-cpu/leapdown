import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
    ...cache,
    name: "leapclothes",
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
      // B2B inquiry storage for /api/inquiries (auto-provisioned KV)
      INQUIRIES: bindings.kv(),
      // Design draft uploads (images / PDF) for inquiries
      INQUIRY_FILES: bindings.r2(),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://leapclothes.com"),
      // Default notify inbox (override in dashboard if needed)
      INQUIRY_NOTIFY_EMAIL: bindings.text("corayusa@gmail.com"),
      // Set as Worker secrets in Cloudflare dashboard:
      // INQUIRY_ADMIN_KEY, RESEND_API_KEY
    },
  }),
});
