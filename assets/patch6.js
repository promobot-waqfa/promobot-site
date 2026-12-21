/* PromoBot: English strings for analytics, discovery and tickets chrome. */
(function () {
  if (window.__pbPatch6) return;
  window.__pbPatch6 = true;
  var T = {
    "نمو الأعضاء، أنشط الساعات، وأكثر الأوامر — من بيانات السيرفر.": "Member growth, busiest hours and top commands — from your server's data.",
    "نظرة عامة": "Overview",
    "٧ أيام": "7 days",
    "٣٠ يوم": "30 days",
    "المدة: آخر ٧ أيام": "Range: last 7 days",
    "جاري التحميل…": "Loading…",
    "نمو الأعضاء": "Member growth",
    "ما فيه بيانات نمو بعد.": "No growth data yet.",
    "أنشط الساعات": "Busiest hours",
    "ما فيه بيانات ساعات بعد.": "No hourly data yet.",
    "أكثر الأوامر": "Top commands",
    "ما فيه بيانات أوامر بعد.": "No command data yet.",
    "سيرفرات PromoBot مرتّبة بالدايموند اللي صرفها أصحابها — الأول ياخذ الواجهة.": "PromoBot servers ranked by the diamonds their owners spent — first place takes the front page.",
    "ما فيه سيرفرات منشورة بعد — كن أول واحد.": "No servers published yet — be the first.",
    "سيرفرك": "Your server",
    "انشر سيرفرك: الوصف ورابط الدعوة (دعوة سيرفرك أنت).": "Publish your server: description and invite link (your own server's invite).",
    "نشر": "Publish",
    "إزالة": "Remove",
    "كل المسؤولين": "All staff",
    "الأحدث نشاطًا": "Recently active",
    "الأقدم أولًا": "Oldest first",
    "تجميع: الحالة": "Group: status",
    "تجميع: النوع": "Group: type",
    "بدون تجميع": "No grouping",
    "بدون مسؤول": "Unassigned",
    "دعم عام": "General support",
    "استفسار": "Inquiry",
    "دعم فني": "Technical support",
    "عام": "General"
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
