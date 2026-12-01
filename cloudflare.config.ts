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
      // Cloudflare Email Sending (domain onboarded; destination verified)
      INQUIRY_EMAIL: bindings.sendEmail({
        destinationAddress: "corayusa@gmail.com",
      }),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://leapclothes.com"),
      INQUIRY_NOTIFY_EMAIL: bindings.text("corayusa@gmail.com"),
      // Must be an address on the onboarded leapclothes.com domain
      INQUIRY_FROM_EMAIL: bindings.text("inquiries@leapclothes.com"),
      // Required secret in Dashboard: INQUIRY_ADMIN_KEY
    },
  }),
});
