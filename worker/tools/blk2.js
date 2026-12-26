
async function aiAuth(request, env, headers) {
  const key = env.BACKEND_KEY || "";
  if (key && request.headers.get("x-promobot-key") === key) return { ok: true, via: "bot", actor: "" };
  const gate = await requireSession(request, env, headers);
  if (gate.err) return { err: gate.err };
  return { ok: true, via: "session", actor: String((gate.session && gate.session.discord_id) || ""), session: gate.session };
}

function aiBody(request) { return request.json().catch(function () { return null; }); }
function aiGid(v) { const s = String(v || ""); return /^\d{5,25}$/.test(s) ? s : ""; }

async function aiLimits(env, gid, uid, st, premium) {
  const day = aiDay();
  let uu = null;
  try { uu = await env.DB.prepare("SELECT calls, last_at FROM ai_user_usage WHERE guild_id = ? AND discord_id = ? AND day = ?").bind(gid, uid, day).first(); } catch (_) {}
  const cd = Math.max(0, Number(st.cooldown_sec) || 0) * 1000;
  const last = Number(uu && uu.last_at) || 0;
  if (cd && last && Date.now() - last < cd) return { status: 429, body: { code: "cooldown", retry_after: Math.ceil((cd - (Date.now() - last)) / 1000) } };
  const cap = Number(st.user_cap) || 0;
  if (cap && uu && Number(uu.calls) >= cap) return { status: 429, body: { code: "user_cap", retry_after: 0 } };
  const gcap = premium ? (Number(st.guild_cap_premium) || 0) : (Number(st.guild_cap_free) || 0);
  let gc = 0;
  try { const r = await env.DB.prepare("SELECT COALESCE(SUM(calls),0) AS n FROM ai_usage WHERE guild_id = ? AND day = ?").bind(gid, day).first(); gc = Number(r && r.n) || 0; } catch (_) {}
  if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", upgrade: !premium } };
  let tot = 0;
  try { const r = await env.DB.prepare("SELECT COALESCE(SUM(neurons),0) AS n FROM ai_usage WHERE day = ?").bind(day).first(); tot = Number(r && r.n) || 0; } catch (_) {}
  if (tot >= (Number(st.global_neurons) || 9000)) return { status: 503, body: { code: "budget" } };
  return null;
}

async function aiRecord(env, gid, uid, modelId, inT, outT, neurons) {
  const day = aiDay();
  try {
    await env.DB.prepare("INSERT INTO ai_usage (guild_id, day, model, calls, in_tokens, out_tokens, neurons) VALUES (?, ?, ?, 1, ?, ?, ?) ON CONFLICT(guild_id, day, model) DO UPDATE SET calls = calls + 1, in_tokens = in_tokens + excluded.in_tokens, out_tokens = out_tokens + excluded.out_tokens, neurons = neurons + excluded.neurons")
      .bind(gid, day, String(modelId), Number(inT) || 0, Number(outT) || 0, Number(neurons) || 0).run();
  } catch (_) {}
  if (!uid) return;
  try {
    await env.DB.prepare("INSERT INTO ai_user_usage (guild_id, discord_id, day, calls, last_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(guild_id, discord_id, day) DO UPDATE SET calls = calls + 1, last_at = excluded.last_at")
      .bind(gid, String(uid), day, Date.now()).run();
  } catch (_) {}
}

async function handleAiSettings(request, env, headers) {
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  await ensureAiTables(env);
  const gid = aiGid(new URL(request.url).searchParams.get("guild_id"));
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  const r = await aiSettingsLoad(env, "ai_settings", gid);
  return json({ settings: merged(AI_DEFAULTS, r.stored), updated_at: r.updated_at }, 200, headers);
}

async function handleAiSave(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  if (a.via === "session") {
    const ok = await canManageGuildDiag(env, a.session, gid);
    if (!ok.ok) return json({ error: "forbidden", why: ok.diag }, 403, headers);
  }
  const patch = body.patch && typeof body.patch === "object" ? body.patch : null;
  if (!patch) return json({ error: "bad_patch" }, 400, headers);
  await ensureAiTables(env);
  const saved = await settingsSave(env, "ai_settings", gid, patch);
  return json({ ok: true, updated_at: saved.updated_at }, 200, headers);
}

