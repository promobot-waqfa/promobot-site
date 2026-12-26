/* PromoBot patch46 — إعادة رسم كروت المميزات بعد وصول الإعدادات
   ---------------------------------------------------------------------------------------------
   المشكلة: الصفحة ترسم #/feat قبل ما توصل الإعدادات من المرآة، فالكروت تطلع بقيم افتراضية
   (وشارة «متوقف» حتى لو الميزة مفعّلة)، وما فيه إعادة رسم لما توصل. النتيجة: أول رسم بعد
   تحديث الصفحة يوريك حالة قديمة.
   الحل: ننتظر وصول S.feat.settings (حتى 5 ثواني)، وأول ما توصل نعيد رسم الصفحة مرة وحدة —
   بشرط إن المستخدم ما بدأ يكتب في حقل، عشان ما نمسح شغله.
*/
(function () {
  if (window.__pbReady46) return;
  window.__pbReady46 = 1;

  function settingsReady() {
    try {
      var s = S && S.feat && S.feat.settings;
      return !!(s && typeof s === "object" && Object.keys(s).length);
    } catch (e) { return false; }
  }
  function typing() {
    try {
      var v = document.getElementById("view");
      var a = document.activeElement;
      if (!v || !a) return false;
      if (!v.contains(a)) return false;
      return /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) || a.isContentEditable;
    } catch (e) { return false; }
  }
  function rerender() {
    try {
      var v = document.getElementById("view");
      if (!v || typeof window.viewFeat !== "function") return false;
      v.innerHTML = viewFeat();
      if (typeof window.bindFeat === "function") bindFeat();
      return true;
    } catch (e) { return false; }
  }

  var orig = window.viewFeat;
  if (typeof orig !== "function") return;

  window.viewFeat = function () {
    var out = orig.apply(this, arguments);
    try {
      if (!settingsReady()) {
        var tries = 0;
        var iv = setInterval(function () {
          tries++;
          if (settingsReady()) {
            clearInterval(iv);
            if (!typing()) rerender();
            return;
          }
          if (tries >= 50) clearInterval(iv); // 5 ثواني وبس
        }, 100);
      }
    } catch (e) {}
    return out;
  };
})();
