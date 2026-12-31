# SMART LEBANON MVP Implementation Plan

> **For agentic workers:** Use the executing-plans workflow. Steps use checkbox syntax.

**Goal:** Deliver a zero-dependency, trilingual static discovery MVP for Lebanon and the Lebanese diaspora.

**Architecture:** Semantic HTML, responsive CSS, and a small client-side JavaScript translation/search layer. No backend or external runtime dependencies.

**Tech Stack:** HTML5, CSS, vanilla JavaScript, Node.js built-in test runner.

**Spec:** `docs/DESIGN.md`

## Global Constraints
- Keep the project independent from RAFIQ.
- No paid services, credentials, API keys, accounts, payments, or tracking.
- Arabic RTL; English and French LTR.
- Never fabricate real listings or contact channels.

## Review Focus
- Long French and Arabic labels at mobile widths.
- Search/category filter combinations and empty states.
- Language switching while a filter is active.
- Keyboard access and visible focus for navigation and search.
- No accidental external requests or credential strings.

---

### Task 1: Static foundation and product structure

**Files:** `index.html`, `styles.css`, `favicon.svg`, `AGENTS.md`, `README.md`

- [x] Write structural acceptance tests.
- [x] Implement semantic page structure and responsive visual system.
- [x] Keep initial content clearly labelled as editorial guidance.

### Task 2: Language switching and discovery behavior

**Files:** `app.js`, `tests/site.test.mjs`

- [x] Add Arabic, English, and French dictionaries.
- [x] Apply correct document language and direction.
- [x] Implement client-side search, category filtering, and empty state.
- [x] Add responsive mobile navigation.

### Task 3: Agent operating skills

**Files:** `.agents/skills/*/SKILL.md`

- [x] Add source-verification workflow.
- [x] Add multilingual and RTL/LTR QA workflow.
- [x] Add accessibility workflow.
- [x] Add SEO/performance workflow.
- [x] Add release-safety workflow.

### Task 4: Verification and packaging

**Files:** `package.json`, `tests/site.test.mjs`, `docs/*`

- [x] Run all tests and static checks.
- [x] Check file inventory and external network references.
- [x] Package local source for transfer to a newly created private GitHub repository.
- [x] Hold deployment because Cloudflare authentication and the independent repository are not ready.
