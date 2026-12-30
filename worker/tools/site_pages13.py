#!/usr/bin/env python3
# site_pages13.py — إزالة وميض الصفحة القديمة (FOUC): إخفاء المحتوى قبل أول رسم + هيكل عظمي بهوية الموقع.
import io, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

CSS = """<style id="pbBootCss">
html.pb-boot .wrap{visibility:hidden}
html.pb-boot #pbBoot{display:flex}
#pbBoot{display:none;position:fixed;inset:0;z-index:2147483000;align-items:center;justify-content:center;background:#070b09;visibility:visible}
#pbBoot .pbBk{width:min(920px,92vw);display:grid;gap:14px}
#pbBoot .pbBkHead{height:34px;width:42%;border-radius:12px;background:linear-gradient(90deg,#0d1811 25%,#14301f 37%,#0d1811 63%);background-size:400% 100%;animation:pbSh 1.15s ease-in-out infinite}
#pbBoot .pbBkRow{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
#pbBoot .pbBkRow span,#pbBoot .pbBkCard{display:block;border-radius:16px;background:linear-gradient(90deg,#0d1811 25%,#14301f 37%,#0d1811 63%);background-size:400% 100%;animation:pbSh 1.15s ease-in-out infinite}
#pbBoot .pbBkRow span{height:96px}
#pbBoot .pbBkCard{height:120px}
#pbBoot .pbBkGlow{position:absolute;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(0,255,94,.13),transparent 65%);filter:blur(10px)}
@keyframes pbSh{0%{background-position:100% 0}100%{background-position:0 0}}
@media (prefers-reduced-motion: reduce){#pbBoot .pbBkHead,#pbBoot .pbBkRow span,#pbBoot .pbBkCard{animation:none}}
</style>"""

BOOT = """<div id="pbBoot" role="status" aria-label="جاري التحميل">
  <div class="pbBkGlow"></div>
  <div class="pbBk"><div class="pbBkHead"></div><div class="pbBkRow"><span></span><span></span><span></span></div><div class="pbBkCard"></div><div class="pbBkCard"></div></div>
</div>
<script>(function(){var done=false;function ready(){if(done)return;done=true;try{document.documentElement.classList.remove("pb-boot");}catch(e){}var b=document.getElementById("pbBoot");if(b){b.style.display="none";}}function viewReady(){var v=document.getElementById("view");return !!(v&&v.children&&v.children.length);}try{if(viewReady()){setTimeout(ready,40);}else{var n=0,iv=setInterval(function(){if(viewReady()||++n>60){clearInterval(iv);setTimeout(ready,60);}},50);}}catch(e){}window.addEventListener("load",function(){setTimeout(ready,80);});setTimeout(ready,4500);})();</script>"""

def patch_html(p):
    s = io.open(p, encoding="utf-8").read()
    if 'id="pbBoot"' in s:
        print("already", p)
        return
    m = re.search(r"<html([^>]*)>", s)
    if not m:
        raise SystemExit("no <html> in " + p)
    attrs = m.group(1)
    if "pb-boot" not in attrs:
        s = s[:m.start()] + "<html" + attrs + ' class="pb-boot">' + s[m.end():]
    if "</head>" in s:
        s = s.replace("</head>", CSS + "\n</head>", 1)
    else:
        raise SystemExit("no </head> in " + p)
    if "<body>" in s:
        s = s.replace("<body>", "<body>\n" + BOOT, 1)
    else:
        raise SystemExit("no <body> in " + p)
    io.open(p, "w", encoding="utf-8").write(s)
    print("patched", p)

for rel in ["index.html", "ar/index.html", "en/index.html"]:
    patch_html(os.path.join(ROOT, rel))
