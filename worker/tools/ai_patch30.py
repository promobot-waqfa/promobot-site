import sys
p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()
if 'AI_SEED_VER = 5;' in s:
    print('already')
    sys.exit(0)
if 'AI_SEED_VER = 4;' not in s:
    print('ANCHOR_MISSING seed')
    sys.exit(1)
s = s.replace('AI_SEED_VER = 4;', 'AI_SEED_VER = 5;', 1)
open(p,'w',encoding='utf-8').write(s)
print('patched', len(s))
