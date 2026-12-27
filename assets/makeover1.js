/* PromoBot — صفحة تجميل السيرفر: تقرأ /makeover من سجل أوامر البوت. ما فيه محتوى مخترع. */
(function () {
  if (window.__pbMo1) return;
  window.__pbMo1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var ROUTE = "/makeover";
  function isMo() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === ROUTE; }
  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === ROUTE) window.__pbMoWanted = 1; } catch (e) {}
  var state = { cmd: null, loaded: false };

  function style() {
    if (document.getElementById("pbMo1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbMo1CSS";
    st.textContent =
      ".mo1-wrap{max-width:900px;margin:0 auto;padding:8px 0 40px}" +
      ".mo1-hero{border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:24px 20px;background:radial-gradient(120% 120% at 100% 0%,rgba(0,255,94,.10),rgba(0,255,94,.02));margin-bottom:16px}" +
      ".mo1-hero h2{font-size:27px;margin:0 0 8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}" +
      ".mo1-hero p{color:#cfd5df;font-size:13.5px;line-height:2;margin:0}" +
      ".mo1-tag{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#00ff5e;border:1px solid rgba(0,255,94,.3);background:rgba(0,255,94,.08);border-radius:8px;padding:2px 8px;direction:ltr;display:inline-block}" +
      ".mo1-note{border:1px dashed rgba(0,255,94,.28);border-radius:16px;padding:16px;background:rgba(0,255,94,.03);font-size:12.8px;line-height:2;color:#cfd5df}" +
      ".mo1-note b{color:#fff}" +
      ".mo1-steps{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;margin-top:14px;background:rgba(255,255,255,.02)}" +
      ".mo1-step{display:flex;gap:10px;font-size:12.5px;line-height:1.95;color:#cfd5df;margin-bottom:8px}" +
      ".mo1-step b{color:#00ff5e}" +
      ".mo1-code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:2px 7px;direction:ltr;display:inline-block}" +
      ".mo1-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}" +
      ".mo1-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:11px 18px;font-size:13px;font-weight:800;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b}" +
      ".mo1-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.16)}" +
      ".mo1-src{font-size:11px;color:var(--muted,#8b93a1);margin-top:12px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var host = document.getElementById("pbMoWrap");
    if (!host) {
      host = document.createElement("div");
      host.id = "pbMoWrap";
      view.parentNode.insertBefore(host, view.nextSibling);
    }
    view.style.display = "none";
    view = host;
    style();
    var c = state.cmd;
    var body;
    if (c && c.description_ar) {
      body = '<div class="mo1-steps">'
        + '<div class="mo1-step"><b>١</b><span><span class="mo1-code">' + esc(c.usage || "/makeover") + "</span></span></div>"
        + (c.hint ? '<div class="mo1-step"><b>٢</b><span>' + esc(c.hint) + "</span></div>" : "")
        + '<div class="mo1-step"><b>٣</b><span>' + esc(T("البوت ينفّذ التجميل على السيرفر.", "the bot applies the makeover to the server.")) + "</span></div>"
        + "</div>";
    } else {
      body = '<div class="mo1-note">'
        + esc(T("الأمر /makeover ما وصل سجل أوامر البوت بعد.", "The /makeover command has not reached the bot's command registry yet."))
        + "<br><b>" + esc(T("هذه الصفحة ما تعرض أي تفاصيل مخترعة — أول ما يسجّل البوت الأمر تظهر تفاصيله هنا تلقائيًا.", "Nothing here is invented — the moment the bot registers the command, its details appear here automatically.")) + "</b>"
        + "</div>";
    }
    var html = '<div class="mo1-wrap">'
      + '<div class="mo1-hero"><h2>' + esc(T("تجميل السيرفر", "Server makeover")) + ' <span class="mo1-tag">/makeover</span></h2><p>'
      + esc(c && c.description_ar ? c.description_ar : T("الصفحة تنتظر تسجيل الأمر /makeover في سجل أوامر البوت.", "This page is waiting for /makeover to be registered in the bot's command registry.")) + "</p></div>"
      + body
      + '<div class="mo1-cta"><a class="mo1-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="mo1-btn ghost" href="#/build">' + esc(T("بناء السيرفر", "Build")) + "</a>"
      + '<a class="mo1-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="mo1-src">' + esc(T("المحتوى من سجل أوامر البوت نفسه (/makeover).", "Content comes from the bot's own command registry (/makeover).")) + "</div></div>";
    view.innerHTML = html;
    view.setAttribute("data-pbmo", "1");
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) {
        for (var i = 0; i < j.commands.length; i++) if (j.commands[i].name === "makeover") { state.cmd = j.commands[i]; break; }
      }
    } catch (e) {}
    state.loaded = true;
    if (isMo()) render();
  }

  function nav() {
    return; /* الرابط مخفي من القائمة: الأمر غير مسجّل في البوت بعد */
    try {
      if (document.getElementById("pbMoNav")) return;
      var anchor = document.getElementById("pbBdNav") || document.getElementById("navCmds");
      if (!anchor || !anchor.parentNode) return;
      var a = document.createElement("a");
      a.className = "nav-item";
      a.setAttribute("data-nav", "");
      a.id = "pbMoNav";
      a.href = "#" + ROUTE;
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2 2 0 0 1-2.8 0l-2.2-2.2a2 2 0 0 1 0-2.8l9.4-9.4z"/><path d="M15 3l6 6"/></svg><span></span><span class="ar"></span>';
      var sp = a.querySelectorAll("span");
      if (sp[0]) sp[0].textContent = T("تجميل السيرفر", "Makeover");
      if (sp[1]) sp[1].textContent = T("تحديث الشكل والتنظيم", "Refresh the look");
      anchor.parentNode.insertBefore(a, anchor.nextSibling);
    } catch (e) {}
  }
  function active() {
    var a = document.getElementById("pbMoNav");
    if (!a) return;
    if (isMo()) a.classList.add("active"); else a.classList.remove("active");
  }
  function tick() {
    nav(); active();
    try {
      if (window.__pbMoWanted) {
        try { if (location.hash !== "#" + ROUTE) history.replaceState(null, "", "#" + ROUTE); } catch (e) {}
        var host = document.getElementById("pbMoWrap");
        if (!host || !host.getAttribute("data-pbmo")) render();
      }
    } catch (e) {}
  }
  function cleanup() {
    try {
      var host = document.getElementById("pbMoWrap");
      if (host) host.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }
  function boot() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#" + ROUTE) === 0) window.__pbMoWanted = 1;
    } catch (e) {}
    document.addEventListener("click", function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (h.indexOf("#" + ROUTE) === 0) { window.__pbMoWanted = 1; return; }
        window.__pbMoWanted = 0; cleanup();
      } catch (_) {}
    }, true);
    load();
    document.addEventListener("hashchange", function () { setTimeout(function () { if (isMo()) render(); }, 120); });
    try { setInterval(tick, 900); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
