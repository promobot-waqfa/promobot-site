#!/usr/bin/env python3
# site_pages91: load pbfix6.js (premium page: limits corrected to what the bot enforces).
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NEW = '<script src="/assets/pbfix6.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbfix6.js")):
    raise SystemExit("site_pages91: assets/pbfix6.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    if NEW in t:
        print("already", rel); continue
    m = re.search(r'<script src="/assets/pbfix3\.js\?v=[0-9]*"></script>', t)
    if not m:
        raise SystemExit("site_pages91: no pbfix3 anchor in " + rel)
    t2 = t[:m.end()] + NEW + t[m.end():]
    io.open(fp, "w", encoding="utf-8").write(t2)
    print("tagged", rel)
print("done")
