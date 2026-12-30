/* PromoBot — فصل إدارة تذاكر السيرفر عن قائمة الأدمن.
   - صفحة الأدمن (#/admin): نشيل رابط «التذاكر» اللي يخص سيرفر واحد.
   - صفحة السيرفر (#/server/<id>): نضيف رابط «إدارة تذاكر هذا السيرفر» لأدمن ذلك السيرفر فقط.
   - ما نحذف أي صفحة أو مسار: #/admin/tickets يبقى شغّال مثل ما هو. */
(function () {
  if (window.__pbTkSep) return;
  window.__pbTkSep = 1;
  var GUILD_KEY = "promobot_guild";

  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }
  function hash() { return String(location.hash || ""); }
  function onAdmin() { var h = hash(); return h.indexOf("#/admin") === 0 && h.indexOf("#/admin/tickets") !== 0; }
  function serverId() { var m = hash().match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }

  /* 1) قائمة الأدمن: ما يبقى فيها أي رابط يخص تذاكر سيرفر واحد */
  function cleanAdmin() {
    /* عنصر قائمة الأدمن في الدرج (navTicketsAdmin) يبقى مخفي وما يوصل لأي مكان */
    var nav = document.getElementById("navTicketsAdmin");
    if (nav) {
      try { nav.classList.add("hidden"); } catch (e) {}
      nav.style.display = "none";
      if (nav.getAttribute("href") !== "#") nav.setAttribute("href", "#");
    }
    /* أي رابط تذاكر سيرفر داخل شريط الأدوات بصفحة الأدمن فقط (مو رابط صفحة السيرفر) */
    if (!onAdmin()) return;
    var links = document.querySelectorAll('#view .tk-actions a[href="#/admin/tickets"]');
    for (var i = 0; i < links.length; i++) {
      try { links[i].remove(); } catch (e) { if (links[i].parentNode) links[i].parentNode.removeChild(links[i]); }
    }
  }

  /* 2) صفحة السيرفر: إدارة التذاكر تفتح من هنا، وبس لأدمن السيرفر */
  function addServerLink() {
    var gid = serverId();
    if (!gid) return;
    var view = document.getElementById("view");
    if (!view) return;
    if (!view.querySelector(".tag.admin")) return;
    if (document.getElementById("pbTkMgr")) return;
    var box = document.createElement("div");
    box.id = "pbTkMgr";
    box.style.cssText = "margin:12px 0 0";
    var a = document.createElement("a");
    a.id = "pbTkMgrA";
    a.className = "btn btn-ghost sm";
    a.setAttribute("href", "#/admin/tickets");
    a.style.textDecoration = "none";
    a.textContent = T("إدارة تذاكر هذا السيرفر", "Manage this server's tickets");
    a.addEventListener("click", function () {
      try { localStorage.setItem(GUILD_KEY, gid); } catch (e) {}
      setTimeout(function () { try { location.reload(); } catch (e) {} }, 30);
    });
    box.appendChild(a);
    var head = view.querySelector(".head");
    if (head && head.parentElement) head.parentElement.insertBefore(box, head.nextSibling);
    else view.insertBefore(box, view.firstChild);
  }

  function run() { try { cleanAdmin(); } catch (e) {} try { addServerLink(); } catch (e) {} }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  window.addEventListener("hashchange", function () { setTimeout(run, 60); });
  try {
    var vw = document.getElementById("view") || document.body;
    new MutationObserver(function () { run(); }).observe(vw, { childList: true, subtree: true });
  } catch (e) {}
  setInterval(run, 700);
})();
