#!/usr/bin/env python3
# site_pages50: no invisible sections, header never clips content, tighter features header on phones.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CSS = ("<style id=\"pbLayoutFix\">"
       "header{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);background:rgba(10,15,12,.82)!important}"
       "#pbLd2Hero section,#pbLd2Hero .ld2-sec{scroll-margin-top:72px}"
       "#pbLd2Hero .ld2-sec{opacity:1!important;transform:none!important;transition:none!important}"
       "#pbLd2Hero .ld2-sec.ld2-rev{opacity:1!important;transform:none!important}"
       "@media(max-width:560px){#pbftSec .pbft-eyebrow{margin:0 0 6px}#pbftSec h2{margin:0 0 8px!important}}"
       "</style>")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "pbLayoutFix" in t:
        print("already", rel); continue
    if "</head>" not in t:
        raise SystemExit("site_pages50: no head in " + rel)
    t = t.replace("</head>", CSS + "\n</head>", 1)
    io.open(p, "w", encoding="utf-8").write(t)
    print("styled", rel)
print("done")
