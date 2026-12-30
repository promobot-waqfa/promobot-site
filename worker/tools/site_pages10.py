#!/usr/bin/env python3
# site_pages10.py — tksep1 v=2: مراقب أعمق + إعادة محاولة مستمرة (رابط تذاكر السيرفر ما يبقى في قائمة الأدمن).
import base64, io, os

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
    "2KfZg9ixINiz2YrYsdmB2LEg2YjYp9it2K8gKi8KICBmdW5jdGlvbiBjbGVhbkFkbWluKCkgewogICAgaWYgKCFvbkFkbWluKCkp"
    "IHJldHVybjsKICAgIHZhciBsaW5rcyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJyN2aWV3IGFbaHJlZj0iIy9hZG1pbi90"
    "aWNrZXRzIl0nKTsKICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGlua3MubGVuZ3RoOyBpKyspIHsKICAgICAgdHJ5IHsgbGlua3Nb"
    "aV0ucmVtb3ZlKCk7IH0gY2F0Y2ggKGUpIHsgaWYgKGxpbmtzW2ldLnBhcmVudE5vZGUpIGxpbmtzW2ldLnBhcmVudE5vZGUucmVt"
    "b3ZlQ2hpbGQobGlua3NbaV0pOyB9CiAgICB9CiAgfQoKICAvKiAyKSDYtdmB2K3YqSDYp9mE2LPZitix2YHYsTog2KXYr9in2LHY"
    "qSDYp9mE2KrYsNin2YPYsSDYqtmB2KrYrSDZhdmGINmH2YbYp9iMINmI2KjYsyDZhNij2K/ZhdmGINin2YTYs9mK2LHZgdixICov"
    "CiAgZnVuY3Rpb24gYWRkU2VydmVyTGluaygpIHsKICAgIHZhciBnaWQgPSBzZXJ2ZXJJZCgpOwogICAgaWYgKCFnaWQpIHJldHVy"
    "bjsKICAgIHZhciB2aWV3ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoInZpZXciKTsKICAgIGlmICghdmlldykgcmV0dXJuOwog"
    "ICAgaWYgKCF2aWV3LnF1ZXJ5U2VsZWN0b3IoIi50YWcuYWRtaW4iKSkgcmV0dXJuOwogICAgaWYgKGRvY3VtZW50LmdldEVsZW1l"
    "bnRCeUlkKCJwYlRrTWdyIikpIHJldHVybjsKICAgIHZhciBib3ggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCJkaXYiKTsKICAg"
    "IGJveC5pZCA9ICJwYlRrTWdyIjsKICAgIGJveC5zdHlsZS5jc3NUZXh0ID0gIm1hcmdpbjoxMnB4IDAgMCI7CiAgICB2YXIgYSA9"
    "IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoImEiKTsKICAgIGEuaWQgPSAicGJUa01nckEiOwogICAgYS5jbGFzc05hbWUgPSAiYnRu"
    "IGJ0bi1naG9zdCBzbSI7CiAgICBhLnNldEF0dHJpYnV0ZSgiaHJlZiIsICIjL2FkbWluL3RpY2tldHMiKTsKICAgIGEuc3R5bGUu"
    "dGV4dERlY29yYXRpb24gPSAibm9uZSI7CiAgICBhLnRleHRDb250ZW50ID0gVCgi2KXYr9in2LHYqSDYqtiw2KfZg9ixINmH2LDY"
    "pyDYp9mE2LPZitix2YHYsSIsICJNYW5hZ2UgdGhpcyBzZXJ2ZXIncyB0aWNrZXRzIik7CiAgICBhLmFkZEV2ZW50TGlzdGVuZXIo"
    "ImNsaWNrIiwgZnVuY3Rpb24gKCkgewogICAgICB0cnkgeyBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShHVUlMRF9LRVksIGdpZCk7IH0g"
    "Y2F0Y2ggKGUpIHt9CiAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkgeyB0cnkgeyBsb2NhdGlvbi5yZWxvYWQoKTsgfSBjYXRj"
    "aCAoZSkge30gfSwgMzApOwogICAgfSk7CiAgICBib3guYXBwZW5kQ2hpbGQoYSk7CiAgICB2YXIgaGVhZCA9IHZpZXcucXVlcnlT"
    "ZWxlY3RvcigiLmhlYWQiKTsKICAgIGlmIChoZWFkICYmIGhlYWQucGFyZW50RWxlbWVudCkgaGVhZC5wYXJlbnRFbGVtZW50Lmlu"
    "c2VydEJlZm9yZShib3gsIGhlYWQubmV4dFNpYmxpbmcpOwogICAgZWxzZSB2aWV3Lmluc2VydEJlZm9yZShib3gsIHZpZXcuZmly"
    "c3RDaGlsZCk7CiAgfQoKICBmdW5jdGlvbiBydW4oKSB7IHRyeSB7IGNsZWFuQWRtaW4oKTsgfSBjYXRjaCAoZSkge30gdHJ5IHsg"
    "YWRkU2VydmVyTGluaygpOyB9IGNhdGNoIChlKSB7fSB9CgogIGlmIChkb2N1bWVudC5yZWFkeVN0YXRlID09PSAibG9hZGluZyIp"
    "IGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoIkRPTUNvbnRlbnRMb2FkZWQiLCBydW4pOwogIGVsc2UgcnVuKCk7CiAgd2luZG93"
    "LmFkZEV2ZW50TGlzdGVuZXIoImhhc2hjaGFuZ2UiLCBmdW5jdGlvbiAoKSB7IHNldFRpbWVvdXQocnVuLCA2MCk7IH0pOwogIHRy"
    "eSB7CiAgICB2YXIgdncgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgidmlldyIpIHx8IGRvY3VtZW50LmJvZHk7CiAgICBuZXcg"
    "TXV0YXRpb25PYnNlcnZlcihmdW5jdGlvbiAoKSB7IHJ1bigpOyB9KS5vYnNlcnZlKHZ3LCB7IGNoaWxkTGlzdDogdHJ1ZSwgc3Vi"
    "dHJlZTogdHJ1ZSB9KTsKICB9IGNhdGNoIChlKSB7fQogIHNldEludGVydmFsKHJ1biwgNzAwKTsKfSkoKTsK"
)
io.open(os.path.join(ROOT, "assets", "tksep1.js"), "w", encoding="utf-8").write(base64.b64decode(TKSEP).decode("utf-8"))
TAG = '<script src="/assets/tksep1.js?v=2"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    if "tksep1.js?v=2" in s:
        print("already", rel); continue
    if "tksep1.js?v=1" in s:
        s = s.replace('<script src="/assets/tksep1.js?v=1"></script>', TAG, 1)
    elif "tksep1.js" not in s:
        s = s.replace("</body>", TAG + "\n</body>", 1)
    else:
        import re
        s = re.sub(r'<script src="/assets/tksep1\.js[^"]*"></script>', TAG, s, count=1)
    io.open(p, "w", encoding="utf-8").write(s)
    print("patched", rel)
