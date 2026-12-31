#!/usr/bin/env python3
# site_pages70: coupons card on the admin page.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/adminpanel4.js?v=1"></script>'
PREV = '<script src="/assets/adminpanel3.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "adminpanel4.js")):
    raise SystemExit("site_pages70: assets/adminpanel4.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    if TAG in t:
        print("already", rel); continue
    if PREV in t:
        t = t.replace(PREV, PREV + "\n" + TAG, 1)
    elif "</body>" in t:
        t = t.replace("</body>", TAG + "\n</body>", 1)
    else:
        raise SystemExit("site_pages70: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
