# QuickCash LP — Frontend

Separate Next.js + TypeScript frontend for the QuickCash US personal-loan lead landing page.

## Requirements
- Node.js 20.9+
- Backend API running separately (default: `http://localhost:5000/api/v1`)

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Backend contract
The form submits JSON to `POST ${NEXT_PUBLIC_API_URL}/lead` with applicant fields, a `consent` object, and a `tracking` object. The backend must independently validate every field, derive IP and UTC timestamp from the request, perform ZIP-to-state and email MX validation, verify bot protection, normalize phone to E.164, encrypt DOB and income, detect 30-day duplicates, and persist immutable consent evidence. Never trust client-supplied IP, timestamp, consent version, or consent text as authoritative evidence.

## Before production
1. Replace QuickCash branding and all company placeholders with approved legal details.
2. Legal counsel must provide the exact required and optional consent text, version ID, policy URLs, APR example, advertiser disclosure and physical address. The current consent copy is explicitly a review placeholder, not approved legal language.
3. Add and verify Cloudflare Turnstile (or another approved bot-protection provider) and require server-side verification. A honeypot alone is not sufficient.
4. Connect real policy, unsubscribe and contact endpoints; current footer anchors are placeholders.
5. Ensure the backend enforces consent versioning, stores exact displayed text and evidence, applies suppression before all outreach, and retains records for the required period.
6. Configure HTTPS, CSP/HSTS/security headers at the hosting layer and test on iPhone Safari, Android Chrome and desktop.
7. Confirm ZIP validation against the backend ZIP reference table. Frontend validates ZIP format only.
8. Configure analytics to receive event names only; do not forward form fields or PII.

## Notes
- `robots: noindex,nofollow` is configured in metadata.
- Email can be prefilled with `?email=someone@example.com`.
- Tracking parameters captured: `utm_source`, `utm_medium`, `utm_campaign`, `list`, `sid`, `cid`.
- The API URL and form/consent versions are configured through environment variables.
