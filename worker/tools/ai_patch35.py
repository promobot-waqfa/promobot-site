import sys
p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()
if 'facts_probe' in s:
    print('already')
    sys.exit(0)
a = '  return json({\n    guild_id: gid || null,'
if a not in s:
    print('ANCHOR_MISSING diag return')
    sys.exit(1)
s = s.replace(a, '''  let factsProbe = null;
  try {
    const uidq = String(u.searchParams.get("user_id") || "").replace(/\\D/g, "");
    if (uidq) {
      await aiMemoryReady(env);
      const fr = await env.DB.prepare("SELECT fact FROM ai_memory WHERE guild_id = ? AND user_id = ? ORDER BY created_at DESC LIMIT 10").bind(gid || "", uidq).all();
      factsProbe = ((fr && fr.results) || []).map(function (x) { return String(x.fact || ""); });
    }
  } catch (e) { factsProbe = ["err:" + String(e && e.message || e).slice(0, 40)]; }
  return json({
    facts_probe: factsProbe,
    guild_id: gid || null,''', 1)
open(p,'w',encoding='utf-8').write(s)
print('patched', len(s))
