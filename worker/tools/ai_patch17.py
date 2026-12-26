import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'handleAiUsageReset' in s:
    print('already patched')
    sys.exit(0)

# A) owner exemption + limit in the user cap refusal
a = '''  const cap = Number(st.user_cap) || 0;
  if (cap && uu && Number(uu.calls) >= cap) return { status: 429, body: { code: "user_cap", retry_after: 0 } };'''
if a not in s:
    print('ANCHOR_MISSING user_cap')
    sys.exit(1)
b = '''  const cap = Number(st.user_cap) || 0;
  const ownerId = await aiGuildOwner(env, gid);
  const isOwner = !!ownerId && String(ownerId) === String(uid);
  if (cap && !isOwner && uu && Number(uu.calls) >= cap) return { status: 429, body: { code: "user_cap", limit: cap, retry_after: 0 } };'''
s = s.replace(a, b, 1)

# B) limit in the guild cap refusal
a2 = 'if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", upgrade: !premium } };'
if a2 not in s:
    print('ANCHOR_MISSING guild_cap')
    sys.exit(1)
s = s.replace(a2, 'if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", limit: gcap, upgrade: !premium } };', 1)

# C) guild owner lookup with a short cache
a3 = 'async function aiLimits(env, gid, uid, st, premium) {'
if a3 not in s:
    print('ANCHOR_MISSING aiLimits')
    sys.exit(1)
helper = '''const __aiOwnerCache = new Map();
async function aiGuildOwner(env, gid) {
  const now = Date.now();
  const c = __aiOwnerCache.get(gid);
  if (c && now - c.at < 600000) return c.id;
  try {
    if (env.DISCORD_BOT_TOKEN) {
      const r = await fetch("https://discord.com/api/v10/guilds/" + encodeURIComponent(gid), { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } });
      if (r.ok) {
        const j = await r.json();
        const id = String((j && j.owner_id) || "");
        if (id) { __aiOwnerCache.set(gid, { id: id, at: now }); return id; }
      }
    }
  } catch (_) {}
  return "";
}

'''
s = s.replace(a3, helper + a3, 1)

# D) route
a4 = '    if (p === "/api/admin/ai-grant") return handleAiGrant(request, env, headers);'
if a4 not in s:
    print('ANCHOR_MISSING route')
    sys.exit(1)
s = s.replace(a4, a4 + '\n    if (p === "/api/admin/ai-usage-reset") return handleAiUsageReset(request, env, headers);', 1)

# E) handler
a5 = 'async function handleAiGrant(request, env, headers) {'
if a5 not in s:
    print('ANCHOR_MISSING grant handler')
    sys.exit(1)
handler = '''async function handleAiUsageReset(request, env, headers) {
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  const day = aiDay();
  const uid = String(body.discord_id || "").slice(0, 32);
  let n1 = 0, n2 = 0;
  try {
    const r = uid
      ? await env.DB.prepare("DELETE FROM ai_user_usage WHERE guild_id = ? AND discord_id = ? AND day = ?").bind(gid, uid, day).run()
      : await env.DB.prepare("DELETE FROM ai_user_usage WHERE guild_id = ? AND day = ?").bind(gid, day).run();
    n1 = Number(r && r.meta && r.meta.changes) || 0;
  } catch (_) {}
  if (body.also_guild) {
    try {
      const r = await env.DB.prepare("DELETE FROM ai_usage WHERE guild_id = ? AND day = ?").bind(gid, day).run();
      n2 = Number(r && r.meta && r.meta.changes) || 0;
    } catch (_) {}
  }
  return json({ ok: true, day: day, user_rows: n1, guild_rows: n2 }, 200, headers);
}

'''
s = s.replace(a5, handler + a5, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
