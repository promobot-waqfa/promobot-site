import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'aiEchoGuard' in s:
    print('already patched')
    sys.exit(0)

a = '  await aiRecord(env, gid, uid, out.model, out.in_tokens, out.out_tokens, out.neurons);'
if a not in s:
    print('ANCHOR_MISSING aiRecord')
    sys.exit(1)
b = '''  const aiEchoGuard = async function () {
    try {
      const lastA = await env.DB.prepare("SELECT body FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? AND role = 'assistant' ORDER BY seq DESC LIMIT 1").bind(gid, chan, uid).first();
      const prevText = String((lastA && lastA.body) || "").trim();
      const cand = String(out.text || "").trim();
      if (!prevText || !cand) return;
      const same = cand === prevText || (cand.length > 12 && prevText.indexOf(cand) === 0) || (prevText.length > 12 && cand.indexOf(prevText) === 0);
      if (!same) return;
      const msgs2 = msgs.concat([{ role: "system", content: "ردك السابق على هذا العضو كان: «" + prevText.slice(0, 300) + "». لا تعيده ولا تشبهه. اكتب ردًا مختلفًا وقصيرًا." }]);
      try {
        const out2 = await aiChatCall(env, model, msgs2, body.max_tokens);
        const t2 = String((out2 && out2.text) || "").trim();
        if (t2 && t2 !== prevText) out = out2;
      } catch (_) {}
    } catch (_) {}
  };
  await aiEchoGuard();
  await aiRecord(env, gid, uid, out.model, out.in_tokens, out.out_tokens, out.neurons);'''
s = s.replace(a, b, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
