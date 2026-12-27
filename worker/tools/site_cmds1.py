"""تحميل assets/cmds1.js (صفحة الأوامر العامة) ورفع guestnav إلى v2."""
import re

VER = "1"
TAG = '<script src="/assets/cmds1.js?v=%s"></script>' % VER
ANCHOR = '<script src="/assets/plans1.js?v=8"></script>'

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    t2 = re.sub(r"/assets/guestnav1\.js\?v=\d+", "/assets/guestnav1.js?v=2", t)
    if t2 != t:
        t = t2
        print(page + ": guestnav bumped to v2")
    if "assets/cmds1.js" in t:
        print(page + ": cmds1 already loaded")
    elif ANCHOR in t:
        t = t.replace(ANCHOR, ANCHOR + "\n" + TAG, 1)
        print(page + ": cmds1.js added")
    else:
        print(page + ": anchor not found — skipped")
    open(page, "w", encoding="utf-8").write(t)
