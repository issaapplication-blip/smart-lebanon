# Deployment Readiness

## Current release decision

**Status: repository prepared; CI passed; hosting not provisioned; not published.**

The source is a static HTML/CSS/JavaScript site. It has no server runtime, build step, account system, database, secrets, payment flow, analytics, or external API dependency. Its launch content is editorial guidance, not a live list of opportunities or partner businesses.

## Verified repository state

- GitHub repository: `issaapplication-blip/smart-lebanon`.
- Production branch: `main`.
- Project structure: application files in the root, documentation in `docs/`, tests in `tests/`, and five operating skills in `.agents/skills/`.
- Local validation: `npm test` passed 6/6; `npm run check` passed, including `node --check app.js`.
- GitHub Actions quality workflow completed successfully on commit `f15bb6defdade852a1cbd5d535ed02df247bfb5f`.
- Local HTTP smoke check returned 200 for the homepage, stylesheet, JavaScript, and favicon.
- No deployment workflow, Cloudflare token, environment secret, or production credential is stored in this repository.

## Cloudflare Pages settings

When the independent project is explicitly created, use:

| Setting | Value |
| --- | --- |
| Project name | `smart-lebanon` |
| Git provider | GitHub |
| Repository | `issaapplication-blip/smart-lebanon` |
| Production branch | `main` |
| Framework preset | None |
| Build command | Blank — no build step |
| Build output directory | `.` |
| Root directory | Repository root |
| Environment variables | None |

The Pages build output must include `index.html`, `styles.css`, `app.js`, and `favicon.svg`.

## Isolation and cost controls

- Never select or edit any existing Cloudflare project belonging to another application.
- Do not reuse any other application's hostname, repository, Worker, database, secrets, or bindings.
- Use the free Cloudflare Pages allowance only; do not enable paid products, paid add-ons, or a paid domain.
- Do not add a custom domain; the initial hostname should be the independent `*.pages.dev` address assigned by Cloudflare.
- Do not add environment variables: the current static site does not require them.
- A Git-integrated Pages project can start its first deployment during project creation. Treat that action as publication and obtain explicit approval before proceeding.

## Pre-publication checklist

- [x] Repository structure verified on `main`.
- [x] Local test suite passes (6/6).
- [x] JavaScript syntax check passes.
- [x] GitHub Actions quality workflow passes.
- [x] Local HTTP smoke check confirms all root assets return 200.
- [x] No live job, scholarship, offer, or institution is presented as verified.
- [x] No backend, secrets, or paid dependencies are required by the current MVP.
- [ ] Independent Cloudflare Pages project created with the settings above.
- [ ] Cloudflare confirms the project is on the free tier and isolated from all other projects.
- [ ] First deployment succeeds and reports the exact expected commit.
- [ ] Open the assigned `pages.dev` URL and test Arabic, English, French, search, category navigation, mobile menu, keyboard access, and responsive layouts.
- [ ] Confirm no runtime errors or missing assets in browser developer tools.
- [ ] Review the public URL and authorize publication.

## Rollback

If the first deployment fails, do not change any unrelated Cloudflare project. Inspect the SMART LEBANON deployment logs, fix the repository on a separate commit, rerun CI, and retry only after confirming the target project and branch.
