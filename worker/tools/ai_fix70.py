#!/usr/bin/env python3
# ai_fix70.py — تشخيص مفتاح البوت: طوله وبصمة SHA-256 (بدون كشف المفتاح)، للأدمن فقط.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "handleBackendKeyDiag" in s:
    print("already patched")
    sys.exit(0)

FUNC = '''async function handleBackendKeyDiag(request, env, headers) {
  if (request.method !== "GET") return json({ error: "method" }, 405, headers);
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  const key = String(env.BACKEND_KEY || "");
  let sha8 = "";
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
    sha8 = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 8);
  } catch (_) {}
  return json({ len: key.length, sha8: sha8, hasBackendUrl: !!env.BACKEND_URL, backendHost: String(env.BACKEND_URL || "").replace(/^https?:\\/\\//, "").split("/")[0] }, 200, headers);
}

'''
a1 = "async function handleCardPng(request, env, headers) {"
if s.count(a1) != 1:
    raise SystemExit("anchor1 count %d" % s.count(a1))
s = s.replace(a1, FUNC + a1, 1)

a2 = '  if (p === "/api/activity/settings") return handleActivitySettings(request, env, headers);'
if s.count(a2) != 1:
    raise SystemExit("anchor2 count %d" % s.count(a2))
s = s.replace(a2, a2 + '\n  if (p === "/api/diag/backend-key") return handleBackendKeyDiag(request, env, headers);', 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched backend key diag")
