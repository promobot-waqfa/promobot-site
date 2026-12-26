import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'async function aiFactsRecall' in s:
    print('already patched')
    sys.exit(0)

a1 = 'let GEMINI_MODEL_OK = "";'
if a1 not in s:
    print('MISS a1'); sys.exit(1)
helpers = '''async function aiMemoryReady(env) {
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_memory (guild_id TEXT NOT NULL, user_id TEXT NOT NULL, fact TEXT NOT NULL, source TEXT, created_at INTEGER NOT NULL, PRIMARY KEY (guild_id, user_id, fact))").run();
  } catch (_) {}
}
async function aiFactAdd(env, gid, uid, fact) {
  const f = String(fact || "").replace(/\\s+/g, " ").trim().slice(0, 200);
  if (!f) return;
  await aiMemoryReady(env);
  try {
    await env.DB.prepare("INSERT INTO ai_memory (guild_id, user_id, fact, source, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(guild_id, user_id, fact) DO UPDATE SET created_at = excluded.created_at").bind(gid, String(uid), f, "member", Date.now()).run();
  } catch (_) {}
}
async function aiFactsRecall(env, gid, uid, n) {
  await aiMemoryReady(env);
  try {
    const r = await env.DB.prepare("SELECT fact FROM ai_memory WHERE guild_id = ? AND user_id = ? ORDER BY created_at DESC LIMIT ?").bind(gid, String(uid), Number(n) || 8).all();
    return ((r && r.results) || []).map(function (x) { return String(x.fact || ""); }).filter(Boolean);
  } catch (_) { return []; }
}
let GEMINI_MODEL_OK = "";'''
s = s.replace(a1, helpers, 1)

a2 = 'ORDER BY seq DESC LIMIT 12"'
if a2 not in s:
    print('MISS a2'); sys.exit(1)
s = s.replace(a2, 'ORDER BY seq DESC LIMIT 60"', 1)

a3 = '''      if (prev.length) {
        const lines = prev.map(function (p) {'''
if a3 not in s:
    print('MISS a3'); sys.exit(1)
s = s.replace(a3, '''      const olderTurns = prev.slice(0, Math.max(0, prev.length - 30));
      const liveTurns = prev.slice(-30);
      if (olderTurns.length) {
        const digest = olderTurns.map(function (p) { return (p.role === "assistant" ? "المساعد" : "العضو") + ": " + String(p.body || "").replace(/\\s+/g, " ").slice(0, 90); }).join(" | ").slice(-1200);
        msgs.push({ role: "system", content: "ملخص ما دار قبل الرسائل الأخيرة في هذه القناة مع هذا العضو (خلفية فقط، ليست أعمالًا نفّذتها الآن):\\n" + digest });
      }
      try {
        const mf = await aiFactsRecall(env, gid, uid, 8);
        if (mf.length) msgs.push({ role: "system", content: "أشياء يعرفها المساعد عن هذا العضو من قبل (حقائق محفوظة، استخدمها فقط إذا نفعت، ولا تسردها):\\n- " + mf.join("\\n- ") });
      } catch (_) {}
      if (liveTurns.length) {
        const lines = liveTurns.map(function (p) {''', 1)

a4 = '  const aiEchoGuard = async function () {'
if a4 not in s:
    print('MISS a4'); sys.exit(1)
s = s.replace(a4, '''  try {
    const q0 = String(incoming[incoming.length - 1].content || "");
    const mt0 = q0.match(/تذكر(?:ي)?\\s*(?:أن|ان|:)\\s*(.{3,200})/);
    if (mt0 && chan) await aiFactAdd(env, gid, uid, mt0[1]);
  } catch (_) {}

  const aiEchoGuard = async function () {''', 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
