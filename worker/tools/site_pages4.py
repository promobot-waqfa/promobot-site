#!/usr/bin/env python3
# site_pages4.py — رابط «تعديل البروفايل» داخل درج الجوال (.drawer) جنب navAdmin، ورفع pcard2 إلى v=4.
import io, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

LINK_AR = '<a class="nav-item" data-nav href="#/profile" id="navProfile">تعديل البروفايل</a>'
LINK_EN = '<a class="nav-item" data-nav href="#/profile" id="navProfile">Edit profile</a>'

for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    changed = False
    if 'id="navProfile"' not in s:
        anchor = '<a class="nav-item hidden" data-nav href="#/admin" id="navAdmin"></a>'
        if s.count(anchor) != 1:
            raise SystemExit("drawer anchor count %d in %s" % (s.count(anchor), rel))
        link = LINK_EN if rel.startswith("en/") else LINK_AR
        s = s.replace(anchor, anchor + "\n  " + link, 1)
        changed = True
    if "pcard2.js?v=4" not in s and s.count("pcard2.js?v=3") == 1:
        s = s.replace("pcard2.js?v=3", "pcard2.js?v=4", 1)
        changed = True
    if changed:
        io.open(p, "w", encoding="utf-8").write(s)
        print("patched", rel)
