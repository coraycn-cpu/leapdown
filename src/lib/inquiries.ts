import type { InquiryAttribution } from "@/lib/attribution";
import { formatAttribution } from "@/lib/attribution";
import {
  INQUIRY_STATUSES,
  getAttentionReason,
  isFirstResponseOverdue,
  isFollowUpOverdue,
  normalizeInquiryStatus,
  type AttentionReason,
  type InquiryStatus,
} from "@/lib/inquiry-status";

export {
  INQUIRY_STATUSES,
  getAttentionReason,
  isFirstResponseOverdue,
  isFollowUpOverdue,
  normalizeInquiryStatus,
  type AttentionReason,
  type InquiryStatus,
};

export type InquiryAttachment = {
  key: string;
  name: string;
  type: string;
  size: number;
};

export type InquiryInput = {
  company: string;
  contactName: string;
  email: string;
  country: string;
  productInterest: string;
  moq: string;
  fillPreference: string;
  message: string;
  timeline: string;
  website?: string; // honeypot
  attachments?: InquiryAttachment[];
  attribution?: InquiryAttribution;
};

export type EmailNotifyResult = {
  sent: boolean;
  via?: string;
  id?: string;
  reason?: string;
  checkedAt: string;
};

export type InquiryRecord = Omit<InquiryInput, "website"> & {
  id: string;
  createdAt: string;
  attachments: InquiryAttachment[];
  emailNotify?: EmailNotifyResult;
  attribution?: InquiryAttribution;
  status?: InquiryStatus;
  notes?: string;
  nextFollowUpAt?: string;
  updatedAt?: string;
};

function isCloudflareAccountId(value: string) {
  return /^[a-f0-9]{32}$/i.test(value.trim());
}

type KvLike = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  list?(options?: {
    prefix?: string;
    limit?: number;
    cursor?: string;
  }): Promise<{ keys: { name: string }[]; list_complete: boolean; cursor?: string }>;
};

const memoryStore = new Map<string, string>();

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf",
]);
const MAX_FILES = 5;
const MAX_FILE_BYTES = 3 * 1024 * 1024;

function memoryKv(): KvLike {
  return {
    async get(key) {
      return memoryStore.get(key) ?? null;
    },
    async put(key, value) {
      memoryStore.set(key, value);
    },
    async list(options) {
      const prefix = options?.prefix ?? "";
      const keys = [...memoryStore.keys()]
        .filter((name) => name.startsWith(prefix))
        .map((name) => ({ name }));
      return { keys, list_complete: true };
    },
  };
}

type SendEmailBinding = {
  send(message: {
    to: string | { email: string; name: string };
    from: string | { email: string; name: string };
    subject: string;
    text?: string;
    html?: string;
    replyTo?: string | { email: string; name: string };
    attachments?: {
      content: string;
      filename: string;
      type: string;
      disposition: "attachment" | "inline";
    }[];
  }): Promise<{ messageId: string }>;
};

async function readEnv(): Promise<{
  INQUIRIES?: KvLike;
  INQUIRY_EMAIL?: SendEmailBinding;
  INQUIRY_ADMIN_KEY?: string;
  RESEND_API_KEY?: string;
  INQUIRY_NOTIFY_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
  CF_ACCOUNT_ID?: string;
  CF_EMAIL_API_TOKEN?: string;
}> {
  const fromProcess = {
    INQUIRY_ADMIN_KEY: process.env.INQUIRY_ADMIN_KEY,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    INQUIRY_NOTIFY_EMAIL: process.env.INQUIRY_NOTIFY_EMAIL,
    INQUIRY_FROM_EMAIL: process.env.INQUIRY_FROM_EMAIL,
    CF_ACCOUNT_ID: process.env.CF_ACCOUNT_ID,
    CF_EMAIL_API_TOKEN: process.env.CF_EMAIL_API_TOKEN,
  };
  try {
    const { env } = await import("cloudflare:workers");
    const workerEnv = env as CloudflareEnv;
    return {
      INQUIRIES: workerEnv.INQUIRIES,
      INQUIRY_EMAIL: workerEnv.INQUIRY_EMAIL,
      INQUIRY_ADMIN_KEY:
        workerEnv.INQUIRY_ADMIN_KEY || fromProcess.INQUIRY_ADMIN_KEY,
      RESEND_API_KEY: workerEnv.RESEND_API_KEY || fromProcess.RESEND_API_KEY,
      INQUIRY_NOTIFY_EMAIL:
        workerEnv.INQUIRY_NOTIFY_EMAIL || fromProcess.INQUIRY_NOTIFY_EMAIL,
      INQUIRY_FROM_EMAIL:
        workerEnv.INQUIRY_FROM_EMAIL || fromProcess.INQUIRY_FROM_EMAIL,
      CF_ACCOUNT_ID: workerEnv.CF_ACCOUNT_ID || fromProcess.CF_ACCOUNT_ID,
      CF_EMAIL_API_TOKEN:
        workerEnv.CF_EMAIL_API_TOKEN || fromProcess.CF_EMAIL_API_TOKEN,
    };
  } catch {
    return fromProcess;
  }
}

