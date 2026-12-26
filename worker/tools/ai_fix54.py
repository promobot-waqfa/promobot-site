"""Arabic plurals for every duration in an error message.

"جرّب بعد 6 ثانية" is wrong: Arabic agrees the noun with the number.
1 -> ثانية واحدة, 2 -> ثانيتين, 3-10 -> ثوانٍ, 11+ -> ثانية.

pluralAr(n, unit) implements that, and every message that carries a duration
uses it. Digits stay Western (0-9), the same as the numbers the bot prints.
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
    '// جملة عربية لكل كود خطأ: الصفحة تعرضها بدل الكود الداخلي',
    '''// جمع عربي صحيح للمدة: ١ ثانية واحدة، ٢ ثانيتين، ٣-١٠ ثوانٍ، ١١+ ثانية
const AR_UNITS = {
  second: { one: "ثانية واحدة", two: "ثانيتين", few: "ثوانٍ", many: "ثانية" },
  minute: { one: "دقيقة واحدة", two: "دقيقتين", few: "دقائق", many: "دقيقة" },
  hour: { one: "ساعة واحدة", two: "ساعتين", few: "ساعات", many: "ساعة" },
  day: { one: "يوم واحد", two: "يومين", few: "أيام", many: "يوم" },
};
function pluralAr(n, unit) {
  const u = AR_UNITS[unit] || AR_UNITS.second;
  const v = Math.abs(Math.trunc(Number(n) || 0));
  if (v === 1) return u.one;
  if (v === 2) return u.two;
  if (v >= 3 && v <= 10) return v + " " + u.few;
  return v + " " + u.many;
}
function durationAr(sec) {
  const s = Math.abs(Math.trunc(Number(sec) || 0));
  if (s >= 86400) return pluralAr(Math.round(s / 86400), "day");
  if (s >= 3600) return pluralAr(Math.round(s / 3600), "hour");
  if (s >= 60) return pluralAr(Math.round(s / 60), "minute");
  return pluralAr(s, "second");
}

// جملة عربية لكل كود خطأ: الصفحة تعرضها بدل الكود الداخلي''',
    "plural helpers",
)

sub(
    '''      if (code === "cooldown" && Number.isFinite(Number(out.retry_after))) {
        out = Object.assign({}, out, { message: "جرّب بعد " + Number(out.retry_after) + " ثانية" });
      } else {
        out = Object.assign({}, out, { message: ar });
      }''',
    '''      if (Number.isFinite(Number(out.retry_after)) && (code === "cooldown" || code === "user_cap" || code === "guild_cap" || code === "budget")) {
        const when = durationAr(Number(out.retry_after));
        const msg = code === "cooldown" ? "جرّب بعد " + when : ar + "، يفتح بعد " + when;
        out = Object.assign({}, out, { message: msg });
      } else {
        out = Object.assign({}, out, { message: ar });
      }''',
    "duration message",
)

# cooldown base sentence reads better without "يفتح"
sub(
    '  cooldown: "جرّب بعد شوي",',
    '  cooldown: "جرّب بعد شوي",',
    "noop cooldown",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix54 applied: arabic plurals for durations")
