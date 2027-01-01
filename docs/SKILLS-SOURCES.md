# SMART LEBANON Agent Skills — Sources and Adaptation

The project includes fifteen original, project-specific skills in `.agents/skills/`. Five foundation skills cover content verification, multilingual QA, accessibility, SEO/performance, and release safety. Ten commercial skills extend the platform's operating model without changing its current static MVP or introducing paid services.

The original engineering and QA skills were prepared using general patterns from the owner's private `issaapplication-blip/rafiq-agent-skills` package. RAFIQ-specific instructions, URLs, healthcare workflows, data, and deployment settings are not copied or applicable here.

## Foundation skills
- `smart-content-verification` — source provenance, review dates, validity, and listing controls.
- `smart-multilingual-qa` — Arabic RTL, English/French LTR, locale completeness, and search behavior.
- `smart-accessibility` — semantic HTML, keyboard access, focus, contrast, reduced motion, and responsive reflow.
- `smart-seo-performance` — metadata, indexability, lightweight assets, and free performance checks.
- `smart-release-safety` — repository/hosting separation, free-tier guardrails, and explicit deployment gates.

## Commercial skills
- `smart-business-development` — ethical partner discovery and relationship development.
- `smart-lead-qualification` — classify institutional and advertiser enquiries with data minimisation.
- `smart-advertising-sales` — structure transparent ad and sponsorship proposals.
- `smart-commercial-pricing` — prepare quotations only from owner-approved pricing.
- `smart-partner-onboarding` — verify organisations and prepare directory profiles.
- `smart-offers-management` — validate promotion terms, dates, and redemption conditions.
- `smart-jobs-marketplace` — review employers and vacancy information responsibly.
- `smart-education-partnerships` — validate scholarships, courses, and education partners.
- `smart-campaign-management` — plan multilingual campaigns with consent and budget controls.
- `smart-commercial-analytics` — report pipeline and performance using defined, evidenced metrics.

## Governance
All commercial skills prohibit fabricated listings, audience metrics, prices, discounts, or guarantees. They require owner approval for binding prices, discounts, commitments, and publication. They prohibit unsolicited bulk messaging and unnecessary personal-data collection. Commercial placement must be disclosed and cannot override content verification.

## References
- [Quality-Max/free-qa-skills](https://github.com/Quality-Max/free-qa-skills) — public Apache-2.0 QA skill reference. No wholesale copying is performed.
- The private RAFIQ skills repository remains unchanged and separate.

## Frontend and visual-design skill references

The five SMART LEBANON UI skills are original project-specific adaptations, not copied source files. Their workflows were informed by these public GitHub references:

- [X-FRI/skills — frontend-design](https://github.com/X-FRI/skills/tree/main/skills/frontend-design) — project-native design direction, design audit, responsive and interaction quality.
- [umitkaanusta/humanize-ui](https://github.com/umitkaanusta/humanize-ui) — MIT-licensed guidance for inspecting the existing product, choosing components deliberately, and avoiding generic UI.
- [addyosmani/agent-skills — frontend-ui-engineering](https://github.com/addyosmani/agent-skills/tree/main/skills/frontend-ui-engineering) — accessible, maintainable component architecture and verification practices.

Only the guidance concepts needed by this static HTML/CSS/vanilla-JS project were independently rewritten. No React, Tailwind, paid component kits, remote font providers, animation libraries, or runtime dependencies were added.

## UI skills
- `smart-frontend-art-direction` — product-specific visual direction and memorable first viewport.
- `smart-design-system` — semantic design tokens and consistent component styles.
- `smart-ui-components` — navigation, buttons, category tiles, cards, and interaction states.
- `smart-responsive-motion` — responsive behavior, mobile ergonomics, reduced motion, and performance.
- `smart-visual-qa` — visual hierarchy, brand, accessibility, and release verification.
