/* PromoBot — واجهة الزائر غير المسجّل (landing). أيقونات SVG فقط، بلا إيموجي. */
(function () {
  if (window.__pbLd2) return;
  window.__pbLd2 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function toLatin(s) { return String(s || "").replace(/[٠-٩]/g, function (d) { return String(ARD.indexOf(d)); }).replace(/[^0-9]/g, ""); }
  function fmt(n) { n = String(n == null ? "" : n).replace(/[^0-9]/g, ""); if (!n) return "—"; var x = Number(n); if (!isFinite(x)) return n; return x.toLocaleString("en-US"); }
  var SKIP = { CODE: 1, PRE: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1 };
  function latinize(root, force) {
    try {
      if (!root) return;
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var n, list = [];
      while ((n = walker.nextNode())) {
        if (n.nodeValue && /[٠-٩]/.test(n.nodeValue)) {
          var p = n.parentNode;
          if (p && SKIP[p.tagName]) continue;
          if (!force && p && p.closest && p.closest('[dir="ltr"], .mono, bdi')) continue;
          list.push(n);
        }
      }
      for (var i = 0; i < list.length; i++) list[i].nodeValue = list[i].nodeValue.replace(/[٠-٩]/g, function (d) { return String(ARD.indexOf(d)); }).replace(/٬/g, ",");
    } catch (e) {}
  }
  function grabStats() {
    var out = { guilds: null, members: null };
    try {
      var v = document.getElementById("view");
      var t = v ? (v.innerText || "") : "";
      var g = t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*سيرفر/) || t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*servers/i);
      var m = t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*عضو/) || t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*members/i);
      if (g) out.guilds = toLatin(g[1]);
      if (m) out.members = toLatin(m[1]);
    } catch (e) {}
    return out;
  }
  function isGuest() { try { return !localStorage.getItem("promobot_token"); } catch (e) { return true; } }
  function isHome() { var h = String(location.hash || "").replace(/^#/, "").split("?")[0]; return h === "" || h === "/"; }

  var IC = {
    ticket: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M12 6v12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    form: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    store: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 8h16l-1 12H5L4 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    gem: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3h12l3 6-9 12L3 9l3-6z"/><path d="M3 9h18M9 3l3 6 3-6M12 9v12"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    tpl: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/></svg>',
    build: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>'
  };
  var state = { feats: null, stats: null, loaded: false };
  var TICKN = 0;

  function style() {
    if (document.getElementById("pbLd2CSS")) return;
    var st = document.createElement("style");
    st.id = "pbLd2CSS";
    st.textContent =
      ".ld2{max-width:1120px;margin:0 auto;padding:6px 14px 60px;font-family:inherit}" +
      ".ld2-hero{position:relative;overflow:hidden;border:1px solid rgba(0,255,94,.14);border-radius:26px;padding:44px 30px 34px;background:radial-gradient(90% 130% at 85% -10%,rgba(0,255,94,.16),rgba(0,255,94,0) 60%),linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,0))}" +
      "@media(max-width:760px){.ld2-hero{padding:30px 18px 24px;border-radius:20px}}" +
      ".ld2-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;color:#bfffdb;border:1px solid rgba(0,255,94,.3);background:rgba(0,255,94,.08);border-radius:999px;padding:6px 12px}" +
      ".ld2-dot{width:7px;height:7px;border-radius:50%;background:#00ff5e;box-shadow:0 0 0 4px rgba(0,255,94,.15)}" +
      ".ld2 h1{font-size:46px;line-height:1.18;margin:18px 0 12px;font-weight:900;letter-spacing:-.5px}" +
      ".ld2 h1 em{font-style:normal;color:#00ff5e}" +
      "@media(max-width:760px){.ld2 h1{font-size:30px}}" +
      ".ld2-sub{color:#c6ccd6;font-size:15px;line-height:2;max-width:640px;margin:0 0 22px}" +
      "@media(max-width:760px){.ld2-sub{font-size:13.5px}}" +
      ".ld2-cta{display:flex;gap:10px;flex-wrap:wrap;align-items:center}" +
      ".ld2-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:13px 22px;font-size:14px;font-weight:900;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b;box-shadow:0 10px 30px rgba(0,255,94,.22)}" +
      ".ld2-btn.ghost{background:transparent;color:#e9eef5;border:1px solid rgba(255,255,255,.16);box-shadow:none}" +
      ".ld2-trust{display:flex;gap:14px;flex-wrap:wrap;margin-top:18px;color:#8f97a5;font-size:12px}" +
      ".ld2-trust span{display:inline-flex;align-items:center;gap:6px}" +
      ".ld2-trust svg{width:14px;height:14px;color:#00ff5e}" +
      ".ld2-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:26px}" +
      "@media(max-width:760px){.ld2-stats{gap:8px}}" +
      ".ld2-stat{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 14px;background:rgba(255,255,255,.02);text-align:center}" +
      ".ld2-stat b{display:block;font-size:26px;font-weight:900;color:#fff}" +
      "@media(max-width:760px){.ld2-stat b{font-size:19px}}" +
      ".ld2-stat i{font-style:normal;font-size:11.5px;color:#8f97a5}" +
      ".ld2-sec{margin-top:46px}" +
      ".ld2-h2{font-size:24px;font-weight:900;margin:0 0 6px}" +
      "@media(max-width:760px){.ld2-h2{font-size:19px}}" +
      ".ld2-p{color:#8f97a5;font-size:13px;margin:0 0 18px;line-height:1.9}" +
      ".ld2-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}" +
      "@media(max-width:900px){.ld2-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
      "@media(max-width:560px){.ld2-grid{grid-template-columns:1fr}}" +
      ".ld2-card{border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px;background:rgba(255,255,255,.02);transition:.18s}" +
      ".ld2-card:hover{border-color:rgba(0,255,94,.35);transform:translateY(-2px)}" +
      ".ld2-ic{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#00ff5e;border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.07);margin-bottom:12px}" +
      ".ld2-t{font-size:14.5px;font-weight:900;margin-bottom:6px}" +
      ".ld2-d{font-size:12.5px;color:#a9b1bf;line-height:1.95}" +
      ".ld2-tpl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}" +
      "@media(max-width:760px){.ld2-tpl{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
      ".ld2-tplc{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 14px;background:rgba(255,255,255,.02);display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit}" +
      ".ld2-tplc:hover{border-color:rgba(0,255,94,.35)}" +
      ".ld2-cta2{margin-top:44px;border:1px solid rgba(0,255,94,.18);border-radius:22px;padding:30px 24px;text-align:center;background:radial-gradient(80% 120% at 50% 0%,rgba(0,255,94,.12),rgba(0,0,0,0))}" +
      ".ld2-cta2 h3{font-size:22px;margin:0 0 8px;font-weight:900}" +
      ".ld2-cta2 p{color:#a9b1bf;font-size:13px;margin:0 0 18px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function heroHtml() {
    var f = state.feats || [];
    var s2 = state.stats || { guilds: null, members: null, cmds: null };
    if (s2.cmds == null && state.cmds != null) s2.cmds = state.cmds;
    var TPL = [["قيمنق", "Gaming"], ["مجتمع", "Community"], ["صانع محتوى", "Creator"], ["متجر", "Store"]];
    var tplHtml = "";
    for (var j = 0; j < TPL.length; j++) {
      tplHtml += '<a class="ld2-tplc" href="#/templates"><div class="ld2-ic" style="margin:0">' + IC.tpl + "</div><div><div class=\"ld2-t\">" + esc(T(TPL[j][0], TPL[j][1])) + "</div><div class=\"ld2-d\">" + esc(T("قالب جاهز", "Ready template")) + "</div></div></a>";
    }
    var featHtml = "";
    for (var i = 0; i < f.length && i < 6; i++) {
      var it = f[i];
      var icon = [IC.ticket, IC.shield, IC.form, IC.chart, IC.store, IC.bolt][i] || IC.bolt;
      featHtml += '<div class="ld2-card"><div class="ld2-ic">' + icon + "</div>"
        + '<div class="ld2-t">' + esc(it.title_ar || it.key) + "</div>"
        + '<div class="ld2-d">' + esc(String(it.what_it_does || "").slice(0, 130)) + "</div></div>";
    }
    var num = function (v) { return '<bdi dir="ltr" data-h1keep="1" style="font-variant-numeric:tabular-nums">' + fmt(v) + "</bdi>"; };
    return '<div class="ld2-hero">'
      + '<span class="ld2-eyebrow"><span class="ld2-dot"></span>' + esc(T("بوت ديسكورد عربي متكامل", "A complete Arabic-first Discord bot")) + "</span>"
      + "<h1>" + esc(T("أدر", "Run")) + " <span style=\"color:#00ff5e\">" + esc(T("سيرفرك", "your server")) + "</span> " + esc(T("كله من مكان واحد", "from one place")) + "</h1>"
      + '<p class="ld2-sub">' + esc(T("تذاكر، استمارات، حماية، متجر، تحليلات وقوالب جاهزة — عربي وإنجليزي، سريع وبلا تعقيد. تفتح البوت وتشتغل من الموقع على طول.", "Tickets, forms, protection, a store, analytics and ready templates — Arabic and English, fast and simple. Add the bot and run everything from the site.")) + "</p>"
      + '<div class="ld2-cta">'
      + '<a class="ld2-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="ld2-btn ghost" href="#/pricing">' + esc(T("الأسعار", "Pricing")) + "</a>"
      + '<a class="ld2-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="ld2-trust">'
      + "<span>" + IC.gem + esc(T("البريميوم بالدايموند", "Premium with diamonds")) + "</span>"
      + "<span>" + IC.globe + esc(T("عربي وإنجليزي", "Arabic and English")) + "</span>"
      + "<span>" + IC.shield + esc(T("بياناتك عندك", "Your data stays yours")) + "</span></div>"
      + '<div class="ld2-stats">'
      + '<div class="ld2-stat"><b>' + num(s2.guilds) + "</b><i>" + esc(T("سيرفر", "servers")) + "</i></div>"
      + '<div class="ld2-stat"><b>' + num(s2.members) + "</b><i>" + esc(T("عضو", "members")) + "</i></div>"
      + '<div class="ld2-stat"><b>' + num(s2.cmds) + "</b><i>" + esc(T("أمر", "commands")) + "</i></div>"
      + "</div></div>"
      + '<section class="ld2-sec"><h2 class="ld2-h2">' + esc(T("وش يسوي لك", "What it does for you")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("ميزات جاهزة تشتغل من أول دقيقة — من سجل ميزات البوت نفسه.", "Ready features from day one — straight from the bot's own feature registry.")) + "</p>"
      + '<div class="ld2-grid">' + (featHtml || '<div class="ld2-card"><div class="ld2-d">' + esc(T("جارٍ التحميل…", "Loading…")) + "</div></div>") + "</div></section>"
      + '<section class="ld2-sec"><h2 class="ld2-h2">' + esc(T("قوالب سيرفر جاهزة", "Ready-made server templates")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("اختر نوع سيرفرك والبوت يبني الأقسام والرومات والرتب — ومعاينة قبل أي تغيير.", "Pick your server type and the bot builds the sections, channels and roles — with a preview before anything changes.")) + "</p>"
      + '<div class="ld2-tpl">' + tplHtml + "</div></section>";
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    if (document.getElementById("pbLd2Hero")) return;
    if (!state.stats) { var gs = grabStats(); if (gs.guilds || gs.members) state.stats = { guilds: gs.guilds, members: gs.members, cmds: state.cmds }; }
    style();
    var h1 = view.querySelector("h1");
    if (!h1) return;
    var hero = h1;
    for (var k = 0; k < 4; k++) { if (hero.parentElement && hero.parentElement !== view && hero.parentElement.innerText && hero.parentElement.innerText.length < 1600) hero = hero.parentElement; else break; }
    var box = document.createElement("div");
    box.id = "pbLd2Hero";
    box.innerHTML = heroHtml();
    hero.replaceWith(box);
    box.setAttribute("data-pbld", "1");
    latinize(view, true);
  }

  function readStats() {
    try {
      var v = document.getElementById("view");
      if (!v) return;
      var nums = (v.innerText || "").match(/[\d٠-٩,٬]{1,9}/g) || [];
      return nums;
    } catch (e) { return []; }
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/features", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.features)) state.feats = j.features;
    } catch (e) {}
    try {
      var r2 = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j2 = await r2.json();
      if (j2 && Array.isArray(j2.commands)) state.cmds = j2.commands.length;
    } catch (e) {}
    state.loaded = true;
    try { var h = document.getElementById("pbLd2Hero"); if (h) h.innerHTML = heroHtml(); latinize(document.getElementById("view"), true); } catch (e) {}
    if (isGuest() && isHome()) render();
  }

  function tick() {
    try {
      if (!isGuest() || !isHome()) return;
      if (!document.getElementById("pbLd2Hero")) render();
      else { TICKN++; if (TICKN % 2 === 0) latinize(document.getElementById("view"), true); }
    } catch (e) {}
  }
  function boot() {
    load();
    try { setInterval(tick, 1200); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
