# SMART LEBANON

**Lebanon, smarter. Opportunities, closer.**

A multilingual digital discovery platform for people in Lebanon and Lebanese communities abroad. Launch languages: Arabic, English, and French.

## Live platform

Production URL: https://smart-lebanon.pages.dev/

Hosted as a separate Cloudflare Pages project named `smart-lebanon`, connected to this repository's `main` branch. The production build uses the repository root as its output directory, with no build command and no environment variables.

## Current MVP

- Responsive, mobile-first static website.
- Arabic RTL and English/French LTR language switching.
- Five discovery categories: jobs, education, local services, offers, and digital tools.
- A custom local cedar-inspired SVG brand mark and a documented Lebanese-inspired design system.
- Refined navigation, buttons, category tiles, editorial cards, interaction feedback, and responsive visual hierarchy.
- Search over starter guides and category filtering.
- Editorial guidance cards with explicit disclosure that they are not live opportunities.
- Trust rules for source verification, dates, and expired content.
- **Twenty-seven project-local Codex operating skills** covering security governance, research sourcing, data quality, financial calculations, agent and bot workflows, API integration, Playwright QA, content verification, commercial operations, accessibility, SEO, and frontend design.
- The website runtime has no accounts, payments, user-data storage, external analytics, API calls, or third-party runtime dependencies. The Telegram assistant is a separate Cloudflare Worker and does not add backend behavior to the Pages site.

## Agent skills

Project skills are stored under `.agents/skills/<skill-name>/SKILL.md` and are available to compatible Codex workflows opened in this repository. The separate Telegram bot `@SmartLebanon_AssistantBot` runs on the isolated Cloudflare Worker documented in [Telegram assistant](docs/TELEGRAM-AGENT.md). It is a deterministic Arabic/English/French menu assistant open to private questions from all real Telegram users; group messages are ignored, and the bot has no live listings or admin publishing permissions.

Read [Agent operating model](docs/AGENT-OPERATING-MODEL.md) and [Skill sources](docs/SKILLS-SOURCES.md) before extending the assistant or adding integrations.

## Run locally

Requires Node.js 20+ for the test command. The website itself is static and can be opened directly or served by any local static server.

```bash
npm test
npm run check
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Continuous integration

GitHub Actions runs the JavaScript syntax check and Node.js test suite on pushes to `main` and pull requests. It does not deploy the website or access Cloudflare credentials. Cloudflare Pages separately deploys the connected `main` branch.

## Hosting configuration

- Cloudflare Pages project: `smart-lebanon`
- Git repository: `issaapplication-blip/smart-lebanon`
- Production branch: `main`
- Framework preset: `None`
- Build command: blank (no build step)
- Build output directory: `.`
- Root directory: `/`
- Environment variables and secrets: none

See [Deployment readiness](docs/DEPLOYMENT-READINESS.md) for the deployment record and remaining manual QA.

## Project rules

Read `AGENTS.md` before making changes. Agent operating skills are in `.agents/skills/`; their provenance and scope are documented in `docs/SKILLS-SOURCES.md`.

## Important

This is an initial platform edition, not a live directory of current jobs, scholarships, offers, or institutions. No specific listings are presented as verified. Add real opportunities only after recording their source and review/expiry details.


## Owner administration

- Protected owner console: `/admin/` on the production Pages domain. Cloudflare Access allows only `issaapplication@gmail.com` through email one-time PIN authentication.
- Admin API endpoints are separately protected by Cloudflare Access and verify the signed Access JWT before reading or changing records.
- Verified public listings are stored in the Cloudflare D1 database bound to production Pages Functions. The public site displays only published, unexpired entries with a source URL and verification date.
- The console supports creating, editing, publishing, and archiving listings across the five platform categories. Administrative actions are recorded in an audit table.
- Telegram links are shown in the console; the dashboard does not claim live bot health unless a live check is implemented and verified.
