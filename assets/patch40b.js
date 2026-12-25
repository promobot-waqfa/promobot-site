/* PromoBot patch40b — يوصّل كرت قاعدة المعرفة بصفحة المميزات (بقية الكود في patch40a). */
(function () {
  if (window.__pbKnow40Wired) return;
  window.__pbKnow40Wired = 1;
  function api() { try { return window.__pbKnow40 || null; } catch (e) { return null; } }
  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        var A = api();
        if (A && typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secKnow"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + A.sectionHTML() + out.slice(i); setTimeout(function () { try { A.bind(); } catch (e) {} }, 70); }
        }
      } catch (e) {}
      return out;
    };
  }
  var origBind = window.bindFeat;
  if (typeof origBind === "function") {
    window.bindFeat = function () {
      var r = origBind.apply(this, arguments);
      try { var A = api(); if (A) A.bind(); } catch (e) {}
      return r;
    };
  }
})();
