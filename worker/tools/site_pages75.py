#!/usr/bin/env python3
# site_pages75: switch the features page to pbnews2.js (games card wording + canonical /game).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OLD = '<script src="/assets/pbnews1.js?v=1"></script>'
NEW = '<script src="/assets/pbnews2.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbnews2.js")):
    raise SystemExit("site_pages75: assets/pbnews2.js is missing")
fp = os.path.join(ROOT, "features.html")
t = io.open(fp, encoding="utf-8").read()
if NEW in t:
    print("already on pbnews2")
elif OLD in t:
    io.open(fp, "w", encoding="utf-8").write(t.replace(OLD, NEW, 1))
    print("switched to pbnews2")
else:
    raise SystemExit("site_pages75: pbnews1 tag not found in features.html")
print("done")
