# SMART LEBANON Agent Skills — Sources and Adaptation

The five project-local skills in `.agents/skills/` are original, project-specific instructions. They were prepared using general engineering and QA patterns from the owner's private `issaapplication-blip/rafiq-agent-skills` package, particularly its multilingual QA, accessibility, GitHub engineering, browser testing, and release-safety workflows.

The RAFIQ-specific instructions were not copied into SMART LEBANON. RAFIQ production URLs, deployment settings, healthcare workflows, customer data rules, and service-specific behavior do not apply to this project.

## Project-local skills

- `smart-content-verification` — source provenance, review dates, validity and listing controls.
- `smart-multilingual-qa` — Arabic RTL, English/French LTR, locale completeness and search behavior.
- `smart-accessibility` — semantic HTML, keyboard use, focus, contrast, reduced motion and responsive reflow.
- `smart-seo-performance` — metadata, indexability, lightweight assets and free performance checks.
- `smart-release-safety` — repository/hosting separation, free-tier guardrails and explicit deployment gates.

## Public free reference

- [Quality-Max/free-qa-skills](https://github.com/Quality-Max/free-qa-skills) — public Apache-2.0 repository describing reusable coding-agent QA skills for accessibility, performance, SEO, security and browser testing. The project-local skills are not a wholesale copy of this repository; use its license and repository terms if importing any of its files later.

## Installation status

The skills are present in this local SMART LEBANON source package under `.agents/skills/`. They have **not** been committed to the owner's GitHub account because the available GitHub connector exposes no repository-creation action, and no existing private repository has been confirmed as the correct SMART LEBANON target. The RAFIQ skills repository remains unchanged.
