interface KVNamespace {
  get(key: string, options?: { type?: "text" | "json" | "arrayBuffer" | "stream" }): Promise<string | null>;
  put(
    key: string,
    value: string,
    options?: { expirationTtl?: number; metadata?: Record<string, unknown> },
  ): Promise<void>;
  list(options?: {
    prefix?: string;
    limit?: number;
    cursor?: string;
  }): Promise<{ keys: { name: string; metadata?: unknown }[]; list_complete: boolean; cursor?: string }>;
  delete(key: string): Promise<void>;
}

declare module "cloudflare:workers" {
  export const env: CloudflareEnv;
}

interface R2ObjectBody {
  arrayBuffer(): Promise<ArrayBuffer>;
  httpMetadata?: { contentType?: string };
}

interface R2Bucket {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
  get(key: string): Promise<R2ObjectBody | null>;
}

interface CloudflareEnv {
  INQUIRIES?: KVNamespace;
  INQUIRY_FILES?: R2Bucket;
  ASSETS?: unknown;
  NEXT_PUBLIC_SITE_URL?: string;
  INQUIRY_NOTIFY_EMAIL?: string;
  INQUIRY_ADMIN_KEY?: string;
  RESEND_API_KEY?: string;
}
