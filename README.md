# SMART LEBANON

**Lebanon, smarter. Opportunities, closer.**

A multilingual digital discovery platform for people in Lebanon and Lebanese communities abroad. Launch languages: Arabic, English, and French.

## Current MVP

- Responsive, mobile-first static website.
- Arabic RTL and English/French LTR language switching.
- Five discovery categories: jobs, education, local services, offers, and digital tools.
- Search over starter guides and category filtering.
- Editorial guidance cards with explicit disclosure that they are not live opportunities.
- Trust rules for source verification, dates, and expired content.
- No accounts, payments, user-data storage, external analytics, API calls, or third-party runtime dependencies.

## Run locally

Requires Node.js 20+ for the test command. The website itself is static and can be opened directly or served by any local static server.

```bash
npm test
npm run check
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Continuous integration

GitHub Actions runs the JavaScript syntax check and the six Node.js tests on pushes to `main` and pull requests. It does not deploy the website or access Cloudflare credentials.

## Hosting preparation

The intended free hosting target is a separate Cloudflare Pages project connected only to this repository:

- Project name: `smart-lebanon`
- Git repository: `issaapplication-blip/smart-lebanon`
- Production branch: `main`
- Framework preset: `None`
- Build command: leave blank (no build step)
- Build output directory: `.` (the static site files are in the repository root)
- Root directory: `/` (repository root)
- No environment variables or secrets are required.

**Hosting is not yet provisioned.** The connected Cloudflare account currently exposes an existing Pages project for a different application. That project must not be selected or modified. Create the independent SMART LEBANON Pages project only as a separate, explicitly approved setup step. Creating a Git-integrated Pages project can trigger its first deployment, so this repository remains prepared but unpublished.

See [Deployment readiness](docs/DEPLOYMENT-READINESS.md) for the pre-publication checklist.

## Project rules

Read `AGENTS.md` before making changes. Agent operating skills are in `.agents/skills/`; their provenance and scope are documented in `docs/SKILLS-SOURCES.md`.

## Important

This is an initial platform edition, not a live directory of current jobs, scholarships, offers, or institutions. No specific listings are presented as verified. Add real opportunities only after recording their source and review/expiry details.
