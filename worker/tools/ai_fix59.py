"""The response's mode is always normalised; the stored value is kept as mode_raw.

Whatever the row holds (legacy "any", "channels", empty), the settings route
answers with mode in {media, activity, either}, both inside settings and at the
top level, and reports what the row actually holds in mode_raw. The row itself
is never rewritten by a read.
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
    '''  const st = merged(STREAK_DEFAULTS, r.stored);
  st.mode = streakMode(st.mode); // للقراءة فقط، الصف ما ينلمس''',
    '''  const st = merged(STREAK_DEFAULTS, r.stored);
  const modeRaw = st.mode == null ? "" : String(st.mode);
  st.mode = streakMode(st.mode); // للقراءة فقط، الصف ما ينلمس''',
    "capture raw mode",
)

sub(
    '''  return json({ settings: st, updated_at: r.updated_at, shield_price: price, currency: "diamonds", modes: STREAK_MODES }, 200, headers);''',
    '''  return json({ settings: st, mode: st.mode, mode_raw: modeRaw, updated_at: r.updated_at, shield_price: price, currency: "diamonds", modes: STREAK_MODES }, 200, headers);''',
    "normalised mode on the response",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix59 applied: mode always normalised, mode_raw keeps the stored value")
