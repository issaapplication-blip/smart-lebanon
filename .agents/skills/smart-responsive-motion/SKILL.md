---
name: smart-responsive-motion
description: Refine responsive layout, mobile ergonomics, and purposeful motion for SMART LEBANON without harming performance or accessibility.
---

# SMART LEBANON Responsive Design and Motion

## Responsive priorities
- Design mobile-first and verify at 320, 360, 390, 768, 1024, and wide desktop widths.
- Prevent horizontal overflow, clipped labels, overlapping navigation, and tiny touch targets.
- Use fluid type and layout only where it improves reading and hierarchy.
- Keep category discovery and the primary call to action visible early on small screens.
- Check long French labels, Arabic line wrapping, and mixed-direction strings.

## Motion
- Use short, purposeful transitions for hover, focus, opening, and state changes.
- Avoid parallax, autoplay, scroll hijacking, and motion that delays access to content.
- Honor `prefers-reduced-motion`.
- Do not add animation libraries for effects achievable with CSS.

## Performance
- Prefer SVG and CSS for simple illustrations and marks.
- Avoid heavy background images, large external libraries, remote font dependencies, and unnecessary JavaScript.
- Preserve static hosting and no-build deployment.

## Validation
Record viewport dimensions and actual observations. A responsive CSS rule is not proof of successful rendered testing.
