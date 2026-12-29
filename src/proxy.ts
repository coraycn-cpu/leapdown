import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { articles } from "@/content/articles";
import { caseStudies } from "@/content/cases";
import { oemLandings } from "@/content/oem-landings";
import { products } from "@/content/products";

/** Prefer apex host to match NEXT_PUBLIC_SITE_URL / sitemap / canonicals. */
const CANONICAL_HOST = "leapclothes.com";

/** Addresses visitors and crawlers guess, mapped to the page that serves them. */
const MOVED_PATHS = new Map([
  ["/contact", "/inquire"],
  ["/blog", "/insights"],
]);

const PAGINATED_PATHS = new Set(["/products", "/insights"]);

const DETAIL_PATHS = new Set([
  ...products.map((item) => `/products/${item.slug}`),
  ...articles.map((item) => `/insights/${item.slug}`),
  ...oemLandings.map((item) => `/oem/${item.slug}`),
  ...caseStudies.map((item) => `/cases/${item.slug}`),
]);

function canonicalPathname(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const lower = path.toLowerCase();
  // Only fix casing when the target exists; other unknown paths stay 404.
  if (DETAIL_PATHS.has(lower)) return lower;
  return MOVED_PATHS.get(path) ?? path;
}

/**
 * Collapse every duplicate form of a URL (www, http, trailing slash, casing,
 * moved path, ?page=1) in a single redirect, so crawlers never follow a chain.
 */
export function proxy(request: NextRequest) {
  // Not request.nextUrl: NextURL re-adds the original trailing slash when
  // serialized, which would redirect the URL to itself.
  const url = new URL(request.url);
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

  const pathname = canonicalPathname(url.pathname);
  if (pathname !== url.pathname) {
    url.pathname = pathname;
    changed = true;
  }

  if (PAGINATED_PATHS.has(pathname) && url.searchParams.get("page") === "1") {
    url.searchParams.delete("page");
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
