"""تحميل assets/docs1.js ورفع cmds1 و guestnav إلى النسخ الجديدة."""
import re

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t = re.sub(r"/assets/guestnav1\.js\?v=\d+", "/assets/guestnav1.js?v=3", t)
    t = re.sub(r"/assets/cmds1\.js\?v=\d+", "/assets/cmds1.js?v=1", t)
    if "assets/docs1.js" not in t:
        anchor = '<script src="/assets/cmds1.js?v=1"></script>'
        if anchor in t:
            t = t.replace(anchor, anchor + '\n<script src="/assets/docs1.js?v=1"></script>', 1)
            print(page + ": docs1.js added")
        else:
            print(page + ": anchor not found — skipped")
    else:
        print(page + ": docs1 already loaded")
    open(page, "w", encoding="utf-8").write(t)
