#!/usr/bin/env python3
# site_pages11.py — tksep1 v=3: عنصر «إدارة التذاكر» في قائمة الأدمن يبقى مخفي، والوصول صار من صفحة السيرفر.
import base64, io, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TKSEP = (
    "LyogUHJvbW9Cb3Qg4oCUINmB2LXZhCDYpdiv2KfYsdipINiq2LDYp9mD2LEg2KfZhNiz2YrYsdmB2LEg2LnZhiDZgtin2KbZhdip"
    "INin2YTYo9iv2YXZhi4KICAgLSDYtdmB2K3YqSDYp9mE2KPYr9mF2YYgKCMvYWRtaW4pOiDZhti02YrZhCDYsdin2KjYtyDCq9in"
    "2YTYqtiw2KfZg9ixwrsg2KfZhNmE2Yog2YrYrti1INiz2YrYsdmB2LEg2YjYp9it2K8uCiAgIC0g2LXZgdit2Kkg2KfZhNiz2YrY"
    "sdmB2LEgKCMvc2VydmVyLzxpZD4pOiDZhti22YrZgSDYsdin2KjYtyDCq9il2K/Yp9ix2Kkg2KrYsNin2YPYsSDZh9iw2Kcg2KfZ"
    "hNiz2YrYsdmB2LHCuyDZhNij2K/ZhdmGINiw2YTZgyDYp9mE2LPZitix2YHYsSDZgdmC2LcuCiAgIC0g2YXYpyDZhtit2LDZgSDY"
    "o9mKINi12YHYrdipINij2Ygg2YXYs9in2LE6ICMvYWRtaW4vdGlja2V0cyDZitio2YLZiSDYtNi62ZHYp9mEINmF2KvZhCDZhdin"
    "INmH2YguICovCihmdW5jdGlvbiAoKSB7CiAgaWYgKHdpbmRvdy5fX3BiVGtTZXApIHJldHVybjsKICB3aW5kb3cuX19wYlRrU2Vw"
    "ID0gMTsKICB2YXIgR1VJTERfS0VZID0gInByb21vYm90X2d1aWxkIjsKCiAgZnVuY3Rpb24gQVIoKSB7IHJldHVybiAoZG9jdW1l"
    "bnQuZG9jdW1lbnRFbGVtZW50LmxhbmcgfHwgImFyIikuaW5kZXhPZigiYXIiKSA9PT0gMDsgfQogIGZ1bmN0aW9uIFQoYSwgYikg"
    "eyByZXR1cm4gQVIoKSA/IGEgOiBiOyB9CiAgZnVuY3Rpb24gaGFzaCgpIHsgcmV0dXJuIFN0cmluZyhsb2NhdGlvbi5oYXNoIHx8"
    "ICIiKTsgfQogIGZ1bmN0aW9uIG9uQWRtaW4oKSB7IHZhciBoID0gaGFzaCgpOyByZXR1cm4gaC5pbmRleE9mKCIjL2FkbWluIikg"
    "PT09IDAgJiYgaC5pbmRleE9mKCIjL2FkbWluL3RpY2tldHMiKSAhPT0gMDsgfQogIGZ1bmN0aW9uIHNlcnZlcklkKCkgeyB2YXIg"
    "bSA9IGhhc2goKS5tYXRjaCgvXiNcL3NlcnZlclwvKFxkezUsMjV9KS8pOyByZXR1cm4gbSA/IG1bMV0gOiAiIjsgfQoKICAvKiAx"
    "KSDZgtin2KbZhdipINin2YTYo9iv2YXZhjog2YXYpyDZitio2YLZiSDZgdmK2YfYpyDYo9mKINix2KfYqNi3INmK2K7YtSDYqtiw"
    "2KfZg9ixINiz2YrYsdmB2LEg2YjYp9it2K8gKi8KICBmdW5jdGlvbiBjbGVhbkFkbWluKCkgewogICAgLyog2LnZhti12LEg2YLY"
    "p9im2YXYqSDYp9mE2KPYr9mF2YYg2YHZiiDYp9mE2K/YsdisIChuYXZUaWNrZXRzQWRtaW4pINmK2KjZgtmJINmF2K7ZgdmKINmI"
    "2YXYpyDZitmI2LXZhCDZhNij2Yog2YXZg9in2YYgKi8KICAgIHZhciBuYXYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgibmF2"
    "VGlja2V0c0FkbWluIik7CiAgICBpZiAobmF2KSB7CiAgICAgIHRyeSB7IG5hdi5jbGFzc0xpc3QuYWRkKCJoaWRkZW4iKTsgfSBj"
    "YXRjaCAoZSkge30KICAgICAgbmF2LnN0eWxlLmRpc3BsYXkgPSAibm9uZSI7CiAgICAgIGlmIChuYXYuZ2V0QXR0cmlidXRlKCJo"
    "cmVmIikgIT09ICIjIikgbmF2LnNldEF0dHJpYnV0ZSgiaHJlZiIsICIjIik7CiAgICB9CiAgICAvKiDYo9mKINix2KfYqNi3INiq"
    "2LDYp9mD2LEg2LPZitix2YHYsSDYr9in2K7ZhCDYtdmB2K3YqSDYp9mE2KPYr9mF2YYg2YbZgdiz2YcgKi8KICAgIHZhciBsaW5r"
    "cyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJyN2aWV3IGFbaHJlZj0iIy9hZG1pbi90aWNrZXRzIl0nKTsKICAgIGZvciAo"
    "dmFyIGkgPSAwOyBpIDwgbGlua3MubGVuZ3RoOyBpKyspIHsKICAgICAgdHJ5IHsgbGlua3NbaV0ucmVtb3ZlKCk7IH0gY2F0Y2gg"
    "KGUpIHsgaWYgKGxpbmtzW2ldLnBhcmVudE5vZGUpIGxpbmtzW2ldLnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQobGlua3NbaV0pOyB9"
    "CiAgICB9CiAgfQoKICAvKiAyKSDYtdmB2K3YqSDYp9mE2LPZitix2YHYsTog2KXYr9in2LHYqSDYp9mE2KrYsNin2YPYsSDYqtmB"
    "2KrYrSDZhdmGINmH2YbYp9iMINmI2KjYsyDZhNij2K/ZhdmGINin2YTYs9mK2LHZgdixICovCiAgZnVuY3Rpb24gYWRkU2VydmVy"
    "TGluaygpIHsKICAgIHZhciBnaWQgPSBzZXJ2ZXJJZCgpOwogICAgaWYgKCFnaWQpIHJldHVybjsKICAgIHZhciB2aWV3ID0gZG9j"
    "dW1lbnQuZ2V0RWxlbWVudEJ5SWQoInZpZXciKTsKICAgIGlmICghdmlldykgcmV0dXJuOwogICAgaWYgKCF2aWV3LnF1ZXJ5U2Vs"
    "ZWN0b3IoIi50YWcuYWRtaW4iKSkgcmV0dXJuOwogICAgaWYgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJwYlRrTWdyIikpIHJl"
    "dHVybjsKICAgIHZhciBib3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCJkaXYiKTsKICAgIGJveC5pZCA9ICJwYlRrTWdyIjsK"
    "ICAgIGJveC5zdHlsZS5jc3NUZXh0ID0gIm1hcmdpbjoxMnB4IDAgMCI7CiAgICB2YXIgYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1l"
    "bnQoImEiKTsKICAgIGEuaWQgPSAicGJUa01nckEiOwogICAgYS5jbGFzc05hbWUgPSAiYnRuIGJ0bi1naG9zdCBzbSI7CiAgICBh"
    "LnNldEF0dHJpYnV0ZSgiaHJlZiIsICIjL2FkbWluL3RpY2tldHMiKTsKICAgIGEuc3R5bGUudGV4dERlY29yYXRpb24gPSAibm9u"
    "ZSI7CiAgICBhLnRleHRDb250ZW50ID0gVCgi2KXYr9in2LHYqSDYqtiw2KfZg9ixINmH2LDYpyDYp9mE2LPZitix2YHYsSIsICJN"
    "YW5hZ2UgdGhpcyBzZXJ2ZXIncyB0aWNrZXRzIik7CiAgICBhLmFkZEV2ZW50TGlzdGVuZXIoImNsaWNrIiwgZnVuY3Rpb24gKCkg"
    "ewogICAgICB0cnkgeyBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShHVUlMRF9LRVksIGdpZCk7IH0gY2F0Y2ggKGUpIHt9CiAgICAgIHNl"
    "dFRpbWVvdXQoZnVuY3Rpb24gKCkgeyB0cnkgeyBsb2NhdGlvbi5yZWxvYWQoKTsgfSBjYXRjaCAoZSkge30gfSwgMzApOwogICAg"
    "fSk7CiAgICBib3guYXBwZW5kQ2hpbGQoYSk7CiAgICB2YXIgaGVhZCA9IHZpZXcucXVlcnlTZWxlY3RvcigiLmhlYWQiKTsKICAg"
    "IGlmIChoZWFkICYmIGhlYWQucGFyZW50RWxlbWVudCkgaGVhZC5wYXJlbnRFbGVtZW50Lmluc2VydEJlZm9yZShib3gsIGhlYWQu"
    "bmV4dFNpYmxpbmcpOwogICAgZWxzZSB2aWV3Lmluc2VydEJlZm9yZShib3gsIHZpZXcuZmlyc3RDaGlsZCk7CiAgfQoKICBmdW5j"
    "dGlvbiBydW4oKSB7IHRyeSB7IGNsZWFuQWRtaW4oKTsgfSBjYXRjaCAoZSkge30gdHJ5IHsgYWRkU2VydmVyTGluaygpOyB9IGNh"
    "dGNoIChlKSB7fSB9CgogIGlmIChkb2N1bWVudC5yZWFkeVN0YXRlID09PSAibG9hZGluZyIpIGRvY3VtZW50LmFkZEV2ZW50TGlz"
    "dGVuZXIoIkRPTUNvbnRlbnRMb2FkZWQiLCBydW4pOwogIGVsc2UgcnVuKCk7CiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoImhh"
    "c2hjaGFuZ2UiLCBmdW5jdGlvbiAoKSB7IHNldFRpbWVvdXQocnVuLCA2MCk7IH0pOwogIHRyeSB7CiAgICB2YXIgdncgPSBkb2N1"
    "bWVudC5nZXRFbGVtZW50QnlJZCgidmlldyIpIHx8IGRvY3VtZW50LmJvZHk7CiAgICBuZXcgTXV0YXRpb25PYnNlcnZlcihmdW5j"
    "dGlvbiAoKSB7IHJ1bigpOyB9KS5vYnNlcnZlKHZ3LCB7IGNoaWxkTGlzdDogdHJ1ZSwgc3VidHJlZTogdHJ1ZSB9KTsKICB9IGNh"
    "dGNoIChlKSB7fQogIHNldEludGVydmFsKHJ1biwgNzAwKTsKfSkoKTsK"
)
io.open(os.path.join(ROOT, "assets", "tksep1.js"), "w", encoding="utf-8").write(base64.b64decode(TKSEP).decode("utf-8"))
TAG = '<script src="/assets/tksep1.js?v=3"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    if "tksep1.js?v=3" in s:
        print("already", rel); continue
    if "tksep1.js" in s:
        s = re.sub(r'<script src="/assets/tksep1\.js[^"]*"></script>', TAG, s, count=1)
    else:
        s = s.replace("</body>", TAG + "\n</body>", 1)
    io.open(p, "w", encoding="utf-8").write(s)
    print("patched", rel)
