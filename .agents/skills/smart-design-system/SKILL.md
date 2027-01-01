---
name: smart-design-system
description: Maintain coherent design tokens, typography, spacing, colors, borders, shadows, and reusable visual patterns for SMART LEBANON.
---

# SMART LEBANON Design System

## Token rules
- Keep colors, typography, spacing, radii, borders, elevation, and motion in documented CSS custom properties.
- Assign semantic roles: canvas, surface, text, muted text, border, brand, accent, success, warning, and focus.
- Keep contrast readable in all three languages and do not encode meaning by color alone.
- Use a consistent spacing scale and a small radius/elevation vocabulary.
- Prefer local/system font stacks; do not add paid font services or unnecessary remote font requests.

## Components
Define consistent patterns for primary/secondary/tertiary buttons, navigation links, category tiles, content cards, labels, badges, inputs, empty states, and footer links.
Each component must have hover, focus-visible, active, disabled, and responsive behavior where relevant.

## Architecture
- Current project is static HTML, CSS, and vanilla JavaScript.
- Prefer semantic elements and existing classes.
- Use CSS logical properties for RTL/LTR.
- Keep component styles grouped and documented; avoid brittle selectors and duplicated overrides.
- Add no framework or component dependency unless separately justified and approved.

## Governance
Document every new brand token and component variant in `DESIGN.md`. Do not introduce unapproved brand claims or partner logos.
