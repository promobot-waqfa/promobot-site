#!/usr/bin/env python3
"""PromoBot AI: worker-side memory (ai_context) + ticket room block in the injected prompt."""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
n = 0

OLD_CHAN = '''  const chan = String(body.channel_id || "").slice(0, 32);
  if (chan) {'''
NEW_CHAN = '''  const chan = String(body.channel_id || body.channelId || "").slice(0, 32) || (body.ticket_id ? "ticket:" + String(body.ticket_id).slice(0, 24) : "guild:" + gid);
  const tb = await buildTicketBlock(env, gid, String(body.channel_id || body.channelId || "").slice(0, 32), uid);
  block.ticket_block = tb ? tb.line : "لا شيء";
  msgs[0] = { role: "system", content: fillPrompt(tpl, block).slice(0, 9000) };
  if (tb) msgs.push({ role: "system", content: tb.system.slice(0, 1200) });
  if (chan) {'''
if OLD_CHAN in src:
    src = src.replace(OLD_CHAN, NEW_CHAN, 1); n += 1

OLD_IN = '''  const incoming = Array.isArray(body.messages) ? body.messages.slice(-12) : [];'''
NEW_IN = '''  const incoming = Array.isArray(body.messages) && body.messages.length ? body.messages.slice(-12) : (body.message || body.q ? [{ role: "user", content: String(body.message || body.q) }] : []);'''
if OLD_IN in src:
    src = src.replace(OLD_IN, NEW_IN, 1); n += 1

OLD_STORE = '''      const q = String(incoming[incoming.length - 1].content || "").slice(0, 4000);
      await env.DB.prepare("INSERT INTO ai_context (guild_id, channel_id, discord_id, seq, role, body, created_at) VALUES (?, ?, ?, ?, 'user', ?, ?)").bind(gid, chan, uid, seq + 1, q, now).run();
      await env.DB.prepare("INSERT INTO ai_context (guild_id, channel_id, discord_id, seq, role, body, created_at) VALUES (?, ?, ?, ?, 'assistant', ?, ?)").bind(gid, chan, uid, seq + 2, String(out.text).slice(0, 4000), now).run();'''
NEW_STORE = '''      const q = String(incoming[incoming.length - 1].content || "").slice(0, 4000);
      const prevU = await env.DB.prepare("SELECT body FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? AND role = 'user' ORDER BY seq DESC LIMIT 1").bind(gid, chan, uid).first();
      if (!prevU || String(prevU.body || "") !== q) {
        await env.DB.prepare("INSERT INTO ai_context (guild_id, channel_id, discord_id, seq, role, body, created_at) VALUES (?, ?, ?, ?, 'user', ?, ?)").bind(gid, chan, uid, seq + 1, q, now).run();
        seq = seq + 1;
      }
      await env.DB.prepare("INSERT INTO ai_context (guild_id, channel_id, discord_id, seq, role, body, created_at) VALUES (?, ?, ?, ?, 'assistant', ?, ?)").bind(gid, chan, uid, seq + 1, String(out.text).slice(0, 4000), now).run();'''
if OLD_STORE in src:
    src = src.replace(OLD_STORE, NEW_STORE, 1); n += 1

OLD_RET = '''  return json({ reply: out.text, model: out.model, provider: out.provider, usage:'''
NEW_RET = '''  return json({ reply: out.text, model: out.model, provider: out.provider, memory_key: chan, ticket: tb ? tb.summary : null, usage:'''
if OLD_RET in src:
    src = src.replace(OLD_RET, NEW_RET, 1); n += 1

ANCHOR = 'async function buildServerBlock(env, gid) {'
TICKET_FN = '''async function buildTicketBlock(env, gid, chan, uid) {
  if (!chan) return null;
  var t = null;
  try {
    const r = await env.DB.prepare("SELECT body FROM tickets WHERE guild_id = ? AND deleted = 0 AND instr(body, ?) > 0 LIMIT 1").bind(gid, '"channelId":"' + chan + '"').first();
    t = tParse(r);
  } catch (_) { return null; }
  if (!t) return null;
  var cfg = {};
  try { cfg = tParse(await env.DB.prepare("SELECT body FROM ticket_config WHERE id = 'config'").first()) || {}; } catch (_) {}
  var staff = false;
  try { staff = await tIsStaff(env, { discord_id: uid }, cfg, t); } catch (_) {}
  const num = Number(t.localNum || t.num || 0) || 0;
  const st = String(t.status || "open");
  const statusAr = st === "closed" ? "مغلقة" : (st === "claimed" ? "مستلمة من الفريق" : "مفتوحة");
  const owner = String(t.ownerName || t.ownerId || "غير معروف");
  const kind = String(t.typeName || "تذكرة");
  const line = "#" + num + " · " + kind + " · " + statusAr + " · فتحها " + owner + " · اللي يسأل الآن " + (staff ? "من الفريق" : "العضو نفسه أو عضو عادي");
  const system = "أنت الآن داخل قناة تذكرة، مو الشات العام.\\nرقم التذكرة: #" + num + "\\nالنوع: " + kind + "\\nالحالة: " + statusAr + "\\nفتحها: " + owner + "\\nاللي يسأل الآن: " + (staff ? "من فريق الدعم" : "عضو عادي، مو من الفريق") + "\\nاستخدم هذي المعلومات ولا تنكر أنك داخل تذكرة. إذا سُئلت عن طلب معلّق، اقرأ آخر رسائل التذكرة قبل أن تجيب.";
  return { line: line, system: system, summary: { id: t.id || null, num: num, status: st, owner: owner, is_staff: staff } };
}

'''
if "function buildTicketBlock" not in src and ANCHOR in src:
    src = src.replace(ANCHOR, TICKET_FN + ANCHOR, 1); n += 1

open(PATH, "w", encoding="utf-8").write(src)
print("edits applied:", n, "bytes:", len(src))
