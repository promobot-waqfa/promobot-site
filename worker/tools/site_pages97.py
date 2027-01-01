#!/usr/bin/env python3
# site_pages97: post-deploy set — welcome designer (pbfix4), logs card shape (pbfix5),
# automod action list (pbfix8), forms switch to forms_list/forms_save (pbfix9).
import io, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAGS = [
    '<script src="/assets/pbfix4.js?v=1"></script>',
    '<script src="/assets/pbfix5.js?v=1"></script>',
    '<script src="/assets/pbfix8.js?v=1"></script>',
    '<script src="/assets/pbfix9.js?v=1"></script>'
]
for name in ['pbfix4.js', 'pbfix5.js', 'pbfix8.js', 'pbfix9.js']:
    if not os.path.exists(os.path.join(ROOT, "assets", name)):
        raise SystemExit("site_pages97: assets/%s is missing" % name)
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    added = 0
    for tag in TAGS:
        if tag in t:
            continue
        m = re.search(r'<script src="/assets/pbfix[0-9]*\.js\?v=[0-9]*"></script>', t)
        if not m:
            raise SystemExit("site_pages97: no pbfix anchor in " + rel)
        t = t[:m.end()] + tag + t[m.end():]
        added += 1
    if added:
        io.open(fp, "w", encoding="utf-8").write(t)
        print("tagged", rel, added)
    else:
        print("already", rel)
print("done")
