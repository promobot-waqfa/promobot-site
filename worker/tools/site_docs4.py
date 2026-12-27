"""رفع cmds1/docs1 إلى v4: عزل اتجاه الأسماء والأوامر."""
import re
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t2 = re.sub(r"/assets/cmds1\.js\?v=\d+", "/assets/cmds1.js?v=4", t)
    t2 = re.sub(r"/assets/docs1\.js\?v=\d+", "/assets/docs1.js?v=4", t2)
    if t2 != t:
        open(page, "w", encoding="utf-8").write(t2); print(page + ": v4")
    else:
        print(page + ": no change")
