"""«إعداد المساعد»: صفحة ai5 تحل مكان ai4 في كل نسخة لغوية."""
import sys

OLD = '<script src="/assets/ai4.js"></script>'
NEW = '<script src="/assets/ai5.js?v=1"></script>'
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if NEW in t:
        print(page + ": already on ai5"); continue
    if OLD not in t:
        print(page + ": FAIL no ai4 tag"); sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(OLD, NEW, 1))
    print(page + ": ai5 loaded")
