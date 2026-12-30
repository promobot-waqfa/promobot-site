#!/usr/bin/env python3
# ai_fix80.py — مساران يقرأ منهما البوت (x-promobot-key):
#   GET /api/premium/state?discord_id=   → {premium:{active, until_ms}, active, until_ms}
#   GET /api/ai/plan?guild_id=&discord_id= → {ai_plan, ai_plan_until_ms, ai_replies_used_today, ai_quota_today, ...}
# قراءة فقط من نفس الجداول اللي تقرأ منها صفحات الموقع: premium / plan_state / guild_plan_state / ai_usage / ai_user_usage.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "handleAiPlan" in s:
    print("already patched")
    sys.exit(0)

PREMIUM_OLD = '''async function handlePremiumState(request, env, headers) {
  try { await ensurePurchaseCols(env); } catch (_) {}'''

PREMIUM_NEW = '''async function handlePremiumState(request, env, headers) {
  // وضع البوت: مفتاح الوركر + معرّف في الرابط، بدون جلسة. رد صغير وثابت.
  {
    const botKey = env.BACKEND_KEY || "";
    if (botKey && request.headers.get("x-promobot-key") === botKey) {
      if (request.method !== "GET") return json({ error: "method" }, 405, headers);
      const q = new URL(request.url);
      const bid = String(q.searchParams.get("discord_id") || "").replace(/\\D/g, "");
      if (!/^\\d{5,25}$/.test(bid)) return json({ error: "bad_id" }, 400, headers);
      const exp = Number(await readPremium(env, bid)) || 0;
      const act = exp > Date.now();
      return json({ ok: true, discord_id: bid, premium: { active: act, until_ms: exp }, active: act, until_ms: exp }, 200, headers);
    }
  }
  try { await ensurePurchaseCols(env); } catch (_) {}'''

if s.count(PREMIUM_OLD) != 1:
    raise SystemExit("premium anchor count %d" % s.count(PREMIUM_OLD))
s = s.replace(PREMIUM_OLD, PREMIUM_NEW, 1)

FUNC = '''async function aiPlanAuthOk(request, env, headers) {
  const key = env.BACKEND_KEY || "";
  if (key && request.headers.get("x-promobot-key") === key) return true;
  const gate = await requireAdmin(request, env, headers);
  return !gate.err;
}

async function handleAiPlan(request, env, headers) {
  if (request.method !== "GET") return json({ error: "method" }, 405, headers);
  if (!(await aiPlanAuthOk(request, env, headers))) return json({ error: "forbidden" }, 403, headers);
  const u = new URL(request.url);
  const gid = String(u.searchParams.get("guild_id") || "").replace(/\\D/g, "");
  const uid = String(u.searchParams.get("discord_id") || "").replace(/\\D/g, "");
  const hasG = /^\\d{5,25}$/.test(gid);
  const hasU = /^\\d{5,25}$/.test(uid);
  if (!hasG && !hasU) return json({ error: "bad_id" }, 400, headers);
  const now = Date.now();
  const day = aiDay();
  let guild = null, account = null;
  if (hasG) {
    try { guild = await env.DB.prepare("SELECT tier, period, until FROM guild_plan_state WHERE guild_id = ?").bind(gid).first(); } catch (_) {}
  }
  if (hasU) {
    try { account = await env.DB.prepare("SELECT tier, period, until FROM plan_state WHERE discord_id = ?").bind(uid).first(); } catch (_) {}
  }
  const liveTier = function (r) { return r && r.tier && Number(r.until) > now ? String(r.tier) : ""; };
  const gt = liveTier(guild);
  const at = liveTier(account);
  const tier = gt || at || "free";
  const source = gt ? "guild" : (at ? "account" : "free");
  const untilMs = gt ? Number(guild.until) || 0 : (at ? Number(account.until) || 0 : 0);
  let guildUsed = 0, userUsed = 0, userCap = 30;
  if (hasG) {
    try { const r = await env.DB.prepare("SELECT COALESCE(SUM(calls),0) AS n FROM ai_usage WHERE guild_id = ? AND day = ?").bind(gid, day).first(); guildUsed = Number(r && r.n) || 0; } catch (_) {}
    try {
      const r = await env.DB.prepare("SELECT body FROM ai_settings WHERE guild_id = ?").bind(gid).first();
      if (r && r.body) { const b = JSON.parse(r.body) || {}; if (b.user_cap != null) userCap = Number(b.user_cap) || 30; }
    } catch (_) {}
    if (hasU) {
      try { const r = await env.DB.prepare("SELECT COALESCE(calls,0) AS n FROM ai_user_usage WHERE guild_id = ? AND discord_id = ? AND day = ?").bind(gid, uid, day).first(); userUsed = Number(r && r.n) || 0; } catch (_) {}
    }
  }
  const cap = aiDayCap(tier);
  return json({
    ok: true,
    discord_id: hasU ? uid : null,
    guild_id: hasG ? gid : null,
    source: source,
    ai_plan: tier,
    ai_plan_until_ms: untilMs,
    ai_replies_used_today: guildUsed,
    ai_quota_today: cap,
    day: day,
    guild_used_today: guildUsed,
    guild_cap_today: cap,
    user_used_today: userUsed,
    user_cap: userCap,
    tier_name: aiTierName(tier),
  }, 200, headers);
}

'''

a = 'async function handlePremiumState(request, env, headers) {'
if s.count(a) != 1:
    raise SystemExit("insert anchor count %d" % s.count(a))
s = s.replace(a, FUNC + a, 1)

ROUTE_OLD = '    if (p === "/api/ai/settings") return handleAiSettings(request, env, headers);'
if s.count(ROUTE_OLD) != 1:
    raise SystemExit("route anchor count %d" % s.count(ROUTE_OLD))
s = s.replace(ROUTE_OLD, ROUTE_OLD + '\n    if (p === "/api/ai/plan") return handleAiPlan(request, env, headers);', 1)

io.open(P, "w", encoding="utf-8").write(s)
print("patched /api/premium/state (bot mode) + /api/ai/plan")
