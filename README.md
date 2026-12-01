# AURORA DOWN

B2B website for a China-based duck & goose down jacket OEM/ODM factory, aimed at international clothing brands. Built for organic acquisition with SEO / GEO / AEO foundations, plus products, insights, and a simple inquiry flow.

## Stack

- Next.js App Router surface on **vinext** (Vite)
- Deploy target: **Cloudflare Workers**
- Tailwind CSS + shadcn/ui
- Inquiry persistence: **Cloudflare KV** (`INQUIRIES`)

## Docs

- Product requirements: [`docs/REQUIREMENTS.md`](./docs/REQUIREMENTS.md)

## Local development

```bash
npm install
npm run dev          # vinext / Vite after Cloudflare init
# or, while Next toolchain remains:
npm run dev:next
```

Open the printed local URL (default vinext port is often `3001`).

## Cloudflare deploy

```bash
# Build + deploy to Workers
npm run deploy

# Optional: dry-run packaging
npx @vinext/cloudflare deploy --dry-run
```

Set `NEXT_PUBLIC_SITE_URL` to your production origin so canonical URLs, Open Graph, sitemap, and `llms.txt` stay accurate.

Authenticate with Cloudflare (`npx cf auth login` or `CLOUDFLARE_API_TOKEN` + account id) before the first deploy.

## Key routes

| Path | Purpose |
|------|---------|
| `/` | Brand homepage |
| `/products` | Product programs |
| `/insights` | SEO article system |
| `/faq` | AEO FAQ |
| `/inquire` | B2B inquiry form |
| `/llms.txt` | GEO machine-readable summary |
| `/sitemap.xml` | Search sitemap |
| `/robots.txt` | Crawler policy |

## Inquiry API

`POST /api/inquiries` accepts JSON company/contact/email/country/message fields and returns an inquiry id. On Workers, records are written to KV; without the binding, the API falls back to in-memory storage for local smoke tests.
