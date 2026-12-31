/* PromoBot - drop a loading skeleton that never fills. */
(function () {
  if (window.__pbSkelFix) return;
  window.__pbSkelFix = 1;
  function clean() {
    var v = document.getElementById("view");
    if (!v) return;
    var list = [].slice.call(v.querySelectorAll(".skel"));
    for (var i = 0; i < list.length; i++) {
      var s = list[i], p = s.parentElement;
      if (!p) continue;
      var txt = (p.innerText || "").trim();
      if (txt.length === 0 && p.querySelectorAll(".skel").length === 1) {
        try { s.remove(); } catch (e) {}
      }
    }
  }
  setInterval(function () { try { clean(); } catch (e) {} }, 800);
  setTimeout(function () { try { clean(); } catch (e) {} }, 2500);
})();
