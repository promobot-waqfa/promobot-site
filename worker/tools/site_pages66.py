#!/usr/bin/env python3
# site_pages66: admin page = full viewAdmin from hero-site + the newer cards + tab bar.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A3 = '<script src="/assets/admin3.js?v=1"></script>'
NEW = '<script src="/assets/admfix4.js?v=1"></script>'
OLD = '<script src="/assets/admfix3.js?v=1"></script>'
for name in ("admin3.js", "admfix4.js"):
    if not os.path.exists(os.path.join(ROOT, "assets", name)):
        raise SystemExit("site_pages66: assets/" + name + " is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    t = t.replace(OLD, NEW)
    if A3 not in t:
        t = t.replace(NEW, NEW + "\n" + A3, 1)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
