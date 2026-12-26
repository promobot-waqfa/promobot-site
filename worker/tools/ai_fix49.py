"""Add an admin-only diamond adjustment route with an audit trail.

Before this, diamonds could only be earned by a member (daily claim, shop
sales) or moved by the bot. Support had no way to compensate a member or fix a
wrong balance without touching the bot host, which is not acceptable after
launch.

POST /api/admin/diamonds  {guild_id, discord_id, delta, reason}
  - admin only (ADMIN_ID), never a bot key and never a guild manager;
  - `reason` is required, at least 3 characters, and is stored;
  - `delta` is a non-zero integer, capped at +/-1000 per call;
  - a deduction may not take the balance below zero;
  - every call writes one audit row in `admin_jobs` with the actor, the reason,
    the guild, the delta and the balance before and after.

Nothing else changes: no existing route reads this, and the balance write is a
single statement so two grants cannot interleave into a lost update.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()

HANDLER = '''async function handleAdminDiamonds(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  let body = null;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400, headers); }
  if (!body || typeof body !== "object") return json({ error: "bad_json" }, 400, headers);
  const uid = String(body.discord_id || "").replace(/\\D/g, "").slice(0, 32);
  if (!uid) return json({ error: "bad_user" }, 400, headers);
  const gid = String(body.guild_id || "").replace(/\\D/g, "").slice(0, 32);
  const reason = String(body.reason || "").replace(/\\s+/g, " ").trim().slice(0, 200);
  if (reason.length < 3) return json({ error: "reason_required" }, 400, headers);
  const delta = Math.trunc(Number(body.delta));
  if (!Number.isFinite(delta) || delta === 0) return json({ error: "bad_delta" }, 400, headers);
  const cap = 1000;
  if (Math.abs(delta) > cap) return json({ error: "delta_too_large", cap: cap }, 400, headers);
  await ensureAiTables(env);
  let before = 0;
  try {
    const r = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();
    before = Number(r && r.diamonds) || 0;
  } catch (_) {}
  let changed = 0;
  try {
    if (delta > 0) {
      const r = await env.DB.prepare("INSERT INTO balances (discord_id, diamonds) VALUES (?, ?) ON CONFLICT(discord_id) DO UPDATE SET diamonds = diamonds + ?").bind(uid, delta, delta).run();
      changed = Number(r.meta && r.meta.changes) || 1;
    } else {
      const r = await env.DB.prepare("UPDATE balances SET diamonds = diamonds + ? WHERE discord_id = ? AND diamonds + ? >= 0").bind(delta, uid, delta).run();
      changed = Number(r.meta && r.meta.changes) || 0;
    }
  } catch (e) {
    return json({ error: "write_failed" }, 500, headers);
  }
  if (!changed) return json({ code: "poor", error: "poor", balance: before, need: Math.abs(delta) }, 402, headers);
  let after = before + delta;
  try {
    const r = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();
    if (r) after = Number(r.diamonds) || 0;
  } catch (_) {}
  const actor = String((gate.session && gate.session.discord_id) || "");
  const at = Date.now();
  let auditId = null;
  try {
    const r = await env.DB.prepare("INSERT INTO admin_jobs (kind, payload, status, actor_id, created_at, result) VALUES ('diamonds_grant', ?, 'done', ?, ?, ?)")
      .bind(JSON.stringify({ guild_id: gid, discord_id: uid, delta: delta, reason: reason, before: before, after: after, cap: cap }), actor, at, JSON.stringify({ before: before, after: after }))
      .run();
    auditId = (r.meta && r.meta.last_row_id) ? r.meta.last_row_id : null;
  } catch (_) {}
  return json({ ok: true, discord_id: uid, guild_id: gid, delta: delta, before: before, after: after, reason: reason, actor: actor, audit_id: auditId }, 200, headers);
}

async function handleAdminJob(request, env, headers) {'''

anchor = 'async function handleAdminJob(request, env, headers) {'
if src.count(anchor) != 1:
    print("FAIL: handleAdminJob anchor %d" % src.count(anchor))
    sys.exit(1)
src = src.replace(anchor, HANDLER, 1)

route_anchor = '    if (p === "/api/admin/ai-grant") return handleAiGrant(request, env, headers);'
if src.count(route_anchor) != 1:
    print("FAIL: route anchor %d" % src.count(route_anchor))
    sys.exit(1)
src = src.replace(
    route_anchor,
    route_anchor + '\n    if (p === "/api/admin/diamonds") return handleAdminDiamonds(request, env, headers);',
    1,
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix49 applied: /api/admin/diamonds with audit")
