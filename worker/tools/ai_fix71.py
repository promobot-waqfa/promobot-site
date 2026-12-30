#!/usr/bin/env python3
# ai_fix71.py — رصيد الدايموند في /api/pshop يقرأ من مصدر البوت (bot_balances) قبل المرآة.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "balInfoPShop" in s:
    print("already patched")
    sys.exit(0)
anchor = ('  const bal = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();\n'
          '  let partner = null;')
if s.count(anchor) != 1:
    raise SystemExit("anchor count %d" % s.count(anchor))
new = ('  const balInfoPShop = await readBalanceInfo(env, uid);\n'
       '  const bal = balInfoPShop && balInfoPShop.diamonds !== null ? { diamonds: balInfoPShop.diamonds } : null;\n'
       '  let partner = null;')
s = s.replace(anchor, new, 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched pshop balance source")
