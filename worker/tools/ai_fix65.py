#!/usr/bin/env python3
# ai_fix65.py — /api/profile/pull يرجع badgesOwned مع badgesVisible.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "badgesOwned" in s:
    print("already patched")
    sys.exit(0)
anchor = '    badgesVisible: (await badgeListFor(env, id)).filter((b) => b.visible).map((b) => b.id),'
if s.count(anchor) != 1:
    raise SystemExit("anchor count %d (expected 1)" % s.count(anchor))
s = s.replace(anchor, anchor + '\n    badgesOwned: await badgeListFor(env, id),')
io.open(P, "w", encoding="utf-8").write(s)
print("patched handleBotProfilePull")
