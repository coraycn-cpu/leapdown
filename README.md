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

Dashboard variables (do not also hardcode the same names in `cloudflare.config.ts`):

- `INQUIRY_ADMIN_KEY` (secret)
- `INQUIRY_NOTIFY_EMAIL=corayusa@gmail.com`
- `INQUIRY_FROM_EMAIL=welcome@leapclothes.com` (optional)
- `NEXT_PUBLIC_SITE_URL=https://leapclothes.com`

Email delivery options (pick one):

1. **Resend (recommended if Workers Git deploy keeps failing on Email bindings)**  
   Add secret `RESEND_API_KEY`, then inquiries email `corayusa@gmail.com`.
2. **Cloudflare Email Sending**  
   Only after a green deploy: Bindings → Send Email → name `INQUIRY_EMAIL`, destination `corayusa@gmail.com`.  
   An empty Email binding (value `—`) will break deploys — delete it first.

Inbox: `https://leapclothes.com/admin/inquiries?key=YOUR_KEY`

Company / sourcing desk: 东莞市捡麦供应链有限公司 · 东莞市虎门太沙路39号2楼201 · Yam · WhatsApp `+8613392382888`.

## Brand assets

- Logos: `public/brand/`
- Module photography: `public/images/`
