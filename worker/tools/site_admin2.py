"""«الأدمن»: صفحة admin2 تحل مكان admin1."""
import sys

OLD = '<script src="/assets/admin1-040e2decba.js"></script>'
NEW = '<script src="/assets/admin2.js?v=1"></script>'
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if NEW in t:
        print(page + ": already admin2"); continue
    if OLD not in t:
        print(page + ": FAIL no admin1 tag"); sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(OLD, NEW, 1))
    print(page + ": admin2 loaded")
