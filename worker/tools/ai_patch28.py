import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'aiGeminiUntil' in s:
    print('already patched')
    sys.exit(0)

a = '    if (Date.now() < GEMINI_COOLDOWN_UNTIL) throw new Error("gemini_cooldown");'
if a not in s:
    print('ANCHOR_MISSING cooldown read')
    sys.exit(1)
s = s.replace(a, '    if (Date.now() < await aiGeminiUntil(env)) throw new Error("gemini_cooldown");', 1)

a2 = '        if (r.status === 429) GEMINI_COOLDOWN_UNTIL = Date.now() + 60000;'
if a2 not in s:
    print('ANCHOR_MISSING cooldown write')
    sys.exit(1)
s = s.replace(a2, '        if (r.status === 429) await aiGeminiCool(env, 60);', 1)

a3 = '    const cands = [GEMINI_MODEL_OK || model.model, "gemini-3.5-flash", "gemini-3.5-flash-lite"];'
if a3 not in s:
    print('ANCHOR_MISSING cands')
    sys.exit(1)
s = s.replace(a3, '    const cands = [GEMINI_MODEL_OK || model.model];', 1)

a4 = 'let GEMINI_MODEL_OK = "";'
if a4 not in s:
    print('ANCHOR_MISSING cache decl')
    sys.exit(1)
helpers = '''let GEMINI_MODEL_OK = "";
async function aiGeminiUntil(env) {
  try {
    const r = await env.DB.prepare("SELECT body FROM ai_models WHERE id = ?").bind("__gemini_until").first();
    if (!r || !r.body) return 0;
    const j = JSON.parse(r.body);
    return Number(j && j.u) || 0;
  } catch (_) { return 0; }
}
async function aiGeminiCool(env, sec) {
  const until = Date.now() + (Number(sec) || 60) * 1000;
  try {
    await env.DB.prepare("INSERT INTO ai_models (id, body) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET body = excluded.body")
      .bind("__gemini_until", JSON.stringify({ u: until })).run();
  } catch (_) {}
  GEMINI_COOLDOWN_UNTIL = until;
}
'''
s = s.replace(a4, helpers, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
