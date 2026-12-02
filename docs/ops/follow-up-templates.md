# Follow-up templates (English) — Yam / sourcing desk

Use after the first reply. Keep the inquiry ID in every thread.

---

## 48-hour nudge (no reply yet)

### Subject

`Re: {Inquiry ID} — quick check-in from Leap Clothes`

### Body

```text
Hi {Contact Name},

Just checking in on {Inquiry ID}. Happy to adjust the brief if your MOQ, climate market, or timing changed.

If it helps, you can:
1) Reply with any missing tech notes / references
2) WhatsApp Yam at +8613392382888 and mention {Inquiry ID}
3) Use our quote prep checklist: https://leapclothes.com/resources/oem-brief

No rush if you are still aligning internally—reply when ready and we will pick up within 24 hours.

Best regards,
Yam
Leap Clothes / 立品服饰
https://leapclothes.com
```

---

## 7-day soft close / reopen

### Subject

`Re: {Inquiry ID} — still helpful to quote this season?`

### Body

```text
Hi {Contact Name},

Circling back on {Inquiry ID}. If this program is paused, no problem—reply “pause” and we will close the loop for now.

If you are still planning a pilot, tell us:
- Updated timing / drop window
- Colorway count for the first run
- Duck vs goose preference (or undecided)

We can reopen quoting quickly once those are clear.

Best regards,
Yam
Leap Clothes / 立品服饰
https://leapclothes.com
```

---

## Ops checklist

1. New inquiry → first reply within 24h (`first-reply-template.md`)
2. Set next follow-up date in `/admin/inquiries` (e.g. +2 days)
3. If still quiet → 48h nudge
4. If still quiet → 7-day soft close; mark status `lost` or leave note
5. Daily optional: `POST /api/inquiries/overdue-digest?key=…` for email SLA digest
