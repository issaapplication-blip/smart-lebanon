# SMART LEBANON — Agent Instructions

## Product scope
- Independent project for residents of Lebanon and the Lebanese diaspora.
- Launch languages: Arabic (RTL), English (LTR), French (LTR).
- Core discovery categories: jobs, education, local services, offers, and digital tools.
- Initial release is static and content-led. Do not introduce accounts, payments, user-data storage, or third-party tracking without explicit approval.

## Trust and content rules
- Never invent a job, scholarship, institution, discount, service, price, deadline, or contact channel.
- Every live listing must have a verifiable source, publication/review date, validity status, and clear conditions.
- Clearly distinguish editorial guidance, paid placements, and verified opportunities.
- Expired or unverified listings must not appear as active.
- Do not collect personal or sensitive information in the static MVP.

## Engineering rules
- Keep this repository completely independent from RAFIQ. Never reuse RAFIQ production code, routes, secrets, databases, workers, domains, or deployment settings.
- Prefer dependency-free static HTML, CSS, and JavaScript. Any new dependency must be free, justified, and reviewed before addition.
- Preserve semantic HTML, keyboard access, visible focus, reduced-motion support, responsive layouts, and correct RTL/LTR behavior.
- Never put credentials, API keys, tokens, private data, or secrets in source control.
- Use a feature branch and review the full diff before any merge.
- Do not publish or deploy without an explicit release approval naming the target.
- Do not add services that can create charges or require a paid plan.

## Verification
- Run `npm test` and `npm run check` before claiming a change is verified.
- Report what was tested and what could not be tested. Do not claim WCAG conformance based only on automated checks.
