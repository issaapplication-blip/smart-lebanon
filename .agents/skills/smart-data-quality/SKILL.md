---
name: smart-data-quality
description: Validate SMART LEBANON content records for completeness, consistency, duplicates, freshness, provenance, and safe publication.
---

# SMART LEBANON Data Quality

Use before importing, transforming, displaying, or reporting on structured content.

## Record contract
A publishable listing should have a stable internal identifier, category, title, responsible organisation/provider, source URL, location scope, language, discovered date, last-reviewed date, status, and validity/deadline fields when applicable. Required fields vary by category; document the schema instead of silently coercing missing values.

## Quality dimensions
- Completeness: required fields are present.
- Validity: values follow expected formats and allowed ranges.
- Consistency: dates, currency, geography, language, and status agree.
- Uniqueness: likely duplicates are detected using source URL, provider, title, location, and date.
- Freshness: review age and expiry are checked against category-specific rules.
- Provenance: every factual claim can be traced to a source.
- Integrity: imported values are not silently truncated, normalised into a different meaning, or detached from their source.

## Procedure
1. State the dataset's origin, extraction date, row count, schema, and known limitations.
2. Preserve raw source values separately from normalized display values.
3. Check missingness, duplicate candidates, malformed URLs, invalid dates, contradictory status, and outlier values.
4. Do not delete or overwrite ambiguous records automatically; quarantine them for review.
5. Keep a change summary with before/after counts and reasons.
6. Validate a sample against the original source after transformation.

## Privacy
Collect only data needed to publish the listing. Do not import private contact details, personal profiles, or sensitive data without an approved lawful basis. The static MVP must not become a customer-data store.

## Output
Report pass/fail counts, severity, examples, affected records, unresolved issues, and whether the data is safe to publish. Never invent missing values or claim all records are clean when only a sample was checked.
