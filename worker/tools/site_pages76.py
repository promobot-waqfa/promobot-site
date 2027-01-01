#!/usr/bin/env python3
# site_pages76: switch the features page to pbnews3.js (site font everywhere, incl. command chips).
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NEW = '<script src="/assets/pbnews3.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbnews3.js")):
    raise SystemExit("site_pages76: assets/pbnews3.js is missing")
fp = os.path.join(ROOT, "features.html")
t = io.open(fp, encoding="utf-8").read()
if NEW in t:
    print("already on pbnews3")
else:
    t2, n = re.subn(r'<script src="/assets/pbnews[0-9]*\.js\?v=1"></script>', NEW, t, count=1)
    if n != 1:
        raise SystemExit("site_pages76: no pbnews script tag in features.html")
    io.open(fp, "w", encoding="utf-8").write(t2)
    print("switched to pbnews3")
print("done")
