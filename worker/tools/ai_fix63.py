"""Project income is paid by the bot, one payment per beneficiary.

Every payout carries its own ref built from the claim id and the beneficiary, so
a repeated request never pays twice. The claim row is written before any payment
(bank, last_paid_at and income_total in the same batch), so a retry resumes the
remaining payouts instead of computing a second amount. Nothing is credited from
the mirror, and no balance is computed here.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()

START = "  let paidOut = 0;\n"
END = '  return json(Object.assign({ claimed: paidOut, pendingLeft: Math.max(0, amount - paidOut), gift: typeof gift !== "undefined" ? gift : 0 }, after), 200, headers);'

i = src.find(START)
j = src.find(END)
if i < 0 or j < 0 or j < i:
    print("FAIL claim block: %d %d" % (i, j))
    sys.exit(1)

NEW = '''  let paidOut = 0;
  let bank = 0;
  try { const bk = await env.DB.prepare("SELECT amount FROM proj_bank WHERE discord_id = ?").bind(uid).first(); bank = Math.max(0, Number(bk && bk.amount) || 0); } catch (_) {}
  // القبض يصير عند البوت: دفعة لكل مستفيد بـref خاص، وإعادة الطلب تكمّل الباقي فقط
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS proj_claims (id TEXT PRIMARY KEY, discord_id TEXT NOT NULL, payouts TEXT NOT NULL, remaining TEXT, status TEXT NOT NULL DEFAULT 'open', created_at INTEGER NOT NULL, updated_at INTEGER)").run();
  } catch (_) {}
  let openClaim = null;
  try { openClaim = await env.DB.prepare("SELECT id, payouts, remaining FROM proj_claims WHERE discord_id = ? AND status = 'open' ORDER BY created_at DESC LIMIT 1").bind(uid).first(); } catch (_) {}
  let claimId = "";
  let allPayouts = [];
  let remaining = [];
  let gift = 0;
  if (openClaim) {
    claimId = String(openClaim.id);
    try { allPayouts = JSON.parse(openClaim.payouts || "[]"); } catch (_) { allPayouts = []; }
    try { remaining = JSON.parse(openClaim.remaining || "[]"); } catch (_) { remaining = allPayouts.slice(); }
    for (const p of allPayouts) { if (p.kind === "gift") gift += Math.trunc(Number(p.amount) || 0); }
  } else if (amount > 0) {
    const now = Date.now();
    // الحصص: كل مشروع يوزّع دخله على المستثمرين أولًا، والباقي لصاحبه
    let ownerCut = 0;
    const sharePayouts = [];
    for (const item of (st.items || [])) {
      if (!item.owned || !item.pending) continue;
      let soldPct = 0;
      try {
        const sh = await env.DB.prepare("SELECT investor, pct FROM project_shares WHERE owner = ? AND type = ?").bind(uid, item.id).all();
        for (const row of (sh.results || [])) {
          const cut = Math.floor(Number(item.pending) * Number(row.pct) / 100);
          if (cut > 0) {
            sharePayouts.push({ to: String(row.investor), amount: cut, kind: "share", type: item.id });
            soldPct += Number(row.pct) || 0;
          }
        }
      } catch (_) {}
      ownerCut += Math.max(0, Number(item.pending) - Math.floor(Number(item.pending) * soldPct / 100));
    }
    // سقف المطالبة: لو المبلغ أكبر من السقف نصرف السقف والباقي يبقى في البنك
    let credit = Math.max(0, ownerCut) + bank;
    let keep = 0;
    if (credit > PROJ_CLAIM_CAP) { keep = credit - PROJ_CLAIM_CAP; credit = PROJ_CLAIM_CAP; }
    gift = Math.random() < 0.05 ? 10 + Math.floor(Math.random() * 41) : 0;
    claimId = "pc:" + String(uid) + ":" + now.toString(36) + ":" + Math.random().toString(36).slice(2, 7);
    allPayouts = sharePayouts.slice();
    if (credit > 0) allPayouts.unshift({ to: String(uid), amount: credit, kind: "claim" });
    if (gift > 0) allPayouts.push({ to: String(uid), amount: gift, kind: "gift" });
    remaining = allPayouts.slice();
    // تثبيت العملية قبل أي دفع، حتى لا يعيد الطلب حساب مبلغ ثانٍ
    const batch = [
      env.DB.prepare("INSERT INTO proj_claims (id, discord_id, payouts, remaining, status, created_at, updated_at) VALUES (?,?,?,?, 'open', ?, ?)").bind(claimId, String(uid), JSON.stringify(allPayouts), JSON.stringify(remaining), now, now),
      env.DB.prepare("INSERT INTO proj_bank (discord_id, amount) VALUES (?, ?) ON CONFLICT(discord_id) DO UPDATE SET amount = excluded.amount").bind(uid, keep),
      env.DB.prepare("UPDATE projects SET last_paid_at = ? WHERE discord_id = ?").bind(now, uid),
    ];
    for (const item of (st.items || [])) {
      if (!item.owned || !item.pending) continue;
      batch.push(env.DB.prepare("UPDATE projects SET income_total = COALESCE(income_total,0) + ? WHERE discord_id = ? AND type = ?").bind(Number(item.pending) || 0, uid, item.id));
    }
    try { await env.DB.batch(batch); } catch (e) { return json({ error: "claim_setup_failed", message: "ما قدرنا نثبّت عملية القبض، جرّب مرة ثانية" }, 500, headers); }
  }
  const still = [];
  const failed = [];
  for (const p of remaining) {
    const to = String(p.to);
    const amt = Math.trunc(Number(p.amount) || 0);
    if (!(amt > 0)) continue;
    const ref = "pc:" + claimId + ":" + to + ":" + String(p.kind || "pay");
    const res = await botCredit(env, to, amt, ref, "proj_" + String(p.kind || "pay"), { kind: "proj_claim", claim_id: claimId, to: to, amount: amt });
    if (res && res.ok) {
      paidOut += amt;
      try {
        if (p.kind === "share") await projLog(env, to, String(p.type || "all"), "share_payout", amt);
        else if (p.kind === "gift") await projLog(env, uid, "all", "gift", amt);
        else await projLog(env, uid, "all", "claim", amt);
      } catch (_) {}
    } else {
      still.push(p);
      if (!(res && res.pending)) failed.push({ to: to, amount: amt, why: (res && res.error) || "bot_failed" });
    }
  }
  const pendingLeft = still.reduce(function (s, p) { return s + Math.trunc(Number(p.amount) || 0); }, 0);
  try { await env.DB.prepare("UPDATE proj_claims SET remaining = ?, status = ?, updated_at = ? WHERE id = ?").bind(JSON.stringify(still), still.length ? "open" : "done", Date.now(), claimId).run(); } catch (_) {}
  const totalConfirmed = allPayouts.reduce(function (s, p) { return s + Math.trunc(Number(p.amount) || 0); }, 0) - pendingLeft;
  if (still.length) {
    return json({ ok: false, pending: true, claim_id: claimId, claimed: totalConfirmed, pendingLeft: pendingLeft, gift: gift, remaining: still, failed: failed, message: "الدفع عند البوت وينتظر التنفيذ" }, 202, headers);
  }
  const after = await projState(env, uid);
  return json(Object.assign({ ok: true, claim_id: claimId, claimed: totalConfirmed, pendingLeft: 0, gift: gift }, after), 200, headers);'''

src = src[:i] + NEW + src[j + len(END):]

# تنظيف: كود ميت بعد الرفض المؤقت في شراء الحصص
DEAD_START = '  await env.DB.prepare("INSERT INTO project_shares (owner, type, investor, pct, cost, at) VALUES (?,?,?,?,?,?)").bind(owner, type, uid, Number(l.pct), price, Date.now()).run();'
DEAD_END = '  return json({ ok: true, pct: Number(l.pct), price }, 200, headers);\n}'
k = src.find(DEAD_START)
m = src.find(DEAD_END)
if k < 0 or m < 0 or m < k:
    print("FAIL dead code: %d %d" % (k, m))
    sys.exit(1)
src = src[:k] + "}" + src[m + len(DEAD_END):]


# كل رفض تحويل يُسجّل في التدقيق بسبب واضح، مو رد صامت
def sub2(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: %d" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)


sub2(
    '''  return json({ error: "transfer_unavailable", message: "التحويل بين الأعضاء موقوف مؤقتًا لين ينتقل الرصيد كامل للبوت", price: price }, 503, headers);''',
    '''  try {
    await env.DB.prepare("INSERT INTO admin_jobs (kind, payload, status, actor_id, created_at, error) VALUES ('transfer_blocked', ?, 'blocked', ?, ?, ?)")
      .bind(JSON.stringify({ op: "invest_buy", owner: owner, type: type, price: price, investor: uid }), uid, Date.now(), "member_transfer_not_supported").run();
  } catch (_) {}
  return json({ error: "transfer_unavailable", message: "التحويل بين الأعضاء موقوف مؤقتًا لين ينتقل الرصيد كامل للبوت", price: price }, 503, headers);''',
    "invest buy blocked audited",
)

sub2(
    '''  return json({ error: "transfer_unavailable", message: "بيع الشركة بين الأعضاء موقوف مؤقتًا لين ينتقل الرصيد كامل للبوت", amount: Number(off.amount) || 0 }, 503, headers);''',
    '''  try {
    await env.DB.prepare("INSERT INTO admin_jobs (kind, payload, status, actor_id, created_at, error) VALUES ('transfer_blocked', ?, 'blocked', ?, ?, ?)")
      .bind(JSON.stringify({ op: "company_sale", offer_id: id, buyer: buyer, owner: uid, type: off.type, amount: Number(off.amount) || 0 }), uid, Date.now(), "member_transfer_not_supported").run();
  } catch (_) {}
  return json({ error: "transfer_unavailable", message: "بيع الشركة بين الأعضاء موقوف مؤقتًا لين ينتقل الرصيد كامل للبوت", amount: Number(off.amount) || 0 }, 503, headers);''',
    "company sale blocked audited",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix63 applied: project income paid by the bot, one ref per beneficiary")
