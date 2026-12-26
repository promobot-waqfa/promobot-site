import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

old = '      models: k === "free" ? freeIds : all,'
if old not in s:
    print('already fixed' if 'AI_TIER_PREF[k]].concat' in s else 'MISS models anchor')
    sys.exit(0 if 'AI_TIER_PREF[k]].concat' in s else 1)

new = ('      models: [AI_TIER_PREF[k]].concat((k === "free" ? freeIds : all).filter(function (m) { return m !== AI_TIER_PREF[k]; })),')
s = s.replace(old, new, 1)
open(p, 'w', encoding='utf-8').write(s)
print('models list now starts with the routed model')
