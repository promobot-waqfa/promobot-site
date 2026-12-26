"""Expose the assistant package prices from the same table the purchase route uses.

The plans page printed 199 / 1999 / 549 / 5499 as literals while the worker
charged from PLAN_PRICES. Two copies of the same number drift; this route makes
the page read the worker's copy.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()

ANCHOR = '    if (p === "/api/ai/tiers") return handleAiTiers(request, env, headers);'
if src.count(ANCHOR) != 1:
    print("FAIL anchor %d" % src.count(ANCHOR))
    sys.exit(1)
src = src.replace(
    ANCHOR,
    ANCHOR + '\n    if (p === "/api/ai/packages") return json({ packages: Object.keys(PLAN_PRICES).map(function (k) { return { tier: k, monthly: Number(PLAN_PRICES[k] && PLAN_PRICES[k].monthly) || 0, yearly: Number(PLAN_PRICES[k] && PLAN_PRICES[k].yearly) || 0 }; }) }, 200, headers);',
    1,
)
open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix56 applied: /api/ai/packages")
