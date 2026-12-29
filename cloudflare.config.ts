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
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*", "!/_img/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      // Inquiry records + uploaded design drafts
      INQUIRIES: bindings.kv({ id: "b6648076e0d24cefa177ab0d23eab4ab" }),
      // `cf deploy` aborts in CI when the Dashboard holds vars/KV ids the local
      // config does not declare, so every runtime var is declared here.
      NEXT_PUBLIC_SITE_URL: bindings.text("https://leapclothes.com"),
      INQUIRY_NOTIFY_EMAIL: bindings.text("corayusa@gmail.com"),
      INQUIRY_FROM_EMAIL: bindings.text("welcome@leapclothes.com"),
      CF_ACCOUNT_ID: bindings.text("73eaa6add95120537bc7560abbff7c20"),
      // Secret values live only in Dashboard → Variables and Secrets (type: Secret).
      CF_EMAIL_API_TOKEN: bindings.secret(),
      INQUIRY_ADMIN_KEY: bindings.secret(),
    },
  }),
});
