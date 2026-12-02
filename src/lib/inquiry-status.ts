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
