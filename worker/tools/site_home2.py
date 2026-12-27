"""رفع home1 إلى v3: عدد الأوامر من /api/public/commands."""
import re

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t2 = re.sub(r"/assets/home1\.js\?v=\d+", "/assets/home1.js?v=3", t)
    if t2 != t:
        open(page, "w", encoding="utf-8").write(t2)
        print(page + ": home1 v3")
    else:
        print(page + ": no change")
