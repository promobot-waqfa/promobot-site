"""تحميل assets/home1.js في الصفحات الثلاث (أرقام عربية + شارة الباقة + سطر تحت كل لقطة)."""
import re

VER = "2"
LINE = '<script src="/assets/app4s.js?v=20261227e"></script>'
TAG = '<script src="/assets/home1.js?v=%s"></script>' % VER

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if "assets/home1.js" in t:
        t2 = re.sub(r"/assets/home1\.js\?v=\d+", "/assets/home1.js?v=" + VER, t)
        if t2 != t:
            open(page, "w", encoding="utf-8").write(t2)
            print(page + ": bumped home1 v" + VER)
        else:
            print(page + ": already v" + VER)
        continue
    if LINE not in t:
        print(page + ": app4s line not found — skipped")
        continue
    t = t.replace(LINE, LINE + "\n" + TAG, 1)
    open(page, "w", encoding="utf-8").write(t)
    print(page + ": home1.js added v" + VER)
