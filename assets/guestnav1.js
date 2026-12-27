/* PromoBot — للزائر غير المسجّل: إخفاء «الأوامر» و«الدليل» من الهيدر ومن أي زر يودّي لهما،
   لأنهما ما يفتحان صفحة إلا بعد تسجيل الدخول. المسجّل يشوفها كما هي. */
(function () {
  if (window.__pbGuestNav) return;
  window.__pbGuestNav = 1;

  function tok() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }

  function hide() {
    if (tok()) return;
    if (window.__pbCmdsPublic || window.__pbDocsPublic) { unhideCmds(); return; }
    ["hCmds", "hDocs", "navCmds", "footDocs"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = "none";
    });
    var links = document.querySelectorAll('a[href="#/cmds"],a[href="#/docs"]');
    for (var i = 0; i < links.length; i++) links[i].style.display = "none";
  }

  function unhideCmds() {
    var ids = ["hCmds", "navCmds"];
    if (window.__pbDocsPublic) ids.push("hDocs", "footDocs");
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) el.style.display = ""; });
    var ls = document.querySelectorAll('a[href="#/cmds"]' + (window.__pbDocsPublic ? ',a[href="#/docs"]' : ''));
    for (var i = 0; i < ls.length; i++) ls[i].style.display = "";
  }

  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(hide, 80); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon);
  else soon();
  document.addEventListener("hashchange", soon);

  var n = 0, iv = setInterval(function () { hide(); if (++n > 30) clearInterval(iv); }, 800);
})();
