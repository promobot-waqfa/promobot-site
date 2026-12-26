#!/usr/bin/env python3
"""PromoBot site: point the shells at assets/ai2.js (switch state styling)."""
import os
for p in ["index.html", "ar/index.html", "en/index.html"]:
    if not os.path.exists(p):
        print("missing", p); continue
    s = open(p, encoding="utf-8").read()
    if "/assets/ai2.js" in s:
        print("already", p); continue
    if "/assets/ai1.js" in s:
        s = s.replace("/assets/ai1.js?v=1", "/assets/ai2.js?v=1")
    else:
        s = s.replace("</body>", '<script src="/assets/ai2.js?v=1"></script>\n</body>', 1)
    open(p, "w", encoding="utf-8").write(s)
    print("patched", p)
