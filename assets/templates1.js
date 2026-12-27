/* PromoBot — صفحة القوالب: المحتوى من سجل أوامر البوت نفسه (/template). */
(function () {
  if (window.__pbTpl1) return;
  window.__pbTpl1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function isTpl() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === "/templates"; }


  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === "/templates") window.__pbTplWanted = 1; } catch (e) {}
  var NAMES = [
    { k: "gaming", ar: "قيمنق", en: "Gaming" },
    { k: "community", ar: "مجتمع", en: "Community" },
    { k: "creator", ar: "صانع محتوى", en: "Creator" },
    { k: "store", ar: "متجر", en: "Store" }
  ];
  var ICON = {
    gaming: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="20" height="10" rx="4"/><path d="M7 10v4M5 12h4M16 11h.01M18.5 13h.01"/></svg>',
    community: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M21 20c0-2.5-1.7-4.6-4-5.2"/></svg>',
    creator: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 10l4.5-2.5v9L15 14z"/><rect x="3" y="6" width="12" height="12" rx="3"/></svg>',
    store: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h16l-1 12H5L4 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>'
  };
  var state = { cmd: null, at: 0 };

  function style() {
    if (document.getElementById("pbTpl1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbTpl1CSS";
    st.textContent =
      ".tp1-wrap{max-width:960px;margin:0 auto;padding:8px 0 40px}" +
      ".tp1-hero{border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:22px 20px;background:rgba(0,255,94,.04);margin-bottom:18px}" +
      ".tp1-hero h2{font-size:26px;margin:0 0 8px}" +
      ".tp1-hero p{color:#cfd5df;font-size:13.5px;line-height:2;margin:0}" +
      ".tp1-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}" +
      "@media(max-width:760px){.tp1-grid{grid-template-columns:1fr}}" +
      ".tp1-card{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;background:rgba(255,255,255,.02)}" +
      ".tp1-ico{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--neon,#00ff5e);border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.06);margin-bottom:10px}" +
      ".tp1-name{font-size:15px;font-weight:800;margin-bottom:6px}" +
      ".tp1-sub{font-size:12.5px;color:var(--muted,#8b93a1);line-height:1.9}" +
      ".tp1-steps{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;margin-top:14px;background:rgba(255,255,255,.02)}" +
      ".tp1-steps h3{font-size:14px;margin:0 0 10px}" +
      ".tp1-step{display:flex;gap:10px;font-size:12.5px;line-height:1.95;color:#cfd5df;margin-bottom:8px}" +
      ".tp1-code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:2px 7px;direction:ltr;display:inline-block}" +
      ".tp1-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}" +
      ".tp1-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:11px 18px;font-size:13px;font-weight:800;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b}" +
      ".tp1-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.16)}" +
      ".tp1-src{font-size:11px;color:var(--muted,#8b93a1);margin-top:12px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var host = document.getElementById("pbTplWrap") || document.getElementById("pbVfWrap");
    if (!host) {
      host = document.createElement("div");
      host.id = "pbTplWrap";
      view.parentNode.insertBefore(host, view.nextSibling);
    }
    view.style.display = "none";
    view = host;
    style();
    var c = state.cmd;
    var desc = c && c.description_ar ? c.description_ar : T("قوالب سيرفر جاهزة مع معاينة قبل التطبيق.", "Ready-made server templates with a preview before applying.");
    var html = '<div class="tp1-wrap">'
      + '<div class="tp1-hero"><h2>' + esc(T("القوالب", "Templates")) + "</h2><p>" + esc(desc) + "</p></div>"
      + '<div class="tp1-grid">';
    for (var i = 0; i < NAMES.length; i++) {
      var n = NAMES[i];
      html += '<div class="tp1-card"><div class="tp1-ico">' + ICON[n.k] + "</div>"
        + '<div class="tp1-name">' + esc(T(n.ar, n.en)) + "</div>"
        + '<div class="tp1-sub">' + esc(T("قالب جاهز — عاينه قبل التطبيق.", "A ready template — preview it before applying.")) + "</div></div>";
    }
    html += "</div>"
      + '<div class="tp1-steps"><h3>' + esc(T("كيف تطبّق قالب؟", "How to apply a template?")) + "</h3>"
      + '<div class="tp1-step"><b>١</b><span><span class="tp1-code">/template list</span> ' + esc(T("تعرض القوالب الأربعة.", "lists the four templates.")) + "</span></div>"
      + '<div class="tp1-step"><b>٢</b><span><span class="tp1-code">/template preview</span> ' + esc(T("معاينة القالب قبل أي تغيير.", "preview before anything changes.")) + "</span></div>"
      + '<div class="tp1-step"><b>٣</b><span><span class="tp1-code">/template apply</span> ' + esc(T("يطبّق القالب على السيرفر.", "applies it to the server.")) + "</span></div>"
      + '<div class="tp1-cta"><a class="tp1-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="tp1-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="tp1-src">' + esc(T("الوصف مأخوذ من سجل أوامر البوت نفسه.", "The description comes from the bot's own command registry.")) + "</div></div></div>";
    view.innerHTML = html;
    view.setAttribute("data-pbtpl", "1");
    view.setAttribute("data-pbtpl", "1");
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) {
        for (var i = 0; i < j.commands.length; i++) if (j.commands[i].name === "template") { state.cmd = j.commands[i]; break; }
      }
    } catch (e) {}
    if (isTpl()) render();
  }

  function nav() {
    try {
      if (document.getElementById("pbTplNav")) return;
      var anchor = document.getElementById("navCmds");
      if (!anchor || !anchor.parentNode) return;
      var a = document.createElement("a");
      a.className = "nav-item";
      a.setAttribute("data-nav", "");
      a.id = "pbTplNav";
      a.href = "#/templates";
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/></svg><span></span><span class="ar"></span>';
      var sp = a.querySelectorAll("span");
      if (sp[0]) sp[0].textContent = T("القوالب", "Templates");
      if (sp[1]) sp[1].textContent = T("قوالب سيرفر جاهزة", "Ready-made servers");
      anchor.parentNode.insertBefore(a, anchor.nextSibling);
    } catch (e) {}
  }
  function active() {
    var a = document.getElementById("pbTplNav");
    if (!a) return;
    if (isTpl()) a.classList.add("active"); else a.classList.remove("active");
  }
  var REPIN_UNTIL = Date.now() + 25000; var REPIN_OK = 0; /* REPIN_PAGES2 */
  function repin() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#/templates") !== 0) return;
      if (document.querySelector("[data-pbtpl]") && String(location.hash || "") === "#/templates") { REPIN_OK++; if (REPIN_OK >= 3) REPIN_UNTIL = 0; return; }
      if (Date.now() > REPIN_UNTIL) return;
      if (String(location.hash || "") !== "#/templates") location.hash = "#/templates";
    } catch (e) {}
  }
  function tick() {
    repin();
    nav(); active();
    try {
      if (window.__pbTplWanted) {
        try { if (location.hash !== "#/templates") history.replaceState(null, "", "#/templates"); } catch (e) {}
        var host = document.getElementById("pbTplWrap");
        if (!host || !host.getAttribute("data-pbtpl")) render();
      }
    } catch (e) {}
  }

  function cleanup() {
    try {
      var host = document.getElementById("pbTplWrap");
      if (host) host.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }

  function boot() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#/templates") === 0) window.__pbTplWanted = 1;
    } catch (e) {}
    document.addEventListener("click", function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (h.indexOf("#/templates") === 0) { window.__pbTplWanted = 1; return; }
        window.__pbTplWanted = 0; cleanup();
      } catch (_) {}
    }, true);

    load();
    document.addEventListener("hashchange", function () { setTimeout(function () { if (isTpl()) { render(); } }, 120); });
    try { setInterval(tick, 900); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
