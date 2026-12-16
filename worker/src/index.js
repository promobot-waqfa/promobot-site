// PromoBot - one Cloudflare Worker serving three things:
//   1. POST /discord          Discord Interactions Endpoint (slash command, Ed25519 verified)
//   2. GET  /auth(+callback)  "Login with Discord" OAuth2 for the site
//   3. GET  /api/me           JSON the site reads: name, avatar, coin balance
// The coin balance lives in D1 and is the only copy, shared by bot and site.

const COINS_PER_CLAIM = 10;
const COOLDOWN_SECONDS = 24 * 60 * 60;
const SESSION_SECONDS = 30 * 24 * 60 * 60;

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

// SITE_URL is the page the browser returns to (it may include a path, like a
// GitHub Pages project site). CORS needs its origin, which never has a path.
function siteUrl(env) {
  return String(env.SITE_URL || "").split(",")[0].trim().replace(/\/+$/, "");
}

function siteOrigin(env) {
  try {
    return new URL(siteUrl(env)).origin;
  } catch (_) {
    return "";
  }
}

// The bot runs on Wispbyte and cannot be reached from a Worker on a non-standard
// port, so the bot pushes its credits map here and we answer from D1.
async function readBalance(env, discordId) {
  const row = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(discordId).first();
  return row ? row.diamonds : null;
}

async function handleSync(request, env) {
  const key = env.BACKEND_KEY || "";
  if (!key || request.headers.get("x-promobot-key") !== key) return json({ error: "forbidden" }, 403);
  let body;
  try {
    body = await request.json();
  } catch (_) {
    return json({ error: "bad_json" }, 400);
  }
  const credits = (body && body.credits) || {};
  const rows = Object.entries(credits)
    .filter(([id, v]) => /^\d{5,25}$/.test(id) && Number.isFinite(Number(v)))
    .map(([id, v]) => [id, Math.trunc(Number(v))]);
  const statements = [env.DB.prepare("DELETE FROM balances")];
  for (let i = 0; i < rows.length; i += 50) {
    const chunk = rows.slice(i, i + 50);
    const placeholders = chunk.map(() => "(?,?)").join(",");
    const flat = chunk.flat();
    statements.push(env.DB.prepare(`INSERT INTO balances (discord_id, diamonds) VALUES ${placeholders}`).bind(...flat));
  }
  await env.DB.batch(statements);
  if (body && body.stats) {
    await env.DB.prepare("INSERT INTO stats (id, body) VALUES ('bot', ?) ON CONFLICT(id) DO UPDATE SET body = ?")
      .bind(JSON.stringify(body.stats), JSON.stringify(body.stats))
      .run();
  }
  return json({ ok: true, synced: rows.length });
}

function corsHeaders(request, env) {
  const allow = siteOrigin(env) || "*";
  return {
    "access-control-allow-origin": allow,
    "access-control-allow-headers": "authorization,content-type",
    "access-control-allow-methods": "GET,POST,OPTIONS",
    "access-control-max-age": "86400",
    vary: "Origin",
  };
}

const hexToBytes = (hex) => {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
  return out;
};

const randHex = (bytes) => {
  const b = new Uint8Array(bytes);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
};

// The application's public key and client id come from Discord itself, so the
// only secrets this Worker needs are the bot token and the client secret.
let appCache = { at: 0, data: null };
async function getApp(env) {
  if (appCache.data && Date.now() - appCache.at < 5 * 60 * 1000) return appCache.data;
  const res = await fetch("https://discord.com/api/v10/applications/@me", {
    headers: { authorization: `Bot ${env.DISCORD_BOT_TOKEN}` },
  });
  if (!res.ok) throw new Error(`applications/@me failed: ${res.status}`);
  const data = await res.json();
  appCache = { at: Date.now(), data };
  return data;
}

async function verifySignature(publicKeyHex, signatureHex, message) {
  const key = await crypto.subtle.importKey("raw", hexToBytes(publicKeyHex), { name: "Ed25519" }, false, ["verify"]);
  return crypto.subtle.verify({ name: "Ed25519" }, key, hexToBytes(signatureHex), new TextEncoder().encode(message));
}

async function handleInteraction(request, env) {
  const body = await request.text();
  const signature = request.headers.get("X-Signature-Ed25519");
  const timestamp = request.headers.get("X-Signature-Timestamp");
  if (!signature || !timestamp) return new Response("missing signature", { status: 401 });

  let app;
  try {
    app = await getApp(env);
  } catch (err) {
    return new Response(`app lookup failed: ${err.message}`, { status: 503 });
  }
  if (!(await verifySignature(app.verify_key, signature, timestamp + body))) {
    return new Response("invalid request signature", { status: 401 });
  }

  const interaction = JSON.parse(body);
  if (interaction.type === 1) return json({ type: 1 }); // PING
  if (interaction.type === 2) return handleCommand(env, interaction);
  return json({ type: 4, data: { content: "Unsupported interaction.", flags: 64 } });
}

