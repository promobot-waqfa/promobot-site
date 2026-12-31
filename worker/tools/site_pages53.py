#!/usr/bin/env python3
# site_pages53: templates page must use its own wrapper (a bad replace pointed it at the verify wrapper).
import io, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "assets/rest-site.js")
s = io.open(P, encoding="utf-8").read()
MARK = re.compile(r'/\* ---- ([^ ]+\.js) ---- \*/\n')
ms = list(MARK.finditer(s))
done = False
for i, m in enumerate(ms):
    if m.group(1) != "templates1.js":
        continue
    start = m.end()
    end = ms[i + 1].start() if i + 1 < len(ms) else len(s)
    body = s[start:end]
    if 'var host = document.getElementById("pbVfWrap");' in body:
        body = body.replace('var host = document.getElementById("pbVfWrap");', 'var host = document.getElementById("pbTplWrap");', 1)
        s = s[:start] + body + s[end:]
        done = True
    break
if not done:
    print("nothing to fix")
else:
    io.open(P, "w", encoding="utf-8").write(s)
    print("templates wrapper fixed")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    t2 = t.replace('/assets/rest-site.js?v=2', '/assets/rest-site.js?v=3')
    if t2 != t:
        io.open(p, "w", encoding="utf-8").write(t2)
        print("bumped", rel)
print("done")
