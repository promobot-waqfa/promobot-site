"""The shield price has one source, and settings returns it explicitly.

streak_settings.shield_price is the price the worker charges. Anything else that
shows a price must read it from here. GET /api/streak/settings now returns the
effective price as a top-level `shield_price` (defaults applied, not written
back), so the bot can display it instead of keeping its own copy. The 402 on a
purchase already carries `need`; it now carries the same field name for clarity.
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


sub(
    '''  const r = await aiSettingsLoad(env, "streak_settings", gid);
  return json({ settings: merged(STREAK_DEFAULTS, r.stored), updated_at: r.updated_at }, 200, headers);''',
    '''  const r = await aiSettingsLoad(env, "streak_settings", gid);
  const st = merged(STREAK_DEFAULTS, r.stored);
  // السعر الفعّال صريحًا: أي جهة تعرضه تقرأه من هنا وما تحتفظ بنسخة
  const price = Math.max(0, Math.trunc(Number(st.shield_price) || 0));
  return json({ settings: st, updated_at: r.updated_at, shield_price: price, currency: "diamonds" }, 200, headers);''',
    "settings effective price",
)

sub(
    '    if (!pay || !pay.ok) return json({ code: "poor", error: "poor", need: price, message: "رصيدك ما يكفي لشراء الدرع" }, 402, headers);',
    '    if (!pay || !pay.ok) return json({ code: "poor", error: "poor", need: price, shield_price: price, currency: "diamonds", message: "رصيدك ما يكفي لشراء الدرع" }, 402, headers);',
    "402 carries price",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix57 applied: effective shield price exposed")
