# SMART LEBANON Telegram assistant

## Live deployment

- Bot: [@SmartLebanon_AssistantBot](https://t.me/SmartLebanon_AssistantBot)
- Isolated Cloudflare Worker: `smart-lebanon-telegram-bot`
- Production Pages site: https://smart-lebanon.pages.dev/
- Owner Telegram account: `@ABOU7ASAN`, Telegram user ID `8274857640`.
- Private bot chats are open to all real Telegram users. The owner ID is used only to distinguish owner-only control requests; it is not a public-access allowlist.
- Worker secrets are stored in Cloudflare: `TELEGRAM_BOT_TOKEN` and `TELEGRAM_WEBHOOK_PATH`. They must never be copied into GitHub or chat.

## Current capabilities

The bot is a deterministic, menu-driven information assistant, not a generative AI model. It supports Arabic, English and French; identifies the five platform categories; provides platform/install/privacy guidance; and refuses administrative publishing or website changes.

The knowledge is aligned with the published platform edition. The current site contains editorial guidance, not verified live job, scholarship, institution or offer listings. The bot must state this rather than inventing current opportunities, prices, providers, contact details or deadlines. It can explain a small set of stable general concepts (including a basic explanation of AI) and can combine answers when a user asks about more than one supported category.

## Authority and data boundaries

- Any real user may ask public informational questions in a private chat with the bot.
- The bot has no website editing, listing publication/deletion, announcement or user-management capability. Owner identity does not itself enable these operations.
- Group replies are enabled only for the verified SMART LEBANON supergroup (Bot API chat ID `-1005914427221`, resolved from the connected member account live Telegram dialog). All other groups and channels remain ignored. Group replies are public to all members and are sent as replies to the triggering message; no administrative group actions are performed.
- No database, persistent conversation memory, external AI inference API, payment service or paid integration is used.
- The bot does not ask for personal data or sensitive documents.
- Telegram messages are handled in the webhook and are not written to an application database. Telegram itself retains chats under its own policies.
- Only text questions are interpreted; attachments receive a generic text-only notice.

## Webhook controls

- Telegram webhook requests must carry the configured secret-token header.
- Only JSON POST requests to the secret webhook path are accepted.
- Request bodies are streamed with a hard 16 KiB limit, including requests without a trustworthy `Content-Length` header.
- Telegram send failures and upstream timeouts return a retryable HTTP error. Failed sends release the in-memory deduplication and sender-cooldown claims so Telegram can retry instead of silently losing the reply.
- Updates are deduplicated best-effort within a Worker isolate and each sender has a short cooldown. This is not durable exactly-once delivery: no database or persistent KV binding is used.
- The webhook acknowledges successfully delivered updates with HTTP 200. Failed Telegram deliveries return HTTP 502 so Telegram can retry; deduplication and sender-cooldown claims are released for that retry.
- The public setup route has been removed after webhook registration; `/health` exposes only a generic health response.
- Logs must not include message bodies, user details, bot tokens or webhook secrets.

## Test and release

Run `npm test` and `npm run check`. Tests cover public private-chat access, owner identity separation, exact allowlisting of the verified SMART LEBANON supergroup, rejection of other groups and bots, update deduplication, sender cooldown and release after delivery failure, Arabic/English/French detection, category classification, truthful listing status, admin refusal, webhook authentication and method/content-type guards, bounded body parsing, localized private replies, group reply threading, retryable Telegram failures and duplicate-update suppression.

This code does not provide generative answers or live web research. A future AI inference or live-source integration requires a separately reviewed free-tier/cost, privacy and API-permission assessment, then explicit approval. Do not silently add a paid API or database.
