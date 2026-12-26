"""The bot owns the balance; the mirror follows it.

A purchase never decides from the mirror. The refusal (402 poor) is built from
the bot's own reply, carrying the bot's error and the bot's balance, and a
success returns the balance the bot reported in the same job. The mirror is
written afterwards, from the bot's number.

The AI image cost used to deduct from the mirror directly; it now goes through
the same bot queue as every other spend, and a provider failure is refunded by
a bot credit instead of a mirror update.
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


# 1) a refusal keeps the bot's own result, so callers can read its balance and message
sub(
    '''    try { await env.DB.prepare("UPDATE spend_jobs SET status = 'refused', error = ?, updated_at = ? WHERE ref = ?").bind(String(err), Date.now(), ref).run(); } catch (_) {}
    return { status: "refused", error: err };''',
    '''    try { await env.DB.prepare("UPDATE spend_jobs SET status = 'refused', error = ?, updated_at = ? WHERE ref = ?").bind(String(err), Date.now(), ref).run(); } catch (_) {}
    return { status: "refused", error: err, result: result || null };''',
    "refusal keeps the bot result",
)

# 2) botSpend passes that result through on refusal
sub(
    '''    if (fin.status === "done") return { ok: true, already: true };
    if (fin.status === "refused") return { ok: false, error: fin.error || "failed" };''',
    '''    if (fin.status === "done") return { ok: true, already: true };
    if (fin.status === "refused") return { ok: false, error: fin.error || "failed", result: fin.result || null };''',
    "botSpend refusal result (existing row)",
)

sub(
    '''    if (fin.status === "done") return { ok: true, result: fin.result || null };
    if (fin.status === "refused") return { ok: false, error: fin.error || "failed" };''',
    '''    if (fin.status === "done") return { ok: true, result: fin.result || null };
    if (fin.status === "refused") return { ok: false, error: fin.error || "failed", result: fin.result || null };''',
    "botSpend refusal result (poll loop)",
)

# 3) helpers: the bot's balance and the bot's refusal, never the mirror's
sub(
    '''var SPEND_GRANTS = {''',
    '''// الرصيد والرفض من رد البوت نفسه: المرآة قد تتأخر، فما تصلح للحكم
function botBalanceOf(pay) {
  const r = pay && pay.result ? pay.result : null;
  if (!r) return null;
  if (Number.isFinite(Number(r.balanceAfter))) return Number(r.balanceAfter);
  if (Number.isFinite(Number(r.balance))) return Number(r.balance);
  return null;
}

function botPoor(pay, need, headers, extra) {
  const out = Object.assign({ code: "poor", error: "poor", need: need }, extra || {});
  const bal = botBalanceOf(pay);
  if (bal !== null) out.balance = bal;
  out.bot_error = String((pay && pay.error) || "poor");
  const botMsg = pay && pay.result && pay.result.message ? String(pay.result.message) : "";
  out.message = botMsg || ERR_AR.poor;
  return json(out, 402, headers);
}

var SPEND_GRANTS = {''',
    "bot balance and refusal helpers",
)

# 4) shield purchase: refusal and success both speak with the bot's numbers
sub(
    '''    if (!pay || !pay.ok) return json({ code: "poor", error: "poor", need: price, shield_price: price, currency: "diamonds", message: "رصيدك ما يكفي لشراء الدرع" }, 402, headers);''',
    '''    if (!pay || !pay.ok) return botPoor(pay, price, headers, { shield_price: price, currency: "diamonds" });''',
    "shield refusal from the bot",
)

sub(
    '''  return json({ ok: true, shields: shields, paid: price }, 200, headers);''',
    '''  const balance = botBalanceOf(pay);
  return json({ ok: true, shields: shields, paid: price, balance: balance }, 200, headers);''',
    "shield success carries the bot balance",
)

# 5) AI image cost: the bot charges, not the mirror
sub(
    '''  if (cost) {
    let ok = false;
    try {
      const r = await env.DB.prepare("UPDATE balances SET diamonds = diamonds - ? WHERE discord_id = ? AND diamonds >= ?").bind(cost, uid, cost).run();
      ok = (Number(r.meta && r.meta.changes) || 0) > 0;
    } catch (_) {}
    if (!ok) return json({ code: "poor", error: "poor", need: cost }, 402, headers);
  }
  const cat = await aiCatalog(env);
  const model = cat.filter(function (m) { return m.kind === "image"; })[0];''',
    '''  let payImg = null;
  let refImg = "";
  if (cost) {
    refImg = spendRef(uid, "ai_image", gid, body.request_id || body.rid);
    payImg = await botSpend(env, uid, cost, refImg, "ai_image", { kind: "ai_image", guild_id: gid, price: cost }, 9000);
    if (payImg && payImg.pending) return json({ ok: false, pending: true, ref: refImg, need: cost, message: "الطلب وصل البوت وينتظر التنفيذ" }, 202, headers);
    if (!payImg || !payImg.ok) return botPoor(payImg, cost, headers, {});
  }
  const cat = await aiCatalog(env);
  const model = cat.filter(function (m) { return m.kind === "image"; })[0];''',
    "ai image cost through the bot",
)

sub(
    '''  catch (e) {
    if (cost) { try { await env.DB.prepare("UPDATE balances SET diamonds = diamonds + ? WHERE discord_id = ?").bind(cost, uid).run(); } catch (_) {} }
    return json({ code: "provider_failed", error: String(e.message || e).slice(0, 60) }, 502, headers);
  }''',
    '''  catch (e) {
    if (cost && refImg) { try { await botCredit(env, uid, cost, refImg + ":refund", "ai_image_refund", { kind: "ai_image_refund", guild_id: gid }); } catch (_) {} }
    return json({ code: "provider_failed", error: String(e.message || e).slice(0, 60) }, 502, headers);
  }''',
    "ai image refund through the bot",
)

sub(
    '''  return json({ image: b64, model: model.id, cost: cost }, 200, headers);''',
    '''  return json({ image: b64, model: model.id, cost: cost, balance: botBalanceOf(payImg) }, 200, headers);''',
    "ai image success carries the bot balance",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix60 applied: bot owns the balance, refusal and success both from the bot")
