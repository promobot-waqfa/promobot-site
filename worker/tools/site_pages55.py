#!/usr/bin/env python3
# site_pages55: #/backup renders on direct entry, its loader cannot hang, and the blunt skeleton cleaner is dropped.
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/bkfix1.js?v=1"></script>'
ANCHOR = '<script src="/assets/layoutfix1.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "bkfix1.js")):
    raise SystemExit("site_pages55: assets/bkfix1.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    t2 = re.sub(r'\s*<script src="/assets/skelfix1\.js\?v=1"></script>', '', t)
    if "bkfix1.js" not in t2:
        if ANCHOR in t2:
            t2 = t2.replace(ANCHOR, ANCHOR + "\n" + TAG, 1)
        elif "</body>" in t2:
            t2 = t2.replace("</body>", TAG + "\n</body>", 1)
        else:
            raise SystemExit("site_pages55: no anchor in " + rel)
    if t2 == t:
        print("unchanged", rel)
        continue
    io.open(fp, "w", encoding="utf-8").write(t2)
    print("wired", rel)
print("done")
