#!/usr/bin/env python3
"""PromoBot site: load assets/admin1.js from all three shells."""
import os
TAG = '<script src="/assets/admin1.js?v=1"></script>'
for p in ["index.html", "ar/index.html", "en/index.html"]:
    if not os.path.exists(p):
        print("missing", p); continue
    s = open(p, encoding="utf-8").read()
    if "/assets/admin1.js" in s:
        print("already", p); continue
    marker = '<script src="/assets/ai2.js?v=1"></script>'
    if marker in s:
        s = s.replace(marker, marker + "\n" + TAG, 1)
    else:
        s = s.replace("</body>", TAG + "\n</body>", 1)
    open(p, "w", encoding="utf-8").write(s)
    print("patched", p)
