#!/usr/bin/env python3
# site_pages64: load the admin panels again (admin1 + admin2) before the admin route fix.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A1 = '<script src="/assets/admin1.js?v=1"></script>'
A2 = '<script src="/assets/admin2.js?v=1"></script>'
FIX = '<script src="/assets/admfix2.js?v=1"></script>'
for name in ("admin1.js", "admin2.js", "admfix2.js"):
    if not os.path.exists(os.path.join(ROOT, "assets", name)):
        raise SystemExit("site_pages64: assets/" + name + " is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    if A1 in t and A2 in t:
        print("already", rel)
        continue
    if FIX in t:
        t = t.replace(FIX, A1 + "\n" + A2 + "\n" + FIX, 1)
    elif "</body>" in t:
        t = t.replace("</body>", A1 + "\n" + A2 + "\n</body>", 1)
    else:
        raise SystemExit("site_pages64: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
