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

Follow Cloudflare Email Service docs:
- Workers binding API: https://developers.cloudflare.com/email-service/api/send-emails/workers-api/
- REST API (used by this project for Git deploys): https://developers.cloudflare.com/email-service/api/send-emails/rest-api/

**Important:** delete any empty Dashboard binding named `INQUIRY_EMAIL` (value `—`). That incomplete Email binding breaks Workers Git deploys.

Deploy note: `cf deploy --prebuilt` aborts in CI ("local configuration differs from the remote configuration") when the Dashboard has plain variables that `cloudflare.config.ts` does not declare. Non-secret values (`CF_ACCOUNT_ID`, notify/from email, site URL) and the KV id are therefore declared in `cloudflare.config.ts`. `CF_EMAIL_API_TOKEN` and `INQUIRY_ADMIN_KEY` are declared as `bindings.secret()` and must exist in the Dashboard as type **Secret** (not plain Variable).

Dashboard variables (reference):

- `INQUIRY_ADMIN_KEY` (secret)
- `INQUIRY_NOTIFY_EMAIL=corayusa@gmail.com`
- `INQUIRY_FROM_EMAIL=welcome@leapclothes.com`
- `NEXT_PUBLIC_SITE_URL=https://leapclothes.com`
- `CF_ACCOUNT_ID` = your Cloudflare account id
- `CF_EMAIL_API_TOKEN` = API token with Email Sending permission (secret)

Inbox: `https://leapclothes.com/admin/inquiries?key=YOUR_KEY`

Email diagnostics (admin key required):

- `GET /api/inquiries/email-status?key=YOUR_KEY` — config check (Account ID format, token present)
- `POST /api/inquiries/email-status?key=YOUR_KEY` — send a test email and return the Cloudflare error if any

`CF_ACCOUNT_ID` must be the 32-character hex Account ID from the Cloudflare sidebar — never an email address.

Company / sourcing desk: 东莞市捡麦供应链有限公司 · 东莞市虎门太沙路39号2楼201 · Yam · WhatsApp `+8613392382888`.

## Brand assets

- Logos: `public/brand/`
- Module photography: `public/images/`

Render photos with `SiteImage` / `BackgroundImage` (`src/components/ui/site-image.tsx`) and always pass `sizes`. Every build generates resized WebP copies from `public/images/` into `public/_img/` (git-ignored), so adding or replacing an original needs no extra step; run `npm run images` to generate them on their own.
