#!/usr/bin/env python3
# ai_fix89.py — تصحيح شكل صفوف المتصدّرين القادمة من البوت: user_id + rank + name + value.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "lbRowFromBot" in s:
    print("already patched")
    sys.exit(0)

OLD = '''      const slice = live.rows.slice(offset, offset + limit).map(function (x) {
        return { id: String(x.discord_id), discord_id: String(x.discord_id), name: x.name || "", value: Number(x.diamonds) || 0, diamonds: Number(x.diamonds) || 0 };
      });'''
NEW = '''      const lbRowFromBot = function (x, i) {
        const uid = String(x.discord_id || x.user_id || x.id || "");
        const val = Number(x.diamonds != null ? x.diamonds : x.value) || 0;
        return { rank: offset + i + 1, id: uid, user_id: uid, discord_id: uid, name: x.name || x.username || "", value: val, diamonds: val };
      };
      const slice = live.rows.slice(offset, offset + limit).map(lbRowFromBot);'''
if s.count(OLD) != 1:
    raise SystemExit("map anchor %d" % s.count(OLD))
s = s.replace(OLD, NEW, 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched leaderboard row shape")