async function handleAiModels(request, env, headers) {
  await ensureAiTables(env);
  const cat = await aiCatalog(env);
  return json({ models: cat.map(function (m) { return { id: m.id, label: m.label, provider: m.provider, kind: m.kind, premium: !!m.premium, fallback: !!m.fallback }; }) }, 200, headers);
}

async function handleAiChat(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  const uid = String(body.discord_id || a.actor || "").slice(0, 32);
  if (!uid) return json({ error: "bad_user" }, 400, headers);
  await ensureAiTables(env);
  const cfg = await aiSettingsLoad(env, "ai_settings", gid);
  const st = merged(AI_DEFAULTS, cfg.stored);
  const premium = (await guildPlanTier(env, gid)) !== "free";
  const lim = await aiLimits(env, gid, uid, st, premium);
  if (lim) return json(lim.body, lim.status, headers);
  const cat = await aiCatalog(env);
  const model = aiPickModel(cat, st.model);
  if (!model) return json({ code: "no_model", error: "no_model" }, 503, headers);
  if (model.premium && !premium) return json({ code: "premium_only", error: "premium_only" }, 403, headers);
  const msgs = [];
  if (st.system) msgs.push({ role: "system", content: String(st.system).slice(0, 4000) });
  const chan = String(body.channel_id || "").slice(0, 32);
  if (chan) {
    try {
      const r = await env.DB.prepare("SELECT role, body FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? ORDER BY seq DESC LIMIT 12").bind(gid, chan, uid).all();
      const prev = (r.results || []).reverse();
      for (const p of prev) msgs.push({ role: p.role === "assistant" ? "assistant" : "user", content: String(p.body || "").slice(0, 4000) });
    } catch (_) {}
  }
  const incoming = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
  for (const m of incoming) msgs.push({ role: m && m.role === "assistant" ? "assistant" : "user", content: String((m && m.content) || "").slice(0, 4000) });
  if (!incoming.length) return json({ error: "no_messages" }, 400, headers);
  let out;
  try { out = await aiChatCall(env, model, msgs, body.max_tokens); }
  catch (e) { return json({ code: "provider_failed", error: String(e.message || e).slice(0, 60) }, 502, headers); }
  await aiRecord(env, gid, uid, out.model, out.in_tokens, out.out_tokens, out.neurons);
  if (chan) {
    try {
      const last = await env.DB.prepare("SELECT COALESCE(MAX(seq),0) AS s FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ?").bind(gid, chan, uid).first();
      let seq = Number(last && last.s) || 0;
      const now = Date.now();
      const q = String(incoming[incoming.length - 1].content || "").slice(0, 4000);
      await env.DB.prepare("INSERT INTO ai_context (guild_id, channel_id, discord_id, seq, role, body, created_at) VALUES (?, ?, ?, ?, 'user', ?, ?)").bind(gid, chan, uid, seq + 1, q, now).run();
      await env.DB.prepare("INSERT INTO ai_context (guild_id, channel_id, discord_id, seq, role, body, created_at) VALUES (?, ?, ?, ?, 'assistant', ?, ?)").bind(gid, chan, uid, seq + 2, String(out.text).slice(0, 4000), now).run();
      await env.DB.prepare("DELETE FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ? AND seq < ?").bind(gid, chan, uid, seq - 22).run();
    } catch (_) {}
  }
  const cap = Number(st.user_cap) || 0;
  let used = 0;
  try { const r = await env.DB.prepare("SELECT calls FROM ai_user_usage WHERE guild_id = ? AND discord_id = ? AND day = ?").bind(gid, uid, aiDay()).first(); used = Number(r && r.calls) || 0; } catch (_) {}
  return json({ reply: out.text, model: out.model, provider: out.provider, usage: { in_tokens: out.in_tokens, out_tokens: out.out_tokens, neurons: out.neurons }, remaining: cap ? Math.max(0, cap - used) : null }, 200, headers);
}

