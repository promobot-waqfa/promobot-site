#!/usr/bin/env python3
# site_pages69: admin panel cards (premium, diamonds, codes, sellers) load on the admin page.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAGS = [
    '<script src="/assets/adminpanel1.js?v=1"></script>',
    '<script src="/assets/adminpanel2.js?v=1"></script>',
    '<script src="/assets/adminpanel3.js?v=1"></script>',
]
FIX = '<script src="/assets/admfix4.js?v=1"></script>'
for n in ("adminpanel1.js", "adminpanel2.js", "adminpanel3.js"):
    if not os.path.exists(os.path.join(ROOT, "assets", n)):
        raise SystemExit("site_pages69: assets/" + n + " is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    missing = [x for x in TAGS if x not in t]
    if not missing:
        print("already", rel)
        continue
    block = "\n".join(missing)
    if FIX in t:
        t = t.replace(FIX, FIX + "\n" + block, 1)
    elif "</body>" in t:
        t = t.replace("</body>", block + "\n</body>", 1)
    else:
        raise SystemExit("site_pages69: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
