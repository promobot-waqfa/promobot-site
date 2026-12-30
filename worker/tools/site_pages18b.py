#!/usr/bin/env python3
# site_pages18b.py — يحمّل tksep2.js (إدارة التذاكر لأدمن السيرفر من صفحة التذاكر) في الصفحات الثلاث.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/tksep2.js?v=1"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    if "tksep2.js" in s:
        print("already", rel); continue
    s = s.replace("</body>", TAG + "\n</body>", 1)
    io.open(p, "w", encoding="utf-8").write(s)
    print("patched", rel)
