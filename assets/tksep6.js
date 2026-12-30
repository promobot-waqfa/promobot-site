/* PromoBot — تصحيح مسافة تبويبات التذاكر: ما تتداخل مع عنوان الصفحة، وتلتف على الموبايل. */
(function () {
  if (window.__pbTkSep6) return;
  window.__pbTkSep6 = 1;
  var BAR = "display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px;padding-top:2px;position:relative;z-index:3";
  function fix() {
    if (String(location.hash || "").indexOf("#/tickets") !== 0) return;
    var v = document.getElementById("view");
    if (!v) return;
    var t = document.getElementById("pbTkTabs");
    if (t && t.getAttribute("style") !== BAR) t.setAttribute("style", BAR);
    var h = v.querySelector(".head");
    if (h && h.style.marginTop !== "10px") h.style.marginTop = "10px";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix);
  else fix();
  window.addEventListener("hashchange", function () { setTimeout(fix, 80); });
  setInterval(fix, 600);
})();
