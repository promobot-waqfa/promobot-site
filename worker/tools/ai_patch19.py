import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'aiDayCap' not in s:
    print('MISSING aiDayCap — patch18 must land first')
    sys.exit(1)

a = '  return t === "premium" ? 3000 : t === "plus" ? 1000 : 100;'
if a not in s:
    print('ANCHOR_MISSING aiDayCap body')
    sys.exit(1)
s = s.replace(a, '  return t === "premium" ? 1500 : t === "plus" ? 1000 : 100;', 1)

a2 = 'if (tot >= (Number(st.global_neurons) || 9000)) return { status: 503, body: { code: "budget" } };'
if a2 not in s:
    print('ANCHOR_MISSING budget refusal')
    sys.exit(1)
s = s.replace(a2, 'if (tot >= (Number(st.global_neurons) || 9000)) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tierNow, upgrade: true } };', 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
