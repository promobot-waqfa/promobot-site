#!/usr/bin/env python3
# site_pages65: admin route fix v3 (wrap before paint).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OLD = '<script src="/assets/admfix2.js?v=1"></script>'
NEW = '<script src="/assets/admfix3.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "admfix3.js")):
    raise SystemExit("site_pages65: assets/admfix3.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    if NEW in t:
        print("already", rel)
        continue
    if OLD in t:
        t = t.replace(OLD, NEW, 1)
    elif "</body>" in t:
        t = t.replace("</body>", NEW + "\n</body>", 1)
    else:
        raise SystemExit("site_pages65: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
