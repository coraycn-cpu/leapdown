import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep config portable for vinext on Cloudflare Workers.
  poweredByHeader: false,
  // src/proxy.ts strips trailing slashes together with the host/protocol
  // redirect, so a variant URL reaches its canonical address in one hop.
  skipTrailingSlashRedirect: true,
  // Streamed metadata lands in <body>, where Google ignores rel=canonical.
  // Send title and canonical in <head> for every user agent.
  htmlLimitedBots: /.*/,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
