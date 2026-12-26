"""One owner for the shield increment: the bot. Plus an atomic grant claim.

Two things:

1. A shield purchase incremented shields twice (0 -> 2 on one 50-diamond
   purchase). finalizeSpend decided whether to run a grant by reading
   `spend_jobs.granted` and writing it afterwards, so a replica read that had
   not caught up let the grant run again. The claim is now one conditional
   UPDATE and only the caller whose update changed a row runs the grant.

2. The shield is the bot's to own. The worker no longer adds a shield at all:
   it calls the bot, and if the bot returns a shield count it mirrors that
   number into streak_state. The worker calls and reads, it does not compute.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()


def sub(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: %d matches" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)


# 1. atomic claim
sub(
    '''  if (!Number(srow.granted)) {
    try {
      if (meta && meta.kind === "pshop") await pshopGrant(env, String(srow.discord_id), meta);
      else await runSpendGrant(env, String(srow.discord_id), meta);
    } catch (_) {}
    try { await env.DB.prepare("UPDATE spend_jobs SET granted = 1, updated_at = ? WHERE ref = ?").bind(Date.now(), ref).run(); } catch (_) {}
  }''',
    '''  // المطالبة بالمنح ذرّية: التحديث الشرطي هو اللي يقرر الفائز، مو قراءة سابقة قد تكون من نسخة متأخرة
  let claimed = 0;
  try {
    const c = await env.DB.prepare("UPDATE spend_jobs SET granted = 1, updated_at = ? WHERE ref = ? AND (granted IS NULL OR granted = 0)").bind(Date.now(), ref).run();
    claimed = Number(c.meta && c.meta.changes) || 0;
  } catch (_) {}
  if (claimed) {
    try {
      if (meta && meta.kind === "pshop") await pshopGrant(env, String(srow.discord_id), meta);
      else await runSpendGrant(env, String(srow.discord_id), meta);
    } catch (_) {}
  }''',
    "atomic grant claim",
)

# 2a. drop the worker's shield grant handler
sub(
    '''var SPEND_GRANTS = {
  streak_shield: async function (env, uid, meta) {
    const gid = String((meta && meta.guild_id) || "");
    if (!gid) return;
    await env.DB.prepare("INSERT INTO streak_state (guild_id, discord_id, current, longest, last_day, shields, updated_at) VALUES (?, ?, 0, 0, 0, 1, ?) ON CONFLICT(guild_id, discord_id) DO UPDATE SET shields = shields + 1, updated_at = excluded.updated_at").bind(gid, String(uid), Date.now()).run();
    try { await env.DB.prepare("INSERT INTO streak_events (guild_id, discord_id, kind, meta, created_at) VALUES (?, ?, 'shield_bought', ?, ?)").bind(gid, String(uid), JSON.stringify({ price: Number(meta && meta.price) || 0 }), Date.now()).run(); } catch (_) {}
  },
''',
    'var SPEND_GRANTS = {\n',
    "no worker shield grant",
)

# 2b. purchase route: call the bot, mirror its number, never add one
start = src.index('  // الرصيد عند البوت: الخصم يمشي على مسار spend')
end_marker = '  return json({ ok: true, shields: shields, paid: price }, 200, headers);'
end = src.index(end_marker) + len(end_marker)
NEW_BUY = '''  // الدرع ملك البوت: الـ worker ينادي ويقرأ، وما يزيد ولا يحسب شي
  let pay = null;
  if (price) {
    const ref = spendRef(uid, "streak_shield", gid, body.request_id || body.rid);
    pay = await botSpend(env, uid, price, ref, "streak_shield", { kind: "streak_shield", guild_id: gid, price: price }, 9000);
    if (pay && pay.pending) return json({ ok: false, pending: true, ref: ref, price: price, message: "الطلب وصل البوت وينتظر التنفيذ" }, 202, headers);
    if (!pay || !pay.ok) return json({ code: "poor", error: "poor", need: price, message: "رصيدك ما يكفي لشراء الدرع" }, 402, headers);
  }
  // الرقم اللي رجّعه البوت هو المرجع؛ نكتبه كمرآة فقط ولا نضيف عليه
  try {
    const bs = pay && pay.result ? Number(pay.result.shields) : NaN;
    if (Number.isFinite(bs)) {
      await env.DB.prepare("INSERT INTO streak_state (guild_id, discord_id, current, longest, last_day, shields, updated_at) VALUES (?, ?, 0, 0, 0, ?, ?) ON CONFLICT(guild_id, discord_id) DO UPDATE SET shields = excluded.shields, updated_at = excluded.updated_at").bind(gid, uid, bs, Date.now()).run();
    }
  } catch (_) {}
  let shields = 0;
  try {
    const r = await env.DB.prepare("SELECT shields FROM streak_state WHERE guild_id = ? AND discord_id = ?").bind(gid, uid).first();
    shields = Number(r && r.shields) || 0;
  } catch (_) {}
  return json({ ok: true, shields: shields, paid: price }, 200, headers);'''
src = src[:start] + NEW_BUY + src[end:]

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix51 applied: single owner for shields + atomic claim")
