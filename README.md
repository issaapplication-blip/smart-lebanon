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

## Free hosting target

Cloudflare Pages is the proposed host. The account connection must be repaired and the separate GitHub repository must exist before deployment. No Cloudflare project has been created and no deployment has been made as part of this package.

## Project rules

Read `AGENTS.md` before making changes. Agent operating skills are in `.agents/skills/`; their provenance and scope are documented in `docs/SKILLS-SOURCES.md`.

## Important

This package is a local starter artifact, not a live directory of current jobs, scholarships, offers, or institutions. No specific listings are presented as verified. Add real opportunities only after recording their source and review/expiry details.
