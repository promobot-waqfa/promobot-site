#!/usr/bin/env python3
# site_pages17.py — الهيكل العظمي صار بشكل الهيرو (عنوان، سطرين نص، زرّين، ثلاث بطاقات أرقام) بمقاسات ثابتة.
import io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

CSS = """<style id="pbBootCss">
html.pb-boot .wrap{visibility:hidden}
html.pb-boot #pbBoot{display:flex}
#pbBoot{display:none;position:fixed;inset:0;z-index:2147483000;align-items:flex-start;justify-content:center;background:#070b09;visibility:visible;overflow:hidden}
#pbBoot .pbBk{width:min(1080px,92vw);padding-top:96px;display:block}
#pbBoot .pbBkGlow{position:absolute;top:-120px;inset-inline-start:50%;transform:translateX(-50%);width:640px;height:640px;border-radius:50%;background:radial-gradient(circle,rgba(0,255,94,.12),transparent 65%);filter:blur(14px);pointer-events:none}
#pbBoot .b{display:block;border-radius:12px;background:linear-gradient(90deg,#0d1811 25%,#16321f 37%,#0d1811 63%);background-size:400% 100%;animation:pbSh 1.15s ease-in-out infinite}
#pbBoot .pill{width:186px;height:30px;border-radius:999px;margin:0 auto 26px}
#pbBoot .h1a{width:min(760px,86%);height:44px;margin:0 auto 14px;border-radius:14px}
#pbBoot .h1b{width:min(520px,62%);height:44px;margin:0 auto 30px;border-radius:14px}
#pbBoot .tx{width:min(620px,80%);height:15px;margin:0 auto 12px}
#pbBoot .tx2{width:min(460px,60%);height:15px;margin:0 auto 34px}
#pbBoot .cta{display:flex;gap:14px;justify-content:center;margin-bottom:40px}
#pbBoot .cta span{width:158px;height:50px;border-radius:14px}
#pbBoot .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
#pbBoot .cards span{height:104px;border-radius:18px}
@keyframes pbSh{0%{background-position:100% 0}100%{background-position:0 0}}
@media (max-width:640px){
  #pbBoot .pbBk{padding-top:64px}
  #pbBoot .h1a{height:30px}#pbBoot .h1b{height:30px;margin-bottom:22px}
  #pbBoot .cta span{width:132px;height:46px}
  #pbBoot .cards{grid-template-columns:1fr;gap:10px}
  #pbBoot .cards span{height:72px}
}
@media (prefers-reduced-motion: reduce){#pbBoot .b{animation:none}}
</style>"""

BOOT = """<div id="pbBoot" role="status" aria-label="جاري التحميل">
  <div class="pbBkGlow"></div>
  <div class="pbBk">
    <span class="b pill"></span>
    <span class="b h1a"></span>
    <span class="b h1b"></span>
    <span class="b tx"></span>
    <span class="b tx2"></span>
    <div class="cta"><span class="b"></span><span class="b"></span></div>
    <div class="cards"><span class="b"></span><span class="b"></span><span class="b"></span></div>
  </div>
</div>"""

for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    if 'class="b pill"' in s:
        print("already", rel); continue
    s2 = re.sub(r'<style id="pbBootCss">.*?</style>', CSS, s, count=1, flags=re.S)
    if s2 == s:
        sys.exit("site_pages17: pbBootCss not found in " + rel)
    s = s2
    s2 = re.sub(r'<div id="pbBoot"[^>]*>.*?\n</div>\n', BOOT + "\n", s, count=1, flags=re.S)
    if s2 == s:
        sys.exit("site_pages17: pbBoot markup not found in " + rel)
    s = s2
    io.open(p, "w", encoding="utf-8").write(s)
    print("patched", rel)
