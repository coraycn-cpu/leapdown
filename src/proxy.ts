import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/** Prefer apex host to match NEXT_PUBLIC_SITE_URL / sitemap / canonicals. */
const CANONICAL_HOST = "leapclothes.com";

/**
 * Collapse duplicate host/protocol variants before render so Google does not
 * keep www + apex (or http + https) as competing duplicates.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostHeader = request.headers.get("host") || "";
  const host = hostHeader.split(":")[0]?.toLowerCase() || "";
  const proto = (
    request.headers.get("x-forwarded-proto") ||
    url.protocol.replace(":", "") ||
    "https"
  ).toLowerCase();

  let changed = false;

  if (host === `www.${CANONICAL_HOST}`) {
    url.hostname = CANONICAL_HOST;
    url.port = "";
    changed = true;
  }

  if (proto === "http" && (host === CANONICAL_HOST || host === `www.${CANONICAL_HOST}`)) {
    url.protocol = "https:";
    changed = true;
  }

  if (!changed) {
    return NextResponse.next();
  }

  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    /*
     * Skip static assets and Next internals so redirects only hit HTML/docs routes.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|map|txt|xml|woff2?)$).*)",
  ],
};
