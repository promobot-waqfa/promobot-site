"""تحميل assets/home1.js في الصفحات الثلاث (أرقام عربية + شارة الباقة + سطر تحت كل لقطة)."""
import re

TAG = '<script src="/assets/home1.js?v=1"></script>'
LINE = '<script src="/assets/app4s.js?v=20261227e"></script>'

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if 'assets/home1.js' in t:
        print(page + ": already loaded")
        continue
    if LINE not in t:
        print(page + ": app4s line not found — skipped")
        continue
    t = t.replace(LINE, LINE + "\n" + TAG, 1)
    open(page, "w", encoding="utf-8").write(t)
    print(page + ": home1.js added")
