/* PromoBot: real English strings for the forms page (no fragment replacement). */
(function () {
  if (window.__pbPatch5) return;
  window.__pbPatch5 = true;
  var T = {
    "اختر النوع، عدّل الأسئلة والشروط، واحفظ. البوت ينشر اللوحة في قناة النشر تلقائياً.": "Choose the type, edit the questions and conditions, then save. The bot posts the panel to the publish channel automatically.",
    "تقديم": "Application",
    "فيد باك": "Feedback",
    "شكوى": "Complaint",
    "قالب جاهز": "Ready template",
    "- اختر قالباً -": "- Choose a template -",
    "تقديم إداري": "Staff application",
    "فريق الدعم": "Support team",
    "مطوّر / بوتات": "Developer / bots",
    "فريق الفعاليات": "Events team",
    "فيد باك وتقييم": "Feedback and rating",
    "انضمام كلان": "Clan join",
    "قناة النشر (اللوحة)": "Publish channel (panel)",
    "قناة القرارات": "Decisions channel",
    "عنوان الاستمارة": "Form title",
    "الرتبة عند القبول": "Role on approval",
    "رتبة معلّقة (اختياري)": "Pending role (optional)",
    "رتبة المراجعين": "Reviewer role",
    "ثريد لكل استمارة": "Thread per form",
    "تصويت المراجعين": "Reviewer voting",
    "الأسئلة (كل سؤال في سطر: نوع: السؤال | خيار1 ; خيار2)": "Questions (one per line: type: question | option1 ; option2)",
    "رسالة القبول (خاص)": "Accept message (DM)",
    "رسالة الرفض (خاص)": "Reject message (DM)",
    "أقل عمر حساب (يوم)": "Min account age (days)",
    "أقل مدة عضوية (يوم)": "Min membership (days)",
    "كولداون (ساعة)": "Cooldown (hours)",
    "أقصى استمارات مفتوحة": "Max open forms",
    "رتب مطلوبة (ID مفصولة بفاصلة)": "Required roles (comma-separated IDs)",
    "رتب ممنوعة (ID مفصولة بفاصلة)": "Blocked roles (comma-separated IDs)",
    "يفتح في (YYYY-MM-DD HH:MM)": "Opens at (YYYY-MM-DD HH:MM)",
    "يغلق في (YYYY-MM-DD HH:MM)": "Closes at (YYYY-MM-DD HH:MM)",
    "سياسة الاسترداد · Refund": "Refund policy",
    "سياسة الاسترداد": "Refund policy"
  };
  function apply() {
    try {
      if (typeof AR2EN !== "undefined" && AR2EN) {
        for (var k in T) { if (Object.prototype.hasOwnProperty.call(T, k)) AR2EN[k] = T[k]; }
      }
      if (typeof translateDom === "function") translateDom();
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(apply, 300); });
  else setTimeout(apply, 300);
  window.addEventListener("hashchange", function () { setTimeout(apply, 700); });
})();
