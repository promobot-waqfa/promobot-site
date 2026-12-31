#!/usr/bin/env python3
# site_pages60: measure the fixed header and keep it off the content.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/hdrfix1.js?v=1"></script>'
ANCHOR = '<script src="/assets/layoutfix1.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "hdrfix1.js")):
    raise SystemExit("site_pages60: assets/hdrfix1.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    if "hdrfix1.js" in t:
        print("already", rel)
        continue
    if ANCHOR in t:
        t = t.replace(ANCHOR, ANCHOR + "\n" + TAG, 1)
    elif "</body>" in t:
        t = t.replace("</body>", TAG + "\n</body>", 1)
    else:
        raise SystemExit("site_pages60: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
