#!/usr/bin/env python3
# ai_fix90.py — الشارات: لو وصلت مصفوفة تُعتبر "القائمة الظاهرة الكاملة"، والباقي يُخفى.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "badgesArrayIsFullSet" in s:
    print("already patched")
    sys.exit(0)

OLD = '''    const target = {};
    if (Array.isArray(body.badges)) {
      for (const b of body.badges.map(String)) target[b] = true;
    } else {'''
NEW = '''    const target = {};
    const badgesArrayIsFullSet = Array.isArray(body.badges);
    if (badgesArrayIsFullSet) {
      for (const b of body.badges.map(String)) target[b] = true;
    } else {'''
if s.count(OLD) != 1:
    raise SystemExit("anchor1 %d" % s.count(OLD))
s = s.replace(OLD, NEW, 1)

OLD2 = '''    let shown = 0;
    for (const k of Object.keys(target)) if (target[k]) shown++;
    if (shown > MAX_VISIBLE_BADGES) return json({ error: "max_badges", max: MAX_VISIBLE_BADGES }, 400, headers);'''
NEW2 = '''    let shown = 0;
    for (const k of Object.keys(target)) if (target[k]) shown++;
    if (shown > MAX_VISIBLE_BADGES) return json({ error: "max_badges", max: MAX_VISIBLE_BADGES }, 400, headers);
    // مصفوفة = القائمة الظاهرة الكاملة: أي شارة مملوكة مو فيها تُخفى
    if (badgesArrayIsFullSet) {
      for (const b of list) if (target[b.id] === undefined) target[b.id] = false;
    }'''
if s.count(OLD2) != 1:
    raise SystemExit("anchor2 %d" % s.count(OLD2))
s = s.replace(OLD2, NEW2, 1)

io.open(P, "w", encoding="utf-8").write(s)
print("patched badges array semantics")
