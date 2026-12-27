"""عقد الأوامر: جدول bot_commands + POST /api/bot/commands (بوت) + GET /api/public/commands (عام)."""
import io, sys

P = "worker/src/worker.js"
t = io.open(P, encoding="utf-8").read()
orig = t

BLOCK = r'''
// ===== سجل أوامر البوت: البوت هو الكاتب الوحيد، والموقع يقرأ =====
var _cmdCache = { at: 0, body: null };
async function ensureCommandsTable(env) {
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS bot_commands (name TEXT PRIMARY KEY, description_ar TEXT, category TEXT, usage TEXT, permissions TEXT, tier TEXT, aliases TEXT, updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();
}
async function handleBotCommandsPost(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  var key = String(env.PROMOBOT_KEY || "");
  if (!key) return json({ error: "bot_key_missing" }, 503, headers);
  var got = String(request.headers.get("x-promobot-key") || "");
  if (got.length !== key.length) return json({ error: "bad_key" }, 401, headers);
  var diff = 0;
  for (var i = 0; i < key.length; i++) diff |= got.charCodeAt(i) ^ key.charCodeAt(i);
  if (diff !== 0) return json({ error: "bad_key" }, 401, headers);
  var body = null;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400, headers); }
  var list = body && Array.isArray(body.commands) ? body.commands : null;
  if (!list) return json({ error: "bad_commands" }, 400, headers);
  if (list.length > 800) return json({ error: "too_many", max: 800 }, 400, headers);
  await ensureCommandsTable(env);
  var now = Date.now();
  var stmts = [env.DB.prepare("DELETE FROM bot_commands")];
  var seen = {};
  for (var j = 0; j < list.length; j++) {
    var c = list[j] || {};
    var name = String(c.name || "").trim().slice(0, 64);
    if (!name || seen[name]) continue;
    seen[name] = 1;
    stmts.push(env.DB.prepare(
      "INSERT INTO bot_commands (name, description_ar, category, usage, permissions, tier, aliases, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(
      name,
      String(c.description_ar || "").slice(0, 400),
      String(c.category || "").slice(0, 48),
      String(c.usage || "").slice(0, 120),
      String(c.permissions || "").slice(0, 120),
      String(c.tier || "").slice(0, 24),
      Array.isArray(c.aliases) ? c.aliases.slice(0, 12).join(",").slice(0, 200) : String(c.aliases || "").slice(0, 200),
      now
    ));
  }
  try { await env.DB.batch(stmts); } catch (e) { return json({ error: "db_failed" }, 500, headers); }
  _cmdCache = { at: 0, body: null };
  return json({ ok: true, count: Object.keys(seen).length, updated_at: now }, 200, headers);
}
async function handlePublicCommands(env, headers) {
  var nowP = Date.now();
  if (_cmdCache.body && nowP - _cmdCache.at < 30000) return json(_cmdCache.body, 200, headers);
  var rows = [];
  try {
    await ensureCommandsTable(env);
    var r = await env.DB.prepare("SELECT name, description_ar, category, usage, permissions, tier, aliases, updated_at FROM bot_commands ORDER BY category, name").all();
    rows = r.results || [];
  } catch (_) {
    return json({ ok: false, error: "db_failed", commands: [] }, 200, headers);
  }
  var out = {
    ok: true,
    count: rows.length,
    updated_at: rows.length ? Number(rows[0].updated_at) || null : null,
    commands: rows.map(function (x) {
      return {
        name: x.name,
        description_ar: x.description_ar || "",
        category: x.category || "",
        usage: x.usage || "",
        permissions: x.permissions || "",
        tier: x.tier || "",
        aliases: x.aliases ? String(x.aliases).split(",").filter(Boolean) : []
      };
    })
  };
  if (rows.length) _cmdCache = { at: nowP, body: out };
  return json(out, 200, headers);
}
'''

# 1) insert the block before the router function that owns the routes
anchor = 'if (p === "/api/public") return handlePublic(env, headers);'
if anchor not in t:
    print("router anchor not found")
    sys.exit(1)
if "handlePublicCommands" not in t:
    t = t.replace(anchor, 'if (p === "/api/public") return handlePublic(env, headers);\n    if (p === "/api/public/commands") return handlePublicCommands(env, headers);\n    if (p === "/api/bot/commands") return handleBotCommandsPost(request, env, headers);', 1)

# 2) put the implementation right after handlePublic's closing brace region: append near PLANS const
marker = "const SITE_BUILD ="
if "async function handlePublicCommands" not in t:
    idx = t.find(marker)
    if idx < 0:
        print("impl anchor not found")
        sys.exit(1)
    t = t[:idx] + BLOCK + "\n" + t[idx:]

if t != orig:
    io.open(P, "w", encoding="utf-8").write(t)
    print("worker patched")
else:
    print("no change")
