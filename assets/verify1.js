/* PromoBot — صفحة التحقق: المحتوى من سجل أوامر البوت نفسه (/verify). */
(function () {
  if (window.__pbVf1) return;
  window.__pbVf1 = 1;
  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === "/verify") window.__pbVfWanted = 1; } catch (e) {}
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function isVf() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === "/verify"; }
  var state = { cmd: null };

  function style() {
    if (document.getElementById("pbVf1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbVf1CSS";
    st.textContent =
      ".vf1-wrap{max-width:880px;margin:0 auto;padding:8px 0 40px}" +
      ".vf1-hero{border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:22px 20px;background:rgba(0,255,94,.04);margin-bottom:16px}" +
      ".vf1-hero h2{font-size:26px;margin:0 0 8px}" +
      ".vf1-hero p{color:#cfd5df;font-size:13.5px;line-height:2;margin:0}" +
      ".vf1-card{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;background:rgba(255,255,255,.02);margin-bottom:12px}" +
      ".vf1-card h3{font-size:14px;margin:0 0 10px}" +
      ".vf1-step{display:flex;gap:10px;font-size:12.5px;line-height:1.95;color:#cfd5df;margin-bottom:8px}" +
      ".vf1-code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:2px 7px;direction:ltr;display:inline-block}" +
      ".vf1-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}" +
      ".vf1-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:11px 18px;font-size:13px;font-weight:800;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b}" +
      ".vf1-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.16)}" +
      ".vf1-src{font-size:11px;color:var(--muted,#8b93a1);margin-top:12px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var host = document.getElementById("pbTplWrap") || document.getElementById("pbVfWrap");
    if (!host) {
      host = document.createElement("div");
      host.id = "pbVfWrap";
      view.parentNode.insertBefore(host, view.nextSibling);
    }
    view.style.display = "none";
    view = host;
    style();
    var c = state.cmd;
    var desc = c && c.description_ar ? c.description_ar : T("نظام التحقق بكابتشا محلية (بلا خدمة خارجية).", "A local captcha verification system, with no external service.");
    var html = '<div class="vf1-wrap">'
      + '<div class="vf1-hero"><h2>' + esc(T("التحقق", "Verification")) + "</h2><p>" + esc(desc) + "</p></div>"
      + '<div class="vf1-card"><h3>' + esc(T("التشغيل", "Setup")) + "</h3>"
      + '<div class="vf1-step"><b>١</b><span><span class="vf1-code">/verify setup</span> ' + esc(T("يشغّل التحقق على السيرفر.", "turns verification on for the server.")) + "</span></div>"
      + '<div class="vf1-step"><b>٢</b><span><span class="vf1-code">/verify status</span> ' + esc(T("يعرض حالة التحقق الحالية.", "shows the current verification state.")) + "</span></div>"
      + '<div class="vf1-cta"><a class="vf1-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="vf1-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="vf1-src">' + esc(T("الوصف مأخوذ من سجل أوامر البوت نفسه.", "The description comes from the bot's own command registry.")) + "</div></div></div>";
    view.innerHTML = html;
    view.setAttribute("data-pbvf", "1");
    view.setAttribute("data-pbvf", "1");
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) {
        for (var i = 0; i < j.commands.length; i++) if (j.commands[i].name === "verify") { state.cmd = j.commands[i]; break; }
      }
    } catch (e) {}
    if (isVf()) render();
  }

  function nav() {
    try {
      if (document.getElementById("pbVfNav")) return;
      var anchor = document.getElementById("pbTplNav") || document.getElementById("navCmds");
      if (!anchor || !anchor.parentNode) return;
      var a = document.createElement("a");
      a.className = "nav-item";
      a.setAttribute("data-nav", "");
      a.id = "pbVfNav";
      a.href = "#/verify";
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z"/><path d="m9 12 2 2 4-4"/></svg><span></span><span class="ar"></span>';
      var sp = a.querySelectorAll("span");
      if (sp[0]) sp[0].textContent = T("التحقق", "Verification");
      if (sp[1]) sp[1].textContent = T("كابتشا محلية", "Local captcha");
      anchor.parentNode.insertBefore(a, anchor.nextSibling);
    } catch (e) {}
  }
  function active() {
    var a = document.getElementById("pbVfNav");
    if (!a) return;
    if (isVf()) a.classList.add("active"); else a.classList.remove("active");
  }
  var REPIN_UNTIL = Date.now() + 25000; var REPIN_OK = 0; /* REPIN_PAGES2 */
  function repin() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#/verify") !== 0) return;
      if (document.querySelector("[data-pbvf]") && String(location.hash || "") === "#/verify") { REPIN_OK++; if (REPIN_OK >= 3) REPIN_UNTIL = 0; return; }
      if (Date.now() > REPIN_UNTIL) return;
      if (String(location.hash || "") !== "#/verify") location.hash = "#/verify";
    } catch (e) {}
  }
  function tick() {
    repin();
    nav(); active();
    try {
      if (window.__pbVfWanted) {
        try { if (location.hash !== "#/verify") history.replaceState(null, "", "#/verify"); } catch (e) {}
        var host = document.getElementById("pbVfWrap");
        if (!host || !host.getAttribute("data-pbvf")) render();
      }
    } catch (e) {}
  }

  function cleanup() {
    try {
      var host = document.getElementById("pbVfWrap");
      if (host) host.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }

  function boot() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#/verify") === 0) window.__pbVfWanted = 1;
    } catch (e) {}
    document.addEventListener("click", function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (h.indexOf("#/verify") === 0) { window.__pbVfWanted = 1; return; }
        window.__pbVfWanted = 0; cleanup();
      } catch (_) {}
    }, true);

    load();
    document.addEventListener("hashchange", function () { setTimeout(function () { if (isVf()) render(); }, 120); });
    try { setInterval(tick, 900); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();


  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === "/verify") window.__pbVfWanted = 1; } catch (e) {}
