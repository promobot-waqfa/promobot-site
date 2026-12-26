"""رفع إصدارات الأدمن: admin2 v5 و admin3 v3."""
import re

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t2 = re.sub(r"(/assets/admin2\.js\?v=)4", r"\g<1>5", t)
    t2 = re.sub(r"(/assets/admin3\.js\?v=)2", r"\g<1>3", t2)
    if t2 == t:
        print(page + ": no bump needed")
    else:
        open(page, "w", encoding="utf-8").write(t2)
        print(page + ": bumped admin2 v5 / admin3 v3")
