import type { InquiryAttribution } from "@/lib/attribution";

export type LeadRecord = {
  id: string;
  email: string;
  name?: string;
  company?: string;
  magnet: string;
  createdAt: string;
  attribution?: InquiryAttribution;
};

type KvLike = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  list?(options?: {
    prefix?: string;
    limit?: number;
  }): Promise<{ keys: { name: string }[]; list_complete: boolean }>;
};

const memoryStore = new Map<string, string>();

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

async function getLeadKv(): Promise<KvLike> {
  try {
    const { env } = await import("cloudflare:workers");
    const kv = (env as { INQUIRIES?: KvLike }).INQUIRIES;
    if (kv) return kv;
  } catch {
    // local fallback
  }
  return memoryKv();
}

function makeLeadId() {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(16).slice(2, 10);
  return `LD-${rand.toUpperCase()}`;
}

export function validateLeadEmail(email: string) {
  return Boolean(email?.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()));
}

export async function createLead(input: {
  email: string;
  name?: string;
  company?: string;
  magnet: string;
  attribution?: InquiryAttribution;
  website?: string;
}) {
  if (input.website?.trim()) {
    return { id: `LD-HP-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString() };
  }
  if (!validateLeadEmail(input.email)) {
    return { errors: ["A valid work email is required."] };
  }
  if (!input.magnet?.trim()) {
    return { errors: ["Magnet slug is required."] };
  }

  const record: LeadRecord = {
    id: makeLeadId(),
    email: input.email.trim().toLowerCase(),
    name: input.name?.trim() || undefined,
    company: input.company?.trim() || undefined,
    magnet: input.magnet.trim().slice(0, 64),
    createdAt: new Date().toISOString(),
    attribution: input.attribution,
  };

  const kv = await getLeadKv();
  await kv.put(`lead:${record.id}`, JSON.stringify(record));
  await kv.put(`lead:latest:${record.createdAt}:${record.id}`, record.id);

  return { id: record.id, createdAt: record.createdAt };
}

export async function listLeads(limit = 100) {
  const kv = await getLeadKv();
  if (!kv.list) return [] as LeadRecord[];

  const listed = await kv.list({ prefix: "lead:LD-", limit: 200 });
  const keys = listed.keys
    .map((k) => k.name)
    .filter((name) => /^lead:LD-[A-Z0-9]+$/i.test(name))
    .slice(0, limit);

  const records: LeadRecord[] = [];
  for (const key of keys) {
    const raw = await kv.get(key);
    if (!raw) continue;
    try {
      records.push(JSON.parse(raw) as LeadRecord);
    } catch {
      // skip
    }
  }
  records.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return records;
}
