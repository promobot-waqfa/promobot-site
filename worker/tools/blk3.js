
async function handleStreakSettings(request, env, headers) {
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  await ensureAiTables(env);
  const gid = aiGid(new URL(request.url).searchParams.get("guild_id"));
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  const r = await aiSettingsLoad(env, "streak_settings", gid);
  return json({ settings: merged(STREAK_DEFAULTS, r.stored), updated_at: r.updated_at }, 200, headers);
}

async function handleStreakSave(request, env, headers) {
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
  const saved = await settingsSave(env, "streak_settings", gid, patch);
  return json({ ok: true, updated_at: saved.updated_at }, 200, headers);
}

async function handleStreakTouch(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  const uid = String(body.discord_id || "").slice(0, 32);
  const kind = String(body.kind || "message").slice(0, 24);
  if (!gid || !uid) return json({ error: "bad_params" }, 400, headers);
  await ensureAiTables(env);
  const day = aiDay(body.now);
  let st = null;
  try { st = await env.DB.prepare("SELECT current, longest, last_day, shields FROM streak_state WHERE guild_id = ? AND discord_id = ?").bind(gid, uid).first(); } catch (_) {}
  let current = Number(st && st.current) || 0;
  let longest = Number(st && st.longest) || 0;
  const lastDay = Number(st && st.last_day) || 0;
  let shields = Number(st && st.shields) || 0;
  if (lastDay === day) {
    return json({ current: current, longest: longest, shields: shields, milestone: null, counted: false }, 200, headers);
  }
  let next;
  let usedShield = false;
  if (lastDay && lastDay === day - 1) next = current + 1;
  else if (lastDay && lastDay < day - 1 && shields > 0) { shields -= 1; usedShield = true; next = current + 1; }
  else next = 1;
  if (next > longest) longest = next;
  const at = Number(body.now) || Date.now();
  try {
    await env.DB.prepare("INSERT OR IGNORE INTO streak_day (guild_id, discord_id, day, kind, at) VALUES (?, ?, ?, ?, ?)").bind(gid, uid, day, kind, at).run();
  } catch (_) {}
  try {
    await env.DB.prepare("INSERT INTO streak_state (guild_id, discord_id, current, longest, last_day, shields, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(guild_id, discord_id) DO UPDATE SET current = excluded.current, longest = excluded.longest, last_day = excluded.last_day, shields = excluded.shields, updated_at = excluded.updated_at")
      .bind(gid, uid, next, longest, day, shields, at).run();
  } catch (_) {}
  const cfg = await aiSettingsLoad(env, "streak_settings", gid);
  const set = merged(STREAK_DEFAULTS, cfg.stored);
  let milestone = null;
  const ms = Array.isArray(set.milestones) ? set.milestones : [];
  for (const m of ms) {
    if (Number(m && m.days) === next) { milestone = { days: next, role: String((m && m.role) || "") }; break; }
  }
  if (milestone) {
    try {
      await env.DB.prepare("INSERT INTO streak_events (guild_id, discord_id, kind, meta, created_at) VALUES (?, ?, 'milestone', ?, ?)")
        .bind(gid, uid, JSON.stringify(milestone), at).run();
    } catch (_) {}
  }
  if (usedShield) {
    try { await env.DB.prepare("INSERT INTO streak_events (guild_id, discord_id, kind, meta, created_at) VALUES (?, ?, 'shield_used', NULL, ?)").bind(gid, uid, at).run(); } catch (_) {}
  }
  return json({ current: next, longest: longest, shields: shields, milestone: milestone, counted: true, shield_used: usedShield }, 200, headers);
}

