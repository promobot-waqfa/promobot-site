import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'pre_ms:' in s:
    print('already fixed')
    sys.exit(0)

a = '  await ensureAiTables(env);\n  const cfg = await aiSettingsLoad(env, "ai_settings", gid);'
if a not in s:
    print('MISS t0 anchor')
    sys.exit(1)
s = s.replace(a, '  const __t0 = Date.now();\n' + a, 1)

b = '  try { out = await aiChatCall(env, model, msgs, body.max_tokens); }'
if b not in s:
    print('MISS t1 anchor')
    sys.exit(1)
s = s.replace(b, '  const __t1 = Date.now();\n' + b, 1)

c = 'provider_fallback: pfb || null, requested_by: String(uid) }, 200, headers);'
if c not in s:
    print('MISS resp anchor')
    sys.exit(1)
s = s.replace(c, 'provider_fallback: pfb || null, timing: { pre_ms: (typeof __t1 === "number" ? __t1 - __t0 : null), model_ms: (typeof __t1 === "number" ? Date.now() - __t1 : null) }, requested_by: String(uid) }, 200, headers);', 1)

open(p, 'w', encoding='utf-8').write(s)
print('timing marks added')
