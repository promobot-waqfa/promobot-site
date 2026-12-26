import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'gemini-3.5-flash' in s:
    print('already patched')
    sys.exit(0)

# 1) the callable id, as data in the catalog
a = '["gemini-flash", { id: "gemini-flash", label: "Gemini Flash", provider: "gemini", model: "gemini-2.0-flash", premium: false, kind: "chat", rpm: 10, order: 3 }],'
if a not in s:
    print('ANCHOR_MISSING gemini row')
    sys.exit(1)
b = '["gemini-flash", { id: "gemini-flash", label: "Gemini Flash", provider: "gemini", model: "gemini-3.5-flash", premium: false, kind: "chat", rpm: 10, order: 3 }],'
s = s.replace(a, b, 1)

# 2) re-seed so the stored row picks it up
a2 = 'AI_SEED_VER = 3;'
if a2 not in s:
    print('ANCHOR_MISSING seed ver')
    sys.exit(1)
s = s.replace(a2, 'AI_SEED_VER = 4;', 1)

# 3) call exactly that model, with the lite one as the only fallback
a3 = '    const cands = [GEMINI_MODEL_OK || model.model, "gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];'
if a3 not in s:
    print('ANCHOR_MISSING cands')
    sys.exit(1)
s = s.replace(a3, '    const cands = [GEMINI_MODEL_OK || model.model, "gemini-3.5-flash", "gemini-3.5-flash-lite"];', 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
