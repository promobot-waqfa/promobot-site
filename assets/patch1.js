/* PromoBot site patches, loaded after the app bundles. */
(function () {
  try {
    function assets() {
      try {
        if (typeof S === "undefined" || !S) return null;
        return S.tkAssets || S.ctlAssets || null;
      } catch (e) { return null; }
    }
    /* The control page loads its role/channel lists into S.ctlAssets but renders
       from S.tkAssets, which only the ticket pages fill. Fall back to either. */
    window.tkAssets = function () {
      var a = assets();
      if (a && a.roles) return a;
      return { categories: [], channels: [], roles: [] };
    };
    function lang() { try { return (typeof LANG !== "undefined" && LANG) || "ar"; } catch (e) { return "ar"; } }
    function fix() {
      try {
        if (String(location.hash || "").indexOf("#/control") !== 0) return;
        var sel = document.getElementById("ctlRoleMember");
        if (!sel) return;
        var a = assets();
        var n = sel.querySelectorAll("option").length;
        var hasRoles = !!(a && a.roles && a.roles.length);
        if (hasRoles && n <= 1 && typeof viewControl === "function" && typeof bindControl === "function") {
          var v = document.getElementById("view");
          if (v) { v.innerHTML = viewControl(); bindControl(); }
          return;
        }
        if (!hasRoles && n <= 1 && !document.getElementById("ctlAssetsNote")) {
          var note = document.createElement("div");
          note.id = "ctlAssetsNote";
          note.className = "card";
          note.style.cssText = "margin:8px 0;padding:10px 12px;font-size:12px;line-height:1.9;color:#ffb3b3;border:1px solid rgba(255,120,120,.35)";
          note.textContent = lang() === "en"
            ? "Roles could not be loaded for this server. Reload the page; if it stays empty the bot is missing the Manage Roles permission in this server."
            : "ما قدرنا نجيب رتب هذا السيرفر. أعد تحميل الصفحة، وإذا بقيت فاضية فتأكد أن البوت عنده صلاحية «إدارة الرتب» في السيرفر.";
          if (sel.parentNode) sel.parentNode.insertBefore(note, sel);
        }
      } catch (e) {}
    }
    document.addEventListener("DOMContentLoaded", fix);
    window.addEventListener("hashchange", function () { setTimeout(fix, 400); });
    setInterval(fix, 900);
  } catch (e) {}
})();