async function handleAiTranslate(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  const text = String(body.text || "").slice(0, 4000);
  const target = String(body.target || "ar").slice(0, 12);
  if (!gid || !text) return json({ error: "bad_params" }, 400, headers);
  await ensureAiTables(env);
  const cfg = await aiSettingsLoad(env, "ai_settings", gid);
  const st = merged(AI_DEFAULTS, cfg.stored);
  const uid = String(body.discord_id || a.actor || "site").slice(0, 32);
  const premium = (await guildPlanTier(env, gid)) !== "free";
  const lim = await aiLimits(env, gid, uid, st, premium);
  if (lim) return json(lim.body, lim.status, headers);
  const cat = await aiCatalog(env);
  const model = aiPickModel(cat, st.model);
  if (!model) return json({ code: "no_model", error: "no_model" }, 503, headers);
  let out;
  try {
    out = await aiChatCall(env, model, [
      { role: "system", content: "Translate the user text into " + target + ". Reply with the translation only, no notes." },
      { role: "user", content: text },
    ], 900);
  } catch (e) { return json({ code: "provider_failed", error: String(e.message || e).slice(0, 60) }, 502, headers); }
  await aiRecord(env, gid, uid, out.model, out.in_tokens, out.out_tokens, out.neurons);
  return json({ text: out.text, model: out.model, target: target }, 200, headers);
}

async function handleAiClear(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  await ensureAiTables(env);
  let n = 0;
  try {
    const r = await env.DB.prepare("DELETE FROM ai_context WHERE guild_id = ? AND channel_id = ? AND discord_id = ?")
      .bind(gid, String(body.channel_id || ""), String(body.discord_id || a.actor || "")).run();
    n = Number(r.meta && r.meta.changes) || 0;
  } catch (_) {}
  return json({ ok: true, cleared: n }, 200, headers);
}

