#!/usr/bin/env python3
# site_pages12.py — tksep1 v=4: التنظيف يخص شريط أدوات صفحة الأدمن فقط، فرابط صفحة السيرفر يبقى ظاهر.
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
    "2LDYp9mD2LEg2LPZitix2YHYsSDYr9in2K7ZhCDYtNix2YrYtyDYp9mE2KPYr9mI2KfYqiDYqNi12YHYrdipINin2YTYo9iv2YXZ"
    "hiDZgdmC2LcgKNmF2Ygg2LHYp9io2Lcg2LXZgdit2Kkg2KfZhNiz2YrYsdmB2LEpICovCiAgICBpZiAoIW9uQWRtaW4oKSkgcmV0"
    "dXJuOwogICAgdmFyIGxpbmtzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnI3ZpZXcgLnRrLWFjdGlvbnMgYVtocmVmPSIj"
    "L2FkbWluL3RpY2tldHMiXScpOwogICAgZm9yICh2YXIgaSA9IDA7IGkgPCBsaW5rcy5sZW5ndGg7IGkrKykgewogICAgICB0cnkg"
    "eyBsaW5rc1tpXS5yZW1vdmUoKTsgfSBjYXRjaCAoZSkgeyBpZiAobGlua3NbaV0ucGFyZW50Tm9kZSkgbGlua3NbaV0ucGFyZW50"
    "Tm9kZS5yZW1vdmVDaGlsZChsaW5rc1tpXSk7IH0KICAgIH0KICB9CgogIC8qIDIpINi12YHYrdipINin2YTYs9mK2LHZgdixOiDY"
    "pdiv2KfYsdipINin2YTYqtiw2KfZg9ixINiq2YHYqtitINmF2YYg2YfZhtin2Iwg2YjYqNizINmE2KPYr9mF2YYg2KfZhNiz2YrY"
    "sdmB2LEgKi8KICBmdW5jdGlvbiBhZGRTZXJ2ZXJMaW5rKCkgewogICAgdmFyIGdpZCA9IHNlcnZlcklkKCk7CiAgICBpZiAoIWdp"
    "ZCkgcmV0dXJuOwogICAgdmFyIHZpZXcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgidmlldyIpOwogICAgaWYgKCF2aWV3KSBy"
    "ZXR1cm47CiAgICBpZiAoIXZpZXcucXVlcnlTZWxlY3RvcigiLnRhZy5hZG1pbiIpKSByZXR1cm47CiAgICBpZiAoZG9jdW1lbnQu"
    "Z2V0RWxlbWVudEJ5SWQoInBiVGtNZ3IiKSkgcmV0dXJuOwogICAgdmFyIGJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoImRp"
    "diIpOwogICAgYm94LmlkID0gInBiVGtNZ3IiOwogICAgYm94LnN0eWxlLmNzc1RleHQgPSAibWFyZ2luOjEycHggMCAwIjsKICAg"
    "IHZhciBhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgiYSIpOwogICAgYS5pZCA9ICJwYlRrTWdyQSI7CiAgICBhLmNsYXNzTmFt"
    "ZSA9ICJidG4gYnRuLWdob3N0IHNtIjsKICAgIGEuc2V0QXR0cmlidXRlKCJocmVmIiwgIiMvYWRtaW4vdGlja2V0cyIpOwogICAg"
    "YS5zdHlsZS50ZXh0RGVjb3JhdGlvbiA9ICJub25lIjsKICAgIGEudGV4dENvbnRlbnQgPSBUKCLYpdiv2KfYsdipINiq2LDYp9mD"
    "2LEg2YfYsNinINin2YTYs9mK2LHZgdixIiwgIk1hbmFnZSB0aGlzIHNlcnZlcidzIHRpY2tldHMiKTsKICAgIGEuYWRkRXZlbnRM"
    "aXN0ZW5lcigiY2xpY2siLCBmdW5jdGlvbiAoKSB7CiAgICAgIHRyeSB7IGxvY2FsU3RvcmFnZS5zZXRJdGVtKEdVSUxEX0tFWSwg"
    "Z2lkKTsgfSBjYXRjaCAoZSkge30KICAgICAgc2V0VGltZW91dChmdW5jdGlvbiAoKSB7IHRyeSB7IGxvY2F0aW9uLnJlbG9hZCgp"
    "OyB9IGNhdGNoIChlKSB7fSB9LCAzMCk7CiAgICB9KTsKICAgIGJveC5hcHBlbmRDaGlsZChhKTsKICAgIHZhciBoZWFkID0gdmll"
    "dy5xdWVyeVNlbGVjdG9yKCIuaGVhZCIpOwogICAgaWYgKGhlYWQgJiYgaGVhZC5wYXJlbnRFbGVtZW50KSBoZWFkLnBhcmVudEVs"
    "ZW1lbnQuaW5zZXJ0QmVmb3JlKGJveCwgaGVhZC5uZXh0U2libGluZyk7CiAgICBlbHNlIHZpZXcuaW5zZXJ0QmVmb3JlKGJveCwg"
    "dmlldy5maXJzdENoaWxkKTsKICB9CgogIGZ1bmN0aW9uIHJ1bigpIHsgdHJ5IHsgY2xlYW5BZG1pbigpOyB9IGNhdGNoIChlKSB7"
    "fSB0cnkgeyBhZGRTZXJ2ZXJMaW5rKCk7IH0gY2F0Y2ggKGUpIHt9IH0KCiAgaWYgKGRvY3VtZW50LnJlYWR5U3RhdGUgPT09ICJs"
    "b2FkaW5nIikgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigiRE9NQ29udGVudExvYWRlZCIsIHJ1bik7CiAgZWxzZSBydW4oKTsK"
    "ICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigiaGFzaGNoYW5nZSIsIGZ1bmN0aW9uICgpIHsgc2V0VGltZW91dChydW4sIDYwKTsg"
    "fSk7CiAgdHJ5IHsKICAgIHZhciB2dyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCJ2aWV3IikgfHwgZG9jdW1lbnQuYm9keTsK"
    "ICAgIG5ldyBNdXRhdGlvbk9ic2VydmVyKGZ1bmN0aW9uICgpIHsgcnVuKCk7IH0pLm9ic2VydmUodncsIHsgY2hpbGRMaXN0OiB0"
    "cnVlLCBzdWJ0cmVlOiB0cnVlIH0pOwogIH0gY2F0Y2ggKGUpIHt9CiAgc2V0SW50ZXJ2YWwocnVuLCA3MDApOwp9KSgpOwo="
)
io.open(os.path.join(ROOT, "assets", "tksep1.js"), "w", encoding="utf-8").write(base64.b64decode(TKSEP).decode("utf-8"))
TAG = '<script src="/assets/tksep1.js?v=4"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    s = io.open(p, encoding="utf-8").read()
    if "tksep1.js?v=4" in s:
        print("already", rel); continue
    if "tksep1.js" in s:
        s = re.sub(r'<script src="/assets/tksep1\.js[^"]*"></script>', TAG, s, count=1)
    else:
        s = s.replace("</body>", TAG + "\n</body>", 1)
    io.open(p, "w", encoding="utf-8").write(s)
    print("patched", rel)
