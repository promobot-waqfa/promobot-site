"""Cut the work that happens before the model call.

The chat route spent about 5.4s of a 9.7s reply before the model was even
called: a chain of ~20 sequential D1 round trips, two of them the same
guild-plan lookup, plus two CREATE TABLE statements on every request.

This patch:
  1. runs the ai_memory DDL once per isolate (memoised promise) instead of on
     every aiSummaryGet / aiFactsRecall call;
  2. memoises the model catalogue for 60s (the settings page still reads the
     live table);
  3. makes aiLimits read its three counters in parallel and reuse the tier it
     was already given;
  4. makes buildServerBlock fetch the two Discord endpoints in parallel, read
     its two tables in parallel, skip the duplicate tier lookup, and cache the
     guild name/channels for 10 minutes;
  5. fetches settings + tier + catalogue together, then the ticket block +
     channel context + summary + saved facts together.

No write path changes. No defaults are written back. The response body keeps
the same shape, including timing.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
orig = src
steps = []


def sub(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: found %d matches" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)
    steps.append(label)


# 1. ai_memory DDL once per isolate
sub(
    'async function aiMemoryReady(env) {\n  try {\n',
    'var aiMemReadyP = null;\nasync function aiMemoryReady(env) {\n'
    '  if (!aiMemReadyP) aiMemReadyP = aiMemoryReadyDdl(env);\n'
    '  try { await aiMemReadyP; } catch (_) {}\n}\nasync function aiMemoryReadyDdl(env) {\n  try {\n',
    "memory ddl memo",
)

# 2. catalogue memo
sub(
    'async function aiCatalog(env) {\n'
    '  try { const r = await env.DB.prepare("SELECT id, body FROM ai_models").all(); return aiModelRows(r.results || []); } catch (_) { return []; }\n}',
    'var aiCatCache = { at: 0, rows: null };\nasync function aiCatalog(env) {\n'
    '  if (aiCatCache.rows && Date.now() - aiCatCache.at < 60000) return aiCatCache.rows;\n'
    '  try {\n'
    '    const r = await env.DB.prepare("SELECT id, body FROM ai_models").all();\n'
    '    const rows = aiModelRows(r.results || []);\n'
    '    if (rows.length) aiCatCache = { at: Date.now(), rows: rows };\n'
    '    return rows;\n'
    '  } catch (_) { return aiCatCache.rows || []; }\n}',
    "catalog memo",
)

# 3. limits in parallel, no duplicate tier lookup
old_limits = '''async function aiLimits(env, gid, uid, st, premium) {
  const day = aiDay();
  let uu = null;
  try { uu = await env.DB.prepare("SELECT calls, last_at FROM ai_user_usage WHERE guild_id = ? AND discord_id = ? AND day = ?").bind(gid, uid, day).first(); } catch (_) {}
  const cd = Math.max(0, Number(st.cooldown_sec) || 0) * 1000;
  const last = Number(uu && uu.last_at) || 0;
  if (cd && last && Date.now() - last < cd) return { status: 429, body: { code: "cooldown", retry_after: Math.ceil((cd - (Date.now() - last)) / 1000) } };
  // ما فيه سقف للعضو. الحد اليومي للسيرفر كامل، ويُحسب على كل الأعضاء.
  const tierNow = await guildPlanTier(env, gid);
  const gcap = aiDayCap(tierNow);
  let gc = 0;
  try { const r = await env.DB.prepare("SELECT COALESCE(SUM(calls),0) AS n FROM ai_usage WHERE guild_id = ? AND day = ?").bind(gid, day).first(); gc = Number(r && r.n) || 0; } catch (_) {}
  if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tierNow, upgrade: tierNow === "free" } };
  let tot = 0;
  try { const r = await env.DB.prepare("SELECT COALESCE(SUM(neurons),0) AS n FROM ai_usage WHERE day = ?").bind(day).first(); tot = Number(r && r.n) || 0; } catch (_) {}
  if (tot >= (Number(st.global_neurons) || 9000)) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tierNow, upgrade: true } };
  return null;
}'''
new_limits = '''async function aiLimits(env, gid, uid, st, premium, tierNow) {
  const day = aiDay();
  // العدّادات الثلاثة مستقلة: نداء واحد متوازٍ بدل ثلاثة متتالية
  const q = await Promise.all([
    env.DB.prepare("SELECT calls, last_at FROM ai_user_usage WHERE guild_id = ? AND discord_id = ? AND day = ?").bind(gid, uid, day).first().catch(function () { return null; }),
    env.DB.prepare("SELECT COALESCE(SUM(calls),0) AS n FROM ai_usage WHERE guild_id = ? AND day = ?").bind(gid, day).first().catch(function () { return null; }),
    env.DB.prepare("SELECT COALESCE(SUM(neurons),0) AS n FROM ai_usage WHERE day = ?").bind(day).first().catch(function () { return null; }),
  ]);
  const uu = q[0];
  const cd = Math.max(0, Number(st.cooldown_sec) || 0) * 1000;
  const last = Number(uu && uu.last_at) || 0;
  if (cd && last && Date.now() - last < cd) return { status: 429, body: { code: "cooldown", retry_after: Math.ceil((cd - (Date.now() - last)) / 1000) } };
  // ما فيه سقف للعضو. الحد اليومي للسيرفر كامل، ويُحسب على كل الأعضاء.
  const tn = tierNow || await guildPlanTier(env, gid);
  const gcap = aiDayCap(tn);
  const gc = Number(q[1] && q[1].n) || 0;
  if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tn, upgrade: tn === "free" } };
  const tot = Number(q[2] && q[2].n) || 0;
  if (tot >= (Number(st.global_neurons) || 9000)) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tn, upgrade: true } };
  return null;
}'''
sub(old_limits, new_limits, "limits parallel")

# 4. server block in parallel + guild cache
old_sb = '''async function buildServerBlock(env, gid) {
  var guild_name = "", member_count = 0, channelNames = {};
  try {
    const r = await fetch("https://discord.com/api/v10/guilds/" + gid + "?with_counts=true", { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } });
    if (r.ok) {
      const g = await r.json();
      guild_name = String(g.name || "");
      member_count = Number(g.approximate_member_count) || 0;
    }
  } catch (_) {}
  try {
    const cr = await fetch("https://discord.com/api/v10/guilds/" + gid + "/channels", { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } });
    if (cr.ok) {
      const list = await cr.json();
      for (const c of (Array.isArray(list) ? list : [])) channelNames[String(c.id)] = String(c.name || "");
    }
  } catch (_) {}
  var enabled = [], channels = [];
  try {
    const row = await env.DB.prepare("SELECT body FROM feat_settings WHERE guild_id = ?").bind(gid).first();
    let cfg = {};
    try { cfg = JSON.parse((row && row.body) || "{}") || {}; } catch (_) {}
    for (const k in cfg) {
      const v = cfg[k];
      if (!v || typeof v !== "object") continue;
      if (v.on) enabled.push(k);
      if (typeof v.channel === "string" && v.channel) channels.push(channelNames[v.channel] ? "#" + channelNames[v.channel] : k);
    }
  } catch (_) {}
  var openTickets = 0;
  try {
    const t = await env.DB.prepare("SELECT count(*) AS n FROM tickets WHERE guild_id = ? AND deleted = 0 AND status <> 'closed'").bind(gid).first();
    openTickets = Number(t && t.n) || 0;
  } catch (_) {}
  var tier = "free";
  try { tier = await guildPlanTier(env, gid); } catch (_) {}'''
new_sb = '''var SB_GUILD = {};
async function buildServerBlock(env, gid, tierNow) {
  var guild_name = "", member_count = 0, channelNames = {};
  const hit = SB_GUILD[gid];
  if (hit && Date.now() - hit.at < 600000) {
    guild_name = hit.name;
    member_count = hit.members;
    channelNames = hit.channels || {};
  } else {
    const dr = await Promise.all([
      fetch("https://discord.com/api/v10/guilds/" + gid + "?with_counts=true", { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } }).catch(function () { return null; }),
      fetch("https://discord.com/api/v10/guilds/" + gid + "/channels", { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } }).catch(function () { return null; }),
    ]);
    const r = dr[0], cr = dr[1];
    try {
      if (r && r.ok) {
        const g = await r.json();
        guild_name = String(g.name || "");
        member_count = Number(g.approximate_member_count) || 0;
      }
    } catch (_) {}
    try {
      if (cr && cr.ok) {
        const list = await cr.json();
        for (const c of (Array.isArray(list) ? list : [])) channelNames[String(c.id)] = String(c.name || "");
      }
    } catch (_) {}
    if (guild_name) SB_GUILD[gid] = { at: Date.now(), name: guild_name, members: member_count, channels: channelNames };
  }
  var enabled = [], channels = [];
  const fr = await Promise.all([
    env.DB.prepare("SELECT body FROM feat_settings WHERE guild_id = ?").bind(gid).first().catch(function () { return null; }),
    env.DB.prepare("SELECT count(*) AS n FROM tickets WHERE guild_id = ? AND deleted = 0 AND status <> 'closed'").bind(gid).first().catch(function () { return null; }),
  ]);
  const row = fr[0];
  try {
    let cfg = {};
    try { cfg = JSON.parse((row && row.body) || "{}") || {}; } catch (_) {}
    for (const k in cfg) {
      const v = cfg[k];
      if (!v || typeof v !== "object") continue;
      if (v.on) enabled.push(k);
      if (typeof v.channel === "string" && v.channel) channels.push(channelNames[v.channel] ? "#" + channelNames[v.channel] : k);
    }
  } catch (_) {}
  var openTickets = Number(fr[1] && fr[1].n) || 0;
  var tier = tierNow || "free";
  if (!tierNow) { try { tier = await guildPlanTier(env, gid); } catch (_) {} }'''
sub(old_sb, new_sb, "server block parallel")

# 5. chat route: settings + tier + catalog together, then ticket + context + summary + facts together
sub(
    '''  const cfg = await aiSettingsLoad(env, "ai_settings", gid);
  const st = merged(AI_DEFAULTS, cfg.stored);
  const tier = await guildPlanTier(env, gid);
  const gate = aiTierOf(tier);
  const premium = tier !== "free";
  const lim = await aiLimits(env, gid, uid, st, premium);''',
    '''  const head = await Promise.all([aiSettingsLoad(env, "ai_settings", gid), guildPlanTier(env, gid), aiCatalog(env)]);
  const cfg = head[0];
  const st = merged(AI_DEFAULTS, cfg.stored);
  const tier = head[1];
  const cat = head[2];
  const gate = aiTierOf(tier);
  const premium = tier !== "free";
  const lim = await aiLimits(env, gid, uid, st, premium, tier);''',
    "chat head parallel",
)

sub(
    '''  if (!gate.embed) { st.embed = false; st.embedRequestedBy = false; }
  const cat = await aiCatalog(env);''',
    '''  if (!gate.embed) { st.embed = false; st.embedRequestedBy = false; }''',
    "drop second catalog read",
)

sub(
    '  const block = await buildServerBlock(env, gid);',
    '  const block = await buildServerBlock(env, gid, tier);',
    "server block gets tier",
)

sub(
    '''  const tb = await buildTicketBlock(env, gid, String(body.channel_id || body.channelId || "").slice(0, 32), uid);''',
    '''  // التذكرة وسياق القناة والملخص والحقائق مستقلة: نجيبها مع بعض بدل أربع رحلات متتالية
  const par = await Promise.all([
    buildTicketBlock(env, gid, String(body.channel_id || body.channelId || "").slice(0, 32), uid).catch(function () { return null; }),
    chan ? env.DB.prepare("SELECT role, body FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? ORDER BY seq DESC LIMIT 60").bind(gid, chan, uid).all().catch(function () { return null; }) : Promise.resolve(null),
    chan ? aiSummaryGet(env, gid, chan, uid).catch(function () { return ""; }) : Promise.resolve(""),
    chan ? aiFactsRecall(env, gid, uid, 8).catch(function () { return []; }) : Promise.resolve([]),
  ]);
  const tb = par[0];''',
    "chat parallel block",
)

sub(
    '''      const r = await env.DB.prepare("SELECT role, body FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? ORDER BY seq DESC LIMIT 60").bind(gid, chan, uid).all();
      const prev = (r.results || []).reverse();''',
    '''      const prev = ((par[1] && par[1].results) || []).reverse();''',
    "context from parallel",
)

sub(
    '        const sum = await aiSummaryGet(env, gid, chan, uid);',
    '        const sum = par[2] || "";',
    "summary from parallel",
)

sub(
    '        const mf = await aiFactsRecall(env, gid, uid, 8);',
    '        const mf = par[3] || [];',
    "facts from parallel",
)

if src == orig:
    print("FAIL: nothing changed")
    sys.exit(1)
open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix45 applied: %d edits" % len(steps))
for s in steps:
    print("  - " + s)
