import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'provider_fallback' in s:
    print('already patched')
    sys.exit(0)

# A) free tier prefers a quality free provider when the catalog carries one
a = '''  if (gate.model === "small") {
    var wk = chat.filter(function (m) { return m.provider === "workers"; });'''
if a not in s:
    print('ANCHOR_MISSING small tier')
    sys.exit(1)
s = s.replace(a, '''  if (gate.model === "small") {
    var gm = chat.filter(function (m) { return m.provider === "gemini"; });
    if (gm.length) return gm[0];
    var wk = chat.filter(function (m) { return m.provider === "workers"; });''', 1)

# B) a provider failure falls back inside the same reply, and says so
a2 = '''  let out;
  try { out = await aiChatCall(env, model, msgs, body.max_tokens); }
  catch (e) { return json({ code: "provider_failed", error: String(e.message || e).slice(0, 60) }, 502, headers); }'''
if a2 not in s:
    print('ANCHOR_MISSING chat call')
    sys.exit(1)
b2 = '''  let out = null, pfb = "";
  try { out = await aiChatCall(env, model, msgs, body.max_tokens); }
  catch (e) {
    pfb = String(e.message || e).slice(0, 60);
    if (model && model.provider !== "workers") {
      try {
        const wk = cat.filter(function (m) { return m.kind === "chat" && m.provider === "workers" && !m.fallback; })[0];
        if (wk) out = await aiChatCall(env, wk, msgs, body.max_tokens);
      } catch (e2) { pfb = pfb + "/" + String(e2.message || e2).slice(0, 40); }
    }
    if (!out) return json({ code: "provider_failed", error: pfb }, 502, headers);
  }'''
s = s.replace(a2, b2, 1)

# C) the response reports the fallback instead of hiding it
a3 = 'requested_by: String(uid) }, 200, headers);'
if a3 not in s:
    print('ANCHOR_MISSING response')
    sys.exit(1)
s = s.replace(a3, 'provider_fallback: pfb || null, requested_by: String(uid) }, 200, headers);', 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
