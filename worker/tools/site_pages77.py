#!/usr/bin/env python3
# site_pages77: load the dashboard panels editor asset on the SPA shell (feat page injection).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAG = '<script src="/assets/pbpanels1.js?v=1"></script>'
if not os.path.exists(os.path.join(ROOT, "assets", "pbpanels1.js")):
    raise SystemExit("site_pages77: assets/pbpanels1.js is missing")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    if TAG in t:
        print("already", rel); continue
    if "</body>" not in t:
        raise SystemExit("site_pages77: no </body> in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t.replace("</body>", TAG + "\n</body>", 1))
    print("wired", rel)
print("done")
