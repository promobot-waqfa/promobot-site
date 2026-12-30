#!/usr/bin/env python3
# site_pages14.py — الرصيد: لما balance_pending يكون true نعرض «—» + «جارٍ التحديث…» بدل صفر.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ASSET = os.path.join(ROOT, "assets", "app.81d8f2cf-1z.js")

OLD = '<div class="balance"><span class="diamond"></span>${fmt(me.diamonds)}</div>'
NEW = ('<div class="balance"><span class="diamond"></span>${me.balance_pending?"—":fmt(me.diamonds)}</div>\n'
       '    ${me.balance_pending?`<div class="pbBalWait" style="font-size:11.5px;color:var(--muted);margin-top:6px">'
       '${(document.documentElement.lang||"ar").indexOf("ar")===0?"جارٍ التحديث…":"Updating…"}</div>`:""}')

s = io.open(ASSET, encoding="utf-8").read()
if "balance_pending" in s:
    print("asset already patched")
else:
    n = s.count(OLD)
    if n != 1:
        sys.exit("site_pages14: balance anchor found %d times, expected 1" % n)
    s = s.replace(OLD, NEW, 1)
    io.open(ASSET, "w", encoding="utf-8").write(s)
    print("asset patched")

for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "app.81d8f2cf-1z.js?v=12" in t:
        print("already", rel); continue
    if "app.81d8f2cf-1z.js?v=11" in t:
        t = t.replace("app.81d8f2cf-1z.js?v=11", "app.81d8f2cf-1z.js?v=12", 1)
        io.open(p, "w", encoding="utf-8").write(t)
        print("bumped", rel)
    else:
        sys.exit("site_pages14: no v=11 tag in " + rel)
