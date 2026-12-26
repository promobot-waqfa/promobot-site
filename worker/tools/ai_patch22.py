import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'aiSmallModel' in s:
    print('already patched')
    sys.exit(0)

a = '  msgs.push({ role: "system", content: fillPrompt(tpl, block).slice(0, 9000) });'
if a not in s:
    print('ANCHOR_MISSING system push')
    sys.exit(1)
b = '''  let sysTxt = fillPrompt(tpl, block).slice(0, 9000);
  try {
    if (aiSmallModel(model)) {
      const k = sysTxt.indexOf("\\nمثال");
      if (k > 400) sysTxt = sysTxt.slice(0, k);
    }
  } catch (_) {}
  msgs.push({ role: "system", content: sysTxt });'''
s = s.replace(a, b, 1)

a2 = 'function aiFallbackModel(cat, gate) {'
if a2 not in s:
    print('ANCHOR_MISSING aiFallbackModel')
    sys.exit(1)
helper = '''function aiSmallModel(m) {
  if (!m) return false;
  const t = String(m.id || "") + " " + String(m.model || "");
  return /8b|3b|mini|small/i.test(t);
}

'''
s = s.replace(a2, helper + a2, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
