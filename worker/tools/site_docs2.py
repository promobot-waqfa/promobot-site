"""رفع نسخ cmds1 و docs1 بعد إصلاح شرائح الأوامر."""
import re
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t2 = re.sub(r"/assets/cmds1\.js\?v=\d+", "/assets/cmds1.js?v=2", t)
    t2 = re.sub(r"/assets/docs1\.js\?v=\d+", "/assets/docs1.js?v=2", t2)
    if t2 != t:
        open(page, "w", encoding="utf-8").write(t2); print(page + ": cmds1/docs1 v2")
    else:
        print(page + ": no change")
