#!/usr/bin/env python3
"""PromoBot AI: owner-only admin grant of the assistant plan per guild, with an audit trail."""
PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
n = 0
def rep(old, new):
    global src, n
    if old in src:
        src = src.replace(old, new, 1); n += 1; print("ok:", old[:60].replace("\n", " "))
    else:
        print("MISS:", old[:60].replace("\n", " "))

GRANT_FN = '''async function aiGrantReady(env) {
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS plan_grants (id INTEGER PRIMARY KEY AUTOINCREMENT, guild_id TEXT NOT NULL, tier TEXT NOT NULL, days INTEGER, until INTEGER, granted_by TEXT, granted_at INTEGER, revoked_at INTEGER, revoked_by TEXT)").run();
  } catch (_) {}
}

async function handleAiGrant(request, env, headers) {
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  const by = String((gate.session && gate.session.discord_id) || "");
  await aiGrantReady(env);
  if (request.method === "GET") {
    const u = new URL(request.url);
    const gid = aiGid(u.searchParams.get("guild_id"));
    if (!gid) return json({ error: "bad_guild" }, 400, headers);
    let cur = null;
    try { cur = await env.DB.prepare("SELECT guild_id, tier, period, until, updated_at FROM guild_plan_state WHERE guild_id = ?").bind(gid).first(); } catch (_) {}
    let grants = [];
    try { const r = await env.DB.prepare("SELECT id, tier, days, until, granted_by, granted_at, revoked_at, revoked_by FROM plan_grants WHERE guild_id = ? ORDER BY id DESC LIMIT 20").bind(gid).all(); grants = r.results || []; } catch (_) {}
    return json({ guild_id: gid, current: cur, tier: await guildPlanTier(env, gid), gate: aiTierOf(await guildPlanTier(env, gid)), grants: grants }, 200, headers);
  }
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  const act = String(body.action || "grant").toLowerCase();
  const now = Date.now();
  if (act === "revoke") {
    await env.DB.prepare("INSERT INTO plan_grants (guild_id, tier, days, until, granted_by, granted_at, revoked_at, revoked_by) VALUES (?, ?, 0, ?, ?, ?, ?, ?)").bind(gid, "revoke", now, by, now, now, by).run();
    await env.DB.prepare("INSERT INTO guild_plan_state (guild_id, tier, period, until, updated_at) VALUES (?, 'free', 'admin', ?, ?) ON CONFLICT(guild_id) DO UPDATE SET tier = 'free', period = 'admin', until = excluded.until, updated_at = excluded.updated_at").bind(gid, now, now).run();
    return json({ ok: true, guild_id: gid, tier: "free", revoked: true, by: by, at: now }, 200, headers);
  }
  const tier = String(body.tier || "").toLowerCase();
  if (tier !== "plus" && tier !== "premium") return json({ error: "bad_tier" }, 400, headers);
  const forever = body.days === null || body.days === undefined || body.days === "" || Number(body.days) === 0;
  const days = forever ? 0 : Math.max(1, Math.min(3650, Number(body.days) || 0));
  const until = forever ? now + 3650 * 86400000 : now + days * 86400000;
  await env.DB.prepare("INSERT INTO plan_grants (guild_id, tier, days, until, granted_by, granted_at, revoked_at, revoked_by) VALUES (?, ?, ?, ?, ?, ?, NULL, NULL)").bind(gid, tier, days, until, by, now).run();
  await env.DB.prepare("INSERT INTO guild_plan_state (guild_id, tier, period, until, updated_at) VALUES (?, ?, 'admin', ?, ?) ON CONFLICT(guild_id) DO UPDATE SET tier = excluded.tier, period = excluded.period, until = excluded.until, updated_at = excluded.updated_at").bind(gid, tier, until, now).run();
  return json({ ok: true, guild_id: gid, tier: tier, tier_name: aiTierName(tier), days: days, forever: forever, until: until, by: by, at: now }, 200, headers);
}

'''
rep('async function handleAiTiers(request, env, headers) {', GRANT_FN + 'async function handleAiTiers(request, env, headers) {')
rep('    if (p === "/api/ai/tiers") return handleAiTiers(request, env, headers);',
    '    if (p === "/api/ai/tiers") return handleAiTiers(request, env, headers);\n    if (p === "/api/admin/ai-grant") return handleAiGrant(request, env, headers);')
rep('    "CREATE TABLE IF NOT EXISTS ai_context (guild_id TEXT NOT NULL, channel_id TEXT NOT NULL, discord_id TEXT NOT NULL, seq INTEGER NOT NULL, role TEXT NOT NULL, body TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (guild_id, channel_id, discord_id, seq))",',
    '    "CREATE TABLE IF NOT EXISTS ai_context (guild_id TEXT NOT NULL, channel_id TEXT NOT NULL, discord_id TEXT NOT NULL, seq INTEGER NOT NULL, role TEXT NOT NULL, body TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (guild_id, channel_id, discord_id, seq))",\n    "CREATE TABLE IF NOT EXISTS plan_grants (id INTEGER PRIMARY KEY AUTOINCREMENT, guild_id TEXT NOT NULL, tier TEXT NOT NULL, days INTEGER, until INTEGER, granted_by TEXT, granted_at INTEGER, revoked_at INTEGER, revoked_by TEXT)",')

open(PATH, "w", encoding="utf-8").write(src)
print("edits:", n, "bytes:", len(src))
