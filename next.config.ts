import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep config portable for vinext on Cloudflare Workers.
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
