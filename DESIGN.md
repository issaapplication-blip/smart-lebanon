# SMART LEBANON — Visual system

## Direction
A contemporary Lebanese discovery platform for residents and diaspora: clear, editorial, confident, accessible, and unmistakably rooted in Lebanon. The identity is led by the natural green cedar from the Lebanese flag, balanced with deep forest green, clean ivory surfaces, and restrained warm sand accents. The interface does not reproduce the flag as a page background.

## Brand mark
`assets/brand/smart-lebanon-mark.svg` is a local vector cedar mark. The cedar is green (#087A3E), with an ivory field and a dark-green trunk. Use it consistently in the header and footer. The wordmark remains live text for crisp rendering and accessibility. `favicon.svg` uses the same cedar symbol.

## Color tokens
- Primary text / forest: `#102D25` — high-contrast headings and key text.
- Deep forest: `#0C2E25` — hero illustration and footer surfaces.
- Secondary text: `#3E5549` / `#4B5D55` — readable supporting text.
- Natural cedar: `#087A3E` — primary brand and action accent.
- Cedar dark: `#075B30` — hover and emphasis.
- Ivory canvas: `#F6F7F3` — page background.
- White: `#FFFFFF` — cards and controls.
- Pale cedar: `#E1EEE5` — soft supporting surfaces.
- Sand: `#B87932` — limited secondary highlight.
- Border: `#D8E0D9` — subtle separation.

## Components
- Primary action: cedar-green solid surface with white text and a clear verb.
- Secondary action: outlined or text action; never competes with the primary action.
- Category tiles: high-contrast title, concise descriptor, small category number, category accent rail, and directional affordance.
- Editorial cards: quiet art panel, metadata, readable title and summary, explicit expand control.
- Navigation: compact desktop links, accessible mobile disclosure, persistent locale selector.
- Trust cues: source-first labels, review dates when available, and visible content disclaimers.
- Cedar symbol: green on a light field; do not recolor it to red, grey, or white.

## Layout and behavior
- Mobile-first, CSS logical properties, Arabic RTL and English/French LTR.
- Maintain readable contrast for text on both light and dark surfaces; never use pale grey text on white or white text on pale backgrounds.
- No remote fonts, UI frameworks, animation packages, tracking, or paid dependencies.
- Motion is brief and optional; reduced-motion preferences are respected.
- The static site remains deployable from the repository root with no build step.

## Motion and interaction
- Shared motion tokens: `--motion-fast`, `--motion-medium`, and `--motion-ease`.
- Buttons use a brief hover/focus sheen and directional icon response; category tiles and hero shortcuts use restrained lift, icon movement, and a soft highlight sweep.
- Touch interactions retain pressed feedback without relying on hover; reduced-motion preferences disable decorative transitions and transforms.
- Motion is state-driven only: no autoplay, parallax, animation dependency, or continuously moving decoration.

## Design references reviewed
- Stripe: clear value proposition, strong CTA hierarchy, and controlled gradients.
- Linear: disciplined spacing, typography, and restrained visual noise.
- Notion: editorial content structure and scannable use-case organization.
- Airbnb: approachable marketplace navigation and clear search affordances.
These are design references only. No third-party logos, copy, assets, or proprietary components are copied.

## Change policy
Update this file whenever the brand tokens, logo, or shared component conventions change. Do not add unverified business listings, fake social proof, fabricated metrics, or nonfunctional calls to action.
