#!/usr/bin/env python3
# site_pages27.py — الصفحة المعتمدة: نشيل شريط «متصل الآن» (patch23) وبلوك نافذة التذكرة (mountAsm في landing30).
import io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# ١) بلوك نافذة التذكرة داخل landing30
ASSET = os.path.join(ROOT, "assets", "landing30.js")
s = io.open(ASSET, encoding="utf-8").read()
if "mountAsm();" in s:
    s = s.replace("mountAsm();", "/* __pbAsmOff */;", 1)
    io.open(ASSET, "w", encoding="utf-8").write(s)
    print("asm band disabled")
else:
    print("asm already off")

# ٢) شريط «متصل الآن»
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    before = t
    t = re.sub(r'\n?\s*<script src="/assets/patch23\.js[^"]*"></script>', "", t)
    if t != before:
        io.open(p, "w", encoding="utf-8").write(t)
        print("patch23 removed from", rel)
    else:
        print("no patch23 in", rel)
