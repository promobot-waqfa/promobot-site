"""رفع cmds1 إلى v5: أسماء أقسام عربية، وإخفاء سطر الاستخدام المكرر."""
import re
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t2 = re.sub(r"/assets/cmds1\.js\?v=\d+", "/assets/cmds1.js?v=5", t)
    if t2 != t:
        open(page, "w", encoding="utf-8").write(t2); print(page + ": cmds1 v5")
    else:
        print(page + ": no change")
