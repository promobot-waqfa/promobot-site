#!/usr/bin/env python3
# site_pages30: load tkqsave.js so the ticket-questions save button really writes.
import io, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/tkqsave.js?v=1"></script>'

for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "tkqsave.js" in t:
        print("already", rel)
        continue
    anchor = '<script src="/assets/tkq1.js?v=1"></script>'
    if anchor not in t:
        raise SystemExit("site_pages30: tkq1 tag missing in " + rel)
    t = t.replace(anchor, anchor + "\n" + TAG, 1)
    io.open(p, "w", encoding="utf-8").write(t)
    print("wired", rel)
print("done")
