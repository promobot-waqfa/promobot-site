"""Every error response carries an Arabic sentence next to its code.

Routes returned bare internal codes (`bad_guild`, `premium_only`, `poor`, ...).
A page could only show the code, which is meaningless to a member. One hook in
the json() helper now adds `message` to any 4xx/5xx body that has a known code
and no message of its own.

Additive only: the status code and every existing field stay exactly as they
were, so nothing that reads `error`/`code` breaks. A cooldown message carries
the seconds the worker already computes.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()

OLD = '''const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });'''

NEW = '''// جملة عربية لكل كود خطأ: الصفحة تعرضها بدل الكود الداخلي
const ERR_AR = {
  method: "الطريقة غير مدعومة",
  bad_json: "الطلب غير صالح",
  bad_guild: "السيرفر غير صحيح",
  bad_user: "رقم العضو غير صحيح",
  no_user: "ما لقينا العضو",
  bad_params: "البيانات ناقصة أو غير صحيحة",
  bad_patch: "التعديل غير صالح",
  bad_request: "الطلب غير صالح",
  bad_tier: "الباقة غير معروفة",
  tier: "الباقة الحالية ما تسمح بهذا الشي",
  forbidden: "ما عندك صلاحية لهذا الشي",
  premium_only: "هذي الميزة للباقات المدفوعة",
  no_model: "ما فيه نموذج متاح الآن",
  provider_failed: "المزوّد ما رد الآن، جرّب بعد شوي",
  bad_url: "الرابط غير صحيح",
  bad_host: "الرابط ما يصلح",
  fetch_failed: "ما قدرنا نفتح الرابط",
  no_messages: "ما فيه رسالة تُرسل",
  poor: "رصيدك ما يكفي",
  reason_required: "اكتب سبب المنح",
  bad_delta: "المبلغ لازم يكون رقماً غير صفر",
  delta_too_large: "المبلغ أكبر من الحد المسموح في المرة",
  bot_failed: "ما قدرنا ننفّذ التعديل عند البوت",
  cooldown: "جرّب بعد شوي",
  guild_cap: "وصل السيرفر لحد الرسائل اليوم",
  user_cap: "وصلت لحدك اليومي",
  budget: "ميزانية اليوم خلصت",
  no_session: "سجّل دخولك من جديد",
  bad_key: "المفتاح غير صحيح",
  rate_limited: "محاولات كثيرة، جرّب بعد شوي",
  not_found: "ما لقينا هذا الشي",
};

const json = (data, status = 200, headers = {}) => {
  let out = data;
  if (status >= 400 && out && typeof out === "object" && !Array.isArray(out) && out.message === undefined) {
    const code = String(out.error || out.code || "");
    const ar = ERR_AR[code];
    if (ar) {
      if (code === "cooldown" && Number.isFinite(Number(out.retry_after))) {
        out = Object.assign({}, out, { message: "جرّب بعد " + Number(out.retry_after) + " ثانية" });
      } else {
        out = Object.assign({}, out, { message: ar });
      }
    }
  }
  return new Response(JSON.stringify(out), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
};'''

if src.count(OLD) != 1:
    print("FAIL anchor %d" % src.count(OLD))
    sys.exit(1)
src = src.replace(OLD, NEW, 1)
open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix53 applied: arabic message on every error code")
