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

### Inquiry inbox & email

1. In the Worker settings, add secret **`INQUIRY_ADMIN_KEY`** (long random string).
2. Enable **Cloudflare Email Sending** for `leapclothes.com`, verify **`corayusa@gmail.com`**.
3. Keep **Send Email** binding only in Dashboard (do not put it in `cloudflare.config.ts` — Git deploy fails):
   - Binding name: `INQUIRY_EMAIL`
   - Optional destination: `corayusa@gmail.com`
4. After each successful deploy, confirm the `INQUIRY_EMAIL` binding still exists; re-add if missing.
5. Open inbox: `https://leapclothes.com/admin/inquiries?key=YOUR_KEY`

Company / sourcing desk: 东莞市捡麦供应链有限公司 · 东莞市虎门太沙路39号2楼201 · Yam · WhatsApp `+8613392382888`.

## Brand assets

- Logos: `public/brand/`
- Module photography: `public/images/`
