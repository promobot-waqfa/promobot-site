#!/usr/bin/env python3
# site_pages92: ensure the premium-limits patch (pbfix6) and the warning-action fix (pbfix7) are loaded.
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAGS = ['<script src="/assets/pbfix6.js?v=1"></script>', '<script src="/assets/pbfix7.js?v=1"></script>']
for name in ['pbfix6.js', 'pbfix7.js']:
    if not os.path.exists(os.path.join(ROOT, "assets", name)):
        raise SystemExit("site_pages92: assets/%s is missing" % name)
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    added = []
    for tag in TAGS:
        if tag in t:
            continue
        m = re.search(r'<script src="/assets/pbfix[0-9]*\.js\?v=[0-9]*"></script>', t)
        if not m:
            raise SystemExit("site_pages92: no pbfix anchor in " + rel)
        t = t[:m.end()] + tag + t[m.end():]
        added.append(tag)
    if added:
        io.open(fp, "w", encoding="utf-8").write(t)
        print("tagged", rel, len(added))
    else:
        print("already", rel)
print("done")
