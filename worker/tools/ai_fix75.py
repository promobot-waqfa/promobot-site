#!/usr/bin/env python3
# ai_fix75.py — /api/pshop يقرأ الرصيد من readBalanceInfo (حي من البوت).
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "balLivePShop" in s:
    print("already patched")
    sys.exit(0)
anchor = ('  const bal = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(uid).first();\n'
          '  let partner = null;')
if s.count(anchor) != 1:
    raise SystemExit("anchor count %d" % s.count(anchor))
new = ('  const balLivePShop = await readBalanceInfo(env, uid);\n'
       '  const bal = balLivePShop && balLivePShop.diamonds !== null ? { diamonds: balLivePShop.diamonds } : null;\n'
       '  let partner = null;')
s = s.replace(anchor, new, 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched pshop live balance")
