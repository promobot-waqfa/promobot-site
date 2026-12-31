/* PromoBot - #/backup: render on direct entry, and never leave a loader stuck forever. */
(function () {
  if (window.__pbBkFix) return;
  window.__pbBkFix = 1;
  function onBackup() {
    var h = (location.hash || "").replace(/^#/, "");
    return h.indexOf("/backup") === 0;
  }
  function paintBackup(force) {
    if (!onBackup()) return false;
    var v = document.getElementById("view");
    if (!v || typeof window.viewBackup !== "function") return false;
    if (!force && v.innerHTML.trim().length) return true;
    try { currentRoute = "backup"; } catch (e) {}
    v.innerHTML = window.viewBackup();
    try { if (typeof bkInstallNav === "function") bkInstallNav(); } catch (e) {}
    try { if (typeof bkNavActive === "function") bkNavActive(); } catch (e) {}
    try { if (typeof bindBackup === "function") bindBackup(); } catch (e) {}
    return true;
  }
  function wrapRender() {
    if (typeof window.render !== "function" || window.render.__pbBkFix) return;
    var orig = window.render;
    var w = function () {
      if (onBackup() && paintBackup(false)) return;
      return orig.apply(this, arguments);
    };
    w.__pbBkFix = 1;
    window.render = w;
  }
  function boot() {
    wrapRender();
    if (!onBackup()) return;
    if (paintBackup(false)) return;
    setTimeout(function () { paintBackup(false); }, 400);
    setTimeout(function () { paintBackup(false); }, 1200);
    setTimeout(function () { paintBackup(false); }, 2400);
  }
  var tries = 0;
  var timer = setInterval(function () {
    wrapRender();
    if (onBackup()) {
      var v = document.getElementById("view");
      if (v && !v.innerHTML.trim().length) paintBackup(false);
    }
    if (++tries > 160) clearInterval(timer);
  }, 250);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 200); });
  } else {
    setTimeout(boot, 200);
  }
  window.addEventListener("load", boot);
  window.addEventListener("hashchange", function () { setTimeout(boot, 60); });

  var skelSince = 0;
  setInterval(function () {
    if (!onBackup()) { skelSince = 0; return; }
    var l = document.getElementById("bkList");
    if (!l) { skelSince = 0; return; }
    var loaded = false;
    try { loaded = !!(window.BK && window.BK.loaded); } catch (e) {}
    if (loaded || !l.querySelector(".skel")) { skelSince = 0; return; }
    if (!skelSince) { skelSince = Date.now(); return; }
    if (Date.now() - skelSince < 12000) return;
    skelSince = 0;
    l.innerHTML = '<div style="font-size:12.5px;color:#ff9b9b;padding:6px 0">\u062a\u0639\u0630\u0651\u0631 \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0646\u0633\u062e \u062d\u062a\u0649 \u0627\u0644\u0622\u0646 \u2014 \u062a\u062d\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u062b\u0645 \u0623\u0639\u062f \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629.</div>'
      + '<button class="btn btn-ghost" id="bkRetryFix" style="margin-top:8px">\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629</button>';
    var b = document.getElementById("bkRetryFix");
    if (b) b.onclick = function () {
      b.disabled = true;
      try { window.BK.loaded = false; window.bkLoad(); } catch (e) {}
      setTimeout(function () { b.disabled = false; }, 4000);
    };
  }, 1000);
})();
