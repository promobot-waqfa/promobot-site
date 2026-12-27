import pathlib, sys

P = pathlib.Path("worker/src/worker.js")
src = P.read_text(encoding="utf-8")

FN = '''// ---- public leaderboard proxy (bot owns the data; the worker is the only public door) ----
const BOT_BASE = "http://78.154.103.10:17765";
const LB_METRICS = ["diamonds", "xp", "reputation"];
let _lbCache = { at: 0, key: "", body: null };
async function handlePublicLeaderboard(request, env, headers) {
  const u = new URL(request.url);
  const metric = String(u.searchParams.get("metric") || "diamonds");
  const limit = Math.min(Math.max(Number(u.searchParams.get("limit")) || 50, 1), 100);
  const offset = Math.max(Number(u.searchParams.get("offset")) || 0, 0);
  if (LB_METRICS.indexOf(metric) < 0) return json({ ok: false, error: "bad_metric", metric: metric }, 400, headers);
  const ck = metric + ":" + limit + ":" + offset;
  const nowP = Date.now();
  if (_lbCache.body && _lbCache.key === ck && nowP - _lbCache.at < 30000) return json(_lbCache.body, 200, headers);
  let body = null;
  try {
    const r = await fetch(BOT_BASE + "/api/public/leaderboard?metric=" + encodeURIComponent(metric) + "&limit=" + limit + "&offset=" + offset, {
      headers: { "x-promobot-key": String(env.BACKEND_KEY || ""), "accept": "application/json" }
    });
    if (!r.ok) return json({ ok: false, error: "unavailable", upstream: r.status }, 200, headers);
    body = await r.json();
  } catch (_) {
    return json({ ok: false, error: "unavailable" }, 200, headers);
  }
  if (!body || body.ok !== true || !Array.isArray(body.rows)) return json({ ok: false, error: "unavailable" }, 200, headers);
  _lbCache = { at: nowP, key: ck, body: body };
  return json(body, 200, headers);
}

'''

changed = []
anchor = "async function handlePublicCommands(env, headers) {"
if "handlePublicLeaderboard" not in src:
    if anchor not in src:
        sys.exit("anchor for function not found")
    src = src.replace(anchor, FN + anchor, 1)
    changed.append("function")

route = '    if (p === "/api/public/features") return handlePublicFeatures(env, headers);'
if "handlePublicLeaderboard(request, env, headers);" not in src:
    if route not in src:
        sys.exit("anchor for route not found")
    src = src.replace(route, route + '\n    if (p === "/api/public/leaderboard") return handlePublicLeaderboard(request, env, headers);', 1)
    changed.append("route")

if changed:
    P.write_text(src, encoding="utf-8")
print("changed:", ",".join(changed) or "nothing")
