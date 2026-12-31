#!/usr/bin/env python3
# site_pages61: home page drops the feature-cards block; header height is measured.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ANCHOR = '<script src="/assets/layoutfix1.js?v=1"></script>'
HDR = '<script src="/assets/hdrfix2.js?v=1"></script>'
KILL = '<script src="/assets/featkill1.js?v=1"></script>'
OLD_HDR = '<script src="/assets/hdrfix1.js?v=1"></script>'
OLD_GRID = '<script src="/assets/featgrid1.js?v=1"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    t = t.replace(OLD_GRID, "")
    t = t.replace(OLD_HDR, HDR)
    for tag in (HDR, KILL):
        if tag in t:
            continue
        if ANCHOR in t:
            t = t.replace(ANCHOR, ANCHOR + "\n" + tag, 1)
        elif "</body>" in t:
            t = t.replace("</body>", tag + "\n</body>", 1)
        else:
            raise SystemExit("site_pages61: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
