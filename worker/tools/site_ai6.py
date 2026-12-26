"""فوتر عربي كامل، ورفع إصدارات الأصلين بعد تعديل المساعد."""
import re
import sys

BUNDLES = ["assets/app.81d8f2cf-1z.js"]
OLD_FOOT = '"الرصيد نفسه اللي يطلع لك بأوامر /diamonds و /daily داخل ديسكورد."'
NEW_FOOT = '"الرصيد نفسه اللي يطلع لك في ديسكورد."'

done = 0
for path in BUNDLES:
    t = open(path, encoding="utf-8").read()
    if NEW_FOOT in t:
        print(path + ": already Arabic")
        done += 1
        continue
    if OLD_FOOT not in t:
        print(path + ": FAIL footer not found")
        continue
    open(path, "w", encoding="utf-8").write(t.replace(OLD_FOOT, NEW_FOOT, 1))
    print(path + ": footer replaced")
    done += 1
if not done:
    sys.exit(1)

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t2 = re.sub(r"(/assets/app\.[0-9a-z-]+\.js\?v=)8", r"\g<1>9", t)
    t2 = re.sub(r"(/assets/ai5\.js\?v=)3", r"\g<1>4", t2)
    if t2 == t:
        print(page + ": no bump needed")
    else:
        open(page, "w", encoding="utf-8").write(t2)
        print(page + ": bumped")
