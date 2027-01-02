export async function onRequestGet({ env }) {
  if (!env.SMART_DB) return Response.json({ items: [] }, { headers: { "cache-control": "public, max-age=30" } });
  const today = new Date().toISOString().slice(0, 10);
  const result = await env.SMART_DB.prepare("SELECT id, category, title, description, source_url, verified_at, expires_at FROM content_items WHERE status = 'published' AND (expires_at IS NULL OR expires_at >= ?) ORDER BY updated_at DESC LIMIT 50")
    .bind(today).all();
  return Response.json({ items: result.results || [] }, {
    headers: { "cache-control": "public, max-age=60", "x-content-type-options": "nosniff" }
  });
}
