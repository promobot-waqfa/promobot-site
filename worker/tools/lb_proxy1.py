"""Leaderboard storage on the worker side.

The bot cannot be reached from Cloudflare (its firewall blocks CF egress), so the
bot PUSHES its top-50 per metric into this worker (same pattern as the commands
registry) and the public page reads what the bot sent. Nothing here invents data:
if the bot never pushed a metric, the public route says so.

Idempotent: re-running rewrites the block and keeps the routes.
"""
import pathlib, sys

P = pathlib.Path("worker/src/worker.js")
src = P.read_text(encoding="utf-8")

BLOCK = '''// ---- leaderboard: the bot pushes, the worker stores, the page reads ----
const LB_METRICS = ["diamonds", "xp", "reputation"];
let _lbCache = { at: 0, key: "", body: null };

async function ensureLeaderboardTable(env) {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS bot_leaderboard (metric TEXT PRIMARY KEY, win TEXT, updated_at TEXT, rows TEXT, totals TEXT, received_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
}

async function handleBotLeaderboardPost(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const key = String(env.BACKEND_KEY || "");
  const h1 = request.headers.get("x-promobot-key");
  const h2 = request.headers.get("x-backend-key");
  if (!key || (h1 !== key && h2 !== key)) return json({ error: "forbidden" }, 403, headers);
  let body = null;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400, headers); }
  const gTotals = (body && body.totals && typeof body.totals === "object") ? body.totals : {};
  const gWindow = String((body && body.window) || "all");
  const gUpdated = (body && body.updated_at) ? String(body.updated_at) : "";
  let items = [];
  if (body && body.metrics && typeof body.metrics === "object") {
    items = Object.keys(body.metrics).map(function (m) {
      const v = body.metrics[m] || {};
      const tot = Object.assign({}, gTotals);
      if (v.total_players != null) tot.players = Number(v.total_players) || 0;
      return { metric: m, window: gWindow, updated_at: gUpdated, rows: v.rows, totals: tot };
    });
  } else if (Array.isArray(body && body.items)) {
    items = body.items;
  } else if (body && body.metric) {
    items = [body];
  }
  if (!items.length) return json({ error: "bad_payload" }, 400, headers);
  await ensureLeaderboardTable(env);
  const now = Date.now();
  const stored = [];
  const skipped = [];
  for (const it of items) {
    const metric = String((it && it.metric) || "");
    if (LB_METRICS.indexOf(metric) < 0) { skipped.push(metric || "(none)"); continue; }
    const rows = Array.isArray(it.rows) ? it.rows.slice(0, 200).map(function (r) {
      return {
        rank: Number(r && r.rank) || 0,
        user_id: String((r && r.user_id) || ""),
        name: r && r.name != null ? String(r.name) : null,
        value: Number(r && r.value) || 0
      };
    }) : [];
    const totals = (it && it.totals && typeof it.totals === "object") ? it.totals : {};
    await env.DB.prepare(
      "INSERT INTO bot_leaderboard (metric, win, updated_at, rows, totals, received_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(metric) DO UPDATE SET win = excluded.win, updated_at = excluded.updated_at, rows = excluded.rows, totals = excluded.totals, received_at = excluded.received_at"
    ).bind(metric, String((it && it.window) || "all"), String((it && it.updated_at) || ""), JSON.stringify(rows), JSON.stringify(totals), now).run();
    stored.push({ metric: metric, rows: rows.length });
  }
  _lbCache = { at: 0, key: "", body: null };
  return json({ ok: true, stored: stored, skipped: skipped }, 200, headers);
}

async function handlePublicLeaderboard(request, env, headers) {
  const u = new URL(request.url);
  const metric = String(u.searchParams.get("metric") || "diamonds");
  const limit = Math.min(Math.max(Number(u.searchParams.get("limit")) || 50, 1), 100);
  const offset = Math.max(Number(u.searchParams.get("offset")) || 0, 0);
  if (LB_METRICS.indexOf(metric) < 0) return json({ ok: false, error: "bad_metric", metric: metric }, 400, headers);
  const ck = metric + ":" + limit + ":" + offset;
  const nowP = Date.now();
  if (_lbCache.body && _lbCache.key === ck && nowP - _lbCache.at < 30000) return json(_lbCache.body, 200, headers);
  let row = null;
  try {
    await ensureLeaderboardTable(env);
    row = await env.DB.prepare("SELECT metric, win, updated_at, rows, totals, received_at FROM bot_leaderboard WHERE metric = ?").bind(metric).first();
  } catch (_) {
    return json({ ok: false, error: "unavailable" }, 200, headers);
  }
  if (!row) return json({ ok: false, error: "not_pushed", metric: metric }, 200, headers);
  let rows = [];
  let totals = {};
  try { rows = JSON.parse(row.rows || "[]"); } catch (_) { rows = []; }
  try { totals = JSON.parse(row.totals || "{}"); } catch (_) { totals = {}; }
  const out = {
    ok: true,
    metric: metric,
    window: row.win || "all",
    updated_at: row.updated_at || null,
    received_at: Number(row.received_at) || null,
    limit: limit,
    offset: offset,
    rows: rows.slice(offset, offset + limit),
    total_rows: rows.length,
    totals: totals
  };
  _lbCache = { at: nowP, key: ck, body: out };
  return json(out, 200, headers);
}

'''

START = "// ---- public leaderboard"
START2 = "// ---- leaderboard: the bot pushes"
END = "async function handlePublicCommands(env, headers) {"

if END not in src:
    sys.exit("anchor for insertion not found")

i1 = src.find(START)
i2 = src.find(START2)
i = i1 if i1 >= 0 else i2
changed = []
if i >= 0 and i < src.find(END):
    src = src[:i] + BLOCK + src[src.find(END):]
    changed.append("block-replaced")
else:
    src = src.replace(END, BLOCK + END, 1)
    changed.append("block-inserted")

route_pub = '    if (p === "/api/public/leaderboard") return handlePublicLeaderboard(request, env, headers);'
route_bot = '    if (p === "/api/bot/leaderboard") return handleBotLeaderboardPost(request, env, headers);'
anchor = '    if (p === "/api/public/features") return handlePublicFeatures(env, headers);'
if route_pub not in src:
    src = src.replace(anchor, anchor + "\n" + route_pub, 1)
    changed.append("route-public")
if route_bot not in src:
    src = src.replace(anchor, anchor + "\n" + route_bot, 1)
    changed.append("route-bot")

P.write_text(src, encoding="utf-8")
print("changed:", ",".join(changed))
