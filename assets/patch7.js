/* PromoBot: Arabic-mode chrome cleanup — no stray English words in the sidebar/labels. */
(function () {
  if (window.__pbPatch7) return;
  window.__pbPatch7 = true;
  var FIX = [
    ["Rep والمزايا", "السمعة والمزايا"],
    ["Log الحماية", "سجل الحماية"]
  ];
  function isAr() {
    try { return typeof LANG === "undefined" || LANG === "ar"; } catch (e) { return true; }
  }
  function apply() {
    try {
      if (!isAr()) return;
      if (typeof I18N !== "undefined" && I18N && I18N.ar) {
        I18N.ar.sub_ranks = "السمعة والمزايا";
        I18N.ar.log_title = "سجل الحماية";
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var t = n.nodeValue;
        if (!t || t.indexOf("Rep") === -1 && t.indexOf("Log") === -1) continue;
        var v = t;
        for (var i = 0; i < FIX.length; i++) v = v.split(FIX[i][0]).join(FIX[i][1]);
        if (v !== t) n.nodeValue = v;
      }
      Array.prototype.slice.call(document.querySelectorAll("button,a,span,div")).forEach(function (el) {
        if (el.children.length) return;
        var t = (el.textContent || "").trim();
        if (t === "More") el.textContent = "المزيد";
      });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(apply, 400); });
  else setTimeout(apply, 400);
  window.addEventListener("hashchange", function () { setTimeout(apply, 800); });
  setInterval(apply, 2500);
})();
