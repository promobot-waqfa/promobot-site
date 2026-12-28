/* PromoBot — واجهة الزائر غير المسجّل (landing). أيقونات SVG فقط، بلا إيموجي. */
(function () {
  if (window.__pbLd2) return;
  window.__pbLd2 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914406999";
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
      ".ld2{max-width:1120px;margin:0 auto;padding:6px 14px 60px;font-family:inherit}" +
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
      ".ld2-sticky{position:fixed;inset-inline-start:50%;transform:translateX(-50%) translateY(90px);bottom:18px;z-index:60;display:inline-flex!important;align-items:center;gap:8px!important;border-radius:16px;padding:12px 22px;font-size:14px;font-weight:900;background:#00ff5e;color:#04170b;text-decoration:none;box-shadow:0 14px 40px rgba(0,255,94,.3);opacity:0;transition:.25s}" +
      ".ld2-sticky.on{opacity:1;transform:translateX(-50%) translateY(0)}" +
      "@media(prefers-reduced-motion:reduce){.ld2-sticky{transition:none}}" +
      ".ld2-grp{margin-bottom:22px!important}" +
      ".ld2-grph{display:flex!important;align-items:center;gap:10px!important;margin:0 0 10px}" +
      ".ld2-gico{width:30px;height:30px;border-radius:9px;display:flex!important;align-items:center;justify-content:center;color:#00ff5e;border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.07)}" +
      ".ld2-gico svg{width:18px;height:18px}" +
      ".ld2-grpt{font-size:14.5px;font-weight:900}" +
      ".ld2-morebtn{margin-top:8px;font-size:12px;font-weight:800;color:#00ff5e;background:transparent;border:1px solid rgba(0,255,94,.28);border-radius:999px;padding:6px 12px;cursor:pointer}" +
      ".ld2-rest{margin-top:10px;font-size:11.5px;color:#8f97a5;line-height:1.9}" +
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
      window.addEventListener("scroll", function () {
        try { a.classList.toggle("on", window.scrollY > 620 && isGuest() && isHome()); } catch (e) {}
      }, { passive: true });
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

  function fixLogin() {
    try {
      var lt = document.getElementById("loginTop");
      if (!lt || window.innerWidth >= 520) return;
      var short = T("دخول", "Sign in");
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
