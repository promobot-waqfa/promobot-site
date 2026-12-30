#!/usr/bin/env python3
# site_pages28.py — رجوع الصفحة القديمة: نعيد landing16.js (راسم الزائر) ونوقف مسار V2.
import io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# ١) نوقف V2: الدالة ترجع فاضي، والرسم يصير من landing16
ASSET = os.path.join(ROOT, "assets", "app4s.js")
s = io.open(ASSET, encoding="utf-8").read()
i = s.find("function viewLandingV2(){")
if i < 0:
    sys.exit("site_pages28: viewLandingV2 not found")
if "__pbV2Off" in s[i:i+200]:
    print("V2 already off")
else:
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
        sys.exit("site_pages28: could not find end of viewLandingV2")
    old = s[i:end]
    new = ('function viewLandingV2(){/* __pbV2Off: اللاندنق الجديدة متوقفة — الرسم من landing16 */return "";}')
    s = s[:i] + new + s[end:]
    io.open(ASSET, "w", encoding="utf-8").write(s)
    print("V2 disabled: removed %d chars" % len(old))

# ٢) نرجّع وسم landing16 في الصفحات الثلاث
TAG = '<script src="/assets/landing16.js?v=20"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "landing16.js" in t:
        print("landing16 already in", rel)
        continue
    t = t.replace("</body>", TAG + "\n</body>", 1)
    io.open(p, "w", encoding="utf-8").write(t)
    print("landing16 restored in", rel)
