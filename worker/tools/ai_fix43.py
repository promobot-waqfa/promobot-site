import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

old = '  msgs[0] = { role: "system", content: fillPrompt(tpl, block).slice(0, 9000) };'
if 'const k2 = sys2.indexOf' in s:
    print('already fixed')
    sys.exit(0)
if old not in s:
    print('MISS msgs0 anchor')
    sys.exit(1)

new = ('  let sys2 = fillPrompt(tpl, block).slice(0, 9000);\n'
       '  try {\n'
       '    const k2 = sys2.indexOf("\\nمثال");\n'
       '    if (k2 > 400) sys2 = sys2.slice(0, k2);\n'
       '  } catch (_) {}\n'
       '  msgs[0] = { role: "system", content: sys2 };')
s = s.replace(old, new, 1)
open(p, 'w', encoding='utf-8').write(s)
print('prompt trim now survives the rebuild')
