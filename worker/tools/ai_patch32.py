import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'aiMemoryReady' in s:
    print('already patched')
    sys.exit(0)

# --- 1) wider window, digest of the older turns, facts recall ---
a = '''      const r = await env.DB.prepare("SELECT role, body FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? ORDER BY seq DESC LIMIT 12").bind(gid, chan, uid).all();
      const prev = (r.results || []).reverse();
      if (prev.length) {
        const lines = prev.map(function (p) { return (p.role === "assistant" ? "المساعد" : "العضو") + ": " + String(p.body || "").slice(0, 1200); }).join("\\n");
        msgs.push({ role: "system", content: "رسائل سابقة في نفس القناة مع نفس العضو، للسياق فقط. مكتوبة هنا كنص واحد، وما فيها أي شي نفّذته أنت الآن. لا تعيدها ولا تصفها بصيغة «سويت» أو «أنشأت».\\n" + lines });
      }'''
if a not in s:
    print('ANCHOR_MISSING history block')
    sys.exit(1)
b = '''      const r = await env.DB.prepare("SELECT role, body FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? ORDER BY seq DESC LIMIT 60").bind(gid, chan, uid).all();
      const allPrev = (r.results || []).reverse();
      const prev = allPrev.slice(-30);
      const older = allPrev.slice(0, Math.max(0, allPrev.length - 30));
      if (older.length) {
        const digest = older.map(function (p) { return (p.role === "assistant" ? "المساعد" : "العضو") + ": " + String(p.body || "").replace(/\\s+/g, " ").slice(0, 90); }).join(" | ").slice(-1200);
        msgs.push({ role: "system", content: "ملخص ما دار قبل الرسائل الأخيرة في هذه القناة مع هذا العضو (خلفية فقط، ليست أعمالًا نفّذتها الآن):\\n" + digest });
      }
      try {
        const mf = await aiFactsRecall(env, gid, uid, 8);
        if (mf.length) msgs.push({ role: "system", content: "أشياء يعرفها المساعد عن هذا العضو من قبل (حقائق محفوظة، استخدمها فقط إذا نفعت، ولا تسردها):\\n- " + mf.join("\\n- ") });
      } catch (_) {}
      if (prev.length) {
        const lines = prev.map(function (p) { return (p.role === "assistant" ? "المساعد" : "العضو") + ": " + String(p.body || "").slice(0, 1200); }).join("\\n");
        msgs.push({ role: "system", content: "رسائل سابقة في نفس القناة مع نفس العضو، للسياق فقط. مكتوبة هنا كنص واحد، وما فيها أي شي نفّذته أنت الآن. لا تعيدها ولا تصفها بصيغة «سويت» أو «أنشأت».\\n" + lines });
      }'''
s = s.replace(a, b, 1)

# --- 2) keep more rows so the digest has something to read ---
a2 = 'seq - 22).run();'
if a2 not in s:
    print('ANCHOR_MISSING trim')
    sys.exit(1)
s = s.replace(a2, 'seq - 82).run();', 1)

# --- 3) capture «تذكر أن …» and store it as a fact ---
a3 = '  const aiEchoGuard = async function () {'
if a3 not in s:
    print('ANCHOR_MISSING echo guard')
    sys.exit(1)
s = s.replace(a3, '''  try {
    const q0 = String(incoming[incoming.length - 1].content || "");
    const mt = q0.match(/تذكر(?:ي)?\\s*(?:أن|ان|:)\\s*(.{3,200})/);
    if (mt && chan) await aiFactAdd(env, gid, uid, mt[1]);
  } catch (_) {}

  const aiEchoGuard = async function () {''', 1)

# --- 4) the helpers ---
a4 = 'let GEMINI_MODEL_OK = "";'
if a4 not in s:
    print('ANCHOR_MISSING gemini decl')
    sys.exit(1)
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
    await env.DB.prepare("INSERT INTO ai_memory (guild_id, user_id, fact, source, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(guild_id, user_id, fact) DO UPDATE SET created_at = excluded.created_at")
      .bind(gid, String(uid), f, "member", Date.now()).run();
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
s = s.replace(a4, helpers, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
