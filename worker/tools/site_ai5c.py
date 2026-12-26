"""رفع إصدار صفحة المساعد إلى v3."""
import sys

OLD = '<script src="/assets/ai5.js?v=2"></script>'
NEW = '<script src="/assets/ai5.js?v=3"></script>'
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if NEW in t:
        print(page + ": already v3"); continue
    if OLD not in t:
        print(page + ": FAIL no v2 tag"); sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(OLD, NEW, 1))
    print(page + ": bumped to v3")
