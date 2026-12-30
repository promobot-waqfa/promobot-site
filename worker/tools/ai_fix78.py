#!/usr/bin/env python3
# ai_fix78.py — مسار بديل /api/card/full (نفس المعالج) لتجنّب تعارض /api/profile/* مع راوتر البوت.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if '"/api/card/full"' in s:
    print("already patched")
    sys.exit(0)
a = '  if (p === "/api/profile/full") return handleProfileFull(request, env, headers);'
if s.count(a) != 1:
    raise SystemExit("anchor count %d" % s.count(a))
s = s.replace(a, a + '\n  if (p === "/api/card/full") return handleProfileFull(request, env, headers);', 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched /api/card/full")
