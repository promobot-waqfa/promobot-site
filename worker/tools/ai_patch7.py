#!/usr/bin/env python3
"""PromoBot AI: per-guild tier gating in chat and save, tier table as data, tier on every response."""
PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
n = 0
def rep(old, new):
    global src, n
    if old in src:
        src = src.replace(old, new, 1); n += 1; print("ok:", old[:50].replace("\n", " "))
    else:
        print("MISS:", old[:50].replace("\n", " "))

HELPERS = '''// حدود كل باقة على المساعد: مصدرها باقة السيرفر، مو باقة الحساب
var AI_TIERS = {
  free:    { channels: 1,  model: "small", persona: false, embed: false, translate: false, system: false, cap: 10,  image: false, tts: false },
  plus:    { channels: 3,  model: "big",   persona: true,  embed: true,  translate: true,  system: false, cap: 30,  image: false, tts: false },
  premium: { channels: 10, model: "any",   persona: true,  embed: true,  translate: true,  system: true,  cap: 100, image: true,  tts: true },
};
function aiTierOf(tier) {
  if (tier === "plus") return AI_TIERS.plus;
  if (tier === "premium") return AI_TIERS.premium;
  return AI_TIERS.free;
}
function aiTierName(tier) {
  if (tier === "plus") return "بلس";
  if (tier === "premium") return "بريميوم";
  return "مجاني";
}
function aiTierModel(cat, gate, wantId) {
  var chat = cat.filter(function (m) { return m.kind === "chat" && !m.fallback && !m.premium; });
  if (gate.model === "small") {
    var small = chat.filter(function (m) { return /8b|3b|mini|small/i.test(String(m.id || "") + String(m.model || "")); });
    return small[0] || chat[chat.length - 1] || aiPickModel(cat, "");
  }
  return aiPickModel(cat, gate.model === "any" ? wantId : "");
}

'''
TIERS_FN = '''async function handleAiTiers(request, env, headers) {
  if (request.method !== "GET" && request.method !== "POST") return json({ error: "method" }, 405, headers);
  const cat = await aiCatalog(env);
  const chat = cat.filter(function (m) { return m.kind === "chat"; });
  const small = chat.filter(function (m) { return /8b|3b|mini|small/i.test(String(m.id || "") + String(m.model || "")); }).map(function (m) { return m.id; });
  const all = chat.map(function (m) { return m.id; });
  const freeIds = small.length ? small : chat.slice(-1).map(function (m) { return m.id; });
  const rows = {};
  for (const k of ["free", "plus", "premium"]) {
    const g = AI_TIERS[k];
    rows[k] = {
      name: aiTierName(k),
      chat_channels: g.channels,
      models: k === "free" ? freeIds : all,
      persona: g.persona,
      embed: g.embed,
      translate: g.translate,
      system_prompt: g.system,
      random_reply: k === "premium",
      mention_only: k === "premium",
      image: g.image,
      tts: g.tts,
      user_cap: g.cap,
    };
  }
  return json({ tiers: rows, order: ["free", "plus", "premium"] }, 200, headers);
}

'''
if "var AI_TIERS" not in src:
    rep('async function buildServerBlock(env, gid) {', HELPERS + TIERS_FN + 'async function buildServerBlock(env, gid) {')
    rep('    if (p === "/api/ai/models") return handleAiModels(request, env, headers);',
        '    if (p === "/api/ai/models") return handleAiModels(request, env, headers);\n    if (p === "/api/ai/tiers") return handleAiTiers(request, env, headers);')

rep('  const premium = (await guildPlanTier(env, gid)) !== "free";',
    '''  const tier = await guildPlanTier(env, gid);
  const gate = aiTierOf(tier);
  const premium = tier !== "free";''')

rep('''  const cat = await aiCatalog(env);
  const model = aiPickModel(cat, st.model);''',
    '''  st.user_cap = Math.min(Number(st.user_cap) || gate.cap, gate.cap);
  if (!gate.embed) { st.embed = false; st.embedRequestedBy = false; }
  const cat = await aiCatalog(env);
  const model = aiTierModel(cat, gate, st.model);''')

rep('  const tpl = st.system && String(st.system).trim() ? String(st.system) : AI_SYSTEM_DEFAULT;',
    '  const tpl = gate.system && st.system && String(st.system).trim() ? String(st.system) : AI_SYSTEM_DEFAULT;')

rep('''  const saved = await settingsSave(env, "ai_settings", gid, patch);
  return json({ ok: true, updated_at: saved.updated_at }, 200, headers);''',
    '''  const tier = await guildPlanTier(env, gid);
  const gate = aiTierOf(tier);
  const need = function (field, ok) {
    if (ok) return null;
    return json({ code: "tier", field: field, need: tier === "free" ? "plus" : "premium", tier: aiTierName(tier), error: "tier" }, 403, headers);
  };
  const on = function (v) {
    if (v === true) return true;
    if (typeof v === "string") return v.trim().length > 0;
    if (Array.isArray(v)) return v.length > 0;
    return false;
  };
  var deny = null;
  if ("system" in patch && on(patch.system)) deny = deny || need("system", gate.system);
  for (const k of ["persona_name", "persona_avatar", "persona_banner"]) {
    if (k in patch && on(patch[k])) deny = deny || need(k, gate.persona);
  }
  if ("embed" in patch && on(patch.embed)) deny = deny || need("embed", gate.embed);
  if ("embedRequestedBy" in patch && on(patch.embedRequestedBy)) deny = deny || need("embedRequestedBy", gate.embed);
  if ("model" in patch && on(patch.model)) deny = deny || need("model", gate.model === "any");
  if ("translate_channels" in patch && Array.isArray(patch.translate_channels) && patch.translate_channels.length && !gate.translate) deny = deny || need("translate_channels", gate.translate);
  if ("chat_channels" in patch && Array.isArray(patch.chat_channels) && patch.chat_channels.length > gate.channels) {
    deny = deny || json({ code: "tier", field: "chat_channels", limit: gate.channels, tier: aiTierName(tier), error: "tier" }, 403, headers);
  }
  if (deny) return deny;
  const saved = await settingsSave(env, "ai_settings", gid, patch);
  return json({ ok: true, updated_at: saved.updated_at, tier: tier, gate: gate }, 200, headers);''')

rep('  return json({ settings: merged(AI_DEFAULTS, r.stored), updated_at: r.updated_at }, 200, headers);',
    '''  const tier = await guildPlanTier(env, gid);
  const gate = aiTierOf(tier);
  return json({ settings: merged(AI_DEFAULTS, r.stored), updated_at: r.updated_at, tier: tier, tier_name: aiTierName(tier), gate: gate }, 200, headers);''')

rep('memory_key: chan, ticket: tb ? tb.summary : null,',
    'memory_key: chan, ticket: tb ? tb.summary : null, tier: tier, tier_name: aiTierName(tier),')

open(PATH, "w", encoding="utf-8").write(src)
print("edits:", n, "bytes:", len(src))
