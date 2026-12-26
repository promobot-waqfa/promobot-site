import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'handleAiMemory' in s:
    print('already patched')
    sys.exit(0)

a = '    if (p === "/api/ai/diag") return handleAiDiag(request, env, headers);'
if a not in s:
    print('MISS route'); sys.exit(1)
s = s.replace(a, a + '\n    if (p === "/api/ai/memory") return handleAiMemory(request, env, headers);', 1)

a2 = 'async function handleAiDiag(request, env, headers) {'
if a2 not in s:
    print('MISS diag'); sys.exit(1)
handler = '''async function handleAiMemory(request, env, headers) {
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const u = new URL(request.url);
  const gid = aiGid(u.searchParams.get("guild_id"));
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  const self = String((a.session && a.session.discord_id) || a.actor || "").replace(/\\D/g, "").slice(0, 32);
  await aiMemoryReady(env);
  if (request.method === "DELETE") {
    const body = await aiBody(request);
    const fact = String((body && body.fact) || "").slice(0, 200);
    if (!fact || !self) return json({ error: "bad_request" }, 400, headers);
    try { await env.DB.prepare("DELETE FROM ai_memory WHERE guild_id = ? AND user_id = ? AND fact = ?").bind(gid, self, fact).run(); } catch (_) {}
    const left = await aiFactsRecall(env, gid, self, 50);
    return json({ ok: true, facts: left }, 200, headers);
  }
  if (!self) return json({ error: "no_user" }, 400, headers);
  const facts = await aiFactsRecall(env, gid, self, 50);
  let summary = "";
  try {
    const r = await env.DB.prepare("SELECT body FROM ai_memory_sum WHERE guild_id = ? AND user_id = ? ORDER BY updated_at DESC LIMIT 1").bind(gid, self).first();
    summary = (r && r.body) ? String(r.body) : "";
  } catch (_) {}
  return json({ guild_id: gid, user_id: self, facts: facts, summary: summary }, 200, headers);
}

'''
s = s.replace(a2, handler + a2, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
