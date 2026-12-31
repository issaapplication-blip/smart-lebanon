---
name: smart-multilingual-qa
description: Test Arabic, English, and French content, navigation, search, and layout across RTL and LTR directions.
---

# SMART LEBANON Multilingual QA

## Launch locales
- Arabic (`ar`): RTL.
- English (`en`): LTR.
- French (`fr`): LTR.

## Checks
- Every visible control, navigation label, heading, empty state, and error state is translated.
- Switching locale updates `lang`, `dir`, page title, labels, and placeholders.
- Long French text and mixed Arabic/Latin text do not overflow or overlap.
- Use CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`) for direction-aware layout.
- Check dates, phone numbers, punctuation, and mixed numerals in each locale.
- Search works with each locale's terms and does not issue an external request.
- Category selection and search empty states remain understandable after language changes.

## Content rules
- Do not machine-translate legal, financial, eligibility, or safety-critical text without review.
- Preserve official organisation names and source wording where translation could change meaning.
- Flag uncertain translations rather than guessing.

## Report
List locale, direction, viewport, tested flow, expected/actual result, and unresolved translation issues.