async function handleCommand(env, interaction) {
  const user = (interaction.member && interaction.member.user) || interaction.user;
  if (!user || !user.id) return json({ type: 4, data: { content: "Could not read your Discord user.", flags: 64 } });
  if (interaction.data.name !== "claim") {
    return json({ type: 4, data: { content: "Unknown command.", flags: 64 } });
  }

  const now = Math.floor(Date.now() / 1000);
  const row = await env.DB.prepare("SELECT coins, last_claim FROM users WHERE discord_id = ?").bind(user.id).first();
  const coins = row ? row.coins : 0;
  const lastClaim = row ? row.last_claim : 0;
  const elapsed = now - lastClaim;

  if (elapsed < COOLDOWN_SECONDS) {
    // Owner's call: the reply is one line with the balance, nothing about the wait.
    return json({
      type: 4,
      data: { content: `\u0635\u0627\u0631 \u0645\u0639\u0643 ${coins} \u0639\u0645\u0644\u0629`, flags: 64 },
    });
  }

  const updated = coins + COINS_PER_CLAIM;
  await env.DB.prepare(
    `INSERT INTO users (discord_id, username, coins, last_claim) VALUES (?, ?, ?, ?)
     ON CONFLICT(discord_id) DO UPDATE SET coins = ?, last_claim = ?, username = ?`
  )
    .bind(user.id, user.username || null, updated, now, updated, now, user.username || null)
    .run();

  return json({
    type: 4,
    data: { content: `\u0635\u0627\u0631 \u0645\u0639\u0643 ${updated} \u0639\u0645\u0644\u0629` },
  });
}

function callbackUrl(request) {
  return new URL(request.url).origin + "/auth/callback";
}

async function handleAuthStart(request, env) {
  let app;
  try {
    app = await getApp(env);
  } catch (err) {
    return new Response(`app lookup failed: ${err.message}`, { status: 503 });
  }
  const state = randHex(16);
  await env.DB.prepare("INSERT INTO oauth_states (state, created_at) VALUES (?, ?)").bind(state, Date.now()).run();
  const url = new URL("https://discord.com/oauth2/authorize");
  url.searchParams.set("client_id", env.CLIENT_ID || app.id);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "identify");
  url.searchParams.set("redirect_uri", callbackUrl(request));
  url.searchParams.set("state", state);
  return Response.redirect(url.toString(), 302);
}

async function handleAuthCallback(request, env) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const site = siteUrl(env);
  const fail = (reason) => Response.redirect(`${site}/#error=${encodeURIComponent(reason)}`, 302);

  if (url.searchParams.get("error")) return fail("discord_denied");
  if (!code || !state) return fail("missing_code");

  const known = await env.DB.prepare("SELECT state FROM oauth_states WHERE state = ?").bind(state).first();
  if (!known) return fail("bad_state");
  await env.DB.prepare("DELETE FROM oauth_states WHERE state = ?").bind(state).run();

  const app = await getApp(env);
  const tokenRes = await fetch("https://discord.com/api/v10/oauth2/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env.CLIENT_ID || app.id,
      client_secret: env.DISCORD_CLIENT_SECRET,
      grant_type: "authorization_code",
      code,
      redirect_uri: callbackUrl(request),
    }),
  });
  if (!tokenRes.ok) return fail("token_exchange_failed");
  const token = await tokenRes.json();

  const userRes = await fetch("https://discord.com/api/v10/users/@me", {
    headers: { authorization: `Bearer ${token.access_token}` },
  });
  if (!userRes.ok) return fail("user_fetch_failed");
  const discordUser = await userRes.json();

  const sessionToken = randHex(32);
  const nowSec = Math.floor(Date.now() / 1000);
  await env.DB.prepare("INSERT INTO sessions (token, discord_id, created_at, expires_at) VALUES (?, ?, ?, ?)")
    .bind(sessionToken, discordUser.id, nowSec, nowSec + SESSION_SECONDS)
    .run();

  return Response.redirect(`${site}/#t=${sessionToken}`, 302);
}

async function sessionUser(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  const session = await env.DB.prepare("SELECT discord_id, expires_at FROM sessions WHERE token = ?").bind(token).first();
  if (!session || session.expires_at < nowSec) return null;
  return session.discord_id;
}

// The site asks for the daily reward here; the bot applies it (same st.db, same
// 24h cooldown) the next time it checks in.
async function handleClaim(request, env, headers) {
  if (!env.BACKEND_KEY) return json({ error: "not_configured" }, 503, headers);
  const id = await sessionUser(request, env);
  if (!id) return json({ error: "no_session" }, 401, headers);
  const existing = await env.DB.prepare("SELECT created_at FROM claims WHERE discord_id = ?").bind(id).first();
  if (existing) return json({ queued: true, already: true }, 200, headers);
  await env.DB.prepare("INSERT INTO claims (discord_id, created_at) VALUES (?, ?)").bind(id, Date.now()).run();
  return json({ queued: true }, 200, headers);
}

