#!/usr/bin/env python3
# ai_fix81.py — BOT_BASE الجديد: البوت انتقل من fadehost.app إلى Sillydev.
# كل مسارات الوركر التي تكلّم البوت تمرّ من backendBase()، فالتغيير هنا يكفي.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "BOT_BASE" in s:
    print("already patched")
    sys.exit(0)

OLD = 'function backendBase(env) { return String(env.BACKEND_URL || "").replace(/\\/+$/, ""); }'
NEW = ('// رابط البوت الثابت (Sillydev). يمكن تجاوزه بمتغيّر BOT_BASE في بيئة الوركر.\n'
       'const BOT_BASE = "http://node2.sillydev.co.uk:6429";\n'
       'function backendBase(env) { return String((env && env.BOT_BASE) || BOT_BASE).replace(/\\/+$/, ""); }')
if s.count(OLD) != 1:
    raise SystemExit("backendBase anchor count %d" % s.count(OLD))
s = s.replace(OLD, NEW, 1)

OLD_DIAG = 'hasBackendUrl: !!env.BACKEND_URL, backendHost: String(env.BACKEND_URL || "").replace(/^https?:\\/\\//, "").split("/")[0]'
NEW_DIAG = 'hasBackendUrl: !!backendBase(env), backendHost: String(backendBase(env) || "").replace(/^https?:\\/\\//, "").split("/")[0]'
if s.count(OLD_DIAG) == 1:
    s = s.replace(OLD_DIAG, NEW_DIAG, 1)
else:
    print("diag anchor not found, skipped")

io.open(P, "w", encoding="utf-8").write(s)
print("patched BOT_BASE")
