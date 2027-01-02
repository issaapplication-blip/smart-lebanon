const OWNER_EMAIL = "issaapplication@gmail.com";
const ACCESS_ISSUER = "https://issaapplication.cloudflareaccess.com";
const ACCESS_AUD = "48a9ee21e9d229a3a500f82f54ba454a3e2bb8e2e8882d69d191f04d0957b6f0";
const JWKS_URL = `${ACCESS_ISSUER}/cdn-cgi/access/certs`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" }
  });
}

function decodePart(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}

async function verifyAccessJwt(request) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const header = JSON.parse(new TextDecoder().decode(decodePart(parts[0])));
    const claims = JSON.parse(new TextDecoder().decode(decodePart(parts[1])));
    if (header.alg !== "RS256" || !header.kid) return null;
    if (claims.iss !== ACCESS_ISSUER || claims.email !== OWNER_EMAIL) return null;
    const audiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!audiences.includes(ACCESS_AUD)) return null;
    if (!Number.isFinite(claims.exp) || claims.exp <= Math.floor(Date.now() / 1000)) return null;
    const response = await fetch(JWKS_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!response.ok) return null;
    const jwks = await response.json();
    const jwk = jwks.keys?.find((key) => key.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const signature = decodePart(parts[2]);
    const signed = new TextEncoder().encode(parts[0] + "." + parts[1]);
    const valid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, signature, signed);
    return valid ? claims : null;
  } catch {
    return null;
  }
}

export function validateItem(body) {
  const categories = new Set(["jobs", "education", "services", "offers", "digital"]);
  const statuses = new Set(["draft", "published", "archived"]);
  const category = String(body.category || "");
  const title = String(body.title || "").trim();
  const description = String(body.description || "").trim();
  const sourceUrl = String(body.source_url || "").trim();
  const status = String(body.status || "draft");
  const today = new Date().toISOString().slice(0, 10);
  const rawVerifiedAt = String(body.verified_at || "").trim() || null;
  const rawExpiresAt = String(body.expires_at || "").trim() || null;
  const parseDate = (value, code) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error(code);
    const parsed = new Date(value + "T00:00:00.000Z");
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) throw new Error(code);
    return value;
  };
  const verifiedAt = rawVerifiedAt ? parseDate(rawVerifiedAt, "verification_date_invalid") : null;
  const expiresAt = rawExpiresAt ? parseDate(rawExpiresAt, "expiry_date_invalid") : null;
  if (!categories.has(category)) throw new Error("category_invalid");
  if (!title || title.length > 160) throw new Error("title_invalid");
  if (!description || description.length > 3000) throw new Error("description_invalid");
  if (!statuses.has(status)) throw new Error("status_invalid");
  let parsed;
  try { parsed = new URL(sourceUrl); } catch { throw new Error("source_invalid"); }
  if (parsed.protocol !== "https:") throw new Error("source_https_required");
  if (status === "published" && !verifiedAt) throw new Error("verification_required");
  if (verifiedAt && verifiedAt > today) throw new Error("verification_date_future");
  if (expiresAt && verifiedAt && expiresAt < verifiedAt) throw new Error("expiry_before_verification");
  if (status === "published" && expiresAt && expiresAt < today) throw new Error("listing_already_expired");
  return { category, title, description, source_url: sourceUrl, status, verified_at: verifiedAt, expires_at: expiresAt };
}

