#!/usr/bin/env python3
# ai_fix72.py — يرجّع قراءة رصيد /api/pshop كما كانت (المرآة balances) لأن مصدر bot_balances طلع متأخر.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "balInfoPShop" not in s:
    print("already reverted")
    sys.exit(0)
bad = ('  const balInfoPShop = await readBalanceInfo(env, uid);\n'
       '  const bal = balInfoPShop && balInfoPShop.diamonds !== null ? { diamonds: balInfoPShop.diamonds } : null;\n')
good = '  const bal = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();\n'
if s.count(bad) != 1:
    raise SystemExit("anchor count %d" % s.count(bad))
s = s.replace(bad, good, 1)
io.open(P, "w", encoding="utf-8").write(s)
print("reverted pshop balance source")
