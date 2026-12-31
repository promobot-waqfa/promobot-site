#!/usr/bin/env python3
# site_pages72: restore the saved admin page (the admin block from the pre-bundling snapshot bd5abaf).
import io, os, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SNAP = "bd5abafd41ef2228e4b16dc1713974fd4db66d66"
SRC = "https://raw.githubusercontent.com/promobot-waqfa/promobot-site/%s/assets/app.81d8f2cf-1z.js" % SNAP
START = "/* ---------------- \u0644\u0648\u062d\u0629 \u0627\u0644\u0623\u062f\u0645\u0646"
END = "/* ---------------- \u0627\u0644\u0645\u062a\u062c\u0631"
raw = urllib.request.urlopen(SRC, timeout=60).read().decode("utf-8")
a = raw.index(START)
b = raw.index(END, a)
block = raw[a:b]
if len(block) < 5000:
    raise SystemExit("site_pages72: extracted admin block too small")
io.open(os.path.join(ROOT, "assets", "adminold1.js"), "w", encoding="utf-8").write(block)
print("wrote assets/adminold1.js", len(block))
OLD_TAGS = [
    '<script src="/assets/admfix4.js?v=1"></script>',
    '<script src="/assets/adminpanel1.js?v=1"></script>',
    '<script src="/assets/adminpanel2.js?v=1"></script>',
    '<script src="/assets/adminpanel3.js?v=1"></script>',
    '<script src="/assets/adminpanel4.js?v=1"></script>',
    '<script src="/assets/adminpanel5.js?v=1"></script>',
    '<script src="/assets/adminpanel6.js?v=1"></script>',
]
A3 = '<script src="/assets/admin3.js?v=1"></script>'
NEW = ['<script src="/assets/adminold1.js?v=1"></script>', '<script src="/assets/adminold2.js?v=1"></script>']
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    t = io.open(fp, encoding="utf-8").read()
    for tag in OLD_TAGS:
        t = t.replace(tag + "\n", "").replace(tag, "")
    missing = [x for x in NEW if x not in t]
    if missing:
        block2 = "\n".join(missing)
        if A3 in t:
            t = t.replace(A3, A3 + "\n" + block2, 1)
        elif "</body>" in t:
            t = t.replace("</body>", block2 + "\n</body>", 1)
        else:
            raise SystemExit("site_pages72: no anchor in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
