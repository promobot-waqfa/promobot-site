import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'GEMINI_COOLDOWN_UNTIL' in s:
    print('already patched')
    sys.exit(0)

a = 'let LAST_GEMINI = "";'
if a not in s:
    print('ANCHOR_MISSING LAST_GEMINI')
    sys.exit(1)
s = s.replace(a, 'let LAST_GEMINI = "";\nlet GEMINI_COOLDOWN_UNTIL = 0;', 1)

# skip gemini for a minute after a 429 so the reply is not slowed by a known-refused call
a2 = '''  if (model.provider === "gemini") {
    const key = env.GEMINI_KEY || "";
    if (!key) throw new Error("no_key_gemini");'''
if a2 not in s:
    print('ANCHOR_MISSING gemini head')
    sys.exit(1)
s = s.replace(a2, '''  if (model.provider === "gemini") {
    const key = env.GEMINI_KEY || "";
    if (!key) throw new Error("no_key_gemini");
    if (Date.now() < GEMINI_COOLDOWN_UNTIL) throw new Error("gemini_cooldown");''', 1)

a3 = '        LAST_GEMINI = String(r.status) + ":" + nm;'
if a3 not in s:
    print('ANCHOR_MISSING last gemini')
    sys.exit(1)
s = s.replace(a3, '        LAST_GEMINI = String(r.status) + ":" + nm;\n        if (r.status === 429) GEMINI_COOLDOWN_UNTIL = Date.now() + 60000;', 1)

# a short chat reply does not need a long generation budget
a4 = '  const mt = Math.min(Number(maxTokens) || 700, 1600);'
if a4 not in s:
    print('ANCHOR_MISSING mt')
    sys.exit(1)
s = s.replace(a4, '  const mt = Math.min(Number(maxTokens) || 260, 1600);', 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