async function getInquiryKv(): Promise<KvLike> {
  const env = await readEnv();
  if (env.INQUIRIES) return env.INQUIRIES;
  return memoryKv();
}

export function makeInquiryId() {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(16).slice(2, 10);
  return `LC-${rand.toUpperCase()}`;
}

function safeFileName(name: string) {
  return name.replace(/[^\w.\-()+ ]+/g, "_").slice(0, 120) || "upload.bin";
}

function uint8ToBase64(bytes: Uint8Array) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function validateInquiry(input: InquiryInput) {
  const errors: string[] = [];
  if (!input.contactName?.trim()) errors.push("Contact name is required.");
  if (!input.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.push("A valid work email is required.");
  }
  if (!input.message?.trim() || input.message.trim().length < 20) {
    errors.push("Please describe your project in at least 20 characters.");
  }
  return errors;
}

export async function assertAdminKey(provided?: string | null) {
  const env = await readEnv();
  const expected = env.INQUIRY_ADMIN_KEY?.trim();
  if (!expected) {
    return {
      ok: false as const,
      status: 503,
      error: "Inquiry admin key is not configured on this deployment.",
    };
  }
  if (!provided || provided !== expected) {
    return { ok: false as const, status: 401, error: "Unauthorized." };
  }
  return { ok: true as const };
}

export async function storeInquiryFiles(
  inquiryId: string,
  files: File[],
): Promise<{ attachments: InquiryAttachment[]; errors: string[] }> {
  const errors: string[] = [];
  if (files.length > MAX_FILES) {
    errors.push(`You can upload up to ${MAX_FILES} files.`);
    return { attachments: [], errors };
  }

  const kv = await getInquiryKv();
  const attachments: InquiryAttachment[] = [];

  for (const file of files) {
    if (!ALLOWED_TYPES.has(file.type)) {
      errors.push(`${file.name}: only JPG, PNG, WEBP, GIF, or PDF allowed.`);
      continue;
    }
    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      errors.push(`${file.name}: each file must be under 3MB.`);
      continue;
    }

    const key = `inquiry-file:${inquiryId}:${Date.now()}-${safeFileName(file.name)}`;
    const bytes = new Uint8Array(await file.arrayBuffer());
    await kv.put(
      key,
      JSON.stringify({
        name: file.name,
        type: file.type,
        size: file.size,
        contentBase64: uint8ToBase64(bytes),
      }),
    );
    attachments.push({
      key,
      name: file.name,
      type: file.type,
      size: file.size,
    });
  }

  return { attachments, errors };
}

