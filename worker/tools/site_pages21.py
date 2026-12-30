#!/usr/bin/env python3
# site_pages21.py — حذف الصفحة القديمة قبل التسجيل من الجذر: إزالة وسم landing16.js (الراسم القديم) من الصفحات الثلاث.
import io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
REMOVED = 0
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    before = s
    s = re.sub(r'\n?\s*<script src="/assets/landing16\.js[^"]*"></script>', "", s)
    if s == before:
        print("no landing16 tag in", rel)
    else:
        REMOVED += 1
        io.open(p, "w", encoding="utf-8").write(s)
        print("removed landing16 from", rel)
print("files changed:", REMOVED)
