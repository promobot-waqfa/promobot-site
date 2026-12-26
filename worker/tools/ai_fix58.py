"""Streak mode is the message condition; channels are a separate field.

The page had merged the two: mode was "any" or "channels", and channels only
counted when mode was "channels". The spec splits them:

  mode      media    a message that carries an attachment
            activity any message
            either   both count
  channels  where it counts; an empty list means every channel

Legacy "any" is translated to "activity" on read and never written back on its
own. A save carrying "any" is stored as "activity"; anything outside the three
values is rejected with bad_mode.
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


sub('var STREAK_DEFAULTS = {\n  on: false, mode: "any",', 'var STREAK_DEFAULTS = {\n  on: false, mode: "activity",', "default mode")

sub(
    '''async function handleStreakSettings(request, env, headers) {''',
    '''var STREAK_MODES = ["media", "activity", "either"];
function streakMode(v) {
  var m = String(v == null ? "" : v).trim().toLowerCase();
  if (m === "any") m = "activity"; // قيمة قديمة: تُترجم عند القراءة، ما تُكتب
  return STREAK_MODES.indexOf(m) >= 0 ? m : "activity";
}

async function handleStreakSettings(request, env, headers) {''',
    "mode helper",
)

sub(
    '''  const st = merged(STREAK_DEFAULTS, r.stored);
  // السعر الفعّال صريحًا: أي جهة تعرضه تقرأه من هنا وما تحتفظ بنسخة
  const price = Math.max(0, Math.trunc(Number(st.shield_price) || 0));
  return json({ settings: st, updated_at: r.updated_at, shield_price: price, currency: "diamonds" }, 200, headers);''',
    '''  const st = merged(STREAK_DEFAULTS, r.stored);
  st.mode = streakMode(st.mode); // للقراءة فقط، الصف ما ينلمس
  if (!Array.isArray(st.channels)) st.channels = st.channels && typeof st.channels === "object" ? Object.keys(st.channels) : [];
  // السعر الفعّال صريحًا: أي جهة تعرضه تقرأه من هنا وما تحتفظ بنسخة
  const price = Math.max(0, Math.trunc(Number(st.shield_price) || 0));
  return json({ settings: st, updated_at: r.updated_at, shield_price: price, currency: "diamonds", modes: STREAK_MODES }, 200, headers);''',
    "settings normalise",
)

sub(
    '''  const patch = body.patch && typeof body.patch === "object" ? body.patch : null;
  if (!patch) return json({ error: "bad_patch" }, 400, headers);
  await ensureAiTables(env);
  const saved = await settingsSave(env, "streak_settings", gid, patch);''',
    '''  const patch = body.patch && typeof body.patch === "object" ? body.patch : null;
  if (!patch) return json({ error: "bad_patch" }, 400, headers);
  if (patch.mode !== undefined) {
    var mv = String(patch.mode == null ? "" : patch.mode).trim().toLowerCase();
    if (mv === "any") mv = "activity";
    if (STREAK_MODES.indexOf(mv) < 0) return json({ error: "bad_mode", message: "وضع الاحتساب غير معروف", modes: STREAK_MODES }, 400, headers);
    patch.mode = mv;
  }
  if (patch.channels !== undefined && !Array.isArray(patch.channels)) return json({ error: "bad_params", message: "القنوات لازم تكون قائمة" }, 400, headers);
  await ensureAiTables(env);
  const saved = await settingsSave(env, "streak_settings", gid, patch);''',
    "save validates mode",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix58 applied: mode vs channels split")
