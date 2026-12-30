#!/usr/bin/env python3
# ai_fix74.py — تشخيص نداء رصيد البوت من داخل الوركر (للأدمن فقط).
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "handleBotBalanceDiag" in s:
    print("already patched")
    sys.exit(0)

FUNC = '''async function handleBotBalanceDiag(request, env, headers) {
  if (request.method !== "GET") return json({ error: "method" }, 405, headers);
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  const u = new URL(request.url);
  const id = String(u.searchParams.get("id") || gate.session.discord_id).replace(/\\D/g, "");
  const key = env.BACKEND_KEY || "";
  const base = backendBase(env);
  const out = { base: base, keyLen: key.length, id: id };
  try {
    const r = await fetch(base + "/api/balance/" + encodeURIComponent(id), { headers: { "x-promobot-key": key }, cache: "no-store" });
    out.status = r.status;
    const t = await r.text();
    out.body = t.slice(0, 300);
  } catch (e) {
    out.err = String(e && e.message ? e.message : e);
  }
  return json(out, 200, headers);
}

'''
a1 = "async function handleBackendKeyDiag(request, env, headers) {"
if s.count(a1) != 1:
    raise SystemExit("anchor1 count %d" % s.count(a1))
s = s.replace(a1, FUNC + a1, 1)
a2 = '  if (p === "/api/diag/backend-key") return handleBackendKeyDiag(request, env, headers);'
if s.count(a2) != 1:
    raise SystemExit("anchor2 count %d" % s.count(a2))
s = s.replace(a2, a2 + '\n  if (p === "/api/diag/bot-balance") return handleBotBalanceDiag(request, env, headers);', 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched bot balance diag")
