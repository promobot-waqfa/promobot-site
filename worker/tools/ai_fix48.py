"""streak touch must use the worker clock, not a time from the request body.

handleStreakTouch read the day and the timestamp from `body.now`. Anything that
can reach the route with the shared secret could pass a future timestamp and
claim streak days it did not earn, and push `last_day` forward. The bot has no
reason to send it.

Now the route uses its own clock. `body.now` is ignored entirely.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()


def sub(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: %d matches" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)


sub(
    '  const day = aiDay(body.now);',
    '  const day = aiDay(); // ساعة الـ worker فقط: body.now ما تُقرأ',
    "touch day from clock",
)
sub(
    '  const at = Number(body.now) || Date.now();',
    '  const at = Date.now();',
    "touch timestamp from clock",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix48 applied: touch ignores body.now")
