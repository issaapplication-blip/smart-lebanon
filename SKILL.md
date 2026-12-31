---
name: smart-release-safety
description: Prepare isolated SMART LEBANON releases while preventing accidental changes to RAFIQ or paid services.
---

# SMART LEBANON Release Safety

## Hard boundaries
- The SMART LEBANON repository and Cloudflare project must be separate from every RAFIQ repository, Pages project, Worker, database, domain, and secret.
- Never use the RAFIQ Pages project, production branch, domain, or credentials as a fallback.
- No production deployment without explicit approval naming the SMART LEBANON target and commit.
- No paid plan, paid API, custom domain purchase, or metered add-on without explicit approval.

## Pre-release checklist
1. Confirm repository owner/name, branch, commit, and clean diff.
2. Confirm Cloudflare project name and its GitHub repository association.
3. Scan for secrets, personal data, fake listings, and unreviewed external links.
4. Run tests, static checks, and manual RTL/LTR responsive review.
5. Confirm build settings and free-plan limits.
6. Confirm the production URL is a new SMART LEBANON `pages.dev` hostname.

## Post-release verification
- Verify the exact deployment and commit from Cloudflare.
- Open the canonical SMART LEBANON URL and check core navigation, search, language switching, mobile menu, and empty states.
- Confirm no RAFIQ link, host, script, secret, or backend is referenced.
- Report deployment evidence and any unverified checks.