async function handlePendingClaims(request, env) {
  const key = env.BACKEND_KEY || "";
  if (!key || request.headers.get("x-promobot-key") !== key) return json({ error: "forbidden" }, 403);
  const rows = await env.DB.prepare("SELECT discord_id FROM claims ORDER BY created_at LIMIT 25").all();
  return json({ claims: (rows.results || []).map((r) => r.discord_id) });
}

async function handleClaimDone(request, env) {
  const key = env.BACKEND_KEY || "";
  if (!key || request.headers.get("x-promobot-key") !== key) return json({ error: "forbidden" }, 403);
  let body;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400); }
  const id = String(body && body.discord_id);
  if (!/^\d{5,25}$/.test(id)) return json({ error: "bad_id" }, 400);
  await env.DB.prepare("DELETE FROM claims WHERE discord_id = ?").bind(id).run();
  if (Number.isFinite(Number(body.diamonds))) {
    await env.DB.prepare("INSERT INTO balances (discord_id, diamonds) VALUES (?, ?) ON CONFLICT(discord_id) DO UPDATE SET diamonds = ?")
      .bind(id, Math.trunc(Number(body.diamonds)), Math.trunc(Number(body.diamonds)))
      .run();
  }
  return json({ ok: true });
}

async function handleMe(request, env, headers) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return json({ error: "no_session" }, 401, headers);

  const nowSec = Math.floor(Date.now() / 1000);
  const session = await env.DB.prepare("SELECT discord_id, expires_at FROM sessions WHERE token = ?").bind(token).first();
  if (!session || session.expires_at < nowSec) return json({ error: "session_expired" }, 401, headers);

  const user = await env.DB.prepare("SELECT username, coins FROM users WHERE discord_id = ?").bind(session.discord_id).first();

  let profile = null;
  try {
    const app = await getApp(env);
    const res = await fetch(`https://discord.com/api/v10/users/${session.discord_id}`, {
      headers: { authorization: `Bot ${env.DISCORD_BOT_TOKEN}` },
    });
    if (res.ok) profile = await res.json();
    if (!app) profile = profile;
  } catch (_) {
    profile = null;
  }

  const id = session.discord_id;
  const avatar = profile && profile.avatar
    ? `https://cdn.discordapp.com/avatars/${id}/${profile.avatar}.${profile.avatar.startsWith("a_") ? "gif" : "png"}?size=128`
    : `https://cdn.discordapp.com/embed/avatars/${Number(BigInt(id) % 5n)}.png`;

  const balance = await readBalance(env, id);
  const diamonds = balance === null ? 0 : balance;

  const pending = await env.DB.prepare("SELECT 1 AS p FROM claims WHERE discord_id = ?").bind(id).first();
  let stats = null;
  try {
    const st = await env.DB.prepare("SELECT body FROM stats WHERE id = 'bot'").first();
    if (st && st.body) stats = JSON.parse(st.body);
  } catch (_) {}

  return json(
    {
      id,
      username: (profile && profile.username) || (user && user.username) || "unknown",
      display_name: (profile && (profile.global_name || profile.username)) || (user && user.username) || "unknown",
      avatar_url: avatar,
      diamonds,
      backend_ok: balance !== null,
      claim_pending: !!pending,
      stats,
      coins: user ? user.coins : 0,
    },
    200,
    headers
  );
}

async function handleSetup(request, env) {
  // Registers the single global slash command. Idempotent: safe to re-run.
  const app = await getApp(env);
  const res = await fetch(`https://discord.com/api/v10/applications/${app.id}/commands`, {
    method: "PUT",
    headers: { authorization: `Bot ${env.DISCORD_BOT_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify([
      { name: "claim", description: "Take your coins", type: 1 },
    ]),
  });
  const text = await res.text();
  return json({ status: res.status, response: text.slice(0, 400) }, res.ok ? 200 : 502);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = corsHeaders(request, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });

    switch (url.pathname) {
      case "/discord":
        if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
        return handleInteraction(request, env);
      case "/auth":
        return handleAuthStart(request, env);
      case "/auth/callback":
        return handleAuthCallback(request, env);
      case "/api/claim":
        if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
        return handleClaim(request, env, headers);
      case "/api/claims/pending":
        if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
        return handlePendingClaims(request, env);
      case "/api/claims/done":
        if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
        return handleClaimDone(request, env);
      case "/api/sync":
        if (request.method !== "POST") return new Response("method not allowed", { status: 405 });
        return handleSync(request, env);
      case "/api/me":
        return handleMe(request, env, headers);
      case "/setup":
        return handleSetup(request, env);
      case "/health":
        return json({ ok: true });
      default:
        return new Response(
          "PromoBot API is running. The site is at " + (siteUrl(env) || "/") + "\n",
          { status: 200, headers: { "content-type": "text/plain; charset=utf-8" } }
        );
    }
  },
};

// deploy marker: PromoBot app OAuth + balance bridge
