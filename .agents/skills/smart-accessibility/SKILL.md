---
name: smart-accessibility
description: Audit SMART LEBANON for semantic structure, keyboard access, readable contrast, responsive reflow, and reduced motion.
---

# SMART LEBANON Accessibility

## Audit scope
- Semantic landmarks, a single clear H1, ordered headings, and descriptive link names.
- Keyboard-only navigation, logical focus order, visible focus, and skip link.
- Accessible names/states for language selection, mobile menu, search, and clear-search control.
- Contrast, text zoom, touch target size, and reflow at 320 CSS pixels.
- Meaningful alt text for non-decorative images; decorative graphics hidden from assistive technology.
- Arabic RTL and English/French LTR behavior.
- `prefers-reduced-motion` support.

## Workflow
1. Inspect the actual page and controls before suggesting changes.
2. Run free local checks where available; do not rely on an automated score alone.
3. Manually verify keyboard operation and focus visibility.
4. Test all three locales and mobile/desktop layouts.
5. Report issues with element, steps, expected behavior, actual behavior, and severity.

## Boundaries
- Do not add a paid scanner or hosted accessibility service.
- Do not claim WCAG conformance based only on automated checks.
- Do not test production with state-changing actions unless explicitly approved.
