"""The admin diamonds reply reports the bot's balance, not the mirror's.

The bot returns balanceAfter for the job it just ran. The reply uses that as
`after` and derives `before` from it (after - delta), so the pair and the audit
row agree with the bot. Only when the bot gives no balance does it fall back to
the stored copy.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()


def sub(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: %d" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)


sub(
    '''  let after = before + delta;
  try {
    const r = res && res.result ? Number(res.result.balanceAfter) : NaN;
    if (Number.isFinite(r)) after = r;
    else {
      const info = await readBalanceInfo(env, uid);
      if (info && Number.isFinite(Number(info.diamonds))) after = Number(info.diamonds);
    }
  } catch (_) {}''',
    '''  let after = before + delta;
  try {
    const r = res && res.result ? Number(res.result.balanceAfter) : NaN;
    if (Number.isFinite(r)) {
      after = r;
      before = after - delta; // الرقم اللي رجّعه البوت هو المرجع، وقبله مشتق منه
    } else {
      const info = await readBalanceInfo(env, uid);
      if (info && Number.isFinite(Number(info.diamonds))) after = Number(info.diamonds);
    }
  } catch (_) {}''',
    "admin reply uses the bot balance",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix61 applied: admin diamonds reports the bot balance")
