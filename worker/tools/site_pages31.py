#!/usr/bin/env python3
# site_pages31: build assets/feat1.js from three parts and load it after the landing.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
out = ""
for k in (1, 2, 3):
    out += io.open(os.path.join(ROOT, "worker/tools/feat1p%d.js" % k), encoding="utf-8").read()
io.open(os.path.join(ROOT, "assets/feat1.js"), "w", encoding="utf-8").write(out)
print("feat1.js", len(out))
TAG = '<script src="/assets/feat1.js?v=1"></script>'
anchor = '<script src="/assets/landing16.js?v=21"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "feat1.js" in t:
        print("already", rel); continue
    if anchor not in t:
        raise SystemExit("site_pages31: landing16 tag missing in " + rel)
    io.open(p, "w", encoding="utf-8").write(t.replace(anchor, anchor + "\n" + TAG, 1))
    print("wired", rel)
print("done")
