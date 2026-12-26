import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'aiTierPreferred' in s:
    print('already patched')
    sys.exit(0)

# catalog: a fast small model for free, a pro-class model for premium
a = '["cf-llama-3.1-8b", { id: "cf-llama-3.1-8b", label: "Llama 3.1 8B", provider: "workers", model: "@cf/meta/llama-3.1-8b-instruct-fast", premium: false, kind: "chat", rpm: 300, order: 5 }],'
if a not in s:
    print('ANCHOR_MISSING 8b row')
    sys.exit(1)
s = s.replace(a, a + '\n    ["cf-llama-3.2-3b", { id: "cf-llama-3.2-3b", label: "Llama 3.2 3B", provider: "workers", model: "@cf/meta/llama-3.2-3b-instruct", premium: false, kind: "chat", rpm: 300, order: 2 }],', 1)

a2 = '["gemini-flash", { id: "gemini-flash", label: "Gemini Flash", provider: "gemini", model: "gemini-3.5-flash", premium: false, kind: "chat", rpm: 10, order: 3 }],'
if a2 not in s:
    print('ANCHOR_MISSING gemini row')
    sys.exit(1)
s = s.replace(a2, a2 + '\n    ["gemini-pro", { id: "gemini-pro", label: "Gemini Pro", provider: "gemini", model: "gemini-3.5-pro", premium: true, kind: "chat", rpm: 5, order: 4 }],', 1)

# one row per tier, as data
a3 = 'function aiTierModel(cat, gate, wantId) {'
if a3 not in s:
    print('ANCHOR_MISSING aiTierModel')
    sys.exit(1)
helper = '''const AI_TIER_PREF = { free: "cf-llama-3.2-3b", plus: "cf-llama-3.3-70b", premium: "gemini-pro" };
function aiTierPreferred(cat, tier) {
  const want = AI_TIER_PREF[String(tier || "free")] || AI_TIER_PREF.free;
  const hit = cat.filter(function (m) { return m.kind === "chat" && m.id === want; })[0];
  return hit || null;
}

'''
s = s.replace(a3, helper + a3, 1)

a4 = '''  if (gate.model === "small") {'''
if a4 not in s:
    print('ANCHOR_MISSING small branch')
    sys.exit(1)
s = s.replace(a4, '''  if (gate.model === "small") {
    var prefFree = aiTierPreferred(cat, "free");
    if (prefFree) return prefFree;''', 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
