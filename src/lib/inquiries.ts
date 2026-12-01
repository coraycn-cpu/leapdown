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
};

export type InquiryRecord = Omit<InquiryInput, "website"> & {
  id: string;
  createdAt: string;
};

type KvLike = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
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
  };
}

async function getInquiryKv(): Promise<KvLike> {
  try {
    const { env } = await import("cloudflare:workers");
    if (env.INQUIRIES) {
      return env.INQUIRIES;
    }
  } catch {
    // Running outside workerd (plain Next) or binding not ready.
  }
  return memoryKv();
}

function makeId() {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(16).slice(2, 10);
  return `AD-${rand.toUpperCase()}`;
}

export function validateInquiry(input: InquiryInput) {
  const errors: string[] = [];
  if (!input.company?.trim()) errors.push("Company is required.");
  if (!input.contactName?.trim()) errors.push("Contact name is required.");
  if (!input.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.push("A valid work email is required.");
  }
  if (!input.country?.trim()) errors.push("Country / region is required.");
  if (!input.message?.trim() || input.message.trim().length < 20) {
    errors.push("Please describe your project in at least 20 characters.");
  }
  return errors;
}

export async function createInquiry(input: InquiryInput) {
  if (input.website?.trim()) {
    return {
      id: `AD-HP-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
  }

  const errors = validateInquiry(input);
  if (errors.length) {
    return { errors };
  }

  const record: InquiryRecord = {
    id: makeId(),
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
  };

  const kv = await getInquiryKv();
  await kv.put(`inquiry:${record.id}`, JSON.stringify(record));
  await kv.put(`inquiry:latest:${record.createdAt}:${record.id}`, record.id);

  return { id: record.id, createdAt: record.createdAt };
}
