#!/usr/bin/env python3
# ai_fix91: كل دايموند يُكتب عند البوت فقط + كاش الرصيد يتحدّث بعد كل خصم/إضافة + مسار إداري لسحب عنصر
import io, sys, re

P = "worker/src/worker.js"
src = io.open(P, encoding="utf-8").read()
orig = src
applied = []

def rep(name, old, new, count=1):
    global src
    n = src.count(old)
    if n != count:
        sys.exit("ai_fix91: anchor '%s' found %d times, expected %d" % (name, n, count))
    src = src.replace(old, new, count)
    applied.append(name)

# 1) منح الشريك الأسبوعي: كان يخلق الدايموند في D1 مباشرة بدون علم البوت
old_partner = """    const pay = weeks * PARTNER_WEEK_DIAMONDS;
    await env.DB.prepare("INSERT INTO balances (discord_id, diamonds) VALUES (?, 0) ON CONFLICT(discord_id) DO NOTHING").bind(uid).run();
    await env.DB.prepare("UPDATE balances SET diamonds = diamonds + ? WHERE discord_id = ?").bind(pay, uid).run();"""
new_partner = """    const pay = weeks * PARTNER_WEEK_DIAMONDS;
    // الدايموند يصير عند البوت فقط: مرجع ثابت (العضو + آخر منح) يعني إعادة الدورة ما تضاعف الرصيد
    const refWeek = "partner_week:" + String(uid) + ":" + String(last);
    const payW = await botCredit(env, uid, pay, refWeek, "partner_weekly", { kind: "partner_weekly", weeks: weeks, last: last, credit: pay });
    if (!payW || payW.pending || !payW.ok) return 0;"""
rep("partnerWeekly->bot", old_partner, new_partner)

# 2) كاش الرصيد: بعد أي خصم/إضافة ناجحة نحدّث الكاش فوراً حتى لا يعرض /api/me رقم قديم
old_cache = """    if (after !== null) await botBalanceSet(env, String(srow.discord_id), after, Date.now());"""
new_cache = """    if (after !== null) {
      try { balCacheSet(String(srow.discord_id), after); } catch (_) {}
      await botBalanceSet(env, String(srow.discord_id), after, Date.now());
    }"""
rep("finalizeSpend->cache", old_cache, new_cache)

# 3) مسار إداري لسحب عنصر من ملكية عضو (تنظيف أثر الاختبار)
old_route = """    if (p === "/api/admin/badge") return request.method === "POST" ? handleAdminBadge(request, env, headers) : json({ error: "method" }, 405);"""
new_route = """    if (p === "/api/admin/badge") return request.method === "POST" ? handleAdminBadge(request, env, headers) : json({ error: "method" }, 405);
    if (p === "/api/admin/pshop/revoke") return request.method === "POST" ? handleAdminPShopRevoke(request, env, headers) : json({ error: "method" }, 405);"""
rep("route revoke", old_route, new_route)

old_equip = """async function handlePShopEquip(request, env, headers) {"""
new_equip = """async function handleAdminPShopRevoke(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  let body = null;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400, headers); }
  const uid = String((body && body.discord_id) || "").replace(/\\D/g, "").slice(0, 32);
  const itemId = String((body && body.itemId) || "");
  if (!uid || !itemId) return json({ error: "bad_input" }, 400, headers);
  try { await shopReady(env); } catch (_) {}
  const del = await env.DB.prepare("DELETE FROM profile_items WHERE discord_id = ? AND item_id = ?").bind(uid, itemId).run();
  try { await env.DB.prepare("DELETE FROM profile_equip WHERE discord_id = ? AND item_id = ?").bind(uid, itemId).run(); } catch (_) {}
  return json({ ok: true, discord_id: uid, itemId: itemId, removed: Number((del.meta && del.meta.changes) || 0) }, 200, headers);
}
async function handlePShopEquip(request, env, headers) {"""
rep("revoke handler", old_equip, new_equip)

if src == orig:
    sys.exit("ai_fix91: no change written")
io.open(P, "w", encoding="utf-8").write(src)
print("ai_fix91 applied: " + ", ".join(applied))
