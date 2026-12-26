import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'aiSummarize' in s:
    print('already patched')
    sys.exit(0)

a = '''export default {
  async fetch(request, env) {
    const url = new URL(request.url);'''
if a not in s:
    print('ANCHOR_MISSING fetch')
    sys.exit(1)
s = s.replace(a, '''let CTX = null;

export default {
  async fetch(request, env, ctx) {
    try { CTX = ctx || null; } catch (_) {}
    const url = new URL(request.url);''', 1)

# read the stored summary before the digest
a2 = '''      if (older.length) {'''
if a2 not in s:
    print('ANCHOR_MISSING older block')
    sys.exit(1)
s = s.replace(a2, '''      try {
        const sum = await aiSummaryGet(env, gid, chan, uid);
        if (sum) msgs.push({ role: "system", content: "ملخص ما دار بينك وبين هذا العضو في هذه القناة من قبل (خلفية فقط، ليست أعمالًا نفّذتها الآن):\\n" + sum });
      } catch (_) {}
      if (older.length) {''', 1)

# schedule the summary after the reply
a3 = '  await aiEchoGuard();'
if a3 not in s:
    print('ANCHOR_MISSING echo call')
    sys.exit(1)
s = s.replace(a3, '''  await aiEchoGuard();
  try {
    if (CTX && typeof CTX.waitUntil === "function" && chan) {
      CTX.waitUntil(aiSummarize(env, gid, chan, uid, model));
    }
  } catch (_) {}''', 1)

# helpers
a4 = 'async function aiMemoryReady(env) {'
if a4 not in s:
    print('ANCHOR_MISSING memory ready')
    sys.exit(1)
helpers = '''async function aiSummaryGet(env, gid, chan, uid) {
  await aiMemoryReady(env);
  try {
    const r = await env.DB.prepare("SELECT body FROM ai_memory_sum WHERE guild_id = ? AND channel_id = ? AND user_id = ?").bind(gid, String(chan), String(uid)).first();
    return (r && r.body) ? String(r.body).slice(0, 1200) : "";
  } catch (_) { return ""; }
}

async function aiSummarize(env, gid, chan, uid, model) {
  try {
    await aiMemoryReady(env);
    const r = await env.DB.prepare("SELECT role, body FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? ORDER BY seq DESC LIMIT 70").bind(gid, String(chan), String(uid)).all();
    const rows = (r && r.results) || [];
    if (rows.length < 40) return;
    const older = rows.slice(30).reverse();
    const text = older.map(function (x) { return (x.role === "assistant" ? "المساعد" : "العضو") + ": " + String(x.body || "").replace(/\\s+/g, " ").slice(0, 220); }).join("\\n");
    const ask = [
      { role: "system", content: "لخّص المحادثة التالية في ثلاثة أسطر عربية قصيرة: من هو العضو، وش طلب أو قرر، وأي شي معلّق. بلا مقدمات وبلا قوائم." },
      { role: "user", content: text.slice(0, 6000) },
    ];
    let out = null;
    try { out = await aiChatCall(env, model, ask, 200); } catch (_) { out = null; }
    const body = String((out && out.text) || "").trim();
    if (!body) return;
    await env.DB.prepare("INSERT INTO ai_memory_sum (guild_id, channel_id, user_id, body, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(guild_id, channel_id, user_id) DO UPDATE SET body = excluded.body, updated_at = excluded.updated_at")
      .bind(gid, String(chan), String(uid), body.slice(0, 1200), Date.now()).run();
  } catch (_) {}
}

async function aiMemoryReady(env) {'''
s = s.replace(a4, helpers, 1)

a5 = '''    await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_memory (guild_id TEXT NOT NULL, user_id TEXT NOT NULL, fact TEXT NOT NULL, source TEXT, created_at INTEGER NOT NULL, PRIMARY KEY (guild_id, user_id, fact))").run();'''
if a5 not in s:
    print('ANCHOR_MISSING create memory')
    sys.exit(1)
s = s.replace(a5, a5 + '''
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_memory_sum (guild_id TEXT NOT NULL, channel_id TEXT NOT NULL, user_id TEXT NOT NULL, body TEXT, updated_at INTEGER, PRIMARY KEY (guild_id, channel_id, user_id))").run();''', 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
