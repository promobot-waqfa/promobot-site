"""No mirror write before the bot replies, and no refusal built from the mirror.

1. The weekly reward is credited by the bot (same queue as the daily reward).
   The claim is marked only after the bot confirms, and the ref makes a retry
   safe.
2. Moving diamonds between two members cannot be done by the bot in one
   operation, so the project share purchase and the company offer accept are
   refused instead of half-executed.
3. The profile shop no longer refuses from the mirror and no longer computes a
   balance: it reports the bot's own number.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()


def sub(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: %d" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)


# 1) weekly reward through the bot
sub(
    '''  await env.DB.prepare("INSERT INTO balances (discord_id, diamonds) VALUES (?, 0) ON CONFLICT(discord_id) DO NOTHING").bind(uid).run();
  await env.DB.prepare("UPDATE balances SET diamonds = diamonds + ? WHERE discord_id = ?").bind(st.reward, uid).run();
  await env.DB.prepare("UPDATE weekly_goals SET claimed = 1 WHERE discord_id = ? AND week = ?").bind(uid, weekIdx(projDay(Date.now()))).run();
  await projLog(env, uid, "all", "weekly", st.reward);
  const bal = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();
  return json(Object.assign({ ok: true, reward: st.reward, balance: bal ? Number(bal.diamonds) : 0 }, await weeklyState(env, uid)), 200, headers);''',
    '''  // المكافأة تصير عند البوت مثل المكافأة اليومية: لا كتابة على المرآة قبل رده
  const week = weekIdx(projDay(Date.now()));
  const refWeek = spendRef(uid, "weekly", String(week), null);
  const payW = await botCredit(env, uid, st.reward, refWeek, "weekly_reward", { kind: "weekly_reward", week: week, credit: st.reward }, 9000);
  if (payW && payW.pending) return json({ ok: false, pending: true, ref: refWeek, reward: st.reward }, 202, headers);
  if (!payW || !payW.ok) return json({ error: "payout_failed", why: (payW && payW.error) || null, reward: st.reward }, 502, headers);
  await env.DB.prepare("UPDATE weekly_goals SET claimed = 1 WHERE discord_id = ? AND week = ?").bind(uid, week).run();
  await projLog(env, uid, "all", "weekly", st.reward);
  return json(Object.assign({ ok: true, reward: st.reward, balance: botBalanceOf(payW) }, await weeklyState(env, uid)), 200, headers);''',
    "weekly reward through the bot",
)

# 2a) share purchase: refuse the transfer instead of half-executing it
sub(
    '''  const bal = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();
  const balance = bal ? Number(bal.diamonds) || 0 : 0;
  const price = Number(l.price) || 0;
  if (balance < price) return json({ error: "insufficient", price, balance }, 402, headers);
  const exist = await env.DB.prepare("SELECT pct FROM project_shares WHERE owner = ? AND type = ? AND investor = ?").bind(owner, type, uid).first();
  if (exist) return json({ error: "already_share" }, 409, headers);
  const upd = await env.DB.prepare("UPDATE balances SET diamonds = diamonds - ? WHERE discord_id = ? AND diamonds >= ?").bind(price, uid, price).run();
  if (!upd.meta || !Number(upd.meta.changes || 0)) return json({ error: "insufficient", price, balance }, 402, headers);
  await env.DB.prepare("UPDATE balances SET diamonds = diamonds + ? WHERE discord_id = ?").bind(price, owner).run();''',
    '''  const price = Number(l.price) || 0;
  const exist = await env.DB.prepare("SELECT pct FROM project_shares WHERE owner = ? AND type = ? AND investor = ?").bind(owner, type, uid).first();
  if (exist) return json({ error: "already_share" }, 409, headers);
  // التحويل بين عضوين لازم يكون عملية واحدة عند البوت، وهو ما يسويها الآن:
  // نرفض بدل ما نخصم من طرف ونضيف للثاني في المرآة (المزامنة تمسحها)
  return json({ error: "transfer_unavailable", message: "التحويل بين الأعضاء موقوف مؤقتًا لين ينتقل الرصيد كامل للبوت", price: price }, 503, headers);''',
    "share purchase refused",
)

# 2b) company offer accept: same
sub(
    '''  const buyer = String(off.buyer);
  const bal = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(buyer).first();
  if ((bal ? Number(bal.diamonds) || 0 : 0) < Number(off.amount)) {
    await env.DB.prepare("UPDATE project_offers SET status = 'failed' WHERE id = ?").bind(id).run();
    return json({ error: "buyer_funds" }, 402, headers);
  }
  const row = await env.DB.prepare("SELECT type, bought_at, last_paid_at, health, health_day, stopped_at, lost, sold, boost_pct, boost_until, paused_day, decided_day, decisions, fame, fame_day FROM projects WHERE discord_id = ? AND type = ?").bind(uid, off.type).first();
  if (!row) return json({ error: "not_owned" }, 404, headers);
  await env.DB.prepare("UPDATE balances SET diamonds = diamonds - ? WHERE discord_id = ?").bind(Number(off.amount), buyer).run();
  await env.DB.prepare("UPDATE balances SET diamonds = diamonds + ? WHERE discord_id = ?").bind(Number(off.amount), uid).run();
  await env.DB.prepare("DELETE FROM projects WHERE discord_id = ? AND type = ?").bind(uid, off.type).run();
  await env.DB.prepare("INSERT INTO projects (discord_id, type, bought_at, last_paid_at, health, health_day, stopped_at, lost, sold, boost_pct, boost_until, paused_day, decided_day, decisions, fame, fame_day) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(buyer, row.type, row.bought_at, Date.now(), row.health, row.health_day, row.stopped_at, 0, 0, row.boost_pct, row.boost_until, 0, 0, row.decisions, row.fame, row.fame_day).run();
  await env.DB.prepare("UPDATE project_shares SET owner = ? WHERE owner = ? AND type = ?").bind(buyer, uid, off.type).run();
  await env.DB.prepare("DELETE FROM project_listings WHERE owner = ? AND type = ?").bind(uid, off.type).run();
  await env.DB.prepare("UPDATE project_offers SET status = 'accepted' WHERE id = ?").bind(id).run();
  await projLog(env, uid, off.type, "sold_company", Number(off.amount));
  await projLog(env, buyer, off.type, "bought_company", -Number(off.amount));
  return json({ ok: true, status: "accepted" }, 200, headers);''',
    '''  const buyer = String(off.buyer);
  // طرفان في عملية واحدة: البوت ما يقدرها الآن، فما ننفّذ نصف صفقة
  return json({ error: "transfer_unavailable", message: "بيع الشركة بين الأعضاء موقوف مؤقتًا لين ينتقل الرصيد كامل للبوت", amount: Number(off.amount) || 0 }, 503, headers);''',
    "offer accept refused",
)

# 2c) offer creation no longer refuses from the mirror
sub(
    '''  const bal = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();
  if ((bal ? Number(bal.diamonds) || 0 : 0) < amount) return json({ error: "insufficient", balance: bal ? Number(bal.diamonds) : 0 }, 402, headers);
  const r = await env.DB.prepare("INSERT INTO project_offers''',
    '''  const r = await env.DB.prepare("INSERT INTO project_offers''',
    "offer creation without a mirror refusal",
)

# 3a) profile shop: no refusal from the mirror
sub(
    '''  const balance = await readBalance(env, uid);
  const out0 = { price, listPrice, discount: Math.max(0, listPrice - price), couponPct, couponCode, couponError };
  if (balance !== null && Number(balance) < price) {
    return json(Object.assign({ error: "not_enough", balance }, out0), 402, headers);
  }''',
    '''  const out0 = { price, listPrice, discount: Math.max(0, listPrice - price), couponPct, couponCode, couponError };''',
    "profile shop without a mirror refusal",
)

# 3b) profile shop refusal speaks with the bot's numbers
sub(
    '''  if (!pay.ok) {
    const b2 = await readBalance(env, uid);
    const code = pay.error === "insufficient" ? "not_enough" : "debit_failed";
    return json(Object.assign({ error: code, balance: b2, ref: ref, why: pay.error || null }, out0), 402, headers);
  }''',
    '''  if (!pay.ok) {
    const code = pay.error === "insufficient" ? "not_enough" : "debit_failed";
    const fail = Object.assign({ error: code, ref: ref, why: pay.error || null }, out0);
    const b2 = botBalanceOf(pay);
    if (b2 !== null) fail.balance = b2;
    fail.bot_error = String(pay.error || "");
    if (pay.result && pay.result.message) fail.message = String(pay.result.message);
    return json(fail, 402, headers);
  }''',
    "profile shop refusal from the bot",
)

# 3c) profile shop success reports the bot's balance
sub(
    '''  const bal = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();
  const shownBal = bal ? Math.max(0, Number(bal.diamonds) - price) : null;
  const out = Object.assign({ ok: true, itemId: it.id, name: it.name, diamonds: shownBal, ref: ref }, out0);''',
    '''  const shownBal = botBalanceOf(pay);
  const out = Object.assign({ ok: true, itemId: it.id, name: it.name, diamonds: shownBal, ref: ref }, out0);''',
    "profile shop success from the bot",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix62 applied: weekly through the bot, member transfers refused, profile shop reads the bot")
