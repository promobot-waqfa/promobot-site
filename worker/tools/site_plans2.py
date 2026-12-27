"""تحميل assets/plans1.js في الصفحات الثلاث (بطاقات الباقات من /api/plans/catalog)."""
TAG = '<script src="/assets/plans1.js?v=1"></script>'
ANCHOR = '<script src="/assets/guestnav1.js?v=1"></script>'

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if "assets/plans1.js" in t:
        print(page + ": already loaded")
        continue
    if ANCHOR not in t:
        print(page + ": anchor not found — skipped")
        continue
    t = t.replace(ANCHOR, ANCHOR + "\n" + TAG, 1)
    open(page, "w", encoding="utf-8").write(t)
    print(page + ": plans1.js added")
