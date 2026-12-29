import type { Metadata } from "next";
import Link from "next/link";
import { InquiryFollowUpForm } from "@/components/admin/inquiry-follow-up-form";
import { OverdueDigestButton } from "@/components/admin/overdue-digest-button";
import { PaginationNav } from "@/components/ui/pagination-nav";
import {
  assertAdminKey,
  getAttentionReason,
  getEmailConfigStatus,
  isFollowUpOverdue,
  listInquiries,
  normalizeInquiryStatus,
  INQUIRY_STATUSES,
  type InquiryStatus,
} from "@/lib/inquiries";
import { formatAttribution } from "@/lib/attribution";
import { paginate, parsePage } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Inquiry inbox",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 10;

type Props = {
  searchParams: Promise<{ key?: string; page?: string; status?: string }>;
};

function computeInboxStats(allInquiries: Awaited<ReturnType<typeof listInquiries>>) {
  const overdueCount = allInquiries.filter((item) =>
    Boolean(getAttentionReason(item)),
  ).length;
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const todayNew = allInquiries.filter(
    (item) => now - Date.parse(item.createdAt) < dayMs,
  ).length;
  const weekQuoted = allInquiries.filter((item) => {
    const status = normalizeInquiryStatus(item.status);
    if (status !== "quoted" && status !== "sampling" && status !== "won") {
      return false;
    }
    const stamp = Date.parse(item.updatedAt || item.createdAt);
    return Number.isFinite(stamp) && now - stamp < 7 * dayMs;
  }).length;
  return { overdueCount, todayNew, weekQuoted };
}

