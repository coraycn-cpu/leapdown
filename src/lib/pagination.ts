export type PageResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
};

export function parsePage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number(raw || "1");
  return Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1;
}

/**
 * Page number for an indexable list, or null when the URL does not name an
 * existing page. Callers should 404 on null so `?page=` cannot produce an
 * endless set of duplicate 200 pages.
 */
export function resolveListPage(
  value: string | string[] | undefined,
  total: number,
  pageSize: number,
) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return 1;
  if (!/^[1-9]\d*$/.test(raw)) return null;
  const page = Number(raw);
  return page <= Math.max(1, Math.ceil(total / pageSize)) ? page : null;
}

export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number,
): PageResult<T> {
  const size = Math.max(1, pageSize);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * size;
  return {
    items: items.slice(start, start + size),
    page: current,
    pageSize: size,
    total,
    totalPages,
    hasPrev: current > 1,
    hasNext: current < totalPages,
  };
}

export function pageHref(
  pathname: string,
  page: number,
  extra?: Record<string, string | undefined>,
) {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      if (value) params.set(key, value);
    }
  }
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}
