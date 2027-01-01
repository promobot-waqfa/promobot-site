#!/usr/bin/env python3
# site_pages90: load pbfix3.js (automod per-rule extras, evlog card disabled, antiraid card hidden).
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NEW = '<script src="/assets/pbfix3.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbfix3.js")):
    raise SystemExit("site_pages90: assets/pbfix3.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    if NEW in t:
        print("already", rel); continue
    m = re.search(r'<script src="/assets/pbfix1\.js\?v=[0-9]*"></script>', t)
    if not m:
        raise SystemExit("site_pages90: no pbfix1 anchor in " + rel)
    t2 = t[:m.end()] + NEW + t[m.end():]
    io.open(fp, "w", encoding="utf-8").write(t2)
    print("tagged", rel)
print("done")
