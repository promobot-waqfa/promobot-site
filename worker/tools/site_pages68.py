#!/usr/bin/env python3
# site_pages68: restore the admin scripts that the bundling dropped, plus the /admin route fix.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A1 = '<script src="/assets/admin1.js?v=1"></script>'
A2 = '<script src="/assets/admin2.js?v=1"></script>'
A3 = '<script src="/assets/admin3.js?v=1"></script>'
FIX = '<script src="/assets/admfix4.js?v=1"></script>'
ANCHOR = '<script src="/assets/layoutfix1.js?v=1"></script>'
BLOCK = A1 + "\n" + A2 + "\n" + A3 + "\n" + FIX
for name in ("admin1.js", "admin2.js", "admin3.js", "admfix4.js"):
    if not os.path.exists(os.path.join(ROOT, "assets", name)):
        raise SystemExit("site_pages68: assets/" + name + " is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    if A1 in t and A2 in t and A3 in t and FIX in t:
        print("already", rel)
        continue
    if ANCHOR in t:
        t = t.replace(ANCHOR, ANCHOR + "\n" + BLOCK, 1)
    elif "</body>" in t:
        t = t.replace("</body>", BLOCK + "\n</body>", 1)
    else:
        raise SystemExit("site_pages68: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
