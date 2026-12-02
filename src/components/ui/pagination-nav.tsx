import Link from "next/link";
import { pageHref } from "@/lib/pagination";
import { cn } from "@/lib/utils";

type PaginationNavProps = {
  pathname: string;
  page: number;
  totalPages: number;
  total: number;
  label?: string;
  extraQuery?: Record<string, string | undefined>;
  className?: string;
};

function pageWindow(current: number, total: number) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  return [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
}

export function PaginationNav({
  pathname,
  page,
  totalPages,
  total,
  label = "items",
  extraQuery,
  className,
}: PaginationNavProps) {
  if (totalPages <= 1) return null;

  const pages = pageWindow(page, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        "mt-8 flex flex-col gap-3 border-t border-[color:var(--ad-line)] pt-5 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <p className="text-sm text-[color:var(--ad-muted)]">
        Page {page} of {totalPages} · {total} {label}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href={pageHref(pathname, Math.max(1, page - 1), extraQuery)}
          aria-disabled={page <= 1}
          className={cn(
            "rounded-lg border border-[color:var(--ad-line)] px-3 py-1.5 text-sm text-[color:var(--ad-ink)] hover:border-[color:var(--ad-teal)]",
            page <= 1 && "pointer-events-none opacity-40",
          )}
        >
          Previous
        </Link>
        {pages.map((item, index) => {
          const prev = pages[index - 1];
          const showGap = prev != null && item - prev > 1;
          return (
            <span key={item} className="flex items-center gap-2">
              {showGap ? (
                <span className="px-1 text-[color:var(--ad-muted)]">…</span>
              ) : null}
              <Link
                href={pageHref(pathname, item, extraQuery)}
                aria-current={item === page ? "page" : undefined}
                className={cn(
                  "min-w-9 rounded-lg border px-3 py-1.5 text-center text-sm",
                  item === page
                    ? "border-[color:var(--ad-ink)] bg-[color:var(--ad-ink)] text-white"
                    : "border-[color:var(--ad-line)] text-[color:var(--ad-ink)] hover:border-[color:var(--ad-teal)]",
                )}
              >
                {item}
              </Link>
            </span>
          );
        })}
        <Link
          href={pageHref(pathname, Math.min(totalPages, page + 1), extraQuery)}
          aria-disabled={page >= totalPages}
          className={cn(
            "rounded-lg border border-[color:var(--ad-line)] px-3 py-1.5 text-sm text-[color:var(--ad-ink)] hover:border-[color:var(--ad-teal)]",
            page >= totalPages && "pointer-events-none opacity-40",
          )}
        >
          Next
        </Link>
      </div>
    </nav>
  );
}