async function handleStreakShieldBuy(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const body = await aiBody(request);
  if (!body) return json({ error: "bad_json" }, 400, headers);
  const gid = aiGid(body.guild_id);
  const uid = String(body.discord_id || "").slice(0, 32);
  if (!gid || !uid) return json({ error: "bad_params" }, 400, headers);
  await ensureAiTables(env);
  const cfg = await aiSettingsLoad(env, "streak_settings", gid);
  const set = merged(STREAK_DEFAULTS, cfg.stored);
  const price = Math.max(0, Number(set.shield_price) || 0);
  let paid = false;
  if (price) {
    try {
      const r = await env.DB.prepare("UPDATE balances SET diamonds = diamonds - ? WHERE discord_id = ? AND diamonds >= ?").bind(price, uid, price).run();
      paid = (Number(r.meta && r.meta.changes) || 0) > 0;
    } catch (_) {}
    if (!paid) return json({ code: "poor", error: "poor", need: price }, 402, headers);
  }
  let shields = 0;
  try {
    await env.DB.prepare("INSERT INTO streak_state (guild_id, discord_id, current, longest, last_day, shields, updated_at) VALUES (?, ?, 0, 0, 0, 1, ?) ON CONFLICT(guild_id, discord_id) DO UPDATE SET shields = shields + 1, updated_at = excluded.updated_at").bind(gid, uid, Math.floor(Date.now() / 1000)).run();
    const r = await env.DB.prepare("SELECT shields FROM streak_state WHERE guild_id = ? AND discord_id = ?").bind(gid, uid).first();
    shields = Number(r && r.shields) || 0;
  } catch (_) {}
  try { await env.DB.prepare("INSERT INTO streak_events (guild_id, discord_id, kind, meta, created_at) VALUES (?, ?, 'shield_bought', ?, ?)").bind(gid, uid, JSON.stringify({ price: price }), Math.floor(Date.now() / 1000)).run(); } catch (_) {}
  return json({ ok: true, shields: shields, paid: price }, 200, headers);
}

async function handleStreakOverview(request, env, headers) {
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  await ensureAiTables(env);
  const u = new URL(request.url);
  const gid = aiGid(u.searchParams.get("guild_id"));
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  const days = Math.min(Math.max(Number(u.searchParams.get("days")) || 30, 1), 90);
  const today = aiDay();
  const from = today - days + 1;
  let board = [], chart = [];
  try {
    const r = await env.DB.prepare("SELECT discord_id, current, longest, shields, last_day FROM streak_state WHERE guild_id = ? ORDER BY current DESC, longest DESC LIMIT 25").bind(gid).all();
    board = (r.results || []).map(function (x) { return { discord_id: String(x.discord_id), current: Number(x.current) || 0, longest: Number(x.longest) || 0, shields: Number(x.shields) || 0, today: Number(x.last_day) === today }; });
  } catch (_) {}
  try {
    const r = await env.DB.prepare("SELECT day, COUNT(*) AS n FROM streak_day WHERE guild_id = ? AND day >= ? GROUP BY day ORDER BY day").bind(gid, from).all();
    const map = {};
    for (const x of (r.results || [])) map[String(x.day)] = Number(x.n) || 0;
    for (let d = from; d <= today; d++) chart.push({ day: d, count: map[String(d)] || 0 });
  } catch (_) {}
  return json({ guild_id: gid, days: days, leaderboard: board, chart: chart }, 200, headers);
}

async function handleStreakRemaining(request, env, headers) {
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  await ensureAiTables(env);
  const gid = aiGid(new URL(request.url).searchParams.get("guild_id"));
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  const today = aiDay();
  let rows = [];
  try {
    const r = await env.DB.prepare("SELECT s.discord_id, s.current, s.last_day FROM streak_state s WHERE s.guild_id = ? AND NOT EXISTS (SELECT 1 FROM streak_day d WHERE d.guild_id = s.guild_id AND d.discord_id = s.discord_id AND d.day = ?) ORDER BY s.current DESC LIMIT 200").bind(gid, today).all();
    rows = (r.results || []).map(function (x) { return { discord_id: String(x.discord_id), current: Number(x.current) || 0, last_day: Number(x.last_day) || 0 }; });
  } catch (_) {}
  return json({ guild_id: gid, day: today, remaining: rows }, 200, headers);
}
