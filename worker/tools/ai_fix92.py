#!/usr/bin/env python3
# ai_fix92: لا نعرض رصيد 0 عند فشل البوت — نرجّع آخر قيمة معروفة (مرآة bot_balances) أو null مع "جارٍ التحديث".
import io, sys

P = "worker/src/worker.js"
src = io.open(P, encoding="utf-8").read()
orig = src
applied = []

def rep(name, old, new, count=1):
    global src
    n = src.count(old)
    if n != count:
        sys.exit("ai_fix92: anchor '%s' found %d times, expected %d" % (name, n, count))
    src = src.replace(old, new, count)
    applied.append(name)

old1 = """  // البوت ما رد: لا نعرض رقم من الجدول — نرجّع غير متاح
  return { diamonds: null, at: null, source: "unavailable" };"""
new1 = """  // البوت ما رد: نرجّع آخر قيمة معروفة من مرآة bot_balances بدل الصفر — الصفر يوهم العضو إن رصيده راح
  try {
    const row = await env.DB.prepare("SELECT diamonds, at FROM bot_balances WHERE discord_id = ?").bind(id).first();
    if (row && row.diamonds !== null && row.diamonds !== undefined && Number.isFinite(Number(row.diamonds))) {
      const last = Number(row.diamonds);
      balCacheSet(id, last);
      return { diamonds: last, at: Number(row.at) || null, source: "bot-stale" };
    }
  } catch (_) {}
  return { diamonds: null, at: null, source: "unavailable" };"""
rep("stale-fallback", old1, new1)

old2 = """      diamonds: balance === null ? 0 : balance,"""
new2 = """      diamonds: balance,
      balance_pending: balance === null,"""
rep("me-null", old2, new2, 2)

old3 = """diamonds: bal ? Number(bal.diamonds) : 0, partner }"""
new3 = """diamonds: bal ? Number(bal.diamonds) : null, partner }"""
rep("pshop-null", old3, new3)

if src == orig:
    sys.exit("ai_fix92: no change written")
io.open(P, "w", encoding="utf-8").write(src)
print("ai_fix92 applied: " + ", ".join(applied))
