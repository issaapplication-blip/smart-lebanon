# SMART LEBANON owner administration

## Access
- Production route: https://smart-lebanon.pages.dev/admin/
- Owner identity: issaapplication@gmail.com
- Authentication: Cloudflare Access email one-time PIN.
- A single Cloudflare Access application protects both `/admin*` and `/api/admin*` using the exact owner email and one shared JWT audience. Keep the UI and API under the same Access application so browser API calls do not trigger a second login flow.
- Admin API validates the signed Cloudflare Access JWT and the dedicated API audience. Do not add client-side passwords or expose API secrets.

## Content workflow
- Categories: jobs, education, services, offers, digital.
- New entries default to draft.
- Publishing requires an HTTPS source URL and a real calendar verification date that is not in the future. An expiry date cannot precede verification, and already-expired listings cannot be published.
- The published counter excludes expired records and therefore matches the public listing filter.
- Optional expiry dates prevent expired entries from appearing publicly.
- Archive is a soft state transition; it does not erase the record.
- The public homepage fetches only published, non-expired entries.
- Do not create fictional listings or use test data in production.

## Storage and audit
- Cloudflare D1 database: smart-lebanon-content.
- Production Pages binding: SMART_DB.
- Tables: content_items, admin_audit_log.
- Create, update, and archive operations are recorded with the owner email and timestamp.

## Monitoring scope
- The dashboard checks Pages Function availability and D1 connectivity. Its metrics load independently so one failed monitor does not hide successful database or content checks.
- Telegram bot health is checked through the bot's public `/health` endpoint; this verifies Worker HTTP health only, not Telegram API delivery or group messaging. Test actual bot replies separately in Telegram.
- GitHub Actions latest-run status is displayed in the dashboard. Cloudflare Pages deployment status remains independently verifiable in the Cloudflare dashboard.

## Manual acceptance checks
1. Open the admin route and sign in with the approved email.
2. Confirm another email is denied by Access.
3. Create a draft and verify it is not public.
4. Publish only a real item with a valid HTTPS source and verification date.
5. Confirm it appears in the homepage listings.
6. Archive it and confirm it disappears from the public listings.
7. Confirm the audit counter increments after each change.