async function audit(db, email, action, itemId = null) {
  await db.prepare("INSERT INTO admin_audit_log (id, actor_email, action, item_id, occurred_at) VALUES (?, ?, ?, ?, ?)")
    .bind(crypto.randomUUID(), email, action, itemId, new Date().toISOString()).run();
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.SMART_DB) return json({ error: "database_unavailable" }, 503);
  const claims = await verifyAccessJwt(request);
  if (!claims) return json({ error: "unauthorized" }, 401);
  const url = new URL(request.url);
  const route = url.pathname.replace(/^\/api\/admin\/?/, "").replace(/\/$/, "");
  try {
    if (request.method === "GET" && route === "health") {
      const today = new Date().toISOString().slice(0, 10);
      const result = await env.SMART_DB.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN status = 'published' AND (expires_at IS NULL OR expires_at >= ?) THEN 1 ELSE 0 END) AS published, MAX(updated_at) AS last_updated FROM content_items").bind(today).first();
      const auditCount = await env.SMART_DB.prepare("SELECT COUNT(*) AS total FROM admin_audit_log").first();
      return json({ status: "ok", database: "connected", owner: claims.email, content: result, audit_events: auditCount?.total || 0, checked_at: new Date().toISOString() });
    }
    if (request.method === "GET" && route === "monitor") {
      const checks = await Promise.all([
        fetch("https://smart-lebanon.pages.dev/", { method: "HEAD", signal: AbortSignal.timeout(5000) }).then((response) => ({ ok: response.ok, status: response.status })).catch(() => ({ ok: false, status: 0 })),
        fetch("https://smart-lebanon-telegram-bot.httpsgithubcomissaapplication-blip-pull82.workers.dev/health", { signal: AbortSignal.timeout(5000) }).then((response) => ({ ok: response.ok, status: response.status })).catch(() => ({ ok: false, status: 0 })),
        fetch("https://api.github.com/repos/issaapplication-blip/smart-lebanon/actions/runs?per_page=1", { headers: { "accept": "application/vnd.github+json", "user-agent": "SMART-LEBANON-admin-monitor" }, signal: AbortSignal.timeout(5000) }).then(async (response) => {
          if (!response.ok) return { ok: false, status: response.status };
          const payload = await response.json();
          const run = payload.workflow_runs?.[0];
          return { ok: true, status: response.status, conclusion: run?.conclusion || run?.status || "unknown", updated_at: run?.updated_at || null, url: run?.html_url || null };
        }).catch(() => ({ ok: false, status: 0 }))
      ]);
      return json({ site: checks[0], telegram_bot: checks[1], github_actions: checks[2], checked_at: new Date().toISOString() });
    }
    if (request.method === "GET" && route === "audit") {
      const rows = await env.SMART_DB.prepare("SELECT actor_email, action, item_id, occurred_at FROM admin_audit_log ORDER BY occurred_at DESC LIMIT 20").all();
      return json({ events: rows.results || [] });
    }
    if (request.method === "GET" && route === "items") {
      const rows = await env.SMART_DB.prepare("SELECT id, category, title, description, source_url, status, verified_at, expires_at, created_at, updated_at FROM content_items ORDER BY updated_at DESC LIMIT 200").all();
      return json({ items: rows.results || [] });
    }
    if (request.method === "POST" || request.method === "PUT" || request.method === "DELETE") {
      const origin = request.headers.get("Origin");
      if (origin !== url.origin) return json({ error: "origin_rejected" }, 403);
    }
    if (request.method === "POST" && route === "items") {
      const raw = await request.text();
      if (raw.length > 12000) return json({ error: "payload_too_large" }, 413);
      const item = validateItem(JSON.parse(raw));
      const now = new Date().toISOString();
      const id = crypto.randomUUID();
      await env.SMART_DB.prepare("INSERT INTO content_items (id, category, title, description, source_url, status, verified_at, expires_at, created_at, updated_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(id, item.category, item.title, item.description, item.source_url, item.status, item.verified_at, item.expires_at, now, now, claims.email).run();
      await audit(env.SMART_DB, claims.email, "create", id);
      return json({ ok: true, id }, 201);
    }
    const itemMatch = route.match(/^items\/([0-9a-f-]{36})$/i);
    if (itemMatch && request.method === "PUT") {
      const raw = await request.text();
      if (raw.length > 12000) return json({ error: "payload_too_large" }, 413);
      const item = validateItem(JSON.parse(raw));
      const id = itemMatch[1];
      const result = await env.SMART_DB.prepare("UPDATE content_items SET category = ?, title = ?, description = ?, source_url = ?, status = ?, verified_at = ?, expires_at = ?, updated_at = ? WHERE id = ?")
        .bind(item.category, item.title, item.description, item.source_url, item.status, item.verified_at, item.expires_at, new Date().toISOString(), id).run();
      if (!result.meta?.changes) return json({ error: "not_found" }, 404);
      await audit(env.SMART_DB, claims.email, "update", id);
      return json({ ok: true, id });
    }
    if (itemMatch && request.method === "DELETE") {
      const id = itemMatch[1];
      const result = await env.SMART_DB.prepare("UPDATE content_items SET status = 'archived', updated_at = ? WHERE id = ?")
        .bind(new Date().toISOString(), id).run();
      if (!result.meta?.changes) return json({ error: "not_found" }, 404);
      await audit(env.SMART_DB, claims.email, "archive", id);
      return json({ ok: true, id });
    }
    return json({ error: "not_found" }, 404);
  } catch (error) {
    const code = error instanceof Error ? error.message : "request_failed";
    const known = new Set(["category_invalid","title_invalid","description_invalid","status_invalid","source_invalid","source_https_required","verification_required","verification_date_invalid","expiry_date_invalid","verification_date_future","expiry_before_verification","listing_already_expired"]);
    if (known.has(code)) return json({ error: code }, 400);
    return json({ error: "request_failed" }, 400);
  }
}
