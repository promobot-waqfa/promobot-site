#!/usr/bin/env python3
"""PromoBot: turn the assistant-plan queue into per-server plans.

Run from the repo root. Idempotent. Rewrites worker/src/worker.js:
  * adds guild_id / guild_name / guild_icon + guild_plan_state
  * buy requires guild_id and an admin/manage session for that guild
  * /api/plans/state?guild=<id> returns the guild plan; guild_support flag
  * new /api/plans/guilds (plans of the servers the user manages)
  * bot queue carries guild_id; done writes guild_plan_state
"""
import sys

BLOCK = r"""var planColsReady = false;
async function ensurePlanTables(env) {
  const ddl = [
    "CREATE TABLE IF NOT EXISTS plan_purchases (id INTEGER PRIMARY KEY AUTOINCREMENT, discord_id TEXT NOT NULL, tier TEXT NOT NULL, period TEXT NOT NULL, price INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'pending', error TEXT, charged INTEGER, until INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER)",
    "CREATE TABLE IF NOT EXISTS plan_state (discord_id TEXT PRIMARY KEY, tier TEXT, period TEXT, until INTEGER, updated_at INTEGER)",
    "CREATE TABLE IF NOT EXISTS guild_plan_state (guild_id TEXT PRIMARY KEY, tier TEXT, period TEXT, until INTEGER, updated_at INTEGER)",
  ];
  for (const q of ddl) { try { await env.DB.prepare(q).run(); } catch (_) {} }
  if (!planColsReady) {
    for (const q of ["ALTER TABLE plan_purchases ADD COLUMN guild_id TEXT", "ALTER TABLE plan_purchases ADD COLUMN guild_name TEXT", "ALTER TABLE plan_purchases ADD COLUMN guild_icon TEXT"]) { try { await env.DB.prepare(q).run(); } catch (_) {} }
    planColsReady = true;
  }
}
function planUpsert(tbl, key) {
  return "INSERT INTO " + tbl + " (" + key + ", tier, period, until, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(" + key + ") DO UPDATE SET tier = excluded.tier, period = excluded.period, until = excluded.until, updated_at = excluded.updated_at";
}
function planRowSql(gid, cols) {
  return "SELECT " + cols + " FROM plan_purchases WHERE discord_id = ?" + (gid ? " AND guild_id = ?" : "");
}
async function handlePlansBuy(request, env, headers) {
  const session = await getSession(request, env);
  if (!session) return json({ error: "no_session" }, 401, headers);
  let body = {};
  try { body = await request.json(); } catch (_) { body = {}; }
  const tier = String((body && body.tier) || "").trim().toLowerCase();
  const period = String((body && body.period) || "").trim().toLowerCase();
  const guildId = String((body && body.guild_id) || "").trim();
  if (tier !== "plus" && tier !== "premium") return json({ error: "bad_tier" }, 400, headers);
  if (period !== "monthly" && period !== "yearly") return json({ error: "bad_period" }, 400, headers);
  if (!/^\d{5,25}$/.test(guildId)) return json({ error: "no_guild" }, 400, headers);
  const uid = String(session.discord_id);
  const price = PLAN_PRICES[tier][period];
  try { await ensurePlanTables(env); } catch (_) {}
  let adm = { ok: false };
  try { adm = await guildAdminCheck(env, session, guildId); } catch (_) {}
  if (!adm || !adm.ok) return json({ error: "not_manager", guild_id: guildId }, 403, headers);
  let gi = { name: "", icon: "" };
  try {
    const gr = await fetch("https://discord.com/api/v10/guilds/" + guildId, { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } });
    if (gr.ok) { const g = await gr.json(); gi = { name: String(g.name || ""), icon: iconUrl(g.id, g.icon) }; }
  } catch (_) {}
  try {
    const pend = await env.DB.prepare(planRowSql(guildId, "id") + " AND status = 'pending' LIMIT 1").bind(uid, guildId).first();
    if (pend) return json({ queued: true, already: true, id: pend.id, tier: tier, period: period, price: price, guild_id: guildId, guild_name: gi.name, guild_icon: gi.icon }, 200, headers);
  } catch (_) {}
  let id = null;
  try {
    const r = await env.DB.prepare("INSERT INTO plan_purchases (discord_id, guild_id, guild_name, guild_icon, tier, period, price, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)")
      .bind(uid, guildId, gi.name, gi.icon, tier, period, price, Date.now()).run();
    id = r.meta ? r.meta.last_row_id : null;
  } catch (e) {
    console.log("[plans-buy] insert_failed " + (e && e.message ? String(e.message).slice(0, 120) : "error"));
    return json({ error: "server_error" }, 500, headers);
  }
  return json({ queued: true, id: id, tier: tier, period: period, price: price, guild_id: guildId, guild_name: gi.name, guild_icon: gi.icon }, 200, headers);
}
async function handlePlansState(request, env, headers) {
  const session = await getSession(request, env);
  if (!session) return json({ error: "no_session" }, 401, headers);
  const uid = String(session.discord_id);
  let gid = "";
  try {
    const u = new URL(request.url);
    gid = String(u.searchParams.get("guild") || u.searchParams.get("guild_id") || "").trim();
  } catch (_) {}
  if (!/^\d{5,25}$/.test(gid)) gid = "";
  try { await ensurePlanTables(env); } catch (_) {}
  const args = gid ? [uid, gid] : [uid];
  let pending = null, last = null, plan = null, guildPlan = null;
  try { pending = await env.DB.prepare(planRowSql(gid, "id, tier, period, price, created_at") + " AND status = 'pending' ORDER BY id DESC LIMIT 1").bind(...args).first(); } catch (_) {}
  try { last = await env.DB.prepare(planRowSql(gid, "id, tier, period, price, status, error, charged, until, guild_id, guild_name, updated_at") + " AND status <> 'pending' ORDER BY id DESC LIMIT 1").bind(...args).first(); } catch (_) {}
  try { plan = await env.DB.prepare("SELECT tier, period, until FROM plan_state WHERE discord_id = ?").bind(uid).first(); } catch (_) {}
  if (gid) { try { guildPlan = await env.DB.prepare("SELECT guild_id, tier, period, until FROM guild_plan_state WHERE guild_id = ?").bind(gid).first(); } catch (_) {} }
  const bal = await readBalance(env, uid);
  return json({ ok: true, pending: pending || null, last: last || null, balance: bal === null ? 0 : bal, plan: plan || null, guild_id: gid || null, guild_plan: guildPlan || null, guild_support: true }, 200, headers);
}
async function handlePlansGuilds(request, env, headers) {
  const session = await getSession(request, env);
  if (!session) return json({ error: "no_session" }, 401, headers);
  try { await ensurePlanTables(env); } catch (_) {}
  let ids = [];
  try {
    const token = await userAccessToken(session, env);
    if (token) {
      const res = await fetch("https://discord.com/api/v10/users/@me/guilds?limit=200", { headers: { authorization: "Bearer " + token } });
      if (res.ok) {
        const list = await res.json();
        ids = (Array.isArray(list) ? list : []).filter((g) => { const p = BigInt(g.permissions || 0); return !!g.owner || (p & ADMIN_BIT) === ADMIN_BIT || (p & MANAGE_GUILD_BIT) === MANAGE_GUILD_BIT; }).map((g) => String(g.id));
      }
    }
  } catch (_) {}
  const plans = {};
  for (let i = 0; i < ids.length; i += 90) {
    const chunk = ids.slice(i, i + 90);
    try {
      const r = await env.DB.prepare("SELECT guild_id, tier, period, until FROM guild_plan_state WHERE guild_id IN (" + chunk.map(() => "?").join(",") + ")").bind(...chunk).all();
      for (const row of (r.results || [])) plans[String(row.guild_id)] = { tier: row.tier, period: row.period, until: row.until };
    } catch (_) {}
  }
  return json({ ok: true, plans: plans }, 200, headers);
}
async function handleBotPlansPending(request, env) {
  const key = env.BACKEND_KEY || "";
  if (!key || request.headers.get("x-promobot-key") !== key) return json({ error: "forbidden" }, 403);
  try { await ensurePlanTables(env); } catch (_) {}
  let rows = [];
  try {
    const r = await env.DB.prepare("SELECT id, discord_id, guild_id, guild_name, guild_icon, tier, period, price FROM plan_purchases WHERE status = 'pending' ORDER BY created_at LIMIT 10").all();
    rows = r.results || [];
  } catch (_) { rows = []; }
  return json({ rows: rows, purchases: rows, pending: rows });
}
async function handleBotPlansDone(request, env) {
  const key = env.BACKEND_KEY || "";
  if (!key || request.headers.get("x-promobot-key") !== key) return json({ error: "forbidden" }, 403);
  let body = {};
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400); }
  const id = Number(body && body.id);
  if (!Number.isFinite(id)) return json({ error: "bad_input" }, 400);
  let row = null;
  try { row = await env.DB.prepare("SELECT discord_id, guild_id, tier, period FROM plan_purchases WHERE id = ?").bind(id).first(); } catch (_) {}
  if (!row) return json({ error: "not_found" }, 404);
  const uid = String(row.discord_id);
  const rowGuild = String(row.guild_id || "");
  const ok = !!body.ok;
  const err = ok ? null : String(body.error || "server_error").slice(0, 40);
  const charged = Number.isFinite(Number(body.charged)) ? Math.trunc(Number(body.charged)) : null;
  const until = Number.isFinite(Number(body.until)) ? Math.trunc(Number(body.until)) : null;
  const bal = Number.isFinite(Number(body.balance)) ? Math.trunc(Number(body.balance)) : null;
  try {
    await env.DB.prepare("UPDATE plan_purchases SET status = ?, error = ?, charged = ?, until = ?, updated_at = ? WHERE id = ?")
      .bind(ok ? "done" : "failed", err, charged, until, Date.now(), id).run();
  } catch (e) {
    return json({ error: "update_failed" }, 500);
  }
  if (ok) {
    if (bal !== null) {
      try { await env.DB.prepare("INSERT INTO balances (discord_id, diamonds) VALUES (?, ?) ON CONFLICT(discord_id) DO UPDATE SET diamonds = ?").bind(uid, bal, bal).run(); } catch (_) {}
    }
    if (until !== null && rowGuild) {
      try { await env.DB.prepare(planUpsert("guild_plan_state", "guild_id")).bind(rowGuild, row.tier, row.period, until, Date.now()).run(); } catch (_) {}
    } else if (until !== null) {
      try { await env.DB.prepare(planUpsert("plan_state", "discord_id")).bind(uid, row.tier, row.period, until, Date.now()).run(); } catch (_) {}
    }
  }
  return json({ ok: true });
}"""

ROUTE = '    if (p === "/api/plans/state") return handlePlansState(request, env, headers);'
NEWROUTE = '    if (p === "/api/plans/guilds") return handlePlansGuilds(request, env, headers);'
PATH = "worker/src/worker.js"


def main():
    lines = open(PATH, encoding="utf-8").read().split("\n")
    if any(l.startswith("var planColsReady") for l in lines):
        print("already patched")
        return 0
    start = [i for i, l in enumerate(lines) if l.startswith("async function ensurePlanTables(env)")][0]
    end = [i for i, l in enumerate(lines) if l.startswith("async function handlePremiumBuy")][0]
    out = lines[:start] + BLOCK.rstrip("\n").split("\n") + [""] + lines[end:]
    text = "\n".join(out)
    if "/api/plans/guilds" not in text:
        if ROUTE not in text:
            print("route anchor missing", file=sys.stderr)
            return 2
        text = text.replace(ROUTE, ROUTE + "\n" + NEWROUTE)
    open(PATH, "w", encoding="utf-8").write(text)
    print("patched bytes", len(text.encode()))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
