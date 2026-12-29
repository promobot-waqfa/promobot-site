#!/usr/bin/env python3
# ai_fix66.py — شارة بريميوم تبدأ ظاهرة بس إذا فيه مكان (أقل من الحد).
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "shownSoFar" in s:
    print("already patched")
    sys.exit(0)
anchor = '  if (premium) list.push({ id: "premium", name: "\u0628\u0631\u064a\u0645\u064a\u0648\u0645", tier: "premium", visible: hid["premium"] === undefined ? true : !hid["premium"] });'
if s.count(anchor) != 1:
    raise SystemExit("anchor count %d (expected 1)" % s.count(anchor))
new = ('  if (premium) {\n'
       '    const shownSoFar = list.filter((x) => x.visible).length;\n'
       '    list.push({ id: "premium", name: "\u0628\u0631\u064a\u0645\u064a\u0648\u0645", tier: "premium", visible: hid["premium"] === undefined ? shownSoFar < MAX_VISIBLE_BADGES : !hid["premium"] });\n'
       '  }')
s = s.replace(anchor, new)
io.open(P, "w", encoding="utf-8").write(s)
print("patched premium default")
