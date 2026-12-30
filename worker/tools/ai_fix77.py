#!/usr/bin/env python3
# ai_fix77.py — بروكسي /api/profile/full للبوت (جلسة + نفس الآي دي، مع guild_id اختياري).
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "handleProfileFull" in s:
    print("already patched")
    sys.exit(0)

FUNC = '''async function handleProfileFull(request, env, headers) {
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
  const gid = String(u.searchParams.get("guild_id") || "").replace(/\\D/g, "");
  const url = base + "/api/profile/full/" + id + (/^\\d{5,25}$/.test(gid) ? "?guild_id=" + gid : "");
  let r;
  try { r = await fetch(url, { headers: { "x-promobot-key": key }, cache: "no-store" }); }
  catch (_) { return json({ error: "backend_unreachable" }, 502, headers); }
  const txt = await r.text();
  return new Response(txt, { status: r.status, headers: Object.assign({}, headers, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }) });
}

'''
a1 = "async function handleCardPng(request, env, headers) {"
if s.count(a1) != 1:
    raise SystemExit("anchor1 count %d" % s.count(a1))
s = s.replace(a1, FUNC + a1, 1)
a2 = '  if (p === "/api/profile/card.png") return handleCardPng(request, env, headers);'
if s.count(a2) != 1:
    raise SystemExit("anchor2 count %d" % s.count(a2))
s = s.replace(a2, a2 + '\n  if (p === "/api/profile/full") return handleProfileFull(request, env, headers);', 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched profile/full proxy")
