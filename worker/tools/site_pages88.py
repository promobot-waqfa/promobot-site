#!/usr/bin/env python3
# site_pages88: point the pbfix1 tag at v=2 (reroll control hidden only).
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NEW = '<script src="/assets/pbfix1.js?v=2"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbfix1.js")):
    raise SystemExit("site_pages88: assets/pbfix1.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    if NEW in t:
        print("already", rel); continue
    t2, n = re.subn(r'<script src="/assets/pbfix1\.js\?v=[0-9]*"></script>', NEW, t, count=1)
    if n == 0:
        m = re.search(r'<script src="/assets/pbsets[0-9]*\.js\?v=[0-9]*"></script>', t)
        if not m:
            raise SystemExit("site_pages88: no anchor tag in " + rel)
        t2 = t[:m.end()] + NEW + t[m.end():]
    io.open(fp, "w", encoding="utf-8").write(t2)
    print("tagged", rel)
print("done")
