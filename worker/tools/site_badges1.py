#!/usr/bin/env python3
# site_badges1.py — يضيف سطر تحميل assets/badges1.js في صفحات الموقع الثلاث (idempotent).
import io, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if not os.path.exists(os.path.join(ROOT, "assets", "badges1.js")):
    raise SystemExit("assets/badges1.js missing — upload it first")

PAGES = [("index.html", "assets"), ("ar/index.html", "../assets"), ("en/index.html", "../assets")]
for rel, pref in PAGES:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    if "assets/badges1.js" in s:
        print("skip (already there):", rel)
        continue
    tag = '<script src="%s/badges1.js?v=1" defer></script>' % pref
    i = s.rfind("</body>")
    if i < 0:
        raise SystemExit("no </body> in " + rel)
    io.open(p, "w", encoding="utf-8").write(s[:i] + tag + "\n" + s[i:])
    print("patched:", rel)
