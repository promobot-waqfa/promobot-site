#!/usr/bin/env python3
# site_pages86: switch the SPA shell to pbsets6.js (adds ramadan + khatmah editors next to prayer).
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NEW = '<script src="/assets/pbsets6.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbsets6.js")):
    raise SystemExit("site_pages86: assets/pbsets6.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    if NEW in t:
        print("already", rel); continue
    t2, n = re.subn(r'<script src="/assets/pbsets[0-9]*\.js\?v=1"></script>', NEW, t, count=1)
    if n != 1:
        raise SystemExit("site_pages86: no pbsets tag in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t2)
    print("switched", rel)
print("done")
