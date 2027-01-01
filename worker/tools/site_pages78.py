#!/usr/bin/env python3
# site_pages78: switch the SPA shell to pbpanels2.js (site font on every control + in-page delete confirm + bot-support gate).
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NEW = '<script src="/assets/pbpanels2.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbpanels2.js")):
    raise SystemExit("site_pages78: assets/pbpanels2.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    if NEW in t:
        print("already", rel); continue
    t2, n = re.subn(r'<script src="/assets/pbpanels[0-9]*\.js\?v=1"></script>', NEW, t, count=1)
    if n != 1:
        raise SystemExit("site_pages78: no pbpanels tag in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t2)
    print("switched", rel)
print("done")
