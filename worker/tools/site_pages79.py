#!/usr/bin/env python3
# site_pages79: site-wide font inheritance for form controls (font-family only).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LINK = '<link rel="stylesheet" href="/assets/fontfix1.css?v=1">'
if not os.path.exists(os.path.join(ROOT, "assets", "fontfix1.css")):
    raise SystemExit("site_pages79: assets/fontfix1.css is missing")
pages = ["index.html", "ar/index.html", "en/index.html", "features.html", "form.html", "privacy.html", "refund.html", "terms.html"]
for rel in pages:
    fp = os.path.join(ROOT, rel)
    if not os.path.exists(fp):
        print("skip", rel); continue
    t = io.open(fp, encoding="utf-8").read()
    if LINK in t:
        print("already", rel); continue
    if "</head>" not in t:
        raise SystemExit("site_pages79: no </head> in " + rel)
    io.open(fp, "w", encoding="utf-8").write(t.replace("</head>", LINK + "\n</head>", 1))
    print("wired", rel)
print("done")
