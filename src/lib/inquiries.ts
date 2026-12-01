import { siteConfig } from "@/content/site";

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
};

export type InquiryRecord = Omit<InquiryInput, "website"> & {
  id: string;
  createdAt: string;
  attachments: InquiryAttachment[];
};

type KvLike = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  list?(options?: {
    prefix?: string;
    limit?: number;
    cursor?: string;
  }): Promise<{ keys: { name: string }[]; list_complete: boolean; cursor?: string }>;
};

type R2Like = {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
  get(key: string): Promise<{
    arrayBuffer(): Promise<ArrayBuffer>;
    httpMetadata?: { contentType?: string };
  } | null>;
};

const memoryStore = new Map<string, string>();
const memoryFiles = new Map<string, { bytes: Uint8Array; type: string }>();

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "application/pdf",
]);
const MAX_FILES = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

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

function memoryR2(): R2Like {
  return {
    async put(key, value, options) {
      const bytes =
        typeof value === "string"
          ? new TextEncoder().encode(value)
          : value instanceof Uint8Array
            ? value
            : new Uint8Array(value);
      memoryFiles.set(key, {
        bytes,
        type: options?.httpMetadata?.contentType || "application/octet-stream",
      });
    },
    async get(key) {
      const hit = memoryFiles.get(key);
      if (!hit) return null;
      return {
        async arrayBuffer() {
          return hit.bytes.buffer.slice(
            hit.bytes.byteOffset,
            hit.bytes.byteOffset + hit.bytes.byteLength,
          );
        },
        httpMetadata: { contentType: hit.type },
      };
    },
  };
}

async function readEnv(): Promise<{
  INQUIRIES?: KvLike;
  INQUIRY_FILES?: R2Like;
  INQUIRY_ADMIN_KEY?: string;
  RESEND_API_KEY?: string;
  INQUIRY_NOTIFY_EMAIL?: string;
}> {
  const fromProcess = {
    INQUIRY_ADMIN_KEY: process.env.INQUIRY_ADMIN_KEY,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    INQUIRY_NOTIFY_EMAIL: process.env.INQUIRY_NOTIFY_EMAIL,
  };
  try {
    const { env } = await import("cloudflare:workers");
    return {
      INQUIRIES: env.INQUIRIES,
      INQUIRY_FILES: env.INQUIRY_FILES,
      INQUIRY_ADMIN_KEY: env.INQUIRY_ADMIN_KEY || fromProcess.INQUIRY_ADMIN_KEY,
      RESEND_API_KEY: env.RESEND_API_KEY || fromProcess.RESEND_API_KEY,
      INQUIRY_NOTIFY_EMAIL:
        env.INQUIRY_NOTIFY_EMAIL || fromProcess.INQUIRY_NOTIFY_EMAIL,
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

async function getInquiryFiles(): Promise<R2Like> {
  const env = await readEnv();
  if (env.INQUIRY_FILES) return env.INQUIRY_FILES;
  return memoryR2();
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

  const bucket = await getInquiryFiles();
  const attachments: InquiryAttachment[] = [];

  for (const file of files) {
    if (!ALLOWED_TYPES.has(file.type)) {
      errors.push(`${file.name}: only JPG, PNG, WEBP, GIF, or PDF allowed.`);
      continue;
    }
    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      errors.push(`${file.name}: each file must be under 5MB.`);
      continue;
    }

    const key = `inquiry/${inquiryId}/${Date.now()}-${safeFileName(file.name)}`;
    const bytes = new Uint8Array(await file.arrayBuffer());
    await bucket.put(key, bytes, {
      httpMetadata: { contentType: file.type },
    });
    attachments.push({
      key,
      name: file.name,
      type: file.type,
      size: file.size,
    });
  }

  return { attachments, errors };
}

function uint8ToBase64(bytes: Uint8Array) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function notifyEmail(record: InquiryRecord) {
  const env = await readEnv();
  const to = env.INQUIRY_NOTIFY_EMAIL?.trim() || siteConfig.email;
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false as const, reason: "RESEND_API_KEY not set" };
  }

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
    "",
    "Message:",
    record.message,
  ].join("\n");

  const emailAttachments: { filename: string; content: string }[] = [];
  if (record.attachments.length) {
    const bucket = await getInquiryFiles();
    for (const file of record.attachments.slice(0, 3)) {
      const obj = await bucket.get(file.key);
      if (!obj) continue;
      const buffer = new Uint8Array(await obj.arrayBuffer());
      emailAttachments.push({
        filename: file.name,
        content: uint8ToBase64(buffer),
      });
    }
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Leap Clothes Inquiries <onboarding@resend.dev>",
        to: [to],
        subject,
        text,
        attachments: emailAttachments.length ? emailAttachments : undefined,
      }),
    });
    if (!response.ok) {
      const body = await response.text();
      return { sent: false as const, reason: body.slice(0, 300) };
    }
    return { sent: true as const };
  } catch (error) {
    return {
      sent: false as const,
      reason: error instanceof Error ? error.message : "email failed",
    };
  }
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
  };

  const kv = await getInquiryKv();
  await kv.put(`inquiry:${record.id}`, JSON.stringify(record));
  await kv.put(`inquiry:latest:${record.createdAt}:${record.id}`, record.id);

  void notifyEmail(record);

  return { id: record.id, createdAt: record.createdAt };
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
      });
    } catch {
      // skip corrupt
    }
  }

  records.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return records;
}

export async function getInquiryFile(key: string) {
  if (!key.startsWith("inquiry/")) return null;
  const bucket = await getInquiryFiles();
  return bucket.get(key);
}
