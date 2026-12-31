#!/usr/bin/env python3
# site_pages52: each route page uses its own wrapper (verify/build were reusing the templates wrapper).
import io, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "assets/rest-site.js")
s = io.open(P, encoding="utf-8").read()
OLD = 'var host = document.getElementById("pbTplWrap") || document.getElementById("pb'
NEW = 'var host = document.getElementById("pb'
n = s.count(OLD)
if n:
    s = s.replace(OLD, NEW)
    io.open(P, "w", encoding="utf-8").write(s)
    print("fixed wrappers:", n)
else:
    print("no wrapper reuse found")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    t2 = t.replace('/assets/rest-site.js?v=1', '/assets/rest-site.js?v=2')
    if t2 != t:
        io.open(p, "w", encoding="utf-8").write(t2)
        print("bumped", rel)
print("done")
