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
      // Inquiry records + uploaded design drafts
      INQUIRIES: bindings.kv(),
      // Keep vars/secrets ONLY in Dashboard to avoid Git-deploy conflicts:
      // NEXT_PUBLIC_SITE_URL, INQUIRY_NOTIFY_EMAIL, INQUIRY_FROM_EMAIL,
      // INQUIRY_ADMIN_KEY, and optional RESEND_API_KEY / INQUIRY_EMAIL binding.
    },
  }),
});
