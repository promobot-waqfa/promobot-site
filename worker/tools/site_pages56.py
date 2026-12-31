#!/usr/bin/env python3
# site_pages56: swap the backup-route fix to bkfix2 (paints on in-app navigation too).
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/bkfix2.js?v=1"></script>'
ANCHOR = '<script src="/assets/layoutfix1.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "bkfix2.js")):
    raise SystemExit("site_pages56: assets/bkfix2.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    t2 = re.sub(r'\s*<script src="/assets/bkfix1\.js\?v=1"></script>', '', t)
    t2 = re.sub(r'\s*<script src="/assets/skelfix1\.js\?v=1"></script>', '', t2)
    if "bkfix2.js" not in t2:
        if ANCHOR in t2:
            t2 = t2.replace(ANCHOR, ANCHOR + "\n" + TAG, 1)
        elif "</body>" in t2:
            t2 = t2.replace("</body>", TAG + "\n</body>", 1)
        else:
            raise SystemExit("site_pages56: no anchor in " + rel)
    if t2 == t:
        print("unchanged", rel)
        continue
    io.open(fp, "w", encoding="utf-8").write(t2)
    print("wired", rel)
print("done")
