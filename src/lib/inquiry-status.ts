export const INQUIRY_STATUSES = [
  "new",
  "quoted",
  "sampling",
  "won",
  "lost",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export function normalizeInquiryStatus(
  value: string | undefined | null,
): InquiryStatus {
  if (value && (INQUIRY_STATUSES as readonly string[]).includes(value)) {
    return value as InquiryStatus;
  }
  return "new";
}

export function isFollowUpOverdue(
  record: { status?: string; nextFollowUpAt?: string },
  now = Date.now(),
) {
  if (!record.nextFollowUpAt) return false;
  const status = normalizeInquiryStatus(record.status);
  if (status === "won" || status === "lost") return false;
  const due = Date.parse(record.nextFollowUpAt);
  return Number.isFinite(due) && due < now;
}

/** First-response SLA: still `new` after 24 hours. */
export function isFirstResponseOverdue(
  record: { status?: string; createdAt?: string },
  now = Date.now(),
  slaMs = 24 * 60 * 60 * 1000,
) {
  const status = normalizeInquiryStatus(record.status);
  if (status !== "new") return false;
  if (!record.createdAt) return false;
  const created = Date.parse(record.createdAt);
  return Number.isFinite(created) && now - created >= slaMs;
}

export type AttentionReason = "follow_up_overdue" | "first_response_sla";

export function getAttentionReason(
  record: { status?: string; createdAt?: string; nextFollowUpAt?: string },
  now = Date.now(),
): AttentionReason | null {
  if (isFollowUpOverdue(record, now)) return "follow_up_overdue";
  if (isFirstResponseOverdue(record, now)) return "first_response_sla";
  return null;
}
