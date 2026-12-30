#!/usr/bin/env python3
# site_pages33: load the features section fixer (order, real command count, visible link).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/feat3.js?v=1"></script>'
anchor = '<script src="/assets/feat2.js?v=1"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "feat3.js" in t:
        print("already", rel); continue
    if anchor not in t:
        raise SystemExit("site_pages33: feat2 tag missing in " + rel)
    io.open(p, "w", encoding="utf-8").write(t.replace(anchor, anchor + "\n" + TAG, 1))
    print("wired", rel)
print("done")
