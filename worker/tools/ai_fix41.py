import sys

changed = []

# 1) worker: expose the real server cap and preferred model per tier
p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()
anchor = '      user_cap: g.cap,\n    };'
if 'server_cap: aiDayCap(k),' not in s:
    if anchor not in s:
        print('MISS worker tiers anchor')
        sys.exit(1)
    s = s.replace(anchor, '      user_cap: g.cap,\n      server_cap: aiDayCap(k),\n      model_pref: AI_TIER_PREF[k] || "",\n    };', 1)
    open(p, 'w', encoding='utf-8').write(s)
    changed.append('worker')

# 2) site: read both from the tier payload instead of hardcoded labels
p = 'assets/ai4.js'
s = open(p, encoding='utf-8').read()

old_model = '''  function fixedModel() {
    var g = GATE || {};
    return g.model === "big" ? "70B" : g.model === "mid" ? "32B" : "8B";
  }'''
new_model = '''  function tierRow() { return (TIERS && TIERS[TIER]) || null; }
  function modelLabel(id) {
    var v = String(id || "");
    if (/gemini/i.test(v)) return "Gemini (flash)";
    if (/70b/i.test(v)) return "Llama 3.3 70B";
    if (/8b/i.test(v)) return "Llama 8B";
    return v || T("افتراضي", "default");
  }
  function fixedModel() {
    var r = tierRow();
    if (r && r.model_pref) return modelLabel(r.model_pref);
    return TIER === "plus" ? modelLabel("cf-llama-3.3-70b") : modelLabel("gemini-flash");
  }
  function serverCap() {
    if (USAGE && USAGE.cap) return USAGE.cap;
    var r = tierRow();
    if (r && r.server_cap) return r.server_cap;
    return TIER === "premium" ? 1500 : TIER === "plus" ? 1000 : 100;
  }'''
if 'function serverCap()' not in s:
    if old_model not in s:
        print('MISS fixedModel anchor')
        sys.exit(1)
    s = s.replace(old_model, new_model, 1)
    changed.append('model')

old_cap = '((USAGE && USAGE.cap) || (GATE && GATE.cap) || 10)'
if old_cap in s:
    s = s.replace(old_cap, 'serverCap()', 1)
    changed.append('cap')

open(p, 'w', encoding='utf-8').write(s)
print('patched', ','.join(changed) or 'nothing')
