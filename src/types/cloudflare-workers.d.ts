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

interface SendEmail {
  send(message: {
    to?:
      | string
      | { email: string; name: string }
      | Array<string | { email: string; name: string }>;
    from: string | { email: string; name: string };
    subject: string;
    text?: string;
    html?: string;
    replyTo?: string | { email: string; name: string };
    attachments?: Array<{
      content: string | ArrayBuffer | ArrayBufferView;
      filename: string;
      type: string;
      disposition: "attachment" | "inline";
      contentId?: string;
    }>;
  }): Promise<{ messageId: string }>;
}

interface CloudflareEnv {
  INQUIRIES?: KVNamespace;
  INQUIRY_EMAIL?: SendEmail;
  ASSETS?: unknown;
  NEXT_PUBLIC_SITE_URL?: string;
  INQUIRY_NOTIFY_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
  INQUIRY_ADMIN_KEY?: string;
  RESEND_API_KEY?: string;
  CF_ACCOUNT_ID?: string;
  CF_EMAIL_API_TOKEN?: string;
}

// vinext / workers-types may expose `Env`; keep both aligned.
interface Env extends CloudflareEnv {}

declare module "cloudflare:workers" {
  export const env: CloudflareEnv;
}
