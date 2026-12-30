#!/usr/bin/env python3
# site_pages15.py — حذف نسخة اللاندنق القديمة (viewLanding) من app.81d8f2cf-1z.js: تبقى نسخة واحدة (viewLandingV2).
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ASSET = os.path.join(ROOT, "assets", "app.81d8f2cf-1z.js")

s = io.open(ASSET, encoding="utf-8").read()
NEEDLE = "function viewLanding(){"
i = s.find(NEEDLE)
if i < 0:
    sys.exit("site_pages15: viewLanding() not found")

if "viewLandingV2" in s[i:i+200]:
    print("already delegated")
else:
    # موازنة الأقواس لتحديد نهاية الدالة
    j = s.index("{", i)
    depth = 0
    end = -1
    for p in range(j, len(s)):
        c = s[p]
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                end = p + 1
                break
    if end < 0:
        sys.exit("site_pages15: could not find end of viewLanding()")
    old = s[i:end]
    new = ("function viewLanding(){"
           "/* النسخة القديمة انحذفت: اللاندنق له مُنشئ واحد فقط (viewLandingV2 في app4s.js) */"
           "try{ return (typeof viewLandingV2===\"function\") ? viewLandingV2() : '<div class="list"><div class="skel" style="height:240px"></div></div>'; }catch(e){ return '<div class="list"><div class="skel" style="height:240px"></div></div>'; }"
           "}")
    s = s[:i] + new + s[end:]
    io.open(ASSET, "w", encoding="utf-8").write(s)
    print("removed old landing: %d chars" % len(old))

for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "app.81d8f2cf-1z.js?v=13" in t:
        print("already", rel); continue
    if "app.81d8f2cf-1z.js?v=12" in t:
        t = t.replace("app.81d8f2cf-1z.js?v=12", "app.81d8f2cf-1z.js?v=13", 1)
        io.open(p, "w", encoding="utf-8").write(t)
        print("bumped", rel)
    else:
        sys.exit("site_pages15: no v=12 tag in " + rel)
