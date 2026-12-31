#!/usr/bin/env python3
# site_pages73: badges + projects cards stay on the restored admin page.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/adminbadge1.js?v=1"></script>'
OLD1 = '<script src="/assets/adminold1.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "adminbadge1.js")):
    raise SystemExit("site_pages73: assets/adminbadge1.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    if TAG in t:
        print("already", rel); continue
    if OLD1 in t:
        t = t.replace(OLD1, OLD1 + "\n" + TAG, 1)
    elif "</body>" in t:
        t = t.replace("</body>", TAG + "\n</body>", 1)
    else:
        raise SystemExit("site_pages73: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
