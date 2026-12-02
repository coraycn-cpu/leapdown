import type { Metadata } from "next";
import Link from "next/link";
import { PaginationNav } from "@/components/ui/pagination-nav";
import { assertAdminKey } from "@/lib/inquiries";
import { formatAttribution } from "@/lib/attribution";
import { listLeads } from "@/lib/leads";
import { paginate, parsePage } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Lead magnet inbox",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 20;

type Props = {
  searchParams: Promise<{ key?: string; page?: string }>;
};

export default async function AdminLeadsPage({ searchParams }: Props) {
  const params = await searchParams;
  const key = params.key || "";
  const auth = await assertAdminKey(key);

  if (!auth.ok) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20">
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
          Lead magnet inbox
        </h1>
        <p className="mt-4 text-[color:var(--ad-muted)]">
          {auth.status === 503
            ? "Set INQUIRY_ADMIN_KEY, then open with ?key=YOUR_KEY."
            : "Unauthorized. Append a valid ?key= parameter."}
        </p>
      </main>
    );
  }

  const leads = await listLeads(200);
  const result = paginate(leads, parsePage(params.page), PAGE_SIZE);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
            Private · nurture list
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-[color:var(--ad-ink)]">
            Lead magnet inbox
          </h1>
          <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
            {leads.length} downloads · separate from inquire pipeline
          </p>
        </div>
        <Link
          href={`/admin/inquiries?key=${encodeURIComponent(key)}`}
          className="text-sm text-[color:var(--ad-teal)] hover:underline"
        >
          ← Inquiry inbox
        </Link>
      </div>

      {leads.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-8 text-[color:var(--ad-muted)]">
          No leads yet. Downloads from{" "}
          <code>/resources/oem-brief</code> appear here.
        </p>
      ) : (
        <>
          <ul className="mt-8 space-y-3">
            {result.items.map((lead) => (
              <li
                key={lead.id}
                className="rounded-2xl border border-[color:var(--ad-line)] bg-white/85 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-[color:var(--ad-ink)]">
                    {lead.id} · {lead.email}
                  </p>
                  <p className="text-xs text-[color:var(--ad-muted)]">
                    {new Date(lead.createdAt).toLocaleString("zh-CN", {
                      timeZone: "Asia/Shanghai",
                    })}{" "}
                    (Asia/Shanghai)
                  </p>
                </div>
                <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
                  {[lead.name, lead.company, `magnet:${lead.magnet}`]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p className="mt-1 text-xs text-[color:var(--ad-muted)]">
                  {formatAttribution(lead.attribution)}
                </p>
              </li>
            ))}
          </ul>
          <PaginationNav
            pathname="/admin/leads"
            page={result.page}
            totalPages={result.totalPages}
            total={result.total}
            label="leads"
            extraQuery={{ key }}
          />
        </>
      )}
    </main>
  );
}
