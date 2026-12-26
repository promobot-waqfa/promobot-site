#!/usr/bin/env python3
"""PromoBot AI: let the bot authenticate with the backend key on any header form, with clear errors."""
PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
n = 0
OLD = '''async function aiAuth(request, env, headers) {
  const key = env.BACKEND_KEY || "";
  if (key && request.headers.get("x-promobot-key") === key) return { ok: true, via: "bot", actor: "" };
  const gate = await requireSession(request, env, headers);
  if (gate.err) return { err: gate.err };
  return { ok: true, via: "session", actor: String((gate.session && gate.session.discord_id) || ""), session: gate.session };
}'''
NEW = '''async function aiAuth(request, env, headers) {
  const key = String(env.BACKEND_KEY || "");
  var given = "";
  try {
    const u = new URL(request.url);
    given = String(
      request.headers.get("x-promobot-key") ||
      request.headers.get("x-backend-key") ||
      String(request.headers.get("authorization") || "").replace(/^Bearer\\s+/i, "") ||
      u.searchParams.get("key") ||
      ""
    );
  } catch (_) {}
  if (key && given && given === key) {
    return { ok: true, via: "bot", actor: String(request.headers.get("x-discord-id") || "") };
  }
  const gate = await requireSession(request, env, headers);
  if (gate.err) {
    if (!key) return { err: json({ error: "no_backend_key_configured" }, 503, headers) };
    if (given) return { err: json({ error: "bad_key" }, 401, headers) };
    return { err: gate.err };
  }
  return { ok: true, via: "session", actor: String((gate.session && gate.session.discord_id) || ""), session: gate.session };
}'''
if OLD in src:
    src = src.replace(OLD, NEW, 1); n += 1; print("ok aiAuth")
else:
    print("MISS aiAuth")
open(PATH, "w", encoding="utf-8").write(src)
print("edits:", n, "bytes:", len(src))
