---
name: smart-api-integration
description: Plan and review low-cost, secure API integrations for SMART LEBANON without coupling the static MVP to unapproved services.
---

# SMART LEBANON API Integration

Use when connecting GitHub, Cloudflare, Telegram, research providers, or other external systems.

## Integration gate
- Confirm the user-approved use case and exact target account/project.
- Check whether the static MVP can remain static and use manual publishing instead.
- Review official API documentation, free-tier limits, rate limits, data retention, privacy terms, and service availability.
- Never assume a free tier is unlimited or that a connector is already authorized.
- Do not introduce a database, Worker, server, webhook receiver, paid API, analytics, or personal-data flow without explicit approval.

## Technical controls
- Keep secrets server-side in the provider's secret manager; never place them in HTML, JavaScript shipped to browsers, repository files, chat messages, or logs.
- Request minimum scopes and use separate credentials per environment and project.
- Validate webhook signatures, timestamps, replay protection, request size, content type, and schema before processing.
- Apply timeouts, bounded retries with backoff, rate limits, idempotency, and safe error handling.
- Avoid logging full request bodies, member lists, personal messages, or credentials.
- Define data ownership, retention, deletion, and failure behavior before implementation.

## Delivery sequence
1. Produce a data-flow diagram and API contract.
2. Build an isolated proof of concept with non-sensitive test data.
3. Add contract tests and negative tests.
4. Review permissions, secret storage, cost exposure, and rollback.
5. Obtain approval before connecting production accounts or enabling live side effects.

## Output
List exact APIs, scopes, data exchanged, storage, cost assumptions, rate limits, error behavior, tests, and approvals. Never claim a live integration until a successful end-to-end test proves it.
