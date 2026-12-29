#!/usr/bin/env python3
# ai_fix68.py — وسيطان في الوركر: صورة الكرت (/api/profile/card.png) وإعدادات مستوى النشاط (/api/activity/settings).
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "handleCardPng" in s:
    print("already patched")
    sys.exit(0)

FUNC = '''function backendBase(env) { return String(env.BACKEND_URL || "").replace(/\\/+$/, ""); }

async function handleCardPng(request, env, headers) {
  if (request.method !== "GET") return json({ error: "method" }, 405, headers);
  const gate = await requireSession(request, env, headers);
  if (gate.err) return gate.err;
  const u = new URL(request.url);
  const raw = String(u.searchParams.get("discord_id") || gate.session.discord_id);
  const id = raw.replace(/\\D/g, "");
  if (!/^\\d{5,25}$/.test(id)) return json({ error: "bad_user" }, 400, headers);
  if (id !== String(gate.session.discord_id)) return json({ error: "forbidden" }, 403, headers);
  const key = env.BACKEND_KEY || "";
  const base = backendBase(env);
  if (!key || !base) return json({ error: "no_backend" }, 503, headers);
  let r;
  try {
    r = await fetch(base + "/card/" + id + ".png", { headers: { "x-promobot-key": key } });
  } catch (_) { return json({ error: "backend_unreachable" }, 502, headers); }
  if (!r.ok) return json({ error: "no_card", upstream: r.status }, 404, headers);
  const buf = await r.arrayBuffer();
  const ct = String(r.headers.get("content-type") || "image/png");
  if (ct.indexOf("image/") !== 0) return json({ error: "no_card" }, 404, headers);
  return new Response(buf, { status: 200, headers: Object.assign({}, headers, { "content-type": ct, "cache-control": "no-store" }) });
}

async function handleActivitySettings(request, env, headers) {
  if (request.method !== "GET" && request.method !== "POST") return json({ error: "method" }, 405, headers);
  const gate = await requireSession(request, env, headers);
  if (gate.err) return gate.err;
  const u = new URL(request.url);
  const gid = String(u.searchParams.get("guild_id") || "").replace(/\\D/g, "");
  if (!/^\\d{5,25}$/.test(gid)) return json({ error: "bad_guild" }, 400, headers);
  if (!(await canManageGuild(env, gate.session, gid))) return json({ error: "forbidden" }, 403, headers);
  const key = env.BACKEND_KEY || "";
  const base = backendBase(env);
  if (!key || !base) return json({ error: "no_backend" }, 503, headers);
  const init = { method: request.method, headers: { "x-promobot-key": key } };
  if (request.method === "POST") {
    const body = await request.text();
    if (body.length > 200000) return json({ error: "too_large" }, 413, headers);
    init.headers["content-type"] = "application/json";
    init.body = body;
  }
  let r;
  try { r = await fetch(base + "/api/activity/settings?guild_id=" + gid, init); }
  catch (_) { return json({ error: "backend_unreachable" }, 502, headers); }
  const txt = await r.text();
  return new Response(txt, { status: r.status, headers: Object.assign({}, headers, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }) });
}

'''
a1 = "async function handleCardSave(request, env, headers) {"
if s.count(a1) != 1:
    raise SystemExit("anchor1 count %d" % s.count(a1))
s = s.replace(a1, FUNC + a1, 1)

a2 = '  if (p === "/api/profile/card/save") return handleCardSave(request, env, headers);'
if s.count(a2) != 1:
    raise SystemExit("anchor2 count %d" % s.count(a2))
s = s.replace(a2, a2 + '\n  if (p === "/api/profile/card.png") return handleCardPng(request, env, headers);\n  if (p === "/api/activity/settings") return handleActivitySettings(request, env, headers);', 1)

io.open(P, "w", encoding="utf-8").write(s)
print("patched card.png + activity settings proxies")
