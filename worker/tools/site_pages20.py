#!/usr/bin/env python3
# site_pages20.py — يحمّل tksep6.js (مسافة تبويبات التذاكر).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/tksep6.js?v=1"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    if "tksep6.js" in s:
        print("already", rel); continue
    s = s.replace("</body>", TAG + "\n</body>", 1)
    io.open(p, "w", encoding="utf-8").write(s)
    print("patched", rel)
