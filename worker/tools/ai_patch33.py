import sys
p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()
if 'premium: "gemini-flash"' in s:
    print('already')
    sys.exit(0)
a = 'const AI_TIER_PREF = { free: "gemini-flash", plus: "cf-llama-3.3-70b", premium: "gemini-pro" };'
if a not in s:
    print('ANCHOR_MISSING pref')
    sys.exit(1)
s = s.replace(a, 'const AI_TIER_PREF = { free: "gemini-flash", plus: "cf-llama-3.3-70b", premium: "gemini-flash" };', 1)
open(p,'w',encoding='utf-8').write(s)
print('patched', len(s))
