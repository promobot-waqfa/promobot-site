"""رفع إصدار صفحة المساعد بعد إخفاء زر الحفظ العائم المكرر."""
import sys

OLD = '<script src="/assets/ai5.js?v=1"></script>'
NEW = '<script src="/assets/ai5.js?v=2"></script>'
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if NEW in t:
        print(page + ": already v2"); continue
    if OLD not in t:
        print(page + ": FAIL no v1 tag"); sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(OLD, NEW, 1))
    print(page + ": bumped to v2")
