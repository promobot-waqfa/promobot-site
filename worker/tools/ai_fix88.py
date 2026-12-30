#!/usr/bin/env python3
# ai_fix88.py — المتصدّرون من البوت: GET /api/balance/top + handlePublicLeaderboard يقرأ البوت أولاً.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "handleBalanceTop" in s:
    print("already patched")
    sys.exit(0)

FUNC = '''async function botBalanceTop(env, limit) {
  const key = env.BACKEND_KEY || "";
  const base = backendBase(env);
  if (!key || !base) return null;
  const n = Math.min(Math.max(Number(limit) || 50, 1), 100);
  try {
    const r = await botFetch(base + "/api/balance/top?limit=" + n, { headers: { "x-promobot-key": key }, cache: "no-store" }, 3000);
    if (!r.ok) return null;
    const j = await r.json();
    if (!j || !Array.isArray(j.rows)) return null;
    return j;
  } catch (_) { return null; }
}

async function handleBalanceTop(request, env, headers) {
  if (request.method !== "GET") return json({ error: "method" }, 405, headers);
  const u = new URL(request.url);
  const j = await botBalanceTop(env, u.searchParams.get("limit"));
  if (!j) return json({ ok: false, error: "bot_unavailable" }, 503, headers);
  return json({ ok: true, source: "bot", updated_at: j.updated_at || null, total: j.total || (j.rows || []).length, rows: j.rows }, 200, headers);
}

'''

A = "async function handlePublicLeaderboard(request, env, headers) {"
if s.count(A) != 1:
    raise SystemExit("public lb anchor %d" % s.count(A))
s = s.replace(A, FUNC + A, 1)

# المتصدّرون: البوت أولاً، وجدول bot_leaderboard احتياطي
OLD = '''  let row = null;
  try {
    await ensureLeaderboardTable(env);
    row = await env.DB.prepare("SELECT metric, win, updated_at, rows, totals, received_at FROM bot_leaderboard WHERE metric = ?").bind(metric).first();'''
NEW = '''  if (metric === "diamonds") {
    const live = await botBalanceTop(env, limit + offset);
    if (live && Array.isArray(live.rows) && live.rows.length) {
      const slice = live.rows.slice(offset, offset + limit).map(function (x) {
        return { id: String(x.discord_id), discord_id: String(x.discord_id), name: x.name || "", value: Number(x.diamonds) || 0, diamonds: Number(x.diamonds) || 0 };
      });
      const body = { ok: true, metric: metric, source: "bot", updated_at: live.updated_at || null, total: live.total || live.rows.length, rows: slice, totals: {}, degraded: false };
      _lbCache = { key: ck, at: nowP, body: body };
      return json(body, 200, headers);
    }
  }
  let row = null;
  try {
    await ensureLeaderboardTable(env);
    row = await env.DB.prepare("SELECT metric, win, updated_at, rows, totals, received_at FROM bot_leaderboard WHERE metric = ?").bind(metric).first();'''
if s.count(OLD) != 1:
    raise SystemExit("lb body anchor %d" % s.count(OLD))
s = s.replace(OLD, NEW, 1)

ROUTE_OLD = '    if (p === "/api/ai/plan") return handleAiPlan(request, env, headers);'
if s.count(ROUTE_OLD) != 1:
    raise SystemExit("route anchor %d" % s.count(ROUTE_OLD))
s = s.replace(ROUTE_OLD, ROUTE_OLD + '\n    if (p === "/api/balance/top") return handleBalanceTop(request, env, headers);', 1)

io.open(P, "w", encoding="utf-8").write(s)
print("patched leaderboard -> bot")
