# Deployment Readiness

## Current release decision

**Status: deployed to the independent Cloudflare Pages project; automated CI passed; manual cross-device QA remains.**

Production URL: https://smart-lebanon.pages.dev/

The source is a static HTML/CSS/JavaScript site. It has no server runtime, build step, account system, database, secrets, payment flow, analytics, or external API dependency. Its launch content is editorial guidance, not a live list of opportunities or partner businesses.

## Verified repository state

- GitHub repository: `issaapplication-blip/smart-lebanon`.
- Production branch: `main`.
- Project structure: application files in the root, documentation in `docs/`, tests in `tests/`, and five operating skills in `.agents/skills/`.
- Local validation: `npm test` passed 6/6; `npm run check` passed, including `node --check app.js`.
- GitHub Actions quality workflow completed successfully on deployed commit `66258ead9862c96c4f47c2a795c0464046aeef01`.
- Local HTTP smoke check returned HTTP 200 for the homepage, stylesheet, JavaScript, and favicon.
- No deployment workflow, Cloudflare token, environment secret, or production credential is stored in this repository.

## Verified Cloudflare Pages deployment

Cloudflare account API confirms:

- Project: `smart-lebanon` (independent project ID `175a2602-e3da-4529-87ee-476942c0877f`).
- Assigned hostname: `smart-lebanon.pages.dev`.
- Repository source: GitHub, owner `issaapplication-blip`, repository `smart-lebanon`.
- Production branch: `main`; Git deployments and production deployments enabled.
- Build command: blank.
- Build output directory: `.`.
- Root directory: `/`.
- Environment variables: none.
- `uses_functions`: false.
- Latest production deployment ID: `82ee7529-ffb5-4a3e-8cfe-9da6f83e7e9b`.
- Deployed commit: `66258ead9862c96c4f47c2a795c0464046aeef01`.
- Cloudflare deployment stages `queued`, `initialize`, `clone_repo`, `build`, and `deploy`: all successful.

The project is isolated from the existing `rafiq-lebanon` Pages project. No RAFIQ repository, URL, Worker, database, binding, secret, or deployment setting was changed.

## Cost and scope controls

- The site uses static hosting and no paid runtime services.
- No custom domain, paid add-on, database, Worker, API, analytics, or environment secret was configured.
- Keep future work within free service allowances; do not enable paid upgrades without separate approval.
- Do not reuse any other application's hostname, repository, Worker, database, secrets, or bindings.

## Release checklist

- [x] Repository structure verified on `main`.
- [x] Local test suite passes (6/6).
- [x] JavaScript syntax check passes.
- [x] GitHub Actions quality workflow passes on the deployed commit.
- [x] Local HTTP smoke check confirms all root assets return 200.
- [x] Independent Cloudflare Pages project exists and is connected to the correct repository and branch.
- [x] Cloudflare production deployment completed successfully for the recorded commit.
- [x] No live job, scholarship, offer, or institution is presented as verified.
- [x] No backend, secrets, or paid dependencies are required by the current MVP.
- [ ] Manual browser QA for Arabic, English, French, search, category navigation, mobile menu, keyboard access, and responsive layouts.
- [ ] Screen-reader and cross-device review.
- [ ] Confirm runtime console has no errors using a browser with available inspection capability.

## Rollback

If a future deployment fails, do not change any unrelated Cloudflare project. Inspect only the SMART LEBANON deployment logs, fix the repository on a separate commit, rerun CI, and retry only after confirming the target project and branch.


## SMART LEBANON owner console deployment notes

The owner console is served at `/admin/` and is protected by two Cloudflare Access self-hosted applications: one for the admin page path and one for `/api/admin`. Both use the One-time PIN identity provider and allow only `issaapplication@gmail.com`. The Pages Function validates the signed Access JWT, issuer, audience, expiry, and exact owner email before any admin data operation.

Production Pages Functions bind the D1 database as `SMART_DB`. Tables `content_items` and `admin_audit_log` are created in the D1 database `smart-lebanon-content`. Public API output includes only published and unexpired records. Publishing requires an HTTPS source and verification date; no seed/demo records are inserted.

Manual production verification remains required: authenticate as the approved owner, create a draft, publish only a genuinely verified record, confirm it appears on the homepage, and verify a different email is denied. Telegram status is not represented as live in the console.
