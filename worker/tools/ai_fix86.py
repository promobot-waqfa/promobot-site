#!/usr/bin/env python3
# ai_fix86.py — GET /api/diag/balances (أدمن): جدول bot_balances كامل + عدد الصفوف، للمقارنة مع البوت.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "handleBalancesDiag" in s:
    print("already patched")
    sys.exit(0)

FUNC = '''async function handleBalancesDiag(request, env, headers) {
  if (request.method !== "GET") return json({ error: "method" }, 405, headers);
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  let count = 0, rows = [], mirrorCount = 0, mirrorRows = [];
  try { const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM bot_balances").first(); count = Number(r && r.n) || 0; } catch (_) {}
  try { const r = await env.DB.prepare("SELECT discord_id, diamonds, at FROM bot_balances ORDER BY diamonds DESC, discord_id LIMIT 200").all(); rows = r.results || []; } catch (_) {}
  try { const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM balances").first(); mirrorCount = Number(r && r.n) || 0; } catch (_) {}
  try { const r = await env.DB.prepare("SELECT discord_id, diamonds FROM balances ORDER BY diamonds DESC, discord_id LIMIT 50").all(); mirrorRows = r.results || []; } catch (_) {}
  return json({ ok: true, bot_balances: { count: count, rows: rows }, balances: { count: mirrorCount, rows: mirrorRows } }, 200, headers);
}

'''

ROUTE_OLD = '  if (p === "/api/diag/bot-balance") return handleBotBalanceDiag(request, env, headers);'
if s.count(ROUTE_OLD) != 1:
    raise SystemExit("route anchor %d" % s.count(ROUTE_OLD))
s = s.replace(ROUTE_OLD, ROUTE_OLD + '\n  if (p === "/api/diag/balances") return handleBalancesDiag(request, env, headers);', 1)

A = "async function handleBotBalanceDiag(request, env, headers) {"
if s.count(A) != 1:
    raise SystemExit("func anchor %d" % s.count(A))
s = s.replace(A, FUNC + A, 1)

io.open(P, "w", encoding="utf-8").write(s)
print("patched /api/diag/balances")