async function handleAiCheckSite(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  const raw = String(body.url || "").trim().slice(0, 300);
  if (!gid || !/^https?:\/\//i.test(raw)) return json({ error: "bad_url" }, 400, headers);
  let host = "";
  try { host = new URL(raw).hostname.toLowerCase(); } catch (_) { return json({ error: "bad_url" }, 400, headers); }
  if (/^(localhost|127\.|10\.|192\.168\.|169\.254\.|0\.|\[?::1)/.test(host) || /\.(local|internal)$/.test(host)) return json({ error: "bad_host" }, 400, headers);
  await ensureAiTables(env);
  const cfg = await aiSettingsLoad(env, "ai_settings", gid);
  const st = merged(AI_DEFAULTS, cfg.stored);
  const uid = String(body.discord_id || a.actor || "site").slice(0, 32);
  const premium = (await guildPlanTier(env, gid)) !== "free";
  const lim = await aiLimits(env, gid, uid, st, premium);
  if (lim) return json(lim.body, lim.status, headers);
  let page = "";
  try {
    const r = await fetch(raw, { headers: { "user-agent": "PromoBot-CheckSite/1.0" } });
    if (!r.ok) return json({ error: "fetch_failed", status: r.status }, 502, headers);
    const html = (await r.text()).slice(0, 120000);
    page = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 6000);
  } catch (e) { return json({ error: "fetch_failed" }, 502, headers); }
  const cat = await aiCatalog(env);
  const model = aiPickModel(cat, st.model);
  if (!model) return json({ code: "no_model", error: "no_model" }, 503, headers);
  let out;
  try {
    out = await aiChatCall(env, model, [
      { role: "system", content: "You audit websites for a Discord bot product. Reply with JSON only: {\"verdict\":\"ok|warn|bad\",\"findings\":[{\"level\":\"info|warn|bad\",\"text\":\"...\"}]}. Max 6 findings, each under 140 chars, in the language of the page." },
      { role: "user", content: "URL: " + raw + "\n\nTEXT:\n" + page },
    ], 700);
  } catch (e) { return json({ code: "provider_failed", error: String(e.message || e).slice(0, 60) }, 502, headers); }
  await aiRecord(env, gid, uid, out.model, out.in_tokens, out.out_tokens, out.neurons);
  let parsed = null;
  try { parsed = JSON.parse(String(out.text).replace(/^[^{]*/, "").replace(/[^}]*$/, "")); } catch (_) {}
  return json({
    verdict: parsed && parsed.verdict ? String(parsed.verdict).slice(0, 8) : "warn",
    findings: parsed && Array.isArray(parsed.findings) ? parsed.findings.slice(0, 6).map(function (f) { return { level: String((f && f.level) || "info").slice(0, 6), text: String((f && f.text) || "").slice(0, 200) }; }) : [],
    model: out.model,
  }, 200, headers);
}

async function handleAiImage(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  const prompt = String(body.prompt || "").slice(0, 900);
  const uid = String(body.discord_id || a.actor || "").slice(0, 32);
  if (!gid || !prompt || !uid) return json({ error: "bad_params" }, 400, headers);
  await ensureAiTables(env);
  const premium = (await guildPlanTier(env, gid)) !== "free";
  if (!premium) return json({ code: "premium_only", error: "premium_only" }, 403, headers);
  const cfg = await aiSettingsLoad(env, "ai_settings", gid);
  const st = merged(AI_DEFAULTS, cfg.stored);
  const cost = Math.max(0, Number(st.image_cost) || 0);
  if (cost) {
    let ok = false;
    try {
      const r = await env.DB.prepare("UPDATE balances SET diamonds = diamonds - ? WHERE discord_id = ? AND diamonds >= ?").bind(cost, uid, cost).run();
      ok = (Number(r.meta && r.meta.changes) || 0) > 0;
    } catch (_) {}
    if (!ok) return json({ code: "poor", error: "poor", need: cost }, 402, headers);
  }
  const cat = await aiCatalog(env);
  const model = cat.filter(function (m) { return m.kind === "image"; })[0];
  if (!model) return json({ code: "no_model", error: "no_model" }, 503, headers);
  let out;
  try { out = await env.AI.run(model.model, { prompt: prompt }); }
  catch (e) {
    if (cost) { try { await env.DB.prepare("UPDATE balances SET diamonds = diamonds + ? WHERE discord_id = ?").bind(cost, uid).run(); } catch (_) {} }
    return json({ code: "provider_failed", error: String(e.message || e).slice(0, 60) }, 502, headers);
  }
  let b64 = "";
  try {
    if (out && out.image) b64 = String(out.image);
    else {
      const buf = await new Response(out).arrayBuffer();
      const bytes = new Uint8Array(buf);
      let s = "";
      for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
      b64 = btoa(s);
    }
  } catch (_) {}
  await aiRecord(env, gid, uid, model.id, 0, 0, 0);
  return json({ image: b64, model: model.id, cost: cost }, 200, headers);
}

async function handleAiTts(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  const text = String(body.text || "").slice(0, 1200);
  const uid = String(body.discord_id || a.actor || "site").slice(0, 32);
  if (!gid || !text) return json({ error: "bad_params" }, 400, headers);
  await ensureAiTables(env);
  if ((await guildPlanTier(env, gid)) === "free") return json({ code: "premium_only", error: "premium_only" }, 403, headers);
  const cat = await aiCatalog(env);
  const model = cat.filter(function (m) { return m.kind === "tts"; })[0];
  if (!model) return json({ code: "no_model", error: "no_model" }, 503, headers);
  let out;
  try { out = await env.AI.run(model.model, { prompt: text, lang: String(body.lang || "ar") }); }
  catch (e) { return json({ code: "provider_failed", error: String(e.message || e).slice(0, 60) }, 502, headers); }
  let b64 = "";
  try {
    if (out && out.audio) b64 = String(out.audio);
    else {
      const buf = await new Response(out).arrayBuffer();
      const bytes = new Uint8Array(buf);
      let s = "";
      for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
      b64 = btoa(s);
    }
  } catch (_) {}
  await aiRecord(env, gid, uid, model.id, 0, 0, 0);
  return json({ audio: b64, model: model.id }, 200, headers);
}
