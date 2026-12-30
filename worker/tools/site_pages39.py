#!/usr/bin/env python3
# site_pages39: keep the features badge on the same row as its heading (CSS only).
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CSS = ("<style id=\"pbftHeadRow\">"
       "#pbftSec h2{display:inline-block!important;vertical-align:middle;margin:0 0 10px 12px!important}"
       "#pbftSec .pbft-eyebrow{vertical-align:middle;margin-bottom:10px}"
       "@media(max-width:560px){#pbftSec h2{margin:8px 0 10px!important}}"
       "</style>")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "pbftHeadRow" in t:
        print("already", rel); continue
    if "</head>" not in t:
        raise SystemExit("site_pages39: no head in " + rel)
    t = t.replace("</head>", CSS + "\n</head>", 1)
    io.open(p, "w", encoding="utf-8").write(t)
    print("styled", rel)
print("done")
