/* PromoBot — صفحة بناء السيرفر: المحتوى من سجل أوامر البوت نفسه (/build). */
(function () {
  if (window.__pbBd1) return;
  window.__pbBd1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var ROUTE = "/build";
  function isBd() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === ROUTE; }
  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === ROUTE) window.__pbBdWanted = 1; } catch (e) {}

  var PARTS = [
    { ar: "أقسام", en: "Categories", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>' },
    { ar: "رومات", en: "Channels", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 4L8 20M16 4l-2 16M4 9h16M3 15h16"/></svg>' },
    { ar: "رتب", en: "Roles", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7l7-4z"/><path d="M9 12l2 2 4-4"/></svg>' },
    { ar: "صلاحيات", en: "Permissions", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/></svg>' },
    { ar: "إيمبدات", en: "Embeds", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 9h7M7 13h10M7 16h5"/></svg>' },
    { ar: "قوانين", en: "Rules", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3h10a2 2 0 0 1 2 2v16H5V5a2 2 0 0 1 2-2z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>' }
  ];
  var TYPES = [
    { ar: "قيمنق", en: "Gaming", k: "gaming" },
    { ar: "مجتمع", en: "Community", k: "community" },
    { ar: "صانع محتوى", en: "Creator", k: "creator" },
    { ar: "متجر", en: "Store", k: "store" }
  ];
  var state = { cmd: null };

  function style() {
    if (document.getElementById("pbBd1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbBd1CSS";
    st.textContent =
      ".bd1-wrap{max-width:960px;margin:0 auto;padding:8px 0 40px}" +
      ".bd1-hero{border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:24px 20px;background:radial-gradient(120% 120% at 100% 0%,rgba(0,255,94,.10),rgba(0,255,94,.02));margin-bottom:18px}" +
      ".bd1-hero h2{font-size:27px;margin:0 0 8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}" +
      ".bd1-hero p{color:#cfd5df;font-size:13.5px;line-height:2;margin:0}" +
      ".bd1-tag{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#00ff5e;border:1px solid rgba(0,255,94,.3);background:rgba(0,255,94,.08);border-radius:8px;padding:2px 8px;direction:ltr;display:inline-block}" +
      ".bd1-h3{font-size:14px;margin:20px 0 10px;color:#fff}" +
      ".bd1-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}" +
      "@media(max-width:760px){.bd1-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
      ".bd1-card{border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:14px;background:rgba(255,255,255,.02);display:flex;align-items:center;gap:10px}" +
      ".bd1-ico{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--neon,#00ff5e);border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.06);flex:0 0 auto}" +
      ".bd1-name{font-size:13.5px;font-weight:800}" +
      ".bd1-steps{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;margin-top:14px;background:rgba(255,255,255,.02)}" +
      ".bd1-step{display:flex;gap:10px;font-size:12.5px;line-height:1.95;color:#cfd5df;margin-bottom:8px}" +
      ".bd1-step b{color:#00ff5e}" +
      ".bd1-code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:2px 7px;direction:ltr;display:inline-block}" +
      ".bd1-types{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}" +
      ".bd1-type{font-size:12.5px;border:1px solid rgba(0,255,94,.25);color:#dfffe9;background:rgba(0,255,94,.05);border-radius:999px;padding:6px 12px}" +
      ".bd1-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}" +
      ".bd1-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:11px 18px;font-size:13px;font-weight:800;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b}" +
      ".bd1-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.16)}" +
      ".bd1-src{font-size:11px;color:var(--muted,#8b93a1);margin-top:12px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var host = document.getElementById("pbBdWrap");
    if (!host) {
      host = document.createElement("div");
      host.id = "pbBdWrap";
      view.parentNode.insertBefore(host, view.nextSibling);
    }
    view.style.display = "none";
    view = host;
    style();
    var c = state.cmd;
    var desc = c && c.description_ar ? c.description_ar : T("يبني سيرفر كامل حسب نوعه.", "Builds a complete server by type.");
    var html = '<div class="bd1-wrap">'
      + '<div class="bd1-hero"><h2>' + esc(T("بناء السيرفر", "Server builder")) + ' <span class="bd1-tag">' + esc(T("بدون أوامر", "No commands")) + '</span></h2><p>' + esc(desc) + "</p></div>"
      + '<div class="bd1-h3">' + esc(T("وش يبني لك؟", "What it builds")) + "</div><div class=\"bd1-grid\">";
    for (var i = 0; i < PARTS.length; i++) {
      html += '<div class="bd1-card"><div class="bd1-ico">' + PARTS[i].ic + '</div><div class="bd1-name">' + esc(T(PARTS[i].ar, PARTS[i].en)) + "</div></div>";
    }
    html += "</div>"
      + '<div class="bd1-h3">' + esc(T("الأنواع", "Types")) + "</div>"
      + '<div class="bd1-types">';
    for (var j = 0; j < TYPES.length; j++) html += '<span class="bd1-type">' + esc(T(TYPES[j].ar, TYPES[j].en)) + "</span>";
    html += "</div>"
      + '<div class="bd1-steps">'
      + '<div class="bd1-step"><b>' + T("١", "1") + '</b><span>' + esc(T("كلّم المساعد في ديسكورد وقل له: ابنِ سيرفر قيمنق.", "Talk to the assistant in Discord and say: build me a gaming server.")) + "</span></div>"
      + '<div class="bd1-step"><b>' + T("٢", "2") + '</b><span>' + esc(T("أرسل له صورة سيرفر يعجبك وقل له: ابنِ مثلها.", "Send it a screenshot of a server you like and say: build one like this.")) + "</span></div>"
      + '<div class="bd1-step"><b>' + T("٣", "3") + '</b><span>' + esc(T("المساعد يبني ويأكد لك.", "The assistant builds it and confirms with you.")) + "</span></div>"
      + '<div class="bd1-cta"><a class="bd1-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="bd1-btn ghost" href="#/templates">' + esc(T("القوالب", "Templates")) + "</a>"
      + '<a class="bd1-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="bd1-src">' + esc(T("الوصف مأخوذ من وصف الميزة عند البوت نفسه.", "The description comes from the bot's own feature description.")) + "</div></div></div>";
    view.innerHTML = html;
    view.setAttribute("data-pbbd", "1");
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) {
        for (var i = 0; i < j.commands.length; i++) if (j.commands[i].name === "build") { state.cmd = j.commands[i]; break; }
      }
    } catch (e) {}
    if (isBd()) render();
  }

  function nav() {
    try {
      if (document.getElementById("pbBdNav")) return;
      var anchor = document.getElementById("pbVfNav") || document.getElementById("navCmds");
      if (!anchor || !anchor.parentNode) return;
      var a = document.createElement("a");
      a.className = "nav-item";
      a.setAttribute("data-nav", "");
      a.id = "pbBdNav";
      a.href = "#" + ROUTE;
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span></span><span class="ar"></span>';
      var sp = a.querySelectorAll("span");
      if (sp[0]) sp[0].textContent = T("بناء السيرفر", "Build");
      if (sp[1]) sp[1].textContent = T("سيرفر كامل بضغطة", "A full server in one command");
      anchor.parentNode.insertBefore(a, anchor.nextSibling);
    } catch (e) {}
  }
  function active() {
    var a = document.getElementById("pbBdNav");
    if (!a) return;
    if (isBd()) a.classList.add("active"); else a.classList.remove("active");
  }
  function tick() {
    nav(); active();
    try {
      if (window.__pbBdWanted) {
        try { if (location.hash !== "#" + ROUTE) history.replaceState(null, "", "#" + ROUTE); } catch (e) {}
        var host = document.getElementById("pbBdWrap");
        if (!host || !host.getAttribute("data-pbbd")) render();
      }
    } catch (e) {}
  }
  function cleanup() {
    try {
      var host = document.getElementById("pbBdWrap");
      if (host) host.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }
  function boot() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#" + ROUTE) === 0) window.__pbBdWanted = 1;
    } catch (e) {}
    document.addEventListener("click", function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (h.indexOf("#" + ROUTE) === 0) { window.__pbBdWanted = 1; return; }
        window.__pbBdWanted = 0; cleanup();
      } catch (_) {}
    }, true);
    load();
    document.addEventListener("hashchange", function () { setTimeout(function () { if (isBd()) render(); }, 120); });
    try { setInterval(tick, 900); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
