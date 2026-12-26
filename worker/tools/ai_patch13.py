#!/usr/bin/env python3
"""PromoBot: plans catalog endpoint (prices + assistant tier table) for the packages page."""
PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
n = 0
FN = '''async function handlePlansCatalog(request, env, headers) {
  const rows = {};
  for (const k of ["free", "plus", "premium"]) {
    const g = AI_TIERS[k];
    rows[k] = {
      name: aiTierName(k),
      chat_channels: g.channels,
      persona: g.persona,
      embed: g.embed,
      translate: g.translate,
      system_prompt: g.system,
      image: g.image,
      tts: g.tts,
      random_reply: k === "premium",
      mention_only: k === "premium",
      model: g.model,
      user_cap: g.cap,
      price: PLAN_PRICES[k] || null,
    };
  }
  return json({ ok: true, currency: "diamond", order: ["free", "plus", "premium"], tiers: rows }, 200, headers);
}

'''
if "function handlePlansCatalog" not in src:
    src = src.replace("async function handlePlansState(request, env, headers) {", FN + "async function handlePlansState(request, env, headers) {", 1)
    n += 1
OLD = '    if (p === "/api/plans/state") return handlePlansState(request, env, headers);'
if "/api/plans/catalog" not in src and OLD in src:
    src = src.replace(OLD, '    if (p === "/api/plans/catalog") return handlePlansCatalog(request, env, headers);\n' + OLD, 1)
    n += 1
open(PATH, "w", encoding="utf-8").write(src)
print("edits", n, "bytes", len(src))
