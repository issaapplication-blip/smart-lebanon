---
name: smart-visual-qa
description: Verify SMART LEBANON visual hierarchy, branding, responsive behavior, controls, accessibility, and regression risk before release.
---

# SMART LEBANON Visual QA

## Review areas
- Brand mark and wordmark consistency in header, hero, and footer.
- First-screen clarity: platform purpose, audience, main discovery action, and trust cues.
- Navigation, category tiles, buttons, search, language selector, guide cards, and footer.
- Visual rhythm, alignment, typography, contrast, focus, hover, active, and expanded states.
- Arabic RTL, English/French LTR, long labels, and mixed-script content.
- Mobile/tablet/desktop breakpoints, reduced motion, and 200% zoom.

## Verification order
1. Run the existing `npm run check`; do not add a new test runner just for styling.
2. Inspect semantic HTML and CSS for regressions.
3. Run a local static server and test real interactions where browser tooling is available.
4. Capture rendered screenshots at representative viewports if a browser is available.
5. Report what was actually tested and clearly list unverified visual checks.

## Release gate
Do not describe a visual QA pass if only source files were inspected. Do not publish a redesign with broken navigation, untranslated controls, horizontal overflow, missing assets, or inaccessible buttons.
