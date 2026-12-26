"""تحميل admin3 بعد admin2 في النسخ الثلاث."""
import sys

OLD = '<script src="/assets/admin2.js?v=4"></script>'
NEW = OLD + '\n<script src="/assets/admin3.js?v=1"></script>'
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if "/assets/admin3.js" in t:
        print(page + ": already admin3"); continue
    if OLD not in t:
        print(page + ": FAIL no admin2 tag"); sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(OLD, NEW, 1))
    print(page + ": admin3 loaded")
