#!/usr/bin/env python3
# site_pages37: bump the landing asset version so the old tabs block actually leaves the cache.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    t = t.replace('/assets/landing16.js?v=21', '/assets/landing16.js?v=22')
    io.open(p, "w", encoding="utf-8").write(t)
    print("bumped", rel)
print("done")
