import { defineConfig, type Plugin } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { workersCacheCdnAdapter } from "@vinext/cloudflare/cache/workers-cache-cdn-adapter";
import tailwindcss from "@tailwindcss/vite";
import { generateImageVariants } from "./scripts/image-variants.mjs";

// Runs in the config hook so the files exist before Vite reads public/.
function imageVariants(): Plugin {
  return {
    name: "leapclothes:image-variants",
    async config(_config, { isPreview }) {
      if (!isPreview) await generateImageVariants();
    },
  };
}

export default defineConfig({
  plugins: [
    imageVariants(),
    vinext({
      cache: { cdn: workersCacheCdnAdapter() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
    tailwindcss(),
  ],
});