async function loadEmailAttachments(record: InquiryRecord) {
  const emailAttachments: {
    filename: string;
    content: string;
    type: string;
  }[] = [];
  if (!record.attachments.length) return emailAttachments;

  const kv = await getInquiryKv();
  for (const file of record.attachments.slice(0, 3)) {
    const raw = await kv.get(file.key);
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw) as {
        contentBase64?: string;
        name?: string;
        type?: string;
      };
      if (!parsed.contentBase64) continue;
      emailAttachments.push({
        filename: parsed.name || file.name,
        content: parsed.contentBase64,
        type: parsed.type || file.type || "application/octet-stream",
      });
    } catch {
      // skip corrupt attachment blobs
    }
  }
  return emailAttachments;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildInquiryEmail(record: InquiryRecord) {
  const subject = `[Leap Clothes] New inquiry ${record.id} — ${record.contactName}`;
  const text = [
    `Inquiry ID: ${record.id}`,
    `Created: ${record.createdAt}`,
    `Contact: ${record.contactName}`,
    `Email: ${record.email}`,
    `Company: ${record.company || "—"}`,
    `Country: ${record.country || "—"}`,
    `Product: ${record.productInterest || "—"}`,
    `MOQ: ${record.moq || "—"}`,
    `Fill: ${record.fillPreference || "—"}`,
    `Timeline: ${record.timeline || "—"}`,
    `Attachments: ${record.attachments.length}`,
    `Attribution: ${formatAttribution(record.attribution)}`,
    `User-Agent: ${record.attribution?.userAgent || "—"}`,
    "",
    "Message:",
    record.message,
    "",
    `Admin inbox: https://leapclothes.com/admin/inquiries`,
  ].join("\n");

  const safeEmail = escapeHtml(record.email);
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#14284a">
      <h2 style="margin:0 0 12px">New Leap Clothes inquiry</h2>
      <p><strong>ID:</strong> ${escapeHtml(record.id)}<br/>
      <strong>Created:</strong> ${escapeHtml(record.createdAt)}</p>
      <p><strong>Contact:</strong> ${escapeHtml(record.contactName)}<br/>
      <strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a><br/>
      <strong>Company:</strong> ${escapeHtml(record.company || "—")}<br/>
      <strong>Country:</strong> ${escapeHtml(record.country || "—")}<br/>
      <strong>Product:</strong> ${escapeHtml(record.productInterest || "—")}<br/>
      <strong>MOQ / Fill / Timeline:</strong> ${escapeHtml(record.moq || "—")} · ${escapeHtml(record.fillPreference || "—")} · ${escapeHtml(record.timeline || "—")}</p>
      <p><strong>Attribution:</strong> ${escapeHtml(formatAttribution(record.attribution))}</p>
      <p><strong>Message</strong></p>
      <pre style="white-space:pre-wrap;background:#f4f7fb;padding:12px;border-radius:8px">${escapeHtml(record.message)}</pre>
      <p style="font-size:12px;color:#5a6a7d">Attachments: ${record.attachments.length}</p>
    </div>
  `;

  return { subject, text, html };
}

type OutboundEmail = {
  to?: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  attachments?: {
    content: string;
    filename: string;
    type: string;
    disposition: "attachment" | "inline";
  }[];
};

async function sendSiteEmail(message: OutboundEmail) {
  const env = await readEnv();
  const to = message.to?.trim() || env.INQUIRY_NOTIFY_EMAIL?.trim() || "corayusa@gmail.com";
  const fromEmail =
    env.INQUIRY_FROM_EMAIL?.trim() || "welcome@leapclothes.com";
  const attachmentPayload = message.attachments || [];

  // 1) Cloudflare Email Sending REST API
  // Docs: https://developers.cloudflare.com/email-service/api/send-emails/rest-api/
  // Prefer this for Git-connected Workers — no send_email binding required.
  const accountId = env.CF_ACCOUNT_ID?.trim();
  const cfToken = env.CF_EMAIL_API_TOKEN?.trim();
  if (accountId && !isCloudflareAccountId(accountId)) {
    return {
      sent: false as const,
      reason:
        "CF_ACCOUNT_ID must be the 32-char hex Account ID from the Cloudflare dashboard sidebar — not an email address",
    };
  }
  if (accountId && cfToken) {
    try {
      const response = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${accountId}/email/sending/send`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${cfToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            to,
            from: fromEmail,
            subject: message.subject,
            text: message.text,
            html: message.html,
            reply_to: message.replyTo,
            attachments: attachmentPayload.length ? attachmentPayload : undefined,
          }),
        },
      );
      const payload = (await response.json()) as {
        success?: boolean;
        errors?: { message?: string; code?: number }[];
        result?: { message_id?: string };
      };
      if (response.ok && payload.success) {
        return {
          sent: true as const,
          via: "cloudflare-email-rest",
          id: payload.result?.message_id,
        };
      }
      const reason =
        payload.errors?.map((e) => e.message || String(e.code)).join("; ") ||
        `HTTP ${response.status}`;
      if (!env.INQUIRY_EMAIL?.send && !env.RESEND_API_KEY?.trim()) {
        return { sent: false as const, reason };
      }
    } catch (error) {
      if (!env.INQUIRY_EMAIL?.send && !env.RESEND_API_KEY?.trim()) {
        return {
          sent: false as const,
          reason: error instanceof Error ? error.message : "cloudflare rest email failed",
        };
      }
    }
  }

  // 2) Optional Workers send_email binding
  // Docs: https://developers.cloudflare.com/email-service/api/send-emails/workers-api/
  if (env.INQUIRY_EMAIL?.send) {
    try {
      // Use plain strings (docs basic usage). EmailAddress objects require both email+name.
      const result = await env.INQUIRY_EMAIL.send({
        to,
        from: fromEmail,
        replyTo: message.replyTo,
        subject: message.subject,
        text: message.text,
        html: message.html,
        attachments: attachmentPayload,
      });
      return { sent: true as const, via: "cloudflare-email-binding", id: result.messageId };
    } catch (error) {
      const messageText = error instanceof Error ? error.message : "cloudflare email failed";
      const code =
        error instanceof Error && "code" in error
          ? String((error as Error & { code?: string }).code)
          : "";
      if (!env.RESEND_API_KEY?.trim()) {
        return {
          sent: false as const,
          reason: code ? `${code}: ${messageText}` : messageText,
        };
      }
    }
  }

  // 3) Optional Resend fallback
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      sent: false as const,
      reason:
        "Set CF_ACCOUNT_ID + CF_EMAIL_API_TOKEN (recommended), or INQUIRY_EMAIL binding, or RESEND_API_KEY",
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Leap Clothes Inquiries <${fromEmail}>`,
        to: [to],
        reply_to: message.replyTo,
        subject: message.subject,
        text: message.text,
        html: message.html,
        attachments: attachmentPayload.map((file) => ({
          filename: file.filename,
          content: file.content,
        })),
      }),
    });
    if (!response.ok) {
      const body = await response.text();
      return { sent: false as const, reason: body.slice(0, 300) };
    }
    return { sent: true as const, via: "resend" };
  } catch (error) {
    return {
      sent: false as const,
      reason: error instanceof Error ? error.message : "email failed",
    };
  }
}

async function notifyEmail(record: InquiryRecord) {
  const { subject, text, html } = buildInquiryEmail(record);
  const files = await loadEmailAttachments(record);
  return sendSiteEmail({
    subject,
    text,
    html,
    replyTo: record.email,
    attachments: files.map((file) => ({
      content: file.content,
      filename: file.filename,
      type: file.type,
      disposition: "attachment" as const,
    })),
  });
}

export async function createInquiry(
  input: InquiryInput,
  options?: { id?: string },
) {
  if (input.website?.trim()) {
    return {
      id: `LC-HP-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
  }

  const errors = validateInquiry(input);
  if (errors.length) {
    return { errors };
  }

  const record: InquiryRecord = {
    id: options?.id || makeInquiryId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    company: input.company.trim(),
    contactName: input.contactName.trim(),
    email: input.email.trim().toLowerCase(),
    country: input.country.trim(),
    productInterest: input.productInterest || "Custom / Other",
    moq: input.moq || "",
    fillPreference: input.fillPreference || "Undecided",
    message: input.message.trim(),
    timeline: input.timeline || "",
    attachments: input.attachments || [],
    attribution: input.attribution,
    status: "new",
    notes: "",
  };

  const kv = await getInquiryKv();
  await kv.put(`inquiry:${record.id}`, JSON.stringify(record));
  await kv.put(`inquiry:latest:${record.createdAt}:${record.id}`, record.id);

  const notify = await notifyEmail(record);
  const withNotify: InquiryRecord = {
    ...record,
    emailNotify: {
      sent: notify.sent,
      via: "via" in notify ? notify.via : undefined,
      id: "id" in notify ? notify.id : undefined,
      reason: "reason" in notify ? notify.reason : undefined,
      checkedAt: new Date().toISOString(),
    },
  };
  await kv.put(`inquiry:${record.id}`, JSON.stringify(withNotify));

  return {
    id: record.id,
    createdAt: record.createdAt,
    emailNotify: withNotify.emailNotify,
  };
}

