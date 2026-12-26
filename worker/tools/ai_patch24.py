import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'GEMINI_MODEL_OK' in s:
    print('already patched')
    sys.exit(0)

a = '''    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model.model) + ":generateContent", {
      method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(body),
    });
    const j = await r.json().catch(function () { return null; });
    if (!r.ok) throw new Error("gemini_" + r.status);'''
if a not in s:
    print('ANCHOR_MISSING gemini fetch')
    sys.exit(1)
b = '''    const cands = [GEMINI_MODEL_OK || model.model, "gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
    let r = null, j = null, lastStatus = 0;
    for (const nm of cands) {
      if (!nm) continue;
      try {
        r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(nm) + ":generateContent", {
          method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(body),
        });
        j = await r.json().catch(function () { return null; });
        lastStatus = r.status;
        if (r.ok) { GEMINI_MODEL_OK = nm; break; }
        if (r.status !== 404) break;
      } catch (_) {}
    }
    if (!r || !r.ok) throw new Error("gemini_" + (lastStatus || 0));'''
s = s.replace(a, b, 1)

a2 = 'async function aiChatCall(env, model, messages, maxTokens) {'
if a2 not in s:
    print('ANCHOR_MISSING aiChatCall')
    sys.exit(1)
s = s.replace(a2, 'let GEMINI_MODEL_OK = "";\n\n' + a2, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
