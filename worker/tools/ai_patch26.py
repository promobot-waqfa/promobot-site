import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'handleAiDiag' in s:
    print('already patched')
    sys.exit(0)

a = 'let GEMINI_MODEL_OK = "";'
if a not in s:
    print('ANCHOR_MISSING gemini cache')
    sys.exit(1)
s = s.replace(a, 'let GEMINI_MODEL_OK = "";\nlet LAST_GEMINI = "";\nlet LAST_FALLBACK = "";', 1)

a2 = '        if (r.ok) { GEMINI_MODEL_OK = nm; break; }'
if a2 not in s:
    print('ANCHOR_MISSING gemini ok')
    sys.exit(1)
s = s.replace(a2, '        if (r.ok) { GEMINI_MODEL_OK = nm; LAST_GEMINI = "ok:" + nm; break; }\n        LAST_GEMINI = String(r.status) + ":" + nm;', 1)

a3 = '    pfb = String(e.message || e).slice(0, 60);'
if a3 not in s:
    print('ANCHOR_MISSING pfb')
    sys.exit(1)
s = s.replace(a3, '    pfb = String(e.message || e).slice(0, 60);\n    LAST_FALLBACK = pfb;', 1)

a4 = '    if (p === "/api/ai/tiers") return handleAiTiers(request, env, headers);'
if a4 not in s:
    print('ANCHOR_MISSING tiers route')
    sys.exit(1)
s = s.replace(a4, a4 + '\n    if (p === "/api/ai/diag") return handleAiDiag(request, env, headers);', 1)

a5 = 'async function handleAiTiers(request, env, headers) {'
if a5 not in s:
    print('ANCHOR_MISSING tiers handler')
    sys.exit(1)
handler = '''async function handleAiDiag(request, env, headers) {
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  const u = new URL(request.url);
  const gid = aiGid(u.searchParams.get("guild_id"));
  const cat = await aiCatalog(env);
  const picked = aiPickModel(cat, "gemini-flash");
  let stored = null;
  try {
    const r = await env.DB.prepare("SELECT body FROM ai_models WHERE id = ?").bind("gemini-flash").first();
    if (r && r.body) { try { stored = JSON.parse(r.body).model || null; } catch (_) {} }
  } catch (_) {}
  let tierNow = "free";
  try { if (gid) tierNow = await guildPlanTier(env, gid); } catch (_) {}
  return json({
    guild_id: gid || null,
    tier: tierNow,
    catalog_model: (picked && picked.model) || null,
    catalog_id: (picked && picked.id) || null,
    stored_model: stored,
    key_present: !!env.GEMINI_KEY,
    gemini_model_ok: GEMINI_MODEL_OK || null,
    last_gemini_status: LAST_GEMINI || null,
    last_fallback: LAST_FALLBACK || null,
  }, 200, headers);
}

'''
s = s.replace(a5, handler + a5, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
