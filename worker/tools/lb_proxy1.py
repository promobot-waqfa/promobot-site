import pathlib, sys

P = pathlib.Path("worker/src/worker.js")
src = P.read_text(encoding="utf-8")

FN = '''// ---- public leaderboard proxy (bot owns the data; the worker is the only public door) ----
const BOT_BASE_FALLBACK = "http://78.154.103.10:17765";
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
    const base = String(env.BACKEND_URL || BOT_BASE_FALLBACK);
    const key = String(env.BACKEND_KEY || "");
    const tries = [
      { "accept": "application/json" },
      { "x-promobot-key": key, "accept": "application/json" },
      { "authorization": "Bearer " + key, "accept": "application/json" }
    ];
    let lastStatus = 0;
    let lastText = "";
    for (let ti = 0; ti < tries.length; ti++) {
      const r = await fetch(base + "/api/public/leaderboard?metric=" + encodeURIComponent(metric) + "&limit=" + limit + "&offset=" + offset, { headers: tries[ti] });
      lastStatus = r.status;
      if (r.ok) { body = await r.json(); break; }
      try { lastText = await r.text(); } catch (_) {}
    }
    if (!body) return json({ ok: false, error: "unavailable", upstream: lastStatus, peek: String(lastText || "").slice(0, 180) }, 200, headers);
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


OLD = '    const r = await fetch(BOT_BASE + "/api/public/leaderboard?metric=" + encodeURIComponent(metric) + "&limit=" + limit + "&offset=" + offset, {\n      headers: { "x-promobot-key": String(env.BACKEND_KEY || ""), "accept": "application/json" }\n    });\n    if (!r.ok) return json({ ok: false, error: "unavailable", upstream: r.status }, 200, headers);\n    body = await r.json();'
NEW = '    const key = String(env.BACKEND_KEY || "");\n    const tries = [\n      { "x-promobot-key": key, "accept": "application/json" },\n      { "authorization": "Bearer " + key, "accept": "application/json" },\n      { "x-backend-key": key, "accept": "application/json" }\n    ];\n    let lastStatus = 0;\n    for (let ti = 0; ti < tries.length; ti++) {\n      const r = await fetch(BOT_BASE + "/api/public/leaderboard?metric=" + encodeURIComponent(metric) + "&limit=" + limit + "&offset=" + offset, { headers: tries[ti] });\n      lastStatus = r.status;\n      if (r.ok) { body = await r.json(); break; }\n    }\n    if (!body) return json({ ok: false, error: "unavailable", upstream: lastStatus }, 200, headers);'
if OLD in src:
    src = src.replace(OLD, NEW, 1)
    if "repair" not in changed:
        changed.append("repair")


OLD2 = 'const BOT_BASE = "http://78.154.103.10:17765";'
NEW2 = 'const BOT_BASE_FALLBACK = "http://78.154.103.10:17765";'
if OLD2 in src:
    src = src.replace(OLD2, NEW2, 1)
    changed.append("base-const")
OLD3 = '    const key = String(env.BACKEND_KEY || "");'
NEW3 = '    const base = String(env.BACKEND_URL || BOT_BASE_FALLBACK);\n    const key = String(env.BACKEND_KEY || "");'
if OLD3 in src and "env.BACKEND_URL" not in src:
    src = src.replace(OLD3, NEW3, 1)
    changed.append("base-var")
OLD4 = 'BOT_BASE + "/api/public/leaderboard?metric="'
NEW4 = 'base + "/api/public/leaderboard?metric="'
if OLD4 in src:
    src = src.replace(OLD4, NEW4, 1)
    changed.append("base-use")


OLD5 = '      { "x-promobot-key": key, "accept": "application/json" },\n      { "authorization": "Bearer " + key, "accept": "application/json" },\n      { "x-backend-key": key, "accept": "application/json" }'
NEW5 = '      { "accept": "application/json" },\n      { "x-promobot-key": key, "accept": "application/json" },\n      { "authorization": "Bearer " + key, "accept": "application/json" }'
if OLD5 in src:
    src = src.replace(OLD5, NEW5, 1)
    changed.append("tries-order")

if changed:
    P.write_text(src, encoding="utf-8")
print("changed:", ",".join(changed) or "nothing")
