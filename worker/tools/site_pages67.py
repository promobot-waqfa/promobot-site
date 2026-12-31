#!/usr/bin/env python3
# site_pages67: roll back the admin script tags (home page stopped rendering with them).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
REMOVE = [
    '<script src="/assets/admin1.js?v=1"></script>',
    '<script src="/assets/admin2.js?v=1"></script>',
    '<script src="/assets/admin3.js?v=1"></script>',
    '<script src="/assets/admfix2.js?v=1"></script>',
    '<script src="/assets/admfix3.js?v=1"></script>',
    '<script src="/assets/admfix4.js?v=1"></script>',
]
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    before = t
    for tag in REMOVE:
        t = t.replace(tag + "\n", "").replace(tag, "")
    if t == before:
        print("unchanged", rel)
        continue
    io.open(fp, "w", encoding="utf-8").write(t)
    print("rolled back", rel)
print("done")
