# Inquiry SLA digest (email)

## What it covers

- **first_response_sla**: status still `new` after 24 hours
- **follow_up_overdue**: `nextFollowUpAt` is in the past (and not won/lost)

## Endpoints (admin key required)

```bash
# Preview JSON list
curl -s "https://leapclothes.com/api/inquiries/overdue-digest?key=YOUR_KEY"

# Dry-run (no email)
curl -s -X POST "https://leapclothes.com/api/inquiries/overdue-digest?key=YOUR_KEY" \
  -H 'content-type: application/json' \
  -d '{"dryRun":true}'

# Send digest to INQUIRY_NOTIFY_EMAIL
curl -s -X POST "https://leapclothes.com/api/inquiries/overdue-digest?key=YOUR_KEY" \
  -H 'content-type: application/json' \
  -d '{}'
```

Also available as buttons on `/admin/inquiries?key=…`.

## Suggested schedule

- Daily 09:00 Asia/Shanghai via Cloudflare Cron Trigger, GitHub Actions, or any scheduler that can POST the URL with the admin key.
- Do not put the admin key in a public repo; store it as a secret in the scheduler.

## Note on Workers cron

This project’s Worker entrypoint is vinext’s fetch handler. Prefer an external daily POST (or Dashboard Cron → Worker HTTP) rather than rewriting the vinext entry for `scheduled()`.
