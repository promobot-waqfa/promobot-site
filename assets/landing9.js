/* PromoBot — واجهة الزائر غير المسجّل (landing). أيقونات SVG فقط، بلا إيموجي. */
(function () {
  if (window.__pbLd2) return;
  window.__pbLd2 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914406999";
  var GAMES_DATA = {};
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
    try {
      var olds = document.querySelectorAll("style");
      for (var q = 0; q < olds.length; q++) {
        var tx = olds[q].textContent || "";
        if (tx.indexOf(".ld2-hero") >= 0 || tx.indexOf(".ld2-sec") >= 0) { if (olds[q].parentNode) olds[q].parentNode.removeChild(olds[q]); }
      }
    } catch (e) {}
    var st = document.createElement("style");
    st.id = "pbLd2CSS";
    st.textContent =
      ".ld2{max-width:1120px;margin:0 auto;padding:6px 14px 118px;font-family:inherit}" +
      "#pbLd2Hero,#pbLd2Hero *{font-family:inherit!important}" +
      "#ld2Sticky{font-family:inherit!important}" +
      ".ld2-tab{font-family:inherit!important}" +
      ".ld2-hero{position:relative;overflow:hidden;border:1px solid rgba(0,255,94,.14);border-radius:26px;padding:44px 30px 34px;background:radial-gradient(90% 130% at 85% -10%,rgba(0,255,94,.16),rgba(0,255,94,0) 60%),linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,0))}" +
      "@media(max-width:760px){.ld2-hero{padding:30px 18px 24px;border-radius:20px}}" +
      ".ld2-eyebrow{display:inline-flex!important;align-items:center;gap:8px!important;font-size:12px;font-weight:800;color:#bfffdb;border:1px solid rgba(0,255,94,.3);background:rgba(0,255,94,.08);border-radius:999px;padding:6px 12px}" +
      ".ld2-dot{width:7px;height:7px;border-radius:50%;background:#00ff5e;box-shadow:0 0 0 4px rgba(0,255,94,.15)}" +
      ".ld2 h1{font-size:46px;line-height:1.18;margin:18px 0 12px;font-weight:900;letter-spacing:-.5px}" +
      ".ld2 h1 em{font-style:normal;color:#00ff5e}" +
      "@media(max-width:760px){.ld2 h1{font-size:30px}}" +
      ".ld2-sub{color:#c6ccd6;font-size:15px;line-height:2;max-width:640px;margin:0 0 22px}" +
      "@media(max-width:760px){.ld2-sub{font-size:13.5px}}" +
      ".ld2-cta{display:flex!important;gap:10px!important;flex-wrap:wrap;align-items:center}" +
      ".ld2-btn{display:inline-flex!important;align-items:center;gap:8px!important;border-radius:14px;padding:13px 22px;font-size:14px;font-weight:900;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b;box-shadow:0 10px 30px rgba(0,255,94,.22)}" +
      ".ld2-btn.ghost{background:transparent;color:#e9eef5;border:1px solid rgba(255,255,255,.16);box-shadow:none}" +
      ".ld2-trust{display:flex!important;gap:14px!important;flex-wrap:wrap;margin-top:18px;color:#8f97a5;font-size:12px}" +
      ".ld2-trust span{display:inline-flex!important;align-items:center;gap:6px!important}" +
      ".ld2-trust svg{width:14px;height:14px;color:#00ff5e}" +
      ".ld2-stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important;margin-top:26px}" +
      "@media(max-width:760px){.ld2-stats{gap:8px!important}}" +
      ".ld2-stat{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 14px;background:rgba(255,255,255,.02);text-align:center}" +
      ".ld2-stat b{display:block!important;font-size:26px;font-weight:900;color:#fff}" +
      "@media(max-width:760px){.ld2-stat b{font-size:19px}}" +
      ".ld2-stat i{font-style:normal;font-size:11.5px;color:#8f97a5}" +
      ".ld2-sec{margin-top:46px}" +
      ".ld2-h2{font-size:24px;font-weight:900;margin:0 0 6px}" +
      "@media(max-width:760px){.ld2-h2{font-size:19px}}" +
      ".ld2-p{color:#8f97a5;font-size:13px;margin:0 0 18px;line-height:1.9}" +
      ".ld2-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}" +
      "@media(max-width:900px){.ld2-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}" +
      "@media(max-width:560px){.ld2-grid{grid-template-columns:1fr!important}}" +
      ".ld2-card{border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px;background:rgba(255,255,255,.02);transition:.18s}" +
      ".ld2-card:hover{border-color:rgba(0,255,94,.35);transform:translateY(-2px)}" +
      ".ld2-ic{width:38px;height:38px;border-radius:12px;display:flex!important;align-items:center;justify-content:center;color:#00ff5e;border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.07);margin-bottom:12px!important}" +
      ".ld2-t{font-size:14.5px;font-weight:900;margin-bottom:6px!important}" +
      ".ld2-d{font-size:12.5px;color:#a9b1bf;line-height:1.95}" +
      ".ld2-tpl{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px!important}" +
      "@media(max-width:760px){.ld2-tpl{grid-template-columns:repeat(2,minmax(0,1fr))!important}}" +
      ".ld2-tplc{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 14px;background:rgba(255,255,255,.02);display:flex!important;align-items:center;gap:10px!important;text-decoration:none;color:inherit}" +
      ".ld2-tplc:hover{border-color:rgba(0,255,94,.35)}" +
      ".ld2-cta2{margin-top:44px;border:1px solid rgba(0,255,94,.18);border-radius:22px;padding:30px 24px;text-align:center;background:radial-gradient(80% 120% at 50% 0%,rgba(0,255,94,.12),rgba(0,0,0,0))}" +
      ".ld2-glow{position:absolute;inset:auto -10% -40% -10%;height:320px;background:radial-gradient(60% 100% at 50% 0%,rgba(0,255,94,.20),rgba(0,255,94,0));filter:blur(30px);pointer-events:none}" +
      ".ld2-rev{opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s ease}" +
      ".ld2-rev.on{opacity:1;transform:none}" +
      "@media(prefers-reduced-motion:reduce){.ld2-rev{opacity:1;transform:none;transition:none}.ld2-tabdot,.ld2-typing span{animation:none!important}}" +
      ".ld2-steps3{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}" +
      "@media(max-width:760px){.ld2-steps3{grid-template-columns:1fr!important}}" +
      ".ld2-step3{border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px;background:rgba(255,255,255,.02);position:relative}" +
      ".ld2-num{width:30px;height:30px;border-radius:50%;display:flex!important;align-items:center;justify-content:center;font-weight:900;font-size:13px;color:#04170b;background:#00ff5e;margin-bottom:10px!important}" +
      ".ld2-tk{border:1px solid rgba(255,255,255,.08);border-radius:18px;overflow:hidden;background:#0d1117}" +
      ".ld2-tkbar{display:flex!important;align-items:center;gap:8px!important;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.07);font-size:12px;color:#9aa3b2}" +
      ".ld2-tkbar i{width:8px;height:8px;border-radius:50%;background:#2f3542;display:inline-block!important;font-style:normal}" +
      ".ld2-tabs{display:flex!important;gap:6px!important;padding:10px 14px 0;flex-wrap:wrap}" +
      ".ld2-tab{font-size:11.5px;font-weight:800;border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:6px 12px;color:#9aa3b2;background:transparent;cursor:pointer}" +
      ".ld2-tab.act{color:#04170b;background:#00ff5e;border-color:#00ff5e}" +
      ".ld2-tkbody{padding:14px}" +
      ".ld2-msg{display:flex!important;gap:10px!important;margin-bottom:12px!important}" +
      ".ld2-av{width:32px;height:32px;border-radius:50%;background:rgba(0,255,94,.15);border:1px solid rgba(0,255,94,.35);display:flex!important;align-items:center;justify-content:center;color:#00ff5e;font-weight:900;font-size:12px;flex:0 0 auto}" +
      ".ld2-mn{font-size:12.5px;font-weight:800;color:#fff;margin-bottom:2px!important}" +
      ".ld2-mn span{font-size:10px;color:#00ff5e;background:rgba(0,255,94,.12);border-radius:5px;padding:1px 5px;margin-inline-start:6px}" +
      ".ld2-mt{font-size:12.5px;color:#c9d0da;line-height:1.9}" +
      ".ld2-embed{border-inline-start:3px solid #00ff5e;background:rgba(255,255,255,.03);border-radius:8px;padding:10px 12px;margin-top:4px}" +
      ".ld2-embed b{display:block!important;font-size:12.5px;color:#fff;margin-bottom:4px!important}" +
      ".ld2-typing{display:inline-flex!important;gap:3px!important;align-items:center}" +
      ".ld2-typing span{width:5px;height:5px;border-radius:50%;background:#00ff5e;opacity:.4;animation:ld2ty 1.1s infinite}" +
      ".ld2-typing span:nth-child(2){animation-delay:.18s}.ld2-typing span:nth-child(3){animation-delay:.36s}" +
      "@keyframes ld2ty{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-2px)}}" +
      ".ld2-why{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}" +
      "@media(max-width:760px){.ld2-why{grid-template-columns:1fr!important}}" +
      ".ld2-whyc{display:flex!important;gap:10px!important;align-items:flex-start;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:14px;background:rgba(255,255,255,.02)}" +
      ".ld2-whyc b{font-size:13px;display:block!important;margin-bottom:3px!important}" +
      ".ld2-whyc span{font-size:12px;color:#a9b1bf;line-height:1.85}" +
      ".ld2-sticky{position:fixed;inset-inline-start:50%;transform:translateX(-50%) translateY(90px);bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:60;display:inline-flex!important;align-items:center;gap:8px!important;border-radius:14px;padding:10px 18px;font-size:13px;font-weight:900;background:#00ff5e;color:#04170b;text-decoration:none;box-shadow:0 14px 40px rgba(0,255,94,.3);opacity:0;transition:.25s}" +
      ".ld2-sticky.on{opacity:1;transform:translateX(-50%) translateY(0)}" +
      "@media(prefers-reduced-motion:reduce){.ld2-sticky{transition:none}}" +
      ".ld2-grp{margin-bottom:22px!important}" +
      ".ld2-grph{display:flex!important;align-items:center;gap:10px!important;margin:0 0 10px}" +
      ".ld2-gico{width:30px;height:30px;border-radius:9px;display:flex!important;align-items:center;justify-content:center;color:#00ff5e;border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.07)}" +
      ".ld2-gico svg{width:18px;height:18px}" +
      ".ld2-grpt{font-size:14.5px;font-weight:900}" +
      ".ld2-morebtn{margin-top:8px;font-size:12px;font-weight:800;color:#00ff5e;background:transparent;border:1px solid rgba(0,255,94,.28);border-radius:999px;padding:6px 12px;cursor:pointer}" +
      ".ld2-rest{margin-top:10px;font-size:11.5px;color:#8f97a5;line-height:1.9}" +
      ".ld2-gv{display:grid!important;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)!important;gap:16px!important;align-items:start!important}" +
      "@media(max-width:820px){.ld2-gv{grid-template-columns:1fr!important}}" +
      ".ld2-gvimg{border:1px solid rgba(255,255,255,.09);border-radius:18px;overflow:hidden;background:#0a0e12;display:flex!important;align-items:center!important;justify-content:center!important;min-height:260px}" +
      ".ld2-gvimg img{width:100%;max-width:100%;max-height:460px;height:auto;object-fit:contain;display:block}" +
      ".ld2-gvside{display:flex!important;flex-direction:column!important;gap:12px;align-items:flex-start!important}" +
      ".ld2-gvtabs{display:flex!important;flex-wrap:wrap!important;gap:6px}" +
      ".ld2-gvdesc{margin:0;font-size:13px;color:#a9b1bf;line-height:1.95;border-inline-start:3px solid rgba(0,255,94,.45);padding-inline-start:10px;min-height:52px}" +
      ".ld2-fxtabs{display:flex!important;flex-wrap:wrap!important;gap:6px}" +
      ".ld2-gmore{margin-top:16px}" +
      ".ld2-chip{display:inline-block!important;font-size:11px;font-weight:800;color:#c9d0da;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);border-radius:999px;padding:2px 9px;margin-inline-start:6px;margin-top:4px}" +
      "@media(max-width:760px){.ld2-grp{margin-bottom:26px!important;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,.06)}.ld2-grp:last-child{border-bottom:0}}" +
      ".ld2-cta2 h3{font-size:22px;margin:0 0 8px;font-weight:900}" +
      ".ld2-cta2 p{color:#a9b1bf;font-size:13px;margin:0 0 18px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function tkRow(o) {
    var bd = o.badge ? '<span style="font-size:9.5px;font-weight:900;color:#04170b;background:' + (o.badgeBg || "#00ff5e") + ';border-radius:4px;padding:1px 5px">' + esc(o.badge) + "</span>" : "";
    return '<div style="display:flex;gap:11px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.055)">'
      + '<div style="flex:0 0 38px;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;color:#fff;background:' + o.bg + '">' + esc(o.init) + "</div>"
      + '<div style="min-width:0;flex:1">'
      + '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">'
      + '<b style="font-size:13.5px;font-weight:800;color:' + (o.nameColor || "#f2f3f5") + '">' + esc(o.name) + "</b>" + bd
      + '<span style="font-size:10.5px;color:#949ba4">' + o.time + "</span></div>"
      + '<div style="font-size:12.5px;line-height:1.9;color:#dbdee1;margin-top:4px">' + o.text + "</div>"
      + (o.embed || "") + "</div></div>";
  }
  function tkEmbed(title, line, stars) {
    return '<div style="margin-top:9px;border-inline-start:3px solid #00ff5e;background:rgba(255,255,255,.035);border-radius:8px;padding:10px 12px">'
      + '<b style="display:block;font-size:12.5px;color:#fff;margin-bottom:4px">' + title + "</b>"
      + '<div style="font-size:11.5px;color:#b5bac1;line-height:1.85">' + line + "</div>" + (stars || "") + "</div>";
  }
  function tkNum(m) { return '<span dir="ltr" data-h1keep="1" style="font-variant-numeric:tabular-nums">' + m + "</span>"; }
  function tkHtml(i) {
    var st = '<svg viewBox="0 0 24 24" width="13" height="13" fill="#00ff5e" stroke="none"><path d="M12 2l3 6.5 7 .9-5 4.8 1.2 7L12 17.8 5.8 21.2 7 14.2 2 9.4l7-.9L12 2z"/></svg>';
    var stars = '<div style="display:flex;gap:3px;margin-top:6px">' + st + st + st + st + st + "</div>";
    var MEM = { init: T("م", "M"), name: T("عضو", "Member"), bg: "#5865f2", time: tkNum("12:04") };
    var BOT = { init: "P", name: "PromoBot", badge: "BOT", bg: "#00a838", nameColor: "#00ff5e" };
    var STAFF = { init: T("س", "S"), name: T("سارة", "Sara"), badge: "STAFF", badgeBg: "#f0b232", bg: "#f0b232", nameColor: "#f0b232" };
    function mk(base, extra) { var o = {}; for (var k in base) o[k] = base[k]; for (var k2 in extra) o[k2] = extra[k2]; return o; }
    if (i === 1) {
      return tkRow(mk(BOT, { time: tkNum("12:06"), text: esc(T("تم استلام التذكرة بواسطة سارة.", "Ticket claimed by Sara.")) }))
        + tkRow(mk(STAFF, { time: tkNum("12:07"), text: esc(T("استلمت التذكرة، أطّلع على الطلب الحين وأرد عليك.", "Claimed this ticket, checking your order now and I'll get back to you.")) }));
    }
    if (i === 2) {
      return tkRow(mk(STAFF, { time: tkNum("12:11"), text: esc(T("انحلت المشكلة، أقفل التذكرة.", "All sorted, closing the ticket.")) }))
        + tkRow(mk(BOT, { time: tkNum("12:12"), text: esc(T("أُغلقت التذكرة. قيّم الخدمة من الخاص.", "Ticket closed. Rate the service in DM.")), embed: tkEmbed(esc(T("تقييم 5/5", "Rated 5/5")), esc(T("شكرًا لك، تقييمك يوصل للإدارة.", "Thanks, your rating goes to the team.")), stars) }));
    }
    return tkRow(mk(MEM, { time: tkNum("12:04"), text: esc(T("أبغى مساعدة بخصوص الشراء.", "I need help with a purchase.")) }))
      + tkRow(mk(BOT, { time: tkNum("12:04"), text: esc(T("فتحت لك قناة خاصة. اكتب مشكلتك وفريق الدعم يوصلك.", "Opened a private channel for you. Describe the issue and support will reach you.")), embed: tkEmbed(esc(T("تذكرة", "Ticket")) + " #" + tkNum("0142"), esc(T("النوع: شراء · الأولوية: عادية · الحالة: مفتوحة", "Type: purchase · Priority: normal · Status: open"))) }));
  }

  function bind(root) {
    try {
      var reduce = false;
      try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      var els = root.querySelectorAll(".ld2-rev");
      if (reduce || !("IntersectionObserver" in window)) {
        for (var i = 0; i < els.length; i++) els[i].classList.add("on");
      } else {
        var io = new IntersectionObserver(function (entries) {
          for (var k = 0; k < entries.length; k++) {
            if (entries[k].isIntersecting) {
              (function (el, idx) { setTimeout(function () { el.classList.add("on"); }, (idx % 3) * 90); })(entries[k].target, k);
              io.unobserve(entries[k].target);
            }
          }
        }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
        for (var j = 0; j < els.length; j++) io.observe(els[j]);
      }
      var moreBtns = root.querySelectorAll(".ld2-morebtn");
      for (var b = 0; b < moreBtns.length; b++) {
        moreBtns[b].addEventListener("click", function () {
          try {
            var g = this.getAttribute("data-more");
            var cards = root.querySelectorAll('.ld2-more[data-grp="' + g + '"]');
            for (var c = 0; c < cards.length; c++) cards[c].style.display = "";
            this.style.display = "none";
          } catch (e) {}
        });
      }
      try {
        var fxr = root.querySelector("#ld2Fx");
        if (fxr) {
          fxPaint();
          fxr.addEventListener("click", function (ev) {
            var t2 = ev.target;
            while (t2 && t2 !== fxr && !t2.getAttribute) t2 = t2.parentNode;
            if (!t2 || !t2.getAttribute) return;
            var f = t2.getAttribute("data-fx");
            if (f !== null && f !== undefined && f !== "" && t2.className && String(t2.className).indexOf("ld2-fxtab") >= 0) { FXS.cur = Number(f); fxPaint(); return; }
            var a = t2.getAttribute("data-fx");
            if (a) fxAct(a, t2);
          });
          var prot = fxr.querySelectorAll("[data-p]");
          for (var pp = 0; pp < prot.length; pp++) prot[pp].addEventListener("click", function () { fxAct("prot", this); });
        }
      } catch (e) {}
      var gs = root.querySelector("#ld2Games");
      if (gs) {
        ensureGames();
        try {
          if ("IntersectionObserver" in window) {
            var gio = new IntersectionObserver(function (en) {
              for (var q = 0; q < en.length; q++) if (en[q].isIntersecting) { ensureGames(); gio.unobserve(en[q].target); }
            }, { rootMargin: "300px" });
            gio.observe(gs);
          }
        } catch (e) {}
        var gtabs = root.querySelectorAll(".ld2-gtab");
        for (var gt = 0; gt < gtabs.length; gt++) {
          (function (n) { gtabs[n].addEventListener("click", function () { ensureGames(); paintStage(n); }); })(gt);
        }
        paintStage(0);
        setTimeout(function () { try { paintStage(curStage); } catch (e) {} }, 1500);
      }
      var body = root.querySelector("#ld2TkBody");
      var tabs = root.querySelectorAll(".ld2-tab");
      var idx = 0;
      function show(n) {
        idx = n;
        if (body) body.innerHTML = tkHtml(n);
        for (var t = 0; t < tabs.length; t++) {
          var on = t === n;
          tabs[t].classList.toggle("act", on);
          tabs[t].style.background = on ? "#00ff5e" : "transparent";
          tabs[t].style.borderColor = on ? "#00ff5e" : "rgba(255,255,255,.1)";
          tabs[t].style.color = on ? "#04170b" : "#b5bac1";
        }
      }
      for (var t2 = 0; t2 < tabs.length; t2++) {
        (function (n) { tabs[n].addEventListener("click", function () { try { clearInterval(window.__ld2Tk); } catch (e) {} show(n); }); })(t2);
      }
      if (body) {
        show(0);
        try { clearInterval(window.__ld2Tk); } catch (e) {}
        window.__ld2Tk = setInterval(function () { try { show((idx + 1) % 3); } catch (e) {} }, 4200);
      }
    } catch (e) {}
  }

  function sticky() {
    try {
      if (document.getElementById("ld2Sticky")) return;
      var a = document.createElement("a");
      a.id = "ld2Sticky";
      a.className = "ld2-sticky";
      a.style.fontFamily = "inherit";
      a.href = INVITE;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = T("أضف البوت", "Add the bot");
      document.body.appendChild(a);
      function coversText() {
        var bad = false;
        try {
          var w = a.offsetWidth, h = a.offsetHeight;
          if (!w || !h) return false;
          var left = (window.innerWidth - w) / 2;
          var bottom = window.innerHeight - 20;
          var top = bottom - h;
          var pts = [[left + 6, top + 6], [left + w - 6, top + 6], [left + 6, bottom - 6], [left + w - 6, bottom - 6], [left + w / 2, top + h / 2], [left + w / 2, top + 5], [left + w / 2, bottom - 5]];
          a.style.visibility = "hidden";
          for (var i = 0; i < pts.length; i++) {
            var cr = document.caretRangeFromPoint ? document.caretRangeFromPoint(pts[i][0], pts[i][1]) : null;
            var node = cr && cr.startContainer;
            if (!node || node.nodeType !== 3 || !node.nodeValue || !node.nodeValue.replace(/\s+/g, "").length) continue;
            var el = node.parentElement;
            if (!el || el.closest("#ld2Sticky")) continue;
            var cs = getComputedStyle(el);
            if (cs.visibility === "hidden" || cs.display === "none" || parseFloat(cs.opacity) === 0) continue;
            bad = true; break;
          }
        } catch (e) { bad = false; }
        a.style.visibility = "";
        return bad;
      }
      var queued = 0;
      function upd() {
        queued = 0;
        try {
          var docH = document.documentElement.scrollHeight;
          var nearEnd = (window.scrollY + window.innerHeight) > (docH - 320);
          var show = window.scrollY > 620 && !nearEnd && isGuest() && isHome();
          if (show && coversText()) show = false;
          a.classList.toggle("on", show);
        } catch (e) {}
      }
      function onScroll() {
        if (queued) return;
        queued = 1;
        if (window.requestAnimationFrame) requestAnimationFrame(upd); else setTimeout(upd, 80);
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      setTimeout(upd, 400);
    } catch (e) {}
  }

  var GROUPS = [
    { k: "support", ar: "التذاكر والدعم", en: "Tickets and support", ic: "ticket", keys: ["tickets", "applications", "reports", "reminders"] },
    { k: "admin", ar: "الحماية والإدارة", en: "Protection and admin", ic: "shield", keys: ["protection", "joinGate", "invites", "afk"] },
    { k: "community", ar: "المجتمع والتفاعل", en: "Community and engagement", ic: "users", keys: ["welcome", "reactionRoles", "starboard", "giveaways", "levels", "birthdays", "achievements", "suggestions", "games"] },
    { k: "economy", ar: "الاقتصاد والمتجر", en: "Economy and store", ic: "store", keys: ["store", "streak"] },
    { k: "site", ar: "الإحصاء واللوحة", en: "Stats and dashboard", ic: "chart", keys: ["statsChannels", "counter", "voicePanel", "tempVoice", "autorespond", "scheduled", "boosts", "aiAssistant"] }
  ];
  var ICONS2 = { users: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M21 20c0-2.5-1.7-4.6-4-5.2"/></svg>' };

  function shortLine(txt) {
    var t = String(txt || "").replace(/\s+/g, " ").trim();
    var cut = t.split(/[\u2014\u0614]/)[0];
    if (cut.length > 78) cut = cut.slice(0, 76).replace(/\s+\S*$/, "") + "\u2026";
    return cut || t.slice(0, 78);
  }

  function featGroups() {
    var f = state.feats || [];
    if (!f.length) return '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("وش يسوي لك", "What it does for you")) + '</h2><p class="ld2-p">' + esc(T("جارٍ التحميل…", "Loading…")) + "</p></section>";
    var byKey = {};
    for (var i = 0; i < f.length; i++) byKey[f[i].key] = f[i];
    var html = '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("وش يسوي لك", "What it does for you")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("مجمّعة حسب الاستخدام — من سجل ميزات البوت نفسه.", "Grouped by what you need — straight from the bot's own feature registry.")) + "</p>";
    for (var g = 0; g < GROUPS.length; g++) {
      var grp = GROUPS[g];
      var items = [];
      for (var k = 0; k < grp.keys.length; k++) if (byKey[grp.keys[k]]) items.push(byKey[grp.keys[k]]);
      if (!items.length) continue;
      var icon = ICONS2[grp.ic] || IC[grp.ic] || IC.bolt;
      html += '<div class="ld2-grp"><div class="ld2-grph"><div class="ld2-gico">' + icon + "</div><div class=\"ld2-grpt\">" + esc(T(grp.ar, grp.en)) + "</div></div><div class=\"ld2-grid\">";
      var rest = [];
      for (var m = 0; m < items.length; m++) {
        if (m < 3) {
          html += '<div class="ld2-card ld2-rev"><div class="ld2-t">' + esc(items[m].title_ar || items[m].key) + '</div><div class="ld2-d">' + esc(shortLine(items[m].what_it_does)) + "</div></div>";
        } else { rest.push(items[m]); }
      }
      html += "</div>";
      if (rest.length) {
        html += '<div class="ld2-rest">' + esc(T("أيضًا", "Also")) + ": ";
        for (var r = 0; r < rest.length; r++) html += '<span class="ld2-chip">' + esc(rest[r].title_ar || rest[r].key) + "</span>";
        html += "</div>";
      }
      html += "</div>";
    }
    return html + "</section>";
  }

  var GM_PHASES = [
    { ar: "اللوبي", en: "Lobby" },
    { ar: "الليل", en: "Night" },
    { ar: "النهار", en: "Day" },
    { ar: "التصويت", en: "Vote" },
    { ar: "النتيجة", en: "Result" }
  ];
  var GM_NAMES = [["محمد", "Mohammed"], ["سالم", "Salem"], ["نورة", "Noura"], ["يوسف", "Yousef"], ["مريم", "Mariam"], ["خالد", "Khalid"]];
  var GM_ROLES = [["مافيا", "Mafia"], ["مواطن", "Citizen"], ["مواطن", "Citizen"], ["محقق", "Detective"], ["مواطن", "Citizen"], ["مواطن", "Citizen"]];
  var GM_VOTES = [3, 1, 2, 0, 4, 0];
  var GM = { ph: 0, left: 8, target: 2, t: null };

  function gmLine() {
    var L = [
      ["ستة لاعبين على الطاولة — اكتب .join في الروم والبوت يوزّع الأدوار.", "Six players at the table — type .join and the bot deals the roles."],
      ["المافيا اختارت ضحيتها بالسر… والمدينة نايمة.", "The mafia picked its target in secret… the town sleeps."],
      ["المدينة صحيت — ناقشوا وحدّدوا المشتبه فيهم.", "The town wakes — debate and name your suspects."],
      ["تصويت سري جارٍ — العدّ ظاهر بدون أسماء.", "A secret ballot runs — the tally shows without names."],
      ["المدينة فازت — وكل الأدوار انكشفت على الطاولة.", "The town wins — every role is revealed at the table."]
    ];
    return T(L[GM.ph][0], L[GM.ph][1]);
  }
  function gmPaint(host) {
    try {
      var chip = host.querySelector("#gmChip");
      if (chip) chip.textContent = T(GM_PHASES[GM.ph].ar, GM_PHASES[GM.ph].en);
      var tm = host.querySelector("#gmTimer");
      if (tm) tm.textContent = "0" + GM.left;
      var pl = host.querySelector("#gmPlayers");
      if (pl) {
        pl.style.setProperty("display", "grid", "important");
        pl.style.setProperty("grid-template-columns", window.innerWidth < 430 ? "repeat(2,1fr)" : "repeat(3,1fr)", "important");
        pl.style.setProperty("gap", "8px", "important");
        var html = "";
        for (var i = 0; i < GM_NAMES.length; i++) {
          var dead = GM.ph >= 3 && i === GM.target;
          var tgt = GM.ph === 1 && i === GM.target;
          var revealed = GM.ph === 4;
          var votes = GM.ph === 3 ? GM_VOTES[i] : 0;
          var ini = T(GM_NAMES[i][0], GM_NAMES[i][1]).slice(0, 1);
          var stTxt = dead ? T("خارج", "Out") : (tgt ? T("مستهدف", "Target") : (votes ? T("أصوات " + votes, votes + " votes") : T("حي", "Alive")));
          html += '<div class="gm-p' + (dead ? " dead" : "") + (tgt ? " target" : "") + '">'
            + '<div class="gm-av">' + esc(ini) + "</div>"
            + '<div style="flex:1;min-width:0">'
            + '<div class="gm-nm">' + esc(T(GM_NAMES[i][0], GM_NAMES[i][1])) + "</div>"
            + '<div class="gm-role">' + esc(revealed ? T(GM_ROLES[i][0], GM_ROLES[i][1]) : T("لاعب", "Player")) + "</div>"
            + (votes ? '<div class="gm-bar"><i style="width:' + (votes * 22) + '%"></i></div>' : "")
            + "</div>"
            + '<span class="gm-st' + (tgt ? " tgt" : "") + (dead ? " out" : "") + '">' + esc(stTxt) + "</span>"
            + "</div>";
        }
        pl.innerHTML = html;
      }
      var lg = host.querySelector("#gmLog");
      if (lg) lg.textContent = gmLine();
      var bs = host.querySelectorAll(".gm-b");
      for (var k = 0; k < bs.length; k++) bs[k].className = "gm-b" + (Number(bs[k].getAttribute("data-gm")) === GM.ph ? " on" : "");
    } catch (e) {}
  }
  function gmStep(host) {
    GM.left--;
    if (GM.left <= 0) { GM.ph = (GM.ph + 1) % GM_PHASES.length; GM.left = 8; }
    gmPaint(host);
  }
  function gmInit(host) {
    try {
      if (!host) return;
      var wrap = host.querySelector("#gmWrap");
      if (!wrap) return;
      if (GM.t) { clearInterval(GM.t); GM.t = null; }
      GM.ph = 0; GM.left = 8;
      gmPaint(host);
      wrap.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest(".gm-b") : null;
        if (!b) return;
        GM.ph = Number(b.getAttribute("data-gm")) || 0;
        GM.left = 8;
        gmPaint(host);
      });
      GM.t = setInterval(function () { gmStep(host); }, 1000);
      window.addEventListener("resize", function () { try { gmPaint(host); } catch (e) {} }, { passive: true });
    } catch (e) {}
  }

  var GG = [
    { k: "press", ar: "الضغط", en: "Press", cmd: "/press", line: ["رد فعلك السريع — خمس جولات.", "Your fastest reaction — five rounds."] },
    { k: "speed", ar: "السرعة", en: "Speed", cmd: "/speed", line: ["أول من يكتب الكلمة يفوز بالجولة.", "First to type the word wins the round."] },
    { k: "xo", ar: "إكس أو", en: "Tic-tac-toe", cmd: "/xo", line: ["طاولة بأزرار، بدون أي رسوم.", "A button board, no fees."] },
    { k: "connect4", ar: "كونكت 4", en: "Connect 4", cmd: "/connect4", line: ["أربعة على التوالي — ضد لاعب أو البوت.", "Four in a row — against a player or the bot."] },
    { k: "roulette", ar: "روليت", en: "Roulette", cmd: "/roulette", line: ["دوران على الحظ بلا أي رهان.", "A spin of luck, no betting."] },
    { k: "dice", ar: "نرد", en: "Dice", cmd: "/dice", line: ["كل لاعب يرمي بنفسه، بلا رهان.", "Everyone rolls their own, no bets."] }
  ];
  function ggW(k) {
    if (k === "press") return '<div class="gg-body"><div class="gg-press"><span></span><b>0.32</b></div><div class="gg-dots"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div></div>';
    if (k === "speed") return '<div class="gg-body"><div class="gg-word">سرعة</div><div class="gg-track"><i class="a"></i><i class="b"></i></div><div class="gg-who">أول من كتب: نورة</div></div>';
    if (k === "xo") return '<div class="gg-body"><div class="gg-xo">'
      + '<i class="x">X</i><i class="o">O</i><i></i><i class="o">O</i><i class="x">X</i><i></i><i></i><i></i><i class="x">X</i></div></div>';
    if (k === "connect4") {
      var cells = "";
      for (var i = 0; i < 42; i++) {
        var cls = "";
        if ([31, 32, 33, 34].indexOf(i) >= 0) cls = " r";
        else if ([3, 10, 17, 24].indexOf(i) >= 0) cls = " y";
        else if ([9, 16, 23].indexOf(i) >= 0) cls = " r";
        cells += '<i class="' + cls + '"></i>';
      }
      return '<div class="gg-body"><div class="gg-c4">' + cells + "</div></div>";
    }
    if (k === "roulette") return '<div class="gg-body"><div class="gg-wheel"><span></span></div><div class="gg-res">17</div></div>';
    return '<div class="gg-body"><div class="gg-dice"><i class="d5"></i><i class="d2"></i><i class="d6"></i></div><div class="gg-who">آخر رمية: 5 · 2 · 6</div></div>';
  }
  function ggCards() {
    var out = "";
    for (var i = 0; i < GG.length; i++) {
      out += '<article class="gg">'
        + '<div class="gg-h"><b>' + esc(T(GG[i].ar, GG[i].en)) + "</b><code>" + esc(GG[i].cmd) + "</code></div>"
        + '<p class="gg-p">' + esc(T(GG[i].line[0], GG[i].line[1])) + "</p>"
        + ggW(GG[i].k)
        + "</article>";
    }
    return out;
  }
  var GG_CSS = "<style>"
    + ".gg-grid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:12px!important;margin-top:14px!important}"
    + "@media(max-width:820px){.gg-grid{grid-template-columns:repeat(2,1fr)!important}}"
    + "@media(max-width:460px){.gg-grid{grid-template-columns:1fr!important}}"
    + ".gg{border:1px solid rgba(255,255,255,.07);border-radius:16px;background:linear-gradient(180deg,#141a21,#0b1014);padding:13px;transition:transform .35s,border-color .35s,box-shadow .35s;position:relative;overflow:hidden}"
    + ".gg:hover{transform:translateY(-3px);border-color:rgba(0,255,94,.35);box-shadow:0 14px 34px rgba(0,0,0,.35)}"
    + ".gg-h{display:flex;align-items:center;gap:8px}"
    + ".gg-h b{font-size:13px;font-weight:900;color:#eef3f8}"
    + ".gg-h code{margin-inline-start:auto;font-family:inherit;font-size:10px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.1);border:1px solid rgba(0,255,94,.22);border-radius:6px;padding:1px 6px}"
    + ".gg-p{font-size:11px;color:#8f99a7;line-height:1.7;margin:6px 0 10px}"
    + ".gg-body{height:96px;border-radius:12px;background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.05);display:grid;place-items:center;position:relative;overflow:hidden}"
    + ".gg-press{position:relative;width:56px;height:56px;display:grid;place-items:center}"
    + ".gg-press span{position:absolute;inset:0;border-radius:50%;border:2px solid rgba(0,255,94,.55);animation:ggRing 1.8s ease-out infinite}"
    + "@keyframes ggRing{0%{transform:scale(.75);opacity:.9}100%{transform:scale(1.25);opacity:0}}"
    + ".gg-press b{font-size:12px;font-weight:900;color:#00ff5e;font-variant-numeric:tabular-nums}"
    + ".gg-dots{position:absolute;bottom:8px;display:flex;gap:4px}"
    + ".gg-dots i{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.15)}"
    + ".gg-dots i.on{background:#00ff5e;box-shadow:0 0 8px rgba(0,255,94,.7)}"
    + ".gg-word{font-size:13px;font-weight:900;color:#eef3f8;margin-bottom:8px}"
    + ".gg-track{width:78%;display:flex;gap:6px;align-items:center}"
    + ".gg-track i{height:6px;border-radius:4px;background:linear-gradient(90deg,#00ff5e,#00c2ff);display:block}"
    + ".gg-track i.a{width:62%;animation:ggGrow 1.6s ease-in-out infinite alternate}"
    + ".gg-track i.b{width:34%;background:rgba(255,255,255,.12)}"
    + "@keyframes ggGrow{from{width:38%}to{width:74%}}"
    + ".gg-who{font-size:10px;color:#8f99a7;margin-top:8px}"
    + ".gg-xo{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:4px!important}"
    + ".gg-xo i{width:24px;height:24px;display:grid;place-items:center;border-radius:6px;background:rgba(255,255,255,.04);font-size:12px;font-weight:900;font-style:normal;color:#7d8794}"
    + ".gg-xo i.x{color:#00ff5e;background:rgba(0,255,94,.12)}"
    + ".gg-xo i.o{color:#00c2ff;background:rgba(0,194,255,.12)}"
    + ".gg-c4{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:3px!important}"
    + ".gg-c4 i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.07);display:block}"
    + ".gg-c4 i.r{background:#ff5a5a;box-shadow:0 0 8px rgba(255,90,90,.5)}"
    + ".gg-c4 i.y{background:#ffd166}"
    + ".gg-wheel{width:52px;height:52px;border-radius:50%;background:conic-gradient(#00ff5e 0 45deg,rgba(255,255,255,.08) 45deg 90deg,#00ff5e 90deg 135deg,rgba(255,255,255,.08) 135deg 180deg,#00ff5e 180deg 225deg,rgba(255,255,255,.08) 225deg 270deg,#00ff5e 270deg 315deg,rgba(255,255,255,.08) 315deg 360deg);animation:ggSpin 6s linear infinite;position:relative}"
    + ".gg-wheel span{position:absolute;inset:16px;border-radius:50%;background:#0b1014}"
    + "@keyframes ggSpin{to{transform:rotate(360deg)}}"
    + ".gg-res{position:absolute;font-size:12px;font-weight:900;color:#eef3f8}"
    + ".gg-dice{display:flex;gap:8px}"
    + ".gg-dice i{width:26px;height:26px;border-radius:7px;background:#e7ecf3;display:block;position:relative;animation:ggTumble 2.4s ease-in-out infinite}"
    + ".gg-dice i:nth-child(2){animation-delay:.3s}.gg-dice i:nth-child(3){animation-delay:.6s}"
    + "@keyframes ggTumble{0%,70%,100%{transform:rotate(0)}80%{transform:rotate(18deg)}90%{transform:rotate(-12deg)}}"
    + ".gg-dice i:after{content:\"\";position:absolute;inset:0;border-radius:7px;background-repeat:no-repeat;background-position:center;background-size:70% 70%}"
    + ".gg-dice i.d5:after{background-image:radial-gradient(circle at 26% 26%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 74% 26%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 50% 50%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 26% 74%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 74% 74%,#04170b 2.4px,transparent 2.6px)}"
    + ".gg-dice i.d2:after{background-image:radial-gradient(circle at 30% 30%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 70% 70%,#04170b 2.4px,transparent 2.6px)}"
    + ".gg-dice i.d6:after{background-image:radial-gradient(circle at 28% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 28% 50%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 28% 74%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 50%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 74%,#04170b 2.2px,transparent 2.4px)}"
    + "@media(prefers-reduced-motion:reduce){.gg-press span,.gg-wheel,.gg-dice i,.gg-track i.a{animation:none}}"
    + "</style>";

  var GM_CSS = "<style>"
    + ".gm-wrap{position:relative;border:1px solid rgba(255,255,255,.08);border-radius:18px;background:linear-gradient(180deg,#151b22,#0c1116);padding:16px;overflow:hidden}"
    + ".gm-wrap:before{content:\"\";position:absolute;inset:-40% 40% 60% -20%;background:radial-gradient(closest-side,rgba(0,255,94,.16),transparent);pointer-events:none}"
    + ".gm-head{display:flex;align-items:center;gap:9px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.06);position:relative}"
    + ".gm-dot{width:8px;height:8px;border-radius:50%;background:#00ff5e;box-shadow:0 0 12px #00ff5e;animation:gmPulse 1.6s infinite}"
    + "@keyframes gmPulse{0%,100%{opacity:1}50%{opacity:.35}}"
    + ".gm-chip{font-size:11px;font-weight:800;color:#04170b;background:#00ff5e;border-radius:999px;padding:3px 10px;transition:.3s}"
    + ".gm-timer{margin-inline-start:auto;font-variant-numeric:tabular-nums;font-weight:900;font-size:13px;color:#9aa4b2;background:rgba(255,255,255,.06);border-radius:8px;padding:3px 9px}"
    + ".gm-players{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;margin:14px 0!important}"
    + "@media(max-width:430px){.gm-players{grid-template-columns:repeat(2,1fr)!important}}"
    + ".gm-p{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);transition:opacity .5s,filter .5s,border-color .5s,box-shadow .5s,transform .5s}"
    + ".gm-p.dead{opacity:.32;filter:grayscale(1)}"
    + ".gm-p.target{border-color:#ff4d4d;background:rgba(255,60,60,.10);box-shadow:inset 0 0 0 1px #ff4d4d,0 0 22px rgba(255,60,60,.55);animation:gmGlow 1.4s ease-in-out infinite}"
    + "@keyframes gmGlow{0%,100%{box-shadow:inset 0 0 0 1px #ff4d4d,0 0 12px rgba(255,60,60,.4)}50%{box-shadow:inset 0 0 0 1px #ff4d4d,0 0 26px rgba(255,60,60,.75)}}"
    + ".gm-st{flex:0 0 auto;font-size:9.5px;font-weight:900;color:#8b95a3;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:2px 7px;white-space:nowrap}"
    + ".gm-st.tgt{color:#ffd7d7;background:rgba(255,60,60,.18);border-color:rgba(255,80,80,.55)}"
    + ".gm-st.out{color:#8b95a3;background:transparent}"
    + ".gm-av{width:30px;height:30px;flex:0 0 auto;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:900;color:#04170b;background:linear-gradient(135deg,#00ff5e,#00c2ff)}"
    + ".gm-nm{font-size:12px;font-weight:800;color:#e7ecf3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + ".gm-role{font-size:10px;color:#8b95a3}"
    + ".gm-bar{height:3px;border-radius:2px;background:rgba(255,255,255,.08);margin-top:4px;overflow:hidden}"
    + ".gm-bar i{display:block;height:100%;background:#00ff5e;transition:width .6s}"
    + ".gm-phases{display:flex;gap:6px;flex-wrap:wrap;position:relative}"
    + ".gm-b{font-family:inherit;font-size:11.5px;font-weight:800;border-radius:9px;padding:7px 12px;cursor:pointer;border:1px solid rgba(255,255,255,.12);background:transparent;color:#c9d0da;transition:.25s}"
    + ".gm-b:hover{border-color:rgba(0,255,94,.5);color:#fff}"
    + ".gm-b.on{background:#00ff5e;border-color:#00ff5e;color:#04170b;box-shadow:0 6px 20px rgba(0,255,94,.25)}"
    + ".gm-log{margin-top:12px;font-size:12.5px;color:#b9c2cf;min-height:38px;line-height:1.75;border-inline-start:2px solid rgba(0,255,94,.45);padding-inline-start:10px;transition:.3s}"
    + "</style>";

  function gamesSection() {
    var btns = "";
    for (var i = 0; i < GM_PHASES.length; i++) btns += '<button class="gm-b" data-gm="' + i + '">' + esc(T(GM_PHASES[i].ar, GM_PHASES[i].en)) + "</button>";
    return GM_CSS + GG_CSS
      + '<section class="ld2-sec" id="ld2Games"><h2 class="ld2-h2">' + esc(T("الألعاب داخل البوت", "Games inside the bot")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("المافيا وغيرها — ألعاب جماعية تشتغل بالبوت نفسه، بدون أي إضافة أو بوت ثاني. جرّب الجولة من هنا.", "Mafia and more — group games that run on the bot itself, no extra app or second bot. Play a round from here.")) + "</p>"
      + '<div class="gm-wrap" id="gmWrap">'
      + '<div class="gm-head"><span class="gm-dot"></span><b style="font-size:13px">' + esc(T("مافيا", "Mafia")) + '</b><span class="gm-chip" id="gmChip"></span><span class="gm-timer" id="gmTimer">08</span></div>'
      + '<div class="gm-players" id="gmPlayers"></div>'
      + '<div class="gm-phases" id="gmPhases">' + btns + "</div>"
      + '<div class="gm-log" id="gmLog"></div>'
      + "</div>"
      + '<div class="gg-grid">' + ggCards() + "</div>"
      + "</section>";
  }


  var FX = [
    { k: "tickets", ar: "التذاكر", en: "Tickets", link: "#/tickets" },
    { k: "protect", ar: "الحماية", en: "Protection", link: "#/mod" },
    { k: "giveaway", ar: "الهدايا", en: "Giveaways", link: "#/cmds" },
    { k: "levels", ar: "المستويات", en: "Levels", link: "#/cmds" },
    { k: "roles", ar: "الأدوار التفاعلية", en: "Reaction roles", link: "#/cmds" },
    { k: "auto", ar: "الرسائل التلقائية", en: "Auto replies", link: "#/cmds" }
  ];
  var FXS = { cur: 0, gv: 0, gvDone: false, xp: 40, lvl: 1, roles: {}, prot: { spam: 1, links: 1, raid: 1 }, auto: -1, menu: false, tstage: 0 };
  var FONTI = "font-family:inherit";

  function fxBtn(label, act, on) {
    return '<button data-fx="' + act + '" style="' + FONTI + ';font-size:12px;font-weight:800;border-radius:8px;padding:7px 13px;cursor:pointer;border:1px solid ' + (on ? "#00ff5e" : "rgba(255,255,255,.12)") + ';background:' + (on ? "#00ff5e" : "transparent") + ';color:' + (on ? "#04170b" : "#c9d0da") + '">' + esc(label) + "</button>";
  }
  function fxRow(left, right) {
    return '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)">' + left + right + "</div>";
  }
  function fxPill(on) {
    return '<span style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;color:' + (on ? "#00ff5e" : "#8f97a5") + '"><span style="width:34px;height:18px;border-radius:999px;background:' + (on ? "rgba(0,255,94,.35)" : "rgba(255,255,255,.1)") + ';display:inline-flex;align-items:center;justify-content:' + (on ? "flex-end" : "flex-start") + ';padding:2px"><span style="width:14px;height:14px;border-radius:50%;background:' + (on ? "#00ff5e" : "#6b7280") + ';display:block"></span></span>' + (on ? esc(T("مفعّل", "On")) : esc(T("موقوف", "Off"))) + "</span>";
  }
  function fxBody(k) {
    if (k === "tickets") {
      var st = FXS.tstage;
      var line = st === 0 ? T("تذكرة مفتوحة — بانتظار الاستلام", "Ticket open — waiting to be claimed") : st === 1 ? T("استلمها سارة · قيد المعالجة", "Claimed by Sara · in progress") : T("مغلقة · التقييم أُرسل بالخاص", "Closed · rating sent in DM");
      var rows = '<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.055)"><div style="width:32px;height:32px;border-radius:50%;background:#5865f2;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px;color:#fff">' + esc(T("م", "M")) + '</div><div><b style="font-size:12.5px;color:#f2f3f5">' + esc(T("عضو", "Member")) + '</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(T("أبغى مساعدة بخصوص الشراء.", "I need help with a purchase.")) + "</div></div></div>"
        + '<div style="display:flex;gap:10px;padding:8px 0"><div style="width:32px;height:32px;border-radius:50%;background:#00a838;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px;color:#fff">P</div><div><b style="font-size:12.5px;color:#00ff5e">PromoBot</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(line) + "</div></div></div>";
      var menu = FXS.menu ? '<div style="margin-top:8px;border:1px solid rgba(255,255,255,.1);border-radius:10px;background:#2b2d31;padding:6px">'
        + [T("إغلاق التذكرة", "Close ticket"), T("إضافة عضو", "Add member"), T("تحويل للدعم الفني", "Transfer to tech support")].map(function (x) { return '<div style="font-size:12px;color:#c9d0da;padding:6px 8px;border-radius:6px">' + esc(x) + "</div>"; }).join("") + "</div>" : "";
      return rows + menu;
    }
    if (k === "protect") {
      var tg = function (pk) { return '<button data-fx="prot" data-p="' + pk + '" style="' + FONTI + ';background:transparent;border:0;cursor:pointer;padding:0">' + fxPill(FXS.prot[pk]) + "</button>"; };
      return fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("مكافحة السبام", "Anti-spam")) + "</span>", tg("spam"))
        + fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("منع الروابط", "Link filter")) + "</span>", tg("links"))
        + fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("حماية الغارات", "Raid shield")) + "</span>", tg("raid"))
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("آخر إجراء: حظر تلقائي لعضو أرسل 6 رسائل متكررة.", "Last action: auto-banned a member after 6 repeated messages.")) + "</div>";
    }
    if (k === "giveaway") {
      var win = FXS.gvDone ? '<div style="margin-top:10px;border:1px solid rgba(0,255,94,.35);background:rgba(0,255,94,.07);border-radius:10px;padding:10px 12px;font-size:12.5px;color:#bfffdb">' + esc(T("الفائز: محمد · نيترو شهر", "Winner: Mohammed · 1 month Nitro")) + "</div>" : "";
      return '<div style="font-size:13px;font-weight:900;color:#fff;margin-bottom:4px">' + esc(T("نيترو شهر", "1 month Nitro")) + "</div>"
        + '<div style="font-size:11.5px;color:#8f97a5">' + esc(T("ينتهي بعد 3 أيام · شرط: عضو في السيرفر", "Ends in 3 days · requirement: server member")) + "</div>"
        + '<div style="margin-top:10px;font-size:12.5px;color:#dbdee1">' + esc(T("المشاركون", "Entries")) + ": <b dir=\"ltr\" data-h1keep=\"1\">" + fmt(FXS.gv) + "</b></div>" + win;
    }
    if (k === "levels") {
      var pct = Math.min(100, FXS.xp);
      return '<div style="display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#dbdee1"><span>' + esc(T("المستوى", "Level")) + " <b dir=\"ltr\" data-h1keep=\"1\">" + fmt(FXS.lvl) + '</b></span><span dir="ltr" data-h1keep="1">' + fmt(FXS.xp) + " / 100 XP</span></div>"
        + '<div style="height:8px;border-radius:999px;background:rgba(255,255,255,.09);margin-top:8px;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:#00ff5e"></div></div>'
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("كل رسالة تزيد XP · الرتب تُمنح تلقائيًا.", "Every message adds XP · roles are granted automatically.")) + "</div>";
    }
    if (k === "roles") {
      var names = [[T("قيمنق", "Gaming"), 0], [T("مجتمع", "Community"), 1], [T("إشعارات", "Notifications"), 2]];
      var picked = 0; for (var rk in FXS.roles) if (FXS.roles[rk]) picked++;
      return '<div style="display:flex;gap:8px;flex-wrap:wrap">' + names.map(function (n) {
        var on = !!FXS.roles[n[1]];
        return '<button data-fx="role" data-r="' + n[1] + '" style="' + FONTI + ';font-size:12px;font-weight:800;border-radius:999px;padding:7px 13px;cursor:pointer;border:1px solid ' + (on ? "#00ff5e" : "rgba(255,255,255,.12)") + ';background:' + (on ? "rgba(0,255,94,.14)" : "transparent") + ';color:' + (on ? "#bfffdb" : "#c9d0da") + '">' + (on ? "✓ " : "") + esc(n[0]) + "</button>";
      }).join("") + "</div>"
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("مختار", "Selected")) + ': <b dir="ltr" data-h1keep="1">' + fmt(picked) + "</b></div>";
    }
    var Q = [[T("السلام عليكم", "hello"), T("وعليكم السلام، حيّاك 👋", "Hey, welcome aboard 👋")],
             [T("سعر البريميوم", "premium price"), T("البريميوم بالدايموند، بدون بطاقة.", "Premium runs on diamonds, no card.")],
             [T("أبغى دعم", "support"), T("افتح تذكرة من قناة الدعم وأوصلك.", "Open a ticket in the support channel and I'll be there.")]];
    var rep = FXS.auto >= 0 ? '<div style="margin-top:10px;background:rgba(0,255,94,.07);border:1px solid rgba(0,255,94,.3);border-radius:10px;padding:10px 12px"><b style="font-size:11.5px;color:#00ff5e">PromoBot</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(Q[FXS.auto][1]) + "</div></div>" : "";
    return '<div style="display:flex;gap:8px;flex-wrap:wrap">' + Q.map(function (q, i) { return '<button data-fx="auto" data-a="' + i + '" style="' + FONTI + ';font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 11px;cursor:pointer;border:1px solid rgba(255,255,255,.12);background:transparent;color:#c9d0da">' + esc(T("جرّب: ", "Try: ") + q[0]) + "</button>"; }).join("") + "</div>" + rep;
  }
  function fxFooter(k) {
    if (k === "tickets") return fxBtn(T("فتح", "Open"), "t0", FXS.tstage === 0) + fxBtn(T("استلام", "Claim"), "t1", FXS.tstage === 1) + fxBtn(T("إغلاق", "Close"), "t2", FXS.tstage === 2) + fxBtn(T("قائمة", "Menu"), "menu", FXS.menu);
    if (k === "giveaway") return fxBtn(T("شارك", "Join"), "gjoin", false) + fxBtn(T("اسحب الفائز", "Draw winner"), "gdraw", false);
    if (k === "levels") return fxBtn(T("أرسل رسالة", "Send a message"), "xp", false);
    return "";
  }
  function fxPaint() {
    try {
      var k = FX[FXS.cur].k;
      var b = document.getElementById("ld2FxBody"), f = document.getElementById("ld2FxFoot");
      if (b) b.innerHTML = fxBody(k);
      if (f) f.innerHTML = fxFooter(k);
      var tabs = document.querySelectorAll(".ld2-fxtab");
      for (var i = 0; i < tabs.length; i++) {
        var on = Number(tabs[i].getAttribute("data-fx")) === FXS.cur;
        tabs[i].style.background = on ? "#00ff5e" : "transparent";
        tabs[i].style.color = on ? "#04170b" : "#b5bac1";
        tabs[i].style.borderColor = on ? "#00ff5e" : "rgba(255,255,255,.1)";
      }
      var lnk = document.getElementById("ld2FxLink");
      if (lnk) lnk.setAttribute("href", FX[FXS.cur].link);
      latinize(document.getElementById("ld2Fx"), true);
    } catch (e) {}
  }
  function fxAct(a, el) {
    try {
      if (a === "t0") { FXS.tstage = 0; FXS.menu = false; }
      else if (a === "t1") { FXS.tstage = 1; FXS.menu = false; }
      else if (a === "t2") { FXS.tstage = 2; FXS.menu = false; }
      else if (a === "menu") { FXS.menu = !FXS.menu; }
      else if (a === "gjoin") { if (!FXS.gvDone) FXS.gv = Math.min(999, FXS.gv + 1); }
      else if (a === "gdraw") { FXS.gvDone = true; }
      else if (a === "xp") { FXS.xp += 15; if (FXS.xp >= 100) { FXS.xp = FXS.xp - 100; FXS.lvl += 1; } }
      else if (a === "role") { var r = el.getAttribute("data-r"); FXS.roles[r] = !FXS.roles[r]; }
      else if (a === "auto") { FXS.auto = Number(el.getAttribute("data-a")); }
      else if (a === "prot") { var pk = el.getAttribute("data-p"); FXS.prot[pk] = FXS.prot[pk] ? 0 : 1; }
      fxPaint();
    } catch (e) {}
  }
  var FXC = [
    { ar: "التذاكر", en: "Tickets", ic: "ticket",
      line: ["تذكرة تُفتح برسالة واحدة، وقناة خاصة تُنشأ وحدها.", "A ticket opens from one message and a private channel appears."],
      tags: ["#0142", "شراء", "مفتوحة"] },
    { ar: "الحماية", en: "Protection", ic: "shield",
      line: ["سبام وروابط ودعوات — البوت يحجب قبل ما يوصل.", "Spam, links and invites — blocked before they land."],
      tags: ["سبام", "روابط", "ريد"] },
    { ar: "الهدايا", en: "Giveaways", ic: "gift",
      line: ["سحب بضغطة، عدّاد يتحرك، وفائز يُعلن تلقائيًا.", "One-tap draws, a live counter and an automatic winner."],
      tags: ["سحب", "فائز"] },
    { ar: "المستويات", en: "Levels", ic: "chart",
      line: ["خبرة تزيد مع كل رسالة ورتبة تُمنح وحدها.", "XP grows with every message and roles unlock by themselves."],
      tags: ["XP", "رتبة"] },
    { ar: "الأدوار التفاعلية", en: "Reaction roles", ic: "users",
      line: ["العضو يختار أدواره بضغطة، بدون طلب من الإدارة.", "Members pick their roles with a tap, no admin needed."],
      tags: ["أدوار", "ضغطة"] },
    { ar: "الرسائل التلقائية", en: "Auto replies", ic: "bolt",
      line: ["ردود جاهزة على الكلمات المفتاحية — على مدار الساعة.", "Canned replies on keywords, around the clock."],
      tags: ["رد", "كلمة"] },
    { ar: "الاقتراحات", en: "Suggestions", ic: "chart",
      line: ["اقتراح يصوّت عليه الأعضاء، والقرار يظهر بلوحة.", "Members vote on suggestions, results on a board."],
      tags: ["تصويت", "قرار"] },
    { ar: "النماذج", en: "Forms", ic: "ticket",
      line: ["فورم تقديم بخطوات، والإدارة تراجع بضغطة.", "A step-by-step form the team reviews in one tap."],
      tags: ["تقديم", "مراجعة"] },
    { ar: "ستار بورد", en: "Starboard", ic: "star",
      line: ["نجوم على الرسائل المميزة، والمنشور يُثبَّت وحده.", "Stars on standout messages, pinned automatically."],
      tags: ["نجوم", "تثبيت"] },
    { ar: "لوق الأحداث", en: "Audit logs", ic: "logs",
      line: ["كل حدث يُسجَّل: تعديل، حذف، دخول وخروج.", "Every event logged: edits, deletes, joins and leaves."],
      tags: ["سجل", "حدث"] },
    { ar: "التحقق", en: "Verification", ic: "shield",
      line: ["بوابة تحقق قبل أي وصول — ضد الحسابات الوهمية.", "A gate before access — keeps throwaway accounts out."],
      tags: ["بوابة", "حماية"] },
    { ar: "الكوبونات", en: "Coupons", ic: "gift",
      line: ["كود خصم يُصدر ويُستهلك تلقائيًا — مرة لكل عضو.", "Discount codes issued and redeemed once per member."],
      tags: ["كود", "خصم"] },
    { ar: "المتجر", en: "Shop", ic: "store",
      line: ["سلع ورتب بسعر بالدايموند، والشراء بضغطة.", "Items and roles priced in diamonds, bought in one tap."],
      tags: ["سعر", "شراء"] }
  ];
  function fxcWidget(i) {
    if (i === 0) return '<div class="fxc-w"><div class="fxc-bub a">أبغى مساعدة بخصوص الشراء</div><div class="fxc-bub b"><b>PromoBot</b> فتحت لك قناة خاصة · <span class="fxc-pill">#0142</span></div><div class="fxc-row"><span class="fxc-chip on">فتح تذكرة</span><span class="fxc-chip">استلام</span><span class="fxc-chip">إغلاق</span></div></div>';
    if (i === 1) return '<div class="fxc-w"><div class="fxc-shield"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#00ff5e" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z"/></svg><i class="fxc-scan"></i></div><div class="fxc-row"><span class="fxc-chip on">سبام <b data-count="124">124</b></span><span class="fxc-chip on">روابط <b data-count="68">68</b></span><span class="fxc-chip on">ريد <b data-count="9">9</b></span></div></div>';
    if (i === 2) return '<div class="fxc-w"><div class="fxc-give"><b>هدية نيترو</b><span class="fxc-timer">04:12</span></div><div class="fxc-bar"><i style="--w:78%"></i></div><div class="fxc-row"><span class="fxc-chip on"><b data-count="128">128</b> مشارك</span><span class="fxc-chip">سحب</span></div></div>';
    if (i === 3) return '<div class="fxc-w"><div class="fxc-give"><b>المستوى 7</b><span class="fxc-timer">1,240 XP</span></div><div class="fxc-bar"><i style="--w:64%"></i></div><div class="fxc-row"><span class="fxc-chip on">+15 XP</span><span class="fxc-chip">رتبة جديدة</span></div></div>';
    if (i === 4) return '<div class="fxc-w"><div class="fxc-row"><span class="fxc-chip t1 on">لاعب</span><span class="fxc-chip t2">مصمم</span><span class="fxc-chip t3 on">تنبيهات</span></div><div class="fxc-bub b">اخترت أدوارك — تم.</div></div>';
    if (i === 5) return '<div class="fxc-w"><div class="fxc-bub a">متى البوت يفتح تذاكر؟</div><div class="fxc-bub b"><b>PromoBot</b> على مدار الساعة — اكتب <span class="fxc-pill">.ticket</span> في أي وقت.</div><div class="fxc-dots3"><i></i><i></i><i></i></div></div>';
    if (i === 6) return '<div class="fxc-w"><div class="fxc-give"><b>' + esc(T("اقتراح: قناة فعاليات", "Suggestion: events channel")) + '</b><span class="fxc-timer">+24</span></div><div class="fxc-bar"><i style="--w:72%"></i></div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("موافق", "Agree")) + '</span><span class="fxc-chip">' + esc(T("معارض", "Against")) + '</span></div></div>';
    if (i === 7) return '<div class="fxc-w"><div class="fxc-row"><span class="fxc-chip on">' + esc(T("الاسم", "Name")) + '</span><span class="fxc-chip on">' + esc(T("الخبرة", "Experience")) + '</span><span class="fxc-chip on">' + esc(T("السبب", "Reason")) + '</span></div><div class="fxc-bub b">' + esc(T("تم إرسال النموذج — رقم #318", "Form sent — case #318")) + '</div></div>';
    if (i === 8) return '<div class="fxc-w"><div class="fxc-bub a">' + esc(T("أفضل قناة للأسئلة؟", "Best channel for questions?")) + '</div><div class="fxc-row"><span class="fxc-chip on"><b data-count="42">42</b> نجمة</span><span class="fxc-chip">' + esc(T("مثبّت", "Pinned")) + '</span></div></div>';
    if (i === 9) return '<div class="fxc-w"><div class="fxc-logline"><b>' + esc(T("تعديل", "Edit")) + '</b><span>#general · 12:04</span></div><div class="fxc-logline"><b>' + esc(T("حذف", "Delete")) + '</b><span>#rules · 12:07</span></div><div class="fxc-logline"><b>' + esc(T("دخول", "Join")) + '</b><span>@noura · 12:09</span></div></div>';
    if (i === 10) return '<div class="fxc-w"><div class="fxc-bub b">' + esc(T("اضغط للتحقق من حسابك", "Tap to verify your account")) + '</div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("تم التحقق", "Verified")) + '</span><span class="fxc-chip">' + esc(T("رتبة العضو", "Member role")) + '</span></div></div>';
    if (i === 11) return '<div class="fxc-w"><div class="fxc-give"><b>' + esc(T("كود خصم", "Coupon code")) + '</b><span class="fxc-timer">-20%</span></div><div class="fxc-row"><span class="fxc-chip on"><b>PROMO20</b></span><span class="fxc-chip">' + esc(T("استُخدم", "Used")) + '</span></div></div>';
    return '<div class="fxc-w"><div class="fxc-logline"><b>' + esc(T("رتبة VIP", "VIP role")) + '</b><span>500</span></div><div class="fxc-logline"><b>' + esc(T("لون الاسم", "Name color")) + '</b><span>120</span></div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("شراء", "Buy")) + '</span></div></div>';
  }
  var FXC_CSS = "<style>"
    + ".fxc-track{display:flex!important;gap:14px!important;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;padding:8px 2px 14px;scrollbar-width:none;-webkit-overflow-scrolling:touch}"
    + ".fxc-track::-webkit-scrollbar{display:none}"
    + ".fxc-card{flex:0 0 min(88%,430px);scroll-snap-align:center;border:1px solid rgba(255,255,255,.08);border-radius:18px;background:linear-gradient(180deg,#151b22,#0b1015);padding:16px;transition:border-color .4s;position:relative;overflow:hidden}"
    + ".fxc-card:before{content:\"\";position:absolute;inset:-50% 55% 60% -20%;background:radial-gradient(closest-side,rgba(0,255,94,.14),transparent);pointer-events:none}"
    + ".fxc-card.in{animation:fxcIn .6s cubic-bezier(.2,.7,.2,1) both}"
    + "@keyframes fxcIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}"
    + ".fxc-card:hover{border-color:rgba(0,255,94,.35)}"
    + ".fxc-h{display:flex;align-items:center;gap:8px;position:relative}"
    + ".fxc-h b{font-size:14px;font-weight:900;color:#eef3f8}"
    + ".fxc-h span{margin-inline-start:auto;font-size:10.5px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.12);border:1px solid rgba(0,255,94,.25);border-radius:999px;padding:2px 8px}"
    + ".fxc-p{font-size:12px;color:#9aa4b2;margin:8px 0 12px;line-height:1.8;position:relative}"
    + ".fxc-w{border:1px solid rgba(255,255,255,.07);border-radius:14px;background:#11171d;padding:12px;position:relative}"
    + ".fxc-bub{font-size:11.5px;line-height:1.7;border-radius:12px;padding:8px 10px;margin-bottom:6px;max-width:92%}"
    + ".fxc-bub.a{background:rgba(255,255,255,.05);color:#c9d0da;border-start-start-radius:4px}"
    + ".fxc-bub.b{background:rgba(0,255,94,.10);color:#dff7e8;border:1px solid rgba(0,255,94,.18);margin-inline-start:auto;border-start-end-radius:4px}"
    + ".fxc-bub b{color:#00ff5e}"
    + ".fxc-pill{font-family:inherit;font-size:10.5px;font-weight:900;color:#04170b;background:#00ff5e;border-radius:6px;padding:1px 6px}"
    + ".fxc-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}"
    + ".fxc-chip{font-size:10.5px;font-weight:800;color:#c9d0da;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:4px 9px;transition:.3s}"
    + ".fxc-chip.on{color:#04170b;background:#00ff5e;border-color:#00ff5e}"
    + ".fxc-chip b{font-variant-numeric:tabular-nums}"
    + ".fxc-shield{position:relative;width:56px;height:56px;display:grid;place-items:center;margin:2px auto 8px;border-radius:16px;background:rgba(0,255,94,.08);border:1px solid rgba(0,255,94,.2);overflow:hidden}"
    + ".fxc-scan{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#00ff5e,transparent);animation:fxcScan 2.2s linear infinite}"
    + "@keyframes fxcScan{0%{top:-4px;opacity:0}20%{opacity:1}100%{top:100%;opacity:0}}"
    + ".fxc-give{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#e7ecf3;margin-bottom:8px}"
    + ".fxc-timer{font-variant-numeric:tabular-nums;font-size:11px;font-weight:900;color:#00ff5e;background:rgba(0,255,94,.1);border-radius:6px;padding:2px 7px}"
    + ".fxc-bar{height:6px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}"
    + ".fxc-bar i{display:block;height:100%;width:var(--w,60%);background:linear-gradient(90deg,#00ff5e,#00c2ff);transition:width 1.1s cubic-bezier(.2,.7,.2,1)}"
    
    + ".fxc-logline{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#b9c2cf;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.05)}"
    + ".fxc-logline b{font-weight:800;color:#e7ecf3}"
    + ".fxc-logline span{color:#8b95a3;font-variant-numeric:tabular-nums}"
    + ".fxc-dots3{display:flex;gap:4px;margin-top:6px}"
    + ".fxc-dots3 i{width:5px;height:5px;border-radius:50%;background:#00ff5e;animation:fxcBlink 1.2s infinite}"
    + ".fxc-dots3 i:nth-child(2){animation-delay:.2s}.fxc-dots3 i:nth-child(3){animation-delay:.4s}"
    + "@keyframes fxcBlink{0%,100%{opacity:.25}50%{opacity:1}}"
    + ".fxc-nav{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px}"
    + ".fxc-nav i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.18);transition:.3s}"
    + ".fxc-nav i.on{width:20px;border-radius:3px;background:#00ff5e;box-shadow:0 0 12px rgba(0,255,94,.6)}"
    + "@media(prefers-reduced-motion:reduce){.fxc-card.in{animation:none}.fxc-scan,.fxc-dots3 i{animation:none}}"
    + "</style>";
  function fxSection() {
    var cards = "";
    for (var i = 0; i < FXC.length; i++) {
      cards += '<article class="fxc-card" data-i="' + i + '">'
        + '<div class="fxc-h"><b>' + esc(T(FXC[i].ar, FXC[i].en)) + "</b><span>" + esc(T("مباشر", "Live")) + "</span></div>"
        + '<p class="fxc-p">' + esc(T(FXC[i].line[0], FXC[i].line[1])) + "</p>"
        + fxcWidget(i)
        + "</article>";
    }
    var dots = "";
    for (var d = 0; d < FXC.length; d++) dots += "<i" + (d === 0 ? ' class="on"' : "") + "></i>";
    return FXC_CSS
      + '<section class="ld2-sec" id="ld2Fx2"><h2 class="ld2-h2">' + esc(T("جرّب المميزات", "Try the features")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("اسحب يمين ويسار — كل بطاقة ميزة تشتغل قدامك الآن، بدون تسجيل دخول.", "Swipe left and right — every card is a feature working right now, no sign-in.")) + "</p>"
      + '<div class="fxc-track" id="fxcTrack">' + cards + "</div>"
      + '<div class="fxc-nav" id="fxcNav">' + dots + "</div></section>";
  }
  function fxCarousel(host) {
    try {
      var track = host.querySelector("#fxcTrack");
      if (!track) return;
      var cards = track.querySelectorAll(".fxc-card");
      var navs = host.querySelectorAll("#fxcNav i");
      function paintNav() {
        var w = track.scrollWidth - track.clientWidth;
        var p = w > 0 ? track.scrollLeft / w : 0;
        var idx = Math.round(p * (cards.length - 1));
        for (var n = 0; n < navs.length; n++) navs[n].className = n === idx ? "on" : "";
      }
      track.addEventListener("scroll", function () { if (window.requestAnimationFrame) requestAnimationFrame(paintNav); else paintNav(); }, { passive: true });
      var reduce = false;
      try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      function show(el, i) {
        el.classList.add("in");
        var nums = el.querySelectorAll("[data-count]");
        for (var k = 0; k < nums.length; k++) {
          (function (n, target) {
            var v = 0, step = Math.max(1, Math.round(target / 26));
            var t = setInterval(function () {
              v += step;
              if (v >= target) { v = target; clearInterval(t); }
              n.textContent = String(v);
            }, 40);
          })(nums[k], Number(nums[k].getAttribute("data-count")) || 0);
        }
      }
      if (reduce || !("IntersectionObserver" in window)) {
        for (var c = 0; c < cards.length; c++) show(cards[c], c);
      } else {
        var io = new IntersectionObserver(function (en) {
          for (var q = 0; q < en.length; q++) {
            if (en[q].isIntersecting) {
              (function (el, idx) { setTimeout(function () { show(el, idx); }, idx * 70); })(en[q].target, Number(en[q].target.getAttribute("data-i")) || 0);
              io.unobserve(en[q].target);
            }
          }
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.15 });
        for (var z = 0; z < cards.length; z++) io.observe(cards[z]);
      }
      function pad() {
        try {
          var tw = track.clientWidth || 320;
          var cw = Math.min(Math.round(tw * 0.88), 430);
          for (var ci = 0; ci < cards.length; ci++) {
            cards[ci].style.setProperty("flex", "0 0 " + cw + "px", "important");
            cards[ci].style.setProperty("max-width", cw + "px", "important");
            cards[ci].style.setProperty("width", cw + "px", "important");
          }
          var pad2 = Math.max(0, Math.round((tw - cw) / 2));
          track.style.setProperty("padding-inline", pad2 + "px", "important");
        } catch (e) {}
      }
      pad();
      window.addEventListener("resize", pad, { passive: true });
      paintNav();
    } catch (e) {}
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
      featHtml += '<div class="ld2-card ld2-rev"><div class="ld2-ic">' + icon + "</div>"
        + '<div class="ld2-t">' + esc(it.title_ar || it.key) + "</div>"
        + '<div class="ld2-d">' + esc(String(it.what_it_does || "").slice(0, 130)) + "</div></div>";
    }
    var num = function (v) { return '<bdi dir="ltr" data-h1keep="1" style="font-variant-numeric:tabular-nums">' + fmt(v) + "</bdi>"; };
    return '<div class="ld2-hero"><div class="ld2-glow"></div>'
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
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("شوفه وهو يشتغل", "See it working")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("نافذة تذاكر مثل اللي يشوفها أعضاؤك داخل ديسكورد.", "A ticket view like the one your members see inside Discord.")) + "</p>"
      + '<div style="border:1px solid rgba(255,255,255,.1);border-radius:16px;overflow:hidden;background:#313338;box-shadow:0 22px 60px rgba(0,0,0,.45);text-align:start;max-width:760px;margin:0 auto">'
      + '<div style="display:flex;align-items:center;gap:8px;padding:0 14px;height:46px;background:#2b2d31;border-bottom:1px solid rgba(0,0,0,.35)">'
      + '<span style="display:inline-flex;color:#949ba4"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>'
      + '<b style="font-size:13.5px;font-weight:800;color:#f2f3f5">' + esc(T("تذكرة", "ticket")) + "-" + tkNum("0142") + '</b>'
      + '<span style="font-size:10.5px;color:#949ba4;border:1px solid rgba(255,255,255,.12);border-radius:6px;padding:1px 6px">' + esc(T("قناة خاصة", "private channel")) + '</span>'
      + '<span style="margin-inline-start:auto;font-size:11px;color:#949ba4">' + esc(T("عضوين", "2 members")) + '</span></div>'
      + '<div id="ld2TkBody" style="padding:12px 16px 4px"></div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;padding:10px 12px;background:#2b2d31;border-top:1px solid rgba(0,0,0,.35)">'
      + '<button class="ld2-tab" data-tk="0" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("فتح تذكرة", "Open a ticket")) + '</button>'
      + '<button class="ld2-tab" data-tk="1" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("استلام", "Claim")) + '</button>'
      + '<button class="ld2-tab" data-tk="2" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("إغلاق وتقييم", "Close and rate")) + '</button></div></div></section>'
      + gamesSection()
      + fxSection()
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("كيف يشتغل", "How it works")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("ثلاث خطوات وخلاص.", "Three steps and you are done.")) + "</p>"
      + '<div class="ld2-steps3">'
      + '<div class="ld2-step3"><div class="ld2-num">1</div><div class="ld2-t">' + esc(T("أضف البوت", "Add the bot")) + '</div><div class="ld2-d">' + esc(T("اختر سيرفرك ووافق على الصلاحيات.", "Pick your server and approve the permissions.")) + "</div></div>"
      + '<div class="ld2-step3"><div class="ld2-num">2</div><div class="ld2-t">' + esc(T("اختر سيرفرك", "Pick your server")) + '</div><div class="ld2-d">' + esc(T("سجّل دخول واختر السيرفر من قائمتك.", "Sign in and pick the server from your list.")) + "</div></div>"
      + '<div class="ld2-step3"><div class="ld2-num">3</div><div class="ld2-t">' + esc(T("اضبط كل شي من الموقع", "Set everything from the site")) + '</div><div class="ld2-d">' + esc(T("تذاكر، رتب، إمبدات، حماية — بدون حفظ أوامر.", "Tickets, roles, embeds, protection — no command memorising.")) + "</div></div>"
      + "</div></section>"
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("ليش PromoBot", "Why PromoBot")) + "</h2>"
      + '<div class="ld2-why">'
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.globe + "</div><div><b>" + esc(T("عربي أولًا", "Arabic first")) + "</b><span>" + esc(T("القوائم والرسائل عربية، والموقع عربي وإنجليزي.", "Menus and messages in Arabic, and the site in Arabic and English.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.gem + "</div><div><b>" + esc(T("بريميوم بالدايموند", "Premium with diamonds")) + "</b><span>" + esc(T("بدون بطاقة وبدون تجديد تلقائي.", "No card, no auto-renewal.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.tpl + "</div><div><b>" + esc(T("قوالب سيرفر", "Server templates")) + "</b><span>" + esc(T("قيمنق، مجتمع، صانع محتوى، متجر — بمعاينة قبل التطبيق.", "Gaming, community, creator, store — previewed before applying.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.bolt + "</div><div><b>" + esc(T("إعداد من الموقع", "Configured from the site")) + "</b><span>" + esc(T("كل شي بأزرار ولوحات، بدون حفظ أوامر.", "Everything in buttons and panels, no commands to memorise.")) + "</span></div></div>"
      + "</div></section>"
      + featGroups()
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
    var box = document.createElement("div");
    box.id = "pbLd2Hero";
    box.innerHTML = heroHtml();
    // hide the site's own guest home block so nothing stacks or leaks a half-clipped number
    try {
      var legacy = view.querySelectorAll(".lp,.lv7,.lwrap");
      for (var z = 0; z < legacy.length; z++) legacy[z].style.display = "none";
      if (h1) { var lpHost = h1.closest ? h1.closest(".lp") : null; if (lpHost) lpHost.style.display = "none"; }
    } catch (e) {}
    view.insertBefore(box, view.firstChild);
    box.setAttribute("data-pbld", "1");
    bind(box);
    gmInit(box);
    fxCarousel(box);
    sticky();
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
    try { var h = document.getElementById("pbLd2Hero"); if (h) { h.innerHTML = heroHtml(); bind(h); } latinize(document.getElementById("view"), true); } catch (e) {}
    if (isGuest() && isHome()) render();
  }

  function hdrFix() {
    try {
      if (document.getElementById("pbLd2Hdr")) return;
      var st = document.createElement("style");
      st.id = "pbLd2Hdr";
      st.textContent = "@media(max-width:560px){#loginTop{width:auto!important;min-width:0!important;padding:0 10px!important;gap:0!important;border-radius:10px!important;display:inline-flex!important;align-items:center!important}"
        + "#loginTop span{display:inline!important;font-size:11.5px!important;font-weight:800!important;white-space:nowrap;color:#e7ecf3}"
        + "#loginTop svg{width:15px!important;height:15px!important;margin-inline-end:5px!important;flex:0 0 auto}"
        + ".lang-wrap{display:inline-flex!important;align-items:center!important;margin-inline-start:6px!important}"
        + "#langPill{display:inline-flex!important;min-width:42px!important;justify-content:center!important;font-weight:900!important;border:1px solid rgba(255,255,255,.14)!important}}";
      document.head.appendChild(st);
    } catch (e) {}
  }
  function fixLogin() {
    try {
      var lt = document.getElementById("loginTop");
      if (!lt) return;
      var short = T("دخول", "Sign in");
      var sp = lt.querySelector("span");
      if (sp && window.innerWidth < 560) { if (sp.textContent !== short) sp.textContent = short; sp.style.display = "inline"; }
      if (window.innerWidth >= 520) return;
      for (var i = 0; i < lt.childNodes.length; i++) {
        var nd = lt.childNodes[i];
        if (nd.nodeType === 3 && (nd.nodeValue || "").replace(/\s+/g, "").length > 0) {
          if ((nd.nodeValue || "").replace(/\s+/g, "") !== short) nd.nodeValue = " " + short;
          return;
        }
      }
    } catch (e) {}
  }
  function tick() {
    try {
      if (!isGuest() || !isHome()) return;
      hdrFix();
      fixLogin();
      if (!document.getElementById("pbLd2Hero")) render();
      else { TICKN++; if (TICKN % 2 === 0) latinize(document.getElementById("view"), true); }
    } catch (e) {}
  }
  function boot() {
    fixLogin();
    load();
    try { setInterval(tick, 1200); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
