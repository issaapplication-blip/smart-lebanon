---
name: smart-ui-components
description: Build and refine navigation, buttons, category tiles, cards, forms, and feedback states in the SMART LEBANON interface.
---

# SMART LEBANON UI Components

## Buttons and links
- Use anchors for navigation and buttons for actions.
- Every control needs a clear verb or accessible name.
- Establish primary, secondary, quiet, and destructive styles without making every control compete.
- Provide visible hover, focus-visible, pressed, and disabled states.
- Ensure touch targets are comfortably usable on phones and controls do not rely on hover.

## Navigation
- Keep desktop and mobile navigation consistent.
- Expose expanded/collapsed state with `aria-expanded` and connect toggles with `aria-controls`.
- Close mobile navigation after a destination is selected.
- Preserve keyboard operation and focus visibility.

## Cards and category tiles
- Make the whole tile clickable only when its action is clear.
- Keep title, description, category, and optional metadata in predictable positions.
- Avoid nested interactive elements and decorative text that screen readers announce.
- Use consistent aspect ratios and allow real translated content to wrap.

## States
- Provide meaningful empty, error, success, and expanded states for real interactions.
- Do not simulate live data or create inert controls that appear functional.
- Preserve search, category filtering, language switching, and guide expansion behavior.

## Testing
Test every control with keyboard and pointer, on touch-sized viewports, and in Arabic, English, and French.
