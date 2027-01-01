---
name: smart-playwright-qa
description: Build and run browser-based regression checks for SMART LEBANON using Playwright when available, without adding paid dependencies or claiming unrun tests.
---

# SMART LEBANON Playwright QA

Use for browser-level testing of navigation, search, category filtering, language switching, PWA installation affordances, and responsive layouts.

## Scope
- Cover Arabic RTL, English LTR, and French LTR.
- Test desktop and mobile viewport sizes, keyboard navigation, visible focus, menu open/close, search empty states, and primary links.
- Check browser console errors, failed local assets, horizontal overflow, and broken navigation.
- Test PWA manifest and service-worker registration where browser context permits.
- Never test by creating fake public listings or sending real messages.

## Execution rules
1. Inspect the existing package and CI before adding Playwright.
2. Prefer the existing free browser tooling if available; do not add browser binaries or dependencies that trigger paid services or material repository bloat without approval.
3. If Playwright is not installed, prepare the test plan and report the missing prerequisite; do not claim browser automation ran.
4. Use isolated browser contexts and synthetic local fixtures only.
5. Keep tests deterministic, wait for observable state rather than arbitrary sleeps, and capture traces/screenshots only when useful.
6. Test critical failure paths and mobile touch interactions, not only the happy path.

## Release gate
Report exact browser, viewport, locale, test count, pass/fail, and skipped tests. Source inspection and Node unit tests are not substitutes for browser QA. Never state that production was tested if only a local build was tested.
