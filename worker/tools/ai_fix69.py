#!/usr/bin/env python3
# ai_fix69.py — BACKEND_URL إلى عنوان البوت العام.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "wrangler.toml")
s = io.open(P, encoding="utf-8").read()
if "promobot.fadehost.app" in s:
    print("already patched")
    sys.exit(0)
old = 'BACKEND_URL = "http://78.154.103.10:17765"'
if s.count(old) != 1:
    raise SystemExit("anchor count %d" % s.count(old))
s = s.replace(old, 'BACKEND_URL = "https://promobot.fadehost.app"')
io.open(P, "w", encoding="utf-8").write(s)
print("patched BACKEND_URL")