export async function getEmailConfigStatus() {
  const env = await readEnv();
  const accountId = env.CF_ACCOUNT_ID?.trim() || "";
  return {
    hasAccountId: Boolean(accountId),
    accountIdValid: accountId ? isCloudflareAccountId(accountId) : false,
    accountIdHint: accountId
      ? accountId.includes("@")
        ? "looks-like-email"
        : `${accountId.slice(0, 4)}…${accountId.slice(-4)}`
      : "missing",
    hasEmailToken: Boolean(env.CF_EMAIL_API_TOKEN?.trim()),
    notifyEmail: env.INQUIRY_NOTIFY_EMAIL?.trim() || "corayusa@gmail.com",
    fromEmail: env.INQUIRY_FROM_EMAIL?.trim() || "welcome@leapclothes.com",
    hasSendEmailBinding: Boolean(env.INQUIRY_EMAIL?.send),
    hasResend: Boolean(env.RESEND_API_KEY?.trim()),
  };
}

export async function sendEmailDiagnostics() {
  const probe: InquiryRecord = {
    id: `LC-DIAG-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    company: "Email diagnostic",
    contactName: "Leap Clothes System",
    email: "noreply-diagnostic@leapclothes.com",
    country: "",
    productInterest: "Email pipeline check",
    moq: "",
    fillPreference: "Undecided",
    message:
      "This is an automated Cloudflare Email Sending diagnostic from leapclothes.com. Safe to ignore.",
    timeline: "",
    attachments: [],
  };
  const notify = await notifyEmail(probe);
  return {
    config: await getEmailConfigStatus(),
    notify: {
      sent: notify.sent,
      via: "via" in notify ? notify.via : undefined,
      id: "id" in notify ? notify.id : undefined,
      reason: "reason" in notify ? notify.reason : undefined,
      checkedAt: new Date().toISOString(),
    } satisfies EmailNotifyResult,
  };
}

export async function listInquiries(limit = 50) {
  const kv = await getInquiryKv();
  if (!kv.list) {
    return [] as InquiryRecord[];
  }

  const listed = await kv.list({ prefix: "inquiry:LC-", limit: 200 });
  const idKeys = listed.keys
    .map((k) => k.name)
    .filter((name) => /^inquiry:LC-[A-Z0-9]+$/i.test(name))
    .slice(0, limit);

  const legacy = await kv.list({ prefix: "inquiry:AD-", limit: 50 });
  const legacyKeys = legacy.keys
    .map((k) => k.name)
    .filter((name) => /^inquiry:AD-[A-Z0-9]+$/i.test(name));

  const keys = [...idKeys, ...legacyKeys].slice(0, limit);
  const records: InquiryRecord[] = [];
  for (const key of keys) {
    const raw = await kv.get(key);
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw) as InquiryRecord;
      records.push({
        ...parsed,
        attachments: parsed.attachments || [],
        status: normalizeInquiryStatus(parsed.status),
        notes: parsed.notes || "",
      });
    } catch {
      // skip corrupt
    }
  }

  records.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return records;
}

export async function getInquiry(id: string) {
  if (!/^LC-[A-Z0-9]+$/i.test(id) && !/^AD-[A-Z0-9]+$/i.test(id)) {
    return null;
  }
  const kv = await getInquiryKv();
  const raw = await kv.get(`inquiry:${id}`);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as InquiryRecord;
    return {
      ...parsed,
      attachments: parsed.attachments || [],
      status: normalizeInquiryStatus(parsed.status),
      notes: parsed.notes || "",
    } satisfies InquiryRecord;
  } catch {
    return null;
  }
}

export async function updateInquiryFollowUp(
  id: string,
  patch: {
    status?: InquiryStatus;
    notes?: string;
    nextFollowUpAt?: string | null;
  },
) {
  const existing = await getInquiry(id);
  if (!existing) {
    return { ok: false as const, error: "Inquiry not found." };
  }

  if (patch.status && !(INQUIRY_STATUSES as readonly string[]).includes(patch.status)) {
    return { ok: false as const, error: "Invalid status." };
  }

  let nextFollowUpAt = existing.nextFollowUpAt;
  if (patch.nextFollowUpAt === null) {
    nextFollowUpAt = undefined;
  } else if (typeof patch.nextFollowUpAt === "string") {
    const trimmed = patch.nextFollowUpAt.trim();
    if (!trimmed) {
      nextFollowUpAt = undefined;
    } else {
      const parsed = Date.parse(trimmed);
      if (!Number.isFinite(parsed)) {
        return { ok: false as const, error: "Invalid follow-up date." };
      }
      nextFollowUpAt = new Date(parsed).toISOString();
    }
  }

  const updated: InquiryRecord = {
    ...existing,
    status: patch.status ?? existing.status ?? "new",
    notes:
      typeof patch.notes === "string" ? patch.notes.trim().slice(0, 2000) : existing.notes || "",
    nextFollowUpAt,
    updatedAt: new Date().toISOString(),
  };

  const kv = await getInquiryKv();
  await kv.put(`inquiry:${updated.id}`, JSON.stringify(updated));
  return { ok: true as const, inquiry: updated };
}

export type AttentionInquiry = InquiryRecord & {
  attention: AttentionReason;
};

export async function listAttentionInquiries(limit = 200) {
  const records = await listInquiries(limit);
  const now = Date.now();
  const flagged: AttentionInquiry[] = [];
  for (const record of records) {
    const attention = getAttentionReason(record, now);
    if (!attention) continue;
    flagged.push({ ...record, attention });
  }
  return flagged;
}

export async function sendOverdueDigest(options?: { dryRun?: boolean }) {
  const items = await listAttentionInquiries(200);
  const summary = items.map((item) => ({
    id: item.id,
    status: normalizeInquiryStatus(item.status),
    attention: item.attention,
    contactName: item.contactName,
    email: item.email,
    company: item.company || "",
    createdAt: item.createdAt,
    nextFollowUpAt: item.nextFollowUpAt || null,
  }));

  if (options?.dryRun) {
    return { dryRun: true as const, count: summary.length, items: summary };
  }

  if (!summary.length) {
    return {
      dryRun: false as const,
      count: 0,
      items: summary,
      notify: {
        sent: true as const,
        via: "skipped-empty",
        checkedAt: new Date().toISOString(),
      },
    };
  }

  const lines = summary.map(
    (item) =>
      `- ${item.id} [${item.attention}] status=${item.status} · ${item.contactName} <${item.email}> · ${item.company || "—"} · created ${item.createdAt}${item.nextFollowUpAt ? ` · follow-up ${item.nextFollowUpAt}` : ""}`,
  );
  const subject = `[Leap Clothes] ${summary.length} inquiry SLA alert${summary.length === 1 ? "" : "s"}`;
  const text = [
    `Attention needed on ${summary.length} inquiry record(s).`,
    "",
    ...lines,
    "",
    "Open: https://leapclothes.com/admin/inquiries",
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#14284a">
      <h2 style="margin:0 0 12px">Inquiry SLA alerts</h2>
      <p>${summary.length} record(s) need attention (first-response &gt;24h still new, or follow-up date passed).</p>
      <ul>${summary
        .map(
          (item) =>
            `<li><strong>${item.id}</strong> · ${item.attention} · ${item.status}<br/>${item.contactName} &lt;${item.email}&gt; · ${item.company || "—"}</li>`,
        )
        .join("")}</ul>
      <p><a href="https://leapclothes.com/admin/inquiries">Open inquiry inbox</a></p>
    </div>
  `;

  const notify = await sendSiteEmail({ subject, text, html });
  return {
    dryRun: false as const,
    count: summary.length,
    items: summary,
    notify: {
      sent: notify.sent,
      via: "via" in notify ? notify.via : undefined,
      id: "id" in notify ? notify.id : undefined,
      reason: "reason" in notify ? notify.reason : undefined,
      checkedAt: new Date().toISOString(),
    } satisfies EmailNotifyResult,
  };
}

export async function getInquiryFile(key: string) {
  if (!key.startsWith("inquiry-file:")) return null;
  const kv = await getInquiryKv();
  const raw = await kv.get(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as {
      name: string;
      type: string;
      size: number;
      contentBase64: string;
    };
  } catch {
    return null;
  }
}
