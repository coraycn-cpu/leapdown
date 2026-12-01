# Leap Clothes / 立品服饰

B2B website for Leap Clothes (`leapclothes.com`) — a China-based duck & goose down jacket OEM/ODM factory for international clothing brands. Youthful fashion visual system, SEO / GEO / AEO foundations, products, insights, and Cloudflare KV inquiry flow.

## Stack

- Next.js App Router surface on **vinext** (Vite)
- Deploy target: **Cloudflare Workers**
- Tailwind CSS + shadcn/ui
- Inquiry persistence: **Cloudflare KV** (`INQUIRIES`)

## Docs

- Product requirements: [`docs/REQUIREMENTS.md`](./docs/REQUIREMENTS.md)

## Local development

```bash
npm install --legacy-peer-deps
npm run dev
```

Default local port: `3417`.

## Cloudflare deploy

```bash
npm run deploy
```

Set production origin to `https://leapclothes.com` (already wired in `cloudflare.config.ts` / `.env.example`).

Authenticate with Cloudflare (`npx cf auth login` or API token) before the first deploy.

## Brand assets

- Logos: `public/brand/`
- Module photography: `public/images/`
