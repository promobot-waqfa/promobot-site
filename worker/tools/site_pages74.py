#!/usr/bin/env python3
# site_pages74: new feature sections on the features page (battle pass, security, insights, games,
# counting, xp events, name colors, deeper verification, giveaways, applications).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ANCHOR = '<section id="pbFeatMount"></section>'
MOUNT = '<section id="pbNewSec"></section>'
TAG = '<script src="/assets/pbnews1.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbnews1.js")):
    raise SystemExit("site_pages74: assets/pbnews1.js is missing")
fp = os.path.join(ROOT, "features.html")
t = io.open(fp, encoding="utf-8").read()
changed = False
if MOUNT not in t:
    if ANCHOR not in t:
        raise SystemExit("site_pages74: no mount anchor in features.html")
    t = t.replace(ANCHOR, ANCHOR + "\n" + MOUNT, 1)
    changed = True
if TAG not in t:
    if "</body>" not in t:
        raise SystemExit("site_pages74: no </body> in features.html")
    t = t.replace("</body>", TAG + "\n</body>", 1)
    changed = True
if changed:
    io.open(fp, "w", encoding="utf-8").write(t)
    print("features.html wired", len(t.encode("utf-8")), "bytes")
else:
    print("features.html already wired")
print("done")
