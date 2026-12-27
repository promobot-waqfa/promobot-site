"""الأوامر والميزات: نفس الإرسال، جدولان، وراوت عام لكل واحد، بمفتاح BACKEND_KEY."""
import io, sys

P = "worker/src/worker.js"
t = io.open(P, encoding="utf-8").read()
orig = t
def rep(old, new, label):
    global t
    if old in t:
        t = t.replace(old, new, 1)
        print("OK   " + label)
    else:
        print("MISS " + label)

rep('''  var key = String(env.PROMOBOT_KEY || "");
  if (!key) return json({ error: "bot_key_missing" }, 503, headers);
  var got = String(request.headers.get("x-promobot-key") || "");
  if (got.length !== key.length) return json({ error: "bad_key" }, 401, headers);
  var diff = 0;
  for (var i = 0; i < key.length; i++) diff |= got.charCodeAt(i) ^ key.charCodeAt(i);
  if (diff !== 0) return json({ error: "bad_key" }, 401, headers);''',
'''  var key = String(env.BACKEND_KEY || "");
  if (!key || request.headers.get("x-promobot-key") !== key) return json({ error: "forbidden" }, 403, headers);''', "auth BACKEND_KEY")

rep('''  var list = body && Array.isArray(body.commands) ? body.commands : null;
  if (!list) return json({ error: "bad_commands" }, 400, headers);
  if (list.length > 800) return json({ error: "too_many", max: 800 }, 400, headers);
  await ensureCommandsTable(env);
  var now = Date.now();
  var stmts = [env.DB.prepare("DELETE FROM bot_commands")];''',
'''  var list = body && Array.isArray(body.commands) ? body.commands : null;
  var feat = body && Array.isArray(body.features) ? body.features : null;
  if (!list && !feat) return json({ error: "bad_commands" }, 400, headers);
  if (list && list.length > 800) return json({ error: "too_many", max: 800 }, 400, headers);
  if (feat && feat.length > 200) return json({ error: "too_many_features", max: 200 }, 400, headers);
  await ensureCommandsTable(env);
  var now = Date.now();
  var stmts = [];''', "body features")

rep('''  var seen = {};
  for (var j = 0; j < list.length; j++) {''',
'''  var seen = {};
  if (list) stmts.push(env.DB.prepare("DELETE FROM bot_commands"));
  for (var j = 0; list && j < list.length; j++) {''', "loop guarded")

rep('''  try { await env.DB.batch(stmts); } catch (e) { return json({ error: "db_failed" }, 500, headers); }
  _cmdCache = { at: 0, body: null };
  return json({ ok: true, count: Object.keys(seen).length, updated_at: now }, 200, headers);''',
'''  var seenF = {};
  if (feat) stmts.push(env.DB.prepare("DELETE FROM bot_features"));
  for (var k = 0; feat && k < feat.length; k++) {
    var f = feat[k] || {};
    var fk = String(f.key || "").trim().slice(0, 64);
    if (!fk || seenF[fk]) continue;
    seenF[fk] = 1;
    stmts.push(env.DB.prepare(
      "INSERT INTO bot_features (key, title_ar, what_it_does, needs, commands, tier, limit_text, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(
      fk,
      String(f.title_ar || "").slice(0, 160),
      String(f.what_it_does || "").slice(0, 800),
      String(f.needs || "").slice(0, 300),
      Array.isArray(f.commands) ? f.commands.slice(0, 20).join(",").slice(0, 400) : String(f.commands || "").slice(0, 400),
      String(f.tier || "").slice(0, 24),
      String(f.limit || "").slice(0, 120),
      now
    ));
  }
  try { await env.DB.batch(stmts); } catch (e) { return json({ error: "db_failed" }, 500, headers); }
  _cmdCache = { at: 0, body: null };
  _featCache = { at: 0, body: null };
  return json({ ok: true, commands: list ? Object.keys(seen).length : null, features: feat ? Object.keys(seenF).length : null, updated_at: now }, 200, headers);''', "batch features")

rep('''async function ensureCommandsTable(env) {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS bot_commands (name TEXT PRIMARY KEY, description_ar TEXT, category TEXT, usage TEXT, permissions TEXT, tier TEXT, aliases TEXT, updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
}''',
'''async function ensureCommandsTable(env) {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS bot_commands (name TEXT PRIMARY KEY, description_ar TEXT, category TEXT, usage TEXT, permissions TEXT, tier TEXT, aliases TEXT, updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS bot_features (key TEXT PRIMARY KEY, title_ar TEXT, what_it_does TEXT, needs TEXT, commands TEXT, tier TEXT, limit_text TEXT, updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
}''', "features table")

rep("var _cmdCache = { at: 0, body: null };", "var _cmdCache = { at: 0, body: null };\nvar _featCache = { at: 0, body: null };", "feat cache")

FEAT_FN = '''async function handlePublicFeatures(env, headers) {
  var nowP = Date.now();
  if (_featCache.body && nowP - _featCache.at < 30000) return json(_featCache.body, 200, headers);
  var rows = [];
  try {
    await ensureCommandsTable(env);
    var r = await env.DB.prepare("SELECT key, title_ar, what_it_does, needs, commands, tier, limit_text, updated_at FROM bot_features ORDER BY title_ar").all();
    rows = r.results || [];
  } catch (_) {
    return json({ ok: false, error: "db_failed", features: [] }, 200, headers);
  }
  var out = {
    ok: true,
    count: rows.length,
    updated_at: rows.length ? Number(rows[0].updated_at) || null : null,
    features: rows.map(function (x) {
      return {
        key: x.key,
        title_ar: x.title_ar || "",
        what_it_does: x.what_it_does || "",
        needs: x.needs || "",
        commands: x.commands ? String(x.commands).split(",").filter(Boolean) : [],
        tier: x.tier || "",
        limit: x.limit_text || ""
      };
    })
  };
  if (rows.length) _featCache = { at: nowP, body: out };
  return json(out, 200, headers);
}
'''
if "handlePublicFeatures" not in t:
    t = t.replace("async function handlePublicCommands(env, headers) {", FEAT_FN + "async function handlePublicCommands(env, headers) {", 1)
    print("OK   features handler")

ra = 'if (p === "/api/public/commands") return handlePublicCommands(env, headers);'
if ra in t and "/api/public/features" not in t:
    t = t.replace(ra, ra + '\n    if (p === "/api/public/features") return handlePublicFeatures(env, headers);', 1)
    print("OK   features route")

if t != orig:
    io.open(P, "w", encoding="utf-8").write(t)
    print("worker written")
else:
    print("no change")

# re-run: main moved during the first attempt
