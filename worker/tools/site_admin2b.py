"""رفع إصدار صفحة الأدمن إلى v4."""
import re
import sys

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t2 = re.sub(r"(/assets/admin2\.js\?v=)3", r"\g<1>4", t)
    if t2 == t:
        print(page + ": no bump needed")
    else:
        open(page, "w", encoding="utf-8").write(t2)
        print(page + ": bumped to v4")
