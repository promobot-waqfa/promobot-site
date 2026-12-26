import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'aiDayCap' in s:
    print('already patched')
    sys.exit(0)

# A) no per-member cap at all
a = '''  const cap = Number(st.user_cap) || 0;
  const ownerId = await aiGuildOwner(env, gid);
  const isOwner = !!ownerId && String(ownerId) === String(uid);
  if (cap && !isOwner && uu && Number(uu.calls) >= cap) return { status: 429, body: { code: "user_cap", limit: cap, retry_after: 0 } };'''
if a not in s:
    print('ANCHOR_MISSING user_cap block')
    sys.exit(1)
s = s.replace(a, '  // ما فيه سقف للعضو. الحد اليومي للسيرفر كامل، ويُحسب على كل الأعضاء.', 1)

# B) the server's daily cap comes from the tier
a2 = '  const gcap = premium ? (Number(st.guild_cap_premium) || 0) : (Number(st.guild_cap_free) || 0);'
if a2 not in s:
    print('ANCHOR_MISSING gcap')
    sys.exit(1)
s = s.replace(a2, '  const tierNow = await guildPlanTier(env, gid);\n  const gcap = aiDayCap(tierNow);', 1)

a3 = 'if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", limit: gcap, upgrade: !premium } };'
if a3 not in s:
    print('ANCHOR_MISSING guild_cap')
    sys.exit(1)
s = s.replace(a3, 'if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tierNow, upgrade: tierNow === "free" } };', 1)

# C) the caps themselves
a4 = 'async function aiLimits(env, gid, uid, st, premium) {'
if a4 not in s:
    print('ANCHOR_MISSING aiLimits')
    sys.exit(1)
helper = '''function aiDayCap(tier) {
  const t = String(tier || "free");
  return t === "premium" ? 3000 : t === "plus" ? 1000 : 100;
}

'''
s = s.replace(a4, helper + a4, 1)

# D) usage for today in the settings response
a5 = '''  return json({ settings: merged(AI_DEFAULTS, r.stored), updated_at: r.updated_at, tier: tier, tier_name: aiTierName(tier), gate: gate }, 200, headers);'''
if a5 not in s:
    print('ANCHOR_MISSING settings response')
    sys.exit(1)
b5 = '''  let callsToday = 0;
  try { const u = await env.DB.prepare("SELECT COALESCE(SUM(calls),0) AS n FROM ai_usage WHERE guild_id = ? AND day = ?").bind(gid, aiDay()).first(); callsToday = Number(u && u.n) || 0; } catch (_) {}
  return json({ settings: merged(AI_DEFAULTS, r.stored), updated_at: r.updated_at, tier: tier, tier_name: aiTierName(tier), gate: gate, usage: { calls: callsToday, cap: aiDayCap(tier), day: aiDay() } }, 200, headers);'''
s = s.replace(a5, b5, 1)

# E) channel names for saved ids that the list misses
a6 = '  return json({ guild_id: gid, channels: channels.filter(function (c) { return c.type === 0 || c.type === 5; }) }, 200, headers);'
if a6 not in s:
    print('ANCHOR_MISSING channels response')
    sys.exit(1)
b6 = '''  const out = channels.filter(function (c) { return c.type === 0 || c.type === 5; });
  try {
    const cfg = await aiSettingsLoad(env, "ai_settings", gid);
    const saved = merged(AI_DEFAULTS, cfg.stored).chat_channels;
    const list = Array.isArray(saved) ? saved.map(String) : (saved && typeof saved === "object" ? Object.keys(saved) : []);
    const have = {};
    for (const c of out) have[String(c.id)] = 1;
    for (const id of list) {
      if (have[String(id)]) continue;
      if (!env.DISCORD_BOT_TOKEN) break;
      try {
        const cr = await fetch("https://discord.com/api/v10/channels/" + encodeURIComponent(id), { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } });
        if (cr.ok) {
          const cj = await cr.json();
          if (cj && String(cj.guild_id) === String(gid) && cj.name) { out.push({ id: String(cj.id), name: String(cj.name), type: 0 }); have[String(id)] = 1; }
        } else if (cr.status === 404) {
          out.push({ id: String(id), name: "", type: -1, missing: true });
        }
      } catch (_) {}
    }
  } catch (_) {}
  return json({ guild_id: gid, channels: out }, 200, headers);'''
s = s.replace(a6, b6, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
