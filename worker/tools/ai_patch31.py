import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'AI_TIER_PREF = { free: "gemini-flash"' in s:
    print('already patched')
    sys.exit(0)

a = 'const AI_TIER_PREF = { free: "cf-llama-3.2-3b", plus: "cf-llama-3.3-70b", premium: "gemini-pro" };'
if a not in s:
    print('ANCHOR_MISSING tier pref')
    sys.exit(1)
s = s.replace(a, 'const AI_TIER_PREF = { free: "gemini-flash", plus: "cf-llama-3.3-70b", premium: "gemini-pro" };', 1)

a2 = 'function aiTierModel(cat, gate, wantId) {'
if a2 not in s:
    print('ANCHOR_MISSING signature')
    sys.exit(1)
s = s.replace(a2, 'function aiTierModel(cat, gate, wantId, tier) {\n  var prefAny = aiTierPreferred(cat, tier);\n  if (prefAny) return prefAny;', 1)

a3 = 'const model = aiTierModel(cat, gate, st.model);'
if a3 not in s:
    print('ANCHOR_MISSING call site')
    sys.exit(1)
s = s.replace(a3, 'const model = aiTierModel(cat, gate, st.model, tier);', 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))

# trigger
