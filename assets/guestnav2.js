/* PromoBot — قائمة الزائر غير المسجّل: إخفاء «الأوامر» و«الدليل» (ما يفتحان للزائر) وإضافة «الميزات». */
(function () {
  if (window.__pbGuestNav2) return;
  window.__pbGuestNav2 = 1;
  var TARGET = "/features";
  function tok() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }

  function style() {
    if (document.getElementById("pbGuestNav2Css")) return;
    var st = document.createElement("style");
    st.id = "pbGuestNav2Css";
    st.textContent = '#hCmds,#hDocs,#navCmds,#footDocs,a[href="#/cmds"],a[href="#/docs"]{display:none!important}';
    document.head.appendChild(st);
  }
  function run() {
    var guest = !tok();
    if (guest) {
      style();
      ["hCmds", "hDocs", "navCmds", "footDocs"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.style.display = "none";
      });
      var dead = document.querySelectorAll('a[href="#/cmds"],a[href="#/docs"]');
      for (var i = 0; i < dead.length; i++) dead[i].style.display = "none";
    }
    var hdr = document.querySelector("header.topbar");
    if (!hdr || document.getElementById("hFeat")) return;
    var a = document.createElement("a");
    a.id = "hFeat";
    a.href = TARGET;
    a.textContent = T("الميزات", "Features");
    var anchor = document.getElementById("hPricing") || document.getElementById("hContact");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(a, anchor);
    else hdr.appendChild(a);
  }
  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(run, 80); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon);
  else soon();
  document.addEventListener("hashchange", soon);
  var n = 0, iv = setInterval(function () { run(); if (++n > 30) clearInterval(iv); }, 800);
})();
