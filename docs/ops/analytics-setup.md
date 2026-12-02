# Analytics & Search Console checklist (Sprint 2.1)

## Already in the product

- First-touch UTM + landing path captured in browser `sessionStorage`
- Inquiry records store `attribution` (utm_*, landingPath, referrer, userAgent)
- Admin inbox shows Attribution line
- Notification email includes Attribution
- Client events POST to `/api/events` → KV keys `analytics:*` (90-day TTL)
  - `page_view`, `cta_click`, `inquire_submit`, `whatsapp_click`

## Manual setup (owner)

1. **Google Search Console**  
   - Add `https://leapclothes.com`  
   - Verify via DNS TXT or HTML file  
   - Submit `https://leapclothes.com/sitemap.xml`

2. **Bing Webmaster** (optional)  
   - Import from GSC or verify domain  
   - Submit sitemap

3. **Cloudflare Web Analytics** (recommended lightweight)  
   - Workers & Pages → leapdown → Analytics  
   - Or add CF Web Analytics beacon site token if preferred

4. **UTM conventions**  
   - LinkedIn: `?utm_source=linkedin&utm_medium=social&utm_campaign=weekly`  
   - Email signature: `?utm_source=email&utm_medium=signature&utm_campaign=yam`  
   - Partner dirs: `?utm_source={partner}&utm_medium=referral`

## Verify

1. Open `/inquire?utm_source=test&utm_medium=qa`  
2. Submit a test inquiry  
3. Confirm admin Attribution shows `src=test · med=qa`  
4. Confirm WhatsApp float click does not break navigation
