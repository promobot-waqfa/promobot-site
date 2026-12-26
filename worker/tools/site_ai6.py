"""فوتر عربي كامل، ورفع إصدارات الأصلين بعد تعديل المساعد."""
import sys

BUNDLE = "assets/app.81d8f2cf-1z.js"
OLD_FOOT = 'foot:"الرصيد نفسه اللي يطلع لك بأوامر /diamonds و /daily داخل ديسكورد."'
NEW_FOOT = 'foot:"الرصيد نفسه اللي يطلع لك في ديسكورد."'

t = open(BUNDLE, encoding="utf-8").read()
if NEW_FOOT in t:
    print("bundle: footer already Arabic")
elif OLD_FOOT in t:
    open(BUNDLE, "w", encoding="utf-8").write(t.replace(OLD_FOOT, NEW_FOOT, 1))
    print("bundle: footer replaced")
else:
    print("bundle: FAIL footer string not found")
    sys.exit(1)

BUMPS = [
    ('<script src="/assets/app.81d8f2cf-1z.js?v=8"></script>', '<script src="/assets/app.81d8f2cf-1z.js?v=9"></script>'),
    ('<script src="/assets/ai5.js?v=3"></script>', '<script src="/assets/ai5.js?v=4"></script>'),
]
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    for old, new in BUMPS:
        if new in t:
            continue
        if old not in t:
            print(page + ": FAIL missing " + old)
            sys.exit(1)
        t = t.replace(old, new, 1)
    open(page, "w", encoding="utf-8").write(t)
    print(page + ": bumped app v9 / ai5 v4")