export default async function AdminInquiriesPage({ searchParams }: Props) {
  const params = await searchParams;
  const key = params.key || "";
  const auth = await assertAdminKey(key);

  if (!auth.ok) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20">
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--ad-ink)]">
          Inquiry inbox
        </h1>
        <p className="mt-4 text-[color:var(--ad-muted)]">
          {auth.status === 503
            ? "Set the INQUIRY_ADMIN_KEY secret on the Worker, then open this page with ?key=YOUR_KEY."
            : "Unauthorized. Append a valid ?key= parameter."}
        </p>
        <p className="mt-6 text-sm text-[color:var(--ad-muted)]">
          Example: <code>/admin/inquiries?key=…</code>
        </p>
      </main>
    );
  }

  const statusFilter =
    params.status &&
    (INQUIRY_STATUSES as readonly string[]).includes(params.status)
      ? (params.status as InquiryStatus)
      : undefined;

  const [allInquiries, emailConfig] = await Promise.all([
    listInquiries(200),
    getEmailConfigStatus(),
  ]);

  const inquiries = statusFilter
    ? allInquiries.filter(
        (item) => normalizeInquiryStatus(item.status) === statusFilter,
      )
    : allInquiries;

  const { overdueCount, todayNew, weekQuoted } = computeInboxStats(allInquiries);
  const result = paginate(inquiries, parsePage(params.page), PAGE_SIZE);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--ad-teal)] uppercase">
            Private
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-[color:var(--ad-ink)]">
            Inquiry inbox
          </h1>
          <p className="mt-2 text-sm text-[color:var(--ad-muted)]">
            {allInquiries.length} recent records from Cloudflare KV
            {statusFilter ? ` · showing ${statusFilter}` : ""}
            {overdueCount ? (
              <span className="ml-2 text-red-700">
                · {overdueCount} overdue follow-up
                {overdueCount === 1 ? "" : "s"}
              </span>
            ) : null}
          </p>
          <dl className="mt-4 grid max-w-xl grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl border border-[color:var(--ad-line)] bg-white/80 p-3">
              <dt className="text-xs tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
                New 24h
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                {todayNew}
              </dd>
            </div>
            <div className="rounded-xl border border-[color:var(--ad-line)] bg-white/80 p-3">
              <dt className="text-xs tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
                Overdue
              </dt>
              <dd
                className={`mt-1 font-[family-name:var(--font-display)] text-2xl ${
                  overdueCount ? "text-red-700" : "text-[color:var(--ad-ink)]"
                }`}
              >
                {overdueCount}
              </dd>
            </div>
            <div className="rounded-xl border border-[color:var(--ad-line)] bg-white/80 p-3">
              <dt className="text-xs tracking-[0.12em] text-[color:var(--ad-muted)] uppercase">
                Active 7d
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[color:var(--ad-ink)]">
                {weekQuoted}
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-sm">
            <Link
              href={`/admin/leads?key=${encodeURIComponent(key)}`}
              className="text-[color:var(--ad-teal)] hover:underline"
            >
              Lead magnet inbox →
            </Link>
          </p>
          <OverdueDigestButton adminKey={key} />
          <p className="mt-2 text-xs text-[color:var(--ad-muted)]">
            Cron tip: daily{" "}
            <code>
              POST /api/inquiries/overdue-digest?key=… 
            </code>{" "}
            (or Cron Trigger / external scheduler).
          </p>
          <p className="mt-3 max-w-2xl text-sm text-[color:var(--ad-muted)]">
            Email config: Account ID{" "}
            {emailConfig.accountIdValid
              ? "OK"
              : emailConfig.accountIdHint === "looks-like-email"
                ? "INVALID (email filled in — need 32-char hex)"
                : emailConfig.hasAccountId
                  ? "INVALID format"
                  : "missing"}
            {" · "}Token {emailConfig.hasEmailToken ? "set" : "missing"}
            {" · "}Notify {emailConfig.notifyEmail}
            {" · "}From {emailConfig.fromEmail}
          </p>
          <p className="mt-1 text-xs text-[color:var(--ad-muted)]">
            Diagnose:{" "}
            <code>/api/inquiries/email-status?key=…</code> (GET config / POST send
            test)
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 text-sm">
        <Link
          href={`/admin/inquiries?key=${encodeURIComponent(key)}`}
          className={`rounded-full border px-3 py-1 ${
            !statusFilter
              ? "border-[color:var(--ad-navy)] bg-[color:var(--ad-navy)] text-white"
              : "border-[color:var(--ad-line)] text-[color:var(--ad-ink)]"
          }`}
        >
          All
        </Link>
        {INQUIRY_STATUSES.map((status) => (
          <Link
            key={status}
            href={`/admin/inquiries?key=${encodeURIComponent(key)}&status=${status}`}
            className={`rounded-full border px-3 py-1 ${
              statusFilter === status
                ? "border-[color:var(--ad-navy)] bg-[color:var(--ad-navy)] text-white"
                : "border-[color:var(--ad-line)] text-[color:var(--ad-ink)]"
            }`}
          >
            {status}
          </Link>
        ))}
      </div>

      {inquiries.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-[color:var(--ad-line)] bg-white/80 p-8 text-[color:var(--ad-muted)]">
          {statusFilter
            ? `No inquiries with status “${statusFilter}”.`
            : "No inquiries yet. Submit one via /inquire to verify the pipeline."}
        </p>
      ) : (
        <>
          <ul className="mt-8 space-y-4">
            {result.items.map((item) => {
              const status = normalizeInquiryStatus(item.status);
              const attention = getAttentionReason(item);
              const overdue = Boolean(attention) || isFollowUpOverdue(item);
              return (
                <li
                  key={item.id}
                  className={`rounded-2xl border bg-white/85 p-5 ${
                    overdue
                      ? "border-red-400"
                      : "border-[color:var(--ad-line)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-[color:var(--ad-ink)]">
                      {item.id} · {item.company || "—"}
                      <span className="ml-2 rounded-full bg-[color:var(--ad-mist)] px-2 py-0.5 text-xs font-medium tracking-wide uppercase">
                        {status}
                      </span>
                      {attention === "follow_up_overdue" ? (
                        <span className="ml-2 text-xs font-semibold text-red-700">
                          FOLLOW-UP OVERDUE
                        </span>
                      ) : null}
                      {attention === "first_response_sla" ? (
                        <span className="ml-2 text-xs font-semibold text-red-700">
                          24H RESPONSE SLA
                        </span>
                      ) : null}
                    </p>
                    <p className="text-xs text-[color:var(--ad-muted)]">
                      {new Date(item.createdAt).toLocaleString("zh-CN", {
                        timeZone: "Asia/Shanghai",
                      })}{" "}
                      (Asia/Shanghai)
                    </p>
                  </div>
                  <dl className="mt-4 grid gap-2 text-sm text-[color:var(--ad-muted)] sm:grid-cols-2">
                    <div>
                      <dt className="text-xs tracking-[0.12em] uppercase">
                        Contact
                      </dt>
                      <dd className="text-[color:var(--ad-ink)]">
                        {item.contactName} ·{" "}
                        <a className="underline" href={`mailto:${item.email}`}>
                          {item.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.12em] uppercase">
                        Market
                      </dt>
                      <dd className="text-[color:var(--ad-ink)]">
                        {item.country || "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.12em] uppercase">
                        Product
                      </dt>
                      <dd className="text-[color:var(--ad-ink)]">
                        {item.productInterest}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.12em] uppercase">
                        MOQ / Fill / Timeline
                      </dt>
                      <dd className="text-[color:var(--ad-ink)]">
                        {item.moq || "—"} · {item.fillPreference} ·{" "}
                        {item.timeline || "—"}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs tracking-[0.12em] uppercase">
                        Attribution
                      </dt>
                      <dd className="text-[color:var(--ad-ink)]">
                        {formatAttribution(item.attribution)}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[color:var(--ad-ink)]">
                    {item.message}
                  </p>
                  {item.attachments?.length ? (
                    <ul className="mt-3 space-y-1 text-xs text-[color:var(--ad-teal)]">
                      {item.attachments.map((file) => (
                        <li key={file.key}>
                          Attachment: {file.name} (
                          {Math.round(file.size / 1024)} KB)
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.emailNotify ? (
                    <p
                      className={`mt-3 text-xs ${
                        item.emailNotify.sent
                          ? "text-[color:var(--ad-teal)]"
                          : "text-red-700"
                      }`}
                    >
                      Email:{" "}
                      {item.emailNotify.sent
                        ? `sent via ${item.emailNotify.via || "unknown"}`
                        : `failed — ${item.emailNotify.reason || "unknown error"}`}
                    </p>
                  ) : null}
                  <InquiryFollowUpForm
                    inquiryId={item.id}
                    adminKey={key}
                    status={status}
                    notes={item.notes || ""}
                    nextFollowUpAt={item.nextFollowUpAt}
                  />
                </li>
              );
            })}
          </ul>
          <PaginationNav
            pathname="/admin/inquiries"
            page={result.page}
            totalPages={result.totalPages}
            total={result.total}
            label="inquiries"
            extraQuery={{
              key,
              ...(statusFilter ? { status: statusFilter } : {}),
            }}
          />
        </>
      )}
    </main>
  );
}
