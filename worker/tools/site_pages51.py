#!/usr/bin/env python3
# site_pages51: load the layout-fix keeper.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/layoutfix1.js?v=1"></script>'
anchor = '<script src="/assets/hero-site.js?v=1"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "layoutfix1.js" in t:
        print("already", rel); continue
    if anchor not in t:
        raise SystemExit("site_pages51: hero tag missing in " + rel)
    io.open(p, "w", encoding="utf-8").write(t.replace(anchor, anchor + "\n" + TAG, 1))
    print("wired", rel)
print("done")
