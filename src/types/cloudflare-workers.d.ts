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

interface CloudflareEnv {
  INQUIRIES?: KVNamespace;
  ASSETS?: unknown;
  NEXT_PUBLIC_SITE_URL?: string;
  INQUIRY_NOTIFY_EMAIL?: string;
  INQUIRY_ADMIN_KEY?: string;
  RESEND_API_KEY?: string;
}
