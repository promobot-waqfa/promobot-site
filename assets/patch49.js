/* PromoBot patch49 — قسم الألعاب + حدود البريميوم
   ---------------------------------------------------------------------------------------------
   قسم الألعاب: xo / roulette / dice تعيش في ديسكورد فقط. مافي سجل ولا إحصائيات ولا لوحة صدارة
     (الجولة تنتهي وتضيع)، فالصفحة تقول الألعاب وأوامرها وإن اللعب داخل ديسكورد — وبس.
     ونعرض رصيد الدايموند لأن الموقع أصلاً يعرفه من /api/me.
   حدود البريميوم: نضيف كرت للخطط (١٠٠ / ٣٠٠ / ٧٠٠ رد ذكاء اصطناعي يومياً لكل سيرفر) داخل صفحة
     الأسعار الموجودة. ما نطبع أي سعر — الأسعار تجي من البوت في نفس الصفحة (/api/premium/plans).
     والبريميوم يتبع الحساب ويغطي كل سيرفراته، فالحساب المشترك ما ينعرض له شراء جديد.
*/
(function () {
  if (window.__pbGames49) return;
  window.__pbGames49 = 1;

  var PB_API = (function () { try { if (window.PB_API) return String(window.PB_API); } catch (e) {} return "https://promobot.mohammed3032011q.workers.dev"; })();

  function pbApiFetch(path) {
    var opt = {};
    try { var t = localStorage.getItem("promobot_token"); if (t) opt.headers = { authorization: "Bearer " + t }; } catch (e) {}
    return fetch(PB_API + path, opt);
  }

  function siteLang() {
    try { if (typeof LANG !== "undefined" && LANG) return String(LANG) === "en" ? "en" : "ar"; } catch (e) {}
    try { var m = location.pathname.match(/^\/(en|ar)(\/|$)/); if (m) return m[1]; } catch (e) {}
    try { var v = localStorage.getItem("promobot_lang"); if (v === "en" || v === "ar") return v; } catch (e) {}
    try { var h = document.documentElement.getAttribute("lang"); if (h) return String(h); } catch (e) {}
    return "ar";
  }
  function EN() { return siteLang() === "en"; }
  function T(a, b) { return EN() ? b : a; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function num(n) { return EN() ? String(n) : String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function me() { try { return (S && S.me) || null; } catch (e) { return null; } }
  function fmtDia(n) {
    try { if (typeof fmt === "function") return fmt(n); } catch (e) {}
    return Number(n || 0).toLocaleString("en-US");
  }

  var ICON = {
    text: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',
    dice: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/><circle cx="12" cy="12" r="1"/></svg>',
    grid: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M9 4v16M15 4v16"/></svg>',
    wheel: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
    diamond: '<span class="diamond" aria-hidden="true"></span>',
    bolt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>'
  };

  var GAMES = [
    { cmd: "/xo", icon: ICON.grid, ar: "اكس او", en: "Tic-tac-toe",
      arD: "طاولة فيها انضمام — تلعب ضد البوت بثلاث صعوبات أو ضد عضو ثاني، وأفضل من ثلاث.",
      enD: "A table you join — play the bot at three difficulties or another member, best of three." },
    { cmd: "/roulette", icon: ICON.wheel, ar: "روليت", en: "Roulette",
      arD: "لوبي تنضم له، والمنشئ يبدأ الجولة، والمقاعد على صفحات، ودوران متحرك، وآخر واحد يبقى يفوز.",
      enD: "A lobby you join; the host starts it, seats are paginated, the wheel spins, and the last one standing wins." },
    { cmd: "/dice", icon: ICON.dice, ar: "نرد", en: "Dice",
      arD: "من ٢ إلى ٦ مقاعد، كل واحد يرمي، والتعادل يفتح جولة منفصلة.",
      enD: "Two to six seats, everyone rolls, and a tie opens a split round." },
    { cmd: "/connect4", icon: ICON.grid, ar: "كونكت ٤", en: "Connect 4",
      arD: "لوح ٦×٧ بأزرار للأعمدة، وأفضل من جولتين.",
      enD: "A 6x7 board with column buttons, best of two rounds." },
    { cmd: "/press", icon: ICON.bolt, ar: "ضغط", en: "Press",
      arD: "تبدأ فوراً بدون لوبي، تنوّر خلية في لحظة عشوائية، خمس جولات، وتشتغل لحالك.",
      enD: "Starts instantly with no lobby; a cell lights at a random moment, five rounds, and it works alone." },
    { cmd: "/speed", icon: ICON.text, ar: "سرعة", en: "Speed",
      arD: "تبدأ فوراً، وأول واحد يكتب الكلمة صح ياخذ الجولة، خمس جولات.",
      enD: "Starts instantly; the first to type the word correctly takes the round, five rounds." }
  ];

  function gameCard(g) {
    return '<section class="card pad" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:9px">' +
      '<span style="color:var(--neon);display:flex">' + g.icon + "</span>" +
      '<b style="font-size:14px">' + T(g.ar, g.en) + "</b>" +
      '<span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted);direction:ltr">' + esc(g.cmd) + "</span>" +
      "</div>" +
      '<div style="font-size:12px;color:var(--muted);margin-top:7px;line-height:1.9">' + T(g.arD, g.enD) + "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:8px">' + T("تُلعب داخل ديسكورد — اكتب الأمر في القناة.", "Played inside Discord — type the command in the channel.") + "</div>" +
      "</section>";
  }

  function viewGames() {
    var m = me();
    var bal = m ? Number(m.diamonds || (m.stats && m.stats.diamonds) || 0) : null;
    var head = '<div class="head"><div><h2>' + T("الألعاب", "Games") + '</h2><p>' +
      T("ست ألعاب سريعة بين أعضاء السيرفر، كلها بأوامر سلاش.", "Six quick games between your members, all slash commands.") + "</p></div></div>";
    var balCard = "";
    if (m) {
      balCard = '<section class="card pad" style="margin-bottom:12px;display:flex;align-items:center;gap:10px">' +
        '<span style="color:var(--neon);display:flex">' + ICON.bolt + "</span>" +
        '<div><div style="font-size:11.5px;color:var(--muted)">' + T("رصيدك من الدايموند", "Your diamond balance") + "</div>" +
        '<div style="font-weight:800;font-size:18px;margin-top:2px">' + ICON.diamond + " " + fmtDia(bal) + "</div></div>" +
        '<a class="btn btn-ghost sm" href="#/shopd" style="margin-inline-start:auto;width:auto">' + T("المتجر", "Store") + "</a>" +
        "</section>";
    }
    var freeCard = '<section class="card pad" style="margin-bottom:12px;display:flex;align-items:center;gap:9px">' +
      '<span style="color:var(--neon);display:flex">' + ICON.diamond + "</span>" +
      '<div style="font-size:12px;line-height:1.9">' +
      T("الألعاب مجانية بالكامل — ما تاخذ ولا دايموند، وما فيها رهان ولا رسوم دخول. هذا مقصود، مو ناقص.",
        "Games are completely free — they cost no diamonds, with no stakes and no entry fees. That is deliberate, not an omission.") +
      "</div></section>";
    return '<div id="pbGamesRoot">' + head + balCard + freeCard + GAMES.map(gameCard).join("") + "</div>";
  }

  // باقات المساعد + بريميوم PromoBot: تصميم واحد للاثنين
  var PREMIUM_PLANS = null;
  var PKG_PERIOD = "m"; // شهري / سنوي — لباقات المساعد وحدها
  var ASST_PKGS = null; // الأسعار من الـ worker، ما فيه رقم مكتوب في الصفحة
  var ASST_TIER = "";   // باقة السيرفر المختار، لتعليم البطاقة الحالية
  function asstPkg(tier) {
    var list = ASST_PKGS || [];
    for (var i = 0; i < list.length; i++) { if (String(list[i].tier) === String(tier)) return list[i]; }
    return null;
  }
  function loadAsstMeta(cb) {
    var need = 2;
    function done() { need -= 1; if (need <= 0) { try { cb(); } catch (e) {} } }
    if (!ASST_PKGS) {
      try {
        pbApiFetch("/api/ai/packages").then(function (r) { return r.json(); }).then(function (d) {
          ASST_PKGS = (d && d.packages) || [];
          done();
        }).catch(done);
      } catch (e) { done(); }
    } else done();
    if (!ASST_TIER) {
      var gid = "";
      try { gid = String(localStorage.getItem("promobot_guild") || ""); } catch (e) {}
      if (gid && /^\d{5,25}$/.test(gid)) {
        try {
          pbApiFetch("/api/ai/settings?guild_id=" + encodeURIComponent(gid)).then(function (r) { return r.json(); }).then(function (d) {
            ASST_TIER = String((d && d.tier) || "");
            done();
          }).catch(done);
        } catch (e) { done(); }
      } else done();
    } else done();
  }
  function loadPremiumPlans(cb) {
    if (PREMIUM_PLANS) { try { cb(); } catch (e) {} return; }
    try {
      pbApiFetch("/api/premium/plans")
        .then(function (r) { return r.json(); })
        .then(function (d) { PREMIUM_PLANS = (d && d.plans) || []; try { cb(); } catch (e) {} })
        .catch(function () {});
    } catch (e) {}
  }

  function pkgStyles() {
    if (document.getElementById("pbPkgCss")) return;
    var st = document.createElement("style");
    st.id = "pbPkgCss";
    st.textContent =
      ".pbPkgWrap{display:flex;flex-direction:column;gap:12px}" +
      ".pbPkgHead{display:flex;align-items:center;gap:9px;margin:18px 2px 2px}" +
      ".pbPkgHead i{display:block;width:3px;height:17px;border-radius:2px;background:var(--neon);box-shadow:0 0 12px rgba(0,255,94,.65)}" +
      ".pbPkgHead b{font-size:15.5px;letter-spacing:.2px}" +
      ".pbPkgSub{font-size:11.5px;color:var(--muted);margin:0 2px 4px;line-height:1.9}" +
      ".pbCard{position:relative;display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:18px;" +
      "border:1px solid rgba(0,255,94,.22);background:linear-gradient(150deg,rgba(0,255,94,.055),rgba(255,255,255,.012) 42%,rgba(0,0,0,0) 75%),#0a1510;" +
      "transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}" +
      ".pbCard:hover{transform:translateY(-2px);border-color:rgba(0,255,94,.42);box-shadow:0 12px 30px rgba(0,0,0,.45)}" +
      ".pbCard.on{border-color:rgba(0,255,94,.62);box-shadow:0 0 0 1px rgba(0,255,94,.25) inset,0 10px 34px rgba(0,255,94,.14)}" +
      ".pbCard.on:before{content:'';position:absolute;inset-inline-start:0;top:14px;bottom:14px;width:3px;border-radius:3px;background:var(--neon);box-shadow:0 0 14px rgba(0,255,94,.8)}" +
      ".pbMain{min-width:0;flex:1 1 auto}" +
      ".pbTitle{display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:800}" +
      ".pbTag{font-size:10px;font-weight:700;padding:2px 9px;border-radius:20px;color:#04170c;background:var(--neon)}" +
      ".pbDesc{font-size:11.8px;color:var(--muted);line-height:1.95;margin-top:6px}" +
      ".pbPrice{flex:0 0 auto;text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:2px}" +
      ".pbNum{font-size:26px;font-weight:900;line-height:1;letter-spacing:-.5px}" +
      ".pbCur{font-size:10.5px;color:var(--muted);display:flex;align-items:center;gap:4px}" +
      ".pbCur svg{width:11px;height:11px}" +
      ".pbFree{font-size:15px;font-weight:800;color:var(--neon)}" +
      ".pbPeriod{display:inline-flex;gap:4px;padding:4px;border-radius:14px;margin:2px 2px 8px;width:max-content;" +
      "background:rgba(255,255,255,.04);border:1px solid rgba(0,255,94,.18)}" +
      ".pbSeg{appearance:none;border:0;background:transparent;color:var(--muted);font:inherit;font-size:12px;font-weight:800;" +
      "padding:7px 16px;border-radius:11px;cursor:pointer;transition:background .15s ease,color .15s ease}" +
      ".pbSeg.on{background:var(--neon);color:#04170c;box-shadow:0 0 16px rgba(0,255,94,.35)}" +
      "@media(max-width:560px){.pbCard{flex-direction:column;align-items:flex-start;gap:10px}" +
      ".pbPrice{flex-direction:row;align-items:baseline;gap:7px;text-align:start}" +
      ".pbNum{font-size:23px}}";
    document.head.appendChild(st);
  }

  function pkgCard(o) {
    pkgStyles();
    return '<section class="pbCard' + (o.on ? " on" : "") + '">' +
      '<div class="pbMain">' +
      '<div class="pbTitle">' + esc(o.title) + (o.on ? '<span class="pbTag">' + esc(o.tag) + "</span>" : "") + "</div>" +
      '<div class="pbDesc">' + esc(o.desc) + "</div>" +
      "</div>" +
      '<div class="pbPrice">' +
      (o.price > 0
        ? '<div class="pbNum">' + num(o.price) + '</div><div class="pbCur">' + ICON.diamond + "<span>" + esc(o.unit) + "</span></div>"
        : '<div class="pbFree">' + esc(o.free) + "</div>") +
      "</div></section>";
  }

  var ICON2 = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20c0-8 6-14 16-14 0 10-6 16-16 14z"/><path d="M4 20c4-4 8-7 12-9"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8l4 3 5-6 5 6 4-3-2 11H5z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 5.6L20 11l-5.8 2.4L12 19l-2.2-5.6L4 11l5.8-2.4z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'
  };

  function asstStyles() {
    if (document.getElementById("pbAsstCss")) return;
    var st = document.createElement("style");
    st.id = "pbAsstCss";
    st.textContent =
      ".pbAsstHero{position:relative;padding:24px 22px 20px;border-radius:22px;margin-bottom:16px;overflow:hidden;" +
      "border:1px solid rgba(0,255,94,.22);background:linear-gradient(160deg,rgba(0,255,94,.10),rgba(0,255,94,.02) 46%,rgba(0,0,0,0) 78%),#08130d}" +
      ".pbAsstHero:after{content:'';position:absolute;inset:auto -25% -70% -25%;height:190px;background:radial-gradient(closest-side,rgba(0,255,94,.16),transparent);pointer-events:none}" +
      ".pbAsstKicker{display:inline-flex;align-items:center;gap:7px;font-size:10.5px;font-weight:800;letter-spacing:.5px;color:var(--neon);margin-bottom:10px;text-transform:uppercase}" +
      ".pbAsstKicker svg{width:13px;height:13px}" +
      ".pbAsstTitle{font-size:23px;font-weight:900;letter-spacing:-.3px;margin:0 0 8px;line-height:1.35}" +
      ".pbAsstLead{font-size:12.5px;color:var(--muted);line-height:2;max-width:560px;margin:0}" +
      ".pbAsstBar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 18px}" +
      ".pbAsstBarTxt{font-size:11px;color:var(--muted);display:inline-flex;align-items:center;gap:6px}" +
      ".pbAsstBarTxt svg{width:12px;height:12px;color:var(--neon)}" +
      ".pbAsstCards{display:flex;flex-direction:column;gap:16px}" +
      "@media(min-width:880px){.pbAsstCards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch}}" +
      ".pbAsstCard{position:relative;display:flex;flex-direction:column;gap:15px;padding:24px 22px;border-radius:22px;" +
      "border:1px solid rgba(0,255,94,.20);background:linear-gradient(165deg,rgba(0,255,94,.06),rgba(255,255,255,.012) 40%,rgba(0,0,0,0) 72%),#0a1510;" +
      "transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}" +
      ".pbAsstCard:hover{transform:translateY(-3px);border-color:rgba(0,255,94,.40);box-shadow:0 16px 36px rgba(0,0,0,.5)}" +
      ".pbAsstCard.best{border-color:rgba(0,255,94,.50);box-shadow:0 0 0 1px rgba(0,255,94,.22) inset,0 14px 40px rgba(0,255,94,.12)}" +
      ".pbAsstRibbon{position:absolute;top:-11px;inset-inline-start:18px;background:var(--neon);color:#04170c;font-size:10.5px;font-weight:900;padding:3px 10px;border-radius:999px;box-shadow:0 6px 18px rgba(0,255,94,.35)}" +
      ".pbAsstNow{position:absolute;top:-11px;inset-inline-end:18px;background:rgba(0,255,94,.16);border:1px solid rgba(0,255,94,.5);color:#bff7d2;font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:999px}" +
      ".pbAsstCard.cur{border-color:rgba(0,255,94,.78);box-shadow:0 0 0 1px rgba(0,255,94,.35) inset,0 12px 34px rgba(0,255,94,.16)}" +
      ".pbAsstTop{display:flex;align-items:center;justify-content:space-between;gap:10px}" +
      ".pbAsstName{font-size:15.5px;font-weight:800;letter-spacing:.1px}" +
      ".pbAsstIcon{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;color:var(--neon);" +
      "background:rgba(0,255,94,.10);border:1px solid rgba(0,255,94,.22)}" +
      ".pbAsstIcon svg{width:17px;height:17px}" +
      ".pbAsstPrice{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;min-height:34px}" +
      ".pbAsstNum{font-size:34px;font-weight:900;line-height:1;letter-spacing:-1px;white-space:nowrap}" +
      ".pbAsstCur{font-size:11px;color:var(--muted);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}" +
      ".pbAsstCur svg,.pbAsstCur .diamond{width:11px;height:11px}" +
      ".pbAsstFree{font-size:26px;font-weight:900;color:var(--neon);line-height:1}" +
      ".pbAsstMonth{font-size:11.5px;color:var(--muted);line-height:1.8}" +
      ".pbSave{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:800;color:#04170c;background:var(--neon);" +
      "padding:3px 10px;border-radius:20px;white-space:nowrap}" +
      ".pbAsstFeats{display:flex;flex-direction:column;gap:10px;margin:0;padding-top:14px;border-top:1px solid rgba(0,255,94,.12)}" +
      ".pbFeat{display:flex;align-items:flex-start;gap:9px;font-size:12px;line-height:1.8;color:var(--muted)}" +
      ".pbFeat svg{width:13px;height:13px;flex:0 0 auto;margin-top:3px;color:var(--neon)}" +
      ".pbAsstNote{display:flex;align-items:flex-start;gap:9px;margin-top:18px;padding:14px 16px;border-radius:16px;" +
      "border:1px solid rgba(0,255,94,.14);background:rgba(0,255,94,.035);font-size:11.5px;color:var(--muted);line-height:1.95}" +
      ".pbAsstNote svg{width:14px;height:14px;flex:0 0 auto;margin-top:2px;color:var(--neon)}" +
      "@media(max-width:560px){.pbAsstTitle{font-size:20px}.pbAsstNum{font-size:30px}.pbAsstCard{padding:20px 18px;gap:13px}" +
      ".pbAsstHero{padding:20px 18px 17px}}";
    document.head.appendChild(st);
  }

  function asstCard(o) {
    return '<section class="pbAsstCard' + (o.best ? " best" : "") + (o.cur ? " cur" : "") + '"' + (o.plan ? ' data-plan="' + o.plan + '" role="button" tabindex="0"' : "") + '>' +
      (o.best ? '<div class="pbAsstRibbon">' + T("الأكثر اختيارًا", "Most popular") + "</div>" : "") +
      (o.cur ? '<div class="pbAsstNow">' + T("باقتك الحالية", "Your current plan") + "</div>" : "") +
      '<div class="pbAsstTop"><div class="pbAsstName">' + esc(o.name) + '</div>' +
      '<div class="pbAsstIcon">' + o.icon + "</div></div>" +
      '<div class="pbAsstPrice">' + o.price + "</div>" +
      (o.sub ? '<div class="pbAsstMonth">' + o.sub + "</div>" : "") +
      (o.save ? '<div><span class="pbSave">' + o.save + "</span></div>" : "") +
      '<div class="pbAsstFeats">' + o.feats.map(function (f) {
        return '<div class="pbFeat">' + ICON2.check + "<span>" + f + "</span></div>";
      }).join("") + "</div></section>";
  }

  function asstSwitch(year) {
    return '<div class="pbPeriod" role="tablist" aria-label="' + T("مدة باقات المساعد", "Assistant package period") + '">' +
      '<button type="button" class="pbSeg' + (year ? "" : " on") + '" data-pkgp="m">' + T("شهري", "Monthly") + "</button>" +
      '<button type="button" class="pbSeg' + (year ? " on" : "") + '" data-pkgp="y">' + T("سنوي", "Yearly") + "</button>" +
      "</div>";
  }

  try {
    window.addEventListener("hashchange", function () {
      var mw = document.getElementById("modalWrap");
      if (mw) mw.classList.remove("on");
    });
  } catch (e) {}

  function viewAssistant() {
    pkgStyles(); asstStyles();
    var year = PKG_PERIOD === "y";
    var plusP = asstPkg("plus") || {};
    var premP = asstPkg("premium") || {};
    var plusPrice = year ? Number(plusP.yearly) || 0 : Number(plusP.monthly) || 0;
    var premPrice = year ? Number(premP.yearly) || 0 : Number(premP.monthly) || 0;
    var plusMonth = year && plusP.yearly ? Math.round(Number(plusP.yearly) / 12) : 0;
    var premMonth = year && premP.yearly ? Math.round(Number(premP.yearly) / 12) : 0;
    var plusSave = year && plusP.yearly && plusP.monthly ? Math.round((1 - plusP.yearly / (plusP.monthly * 12)) * 100) : 0;
    var premSave = year && premP.yearly && premP.monthly ? Math.round((1 - premP.yearly / (premP.monthly * 12)) * 100) : 0;
    var plusSaveAmt = year && plusP.yearly && plusP.monthly ? Math.max(0, plusP.monthly * 12 - plusP.yearly) : 0;
    var premSaveAmt = year && premP.yearly && premP.monthly ? Math.max(0, premP.monthly * 12 - premP.yearly) : 0;
    var dia = '<span class="pbAsstCur">' + ICON.diamond + "<span>" + T("دايموند", "diamonds") + "</span></span>";

    var cards = [
      asstCard({
        name: T("المجاني", "Free"),
        cur: ASST_TIER === "free" || ASST_TIER === "",
        icon: ICON2.leaf,
        price: '<div class="pbAsstFree">' + T("مجاني", "Free") + "</div>",
        sub: "",
        save: "",
        feats: [
          T(num(10) + " رد مساعد في اليوم لكل سيرفر", "10 assistant replies a day on each server"),
          T("يشتغل على كل سيرفراتك من غير أي دفع", "Works on every server you own, with no payment")
        ]
      }),
      asstCard({
        name: T("بلس", "Plus"),
        plan: "plus",
        cur: ASST_TIER === "plus",
        icon: ICON2.bolt,
        price: '<div class="pbAsstNum">' + (plusPrice ? num(plusPrice) : "…") + "</div>" + (plusPrice ? dia : ""),
        sub: year ? T("تعادل " + num(plusMonth) + " في الشهر", "Works out to " + num(plusMonth) + " a month") : "",
        save: year ? T("وفّر " + num(plusSaveAmt) + " دايموند · " + num(plusSave) + "٪", "Save " + num(plusSaveAmt) + " diamonds · " + num(plusSave) + "%") : "",
        feats: [
          T(num(30) + " رد مساعد في اليوم لكل سيرفر", "30 assistant replies a day on each server"),
          T("ثلاثة أضعاف حد المجاني", "Three times the free limit"),
          T("الحد الأعلى لعدد السيرفرات نفسه", "The same server count, a higher limit")
        ]
      }),
      asstCard({
        name: T("بريميوم", "Premium"),
        plan: "premium",
        icon: ICON2.crown,
        best: true,
        cur: ASST_TIER === "premium",
        price: '<div class="pbAsstNum">' + (premPrice ? num(premPrice) : "…") + "</div>" + (premPrice ? dia : ""),
        sub: year ? T("تعادل " + num(premMonth) + " في الشهر", "Works out to " + num(premMonth) + " a month") : "",
        save: year ? T("وفّر " + num(premSaveAmt) + " دايموند · " + num(premSave) + "٪", "Save " + num(premSaveAmt) + " diamonds · " + num(premSave) + "%") : "",
        feats: [
          T(num(70) + " رد مساعد في اليوم لكل سيرفر", "70 assistant replies a day on each server"),
          T("أعلى حد متاح، وكل ميزات المساعد", "The highest limit, with every assistant feature"),
          T("مناسب للسيرفرات الكبيرة والمزدحمة", "Built for big, busy servers")
        ]
      })
    ].join("");

    var out = '<div id="pbPlansRoot"><div id="pbAsstRoot">' +
      '<div class="pbAsstHero">' +
      '<div class="pbAsstKicker">' + ICON2.spark + "<span>" + T("ردود المساعد", "Assistant replies") + "</span></div>" +
      '<h2 class="pbAsstTitle">' + T("باقات المساعد", "Assistant packages") + "</h2>" +
      '<p class="pbAsstLead">' + T("اختر كم رد مساعد ياخذ كل سيرفر تملكه في اليوم. السعر بالدايموند، ويغطي المدة اللي تختارها كاملة.",
        "Choose how many assistant replies each of your servers gets a day. Priced in diamonds, covering the whole period you pick.") + "</p>" +
      "</div>" +
      '<div class="pbAsstBar">' + asstSwitch(year) +
      '<span class="pbAsstBarTxt">' + ICON2.info + "<span>" + T("الأسعار بالدايموند", "Prices are in diamonds") + "</span></span></div>" +
      '<div class="pbAsstCards">' + cards + "</div>" +
      "</div></div>";
    loadAsstMeta(function () {
      var v = document.getElementById("view");
      if (v && document.getElementById("pbAsstRoot") && (!ASST_PKGS || !ASST_TIER)) return;
      if (v && document.getElementById("pbAsstRoot")) { v.innerHTML = viewAssistant(); }
    });
    return out;
  }

  // ===== بريميوم PromoBot: صفحته الخاصة =====
  function viewPackages() { return viewAssistant(); }

  // الاسم القديم للمسار يبقى شغال
  function viewPlans() { return viewPackages(); }

  // مسار خاص بقسم باقات المساعد: يفتح الصفحة وينزل على البطاقات مباشرة
  function wantsAsst(h) { return String(h || "").indexOf("#/assistant") === 0; }
  function scrollAsst(h) {
    if (!wantsAsst(h)) return;
    setTimeout(function () {
      try {
        var t = document.getElementById("pbAsstRoot");
        if (!t) return;
        var y = t.getBoundingClientRect().top + (window.pageYOffset || 0) - 84;
        window.scrollTo(0, y > 0 ? y : 0);
      } catch (e) {}
    }, 80);
  }

  // قسم الألعاب: مسار خاص + رابط في القائمة
  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      try {
        var h = String(location.hash || "");
        if (h.indexOf("#/games") === 0) {
          var v = document.getElementById("view");
          if (v) { v.innerHTML = viewGames(); nav(); return; }
        }
        if (h.indexOf("#/premium") === 0) {
          // صفحة بريميوم يملكها التطبيق — ما نتدخل فيها
        } else if (h.indexOf("#/plans") === 0 || h.indexOf("#/packages") === 0 || wantsAsst(h)) {
          var v2 = document.getElementById("view");
          if (v2) { v2.innerHTML = viewAssistant(); nav(); scrollAsst(h); return; }
        }
      } catch (e) {}
      var r = origRender.apply(this, arguments);
      try { nav(); } catch (e) {}
      return r;
    };
  }

  // كرت الحدود داخل صفحة الأسعار: موقوف لين يُحسم تعارض الأسعار مع البوت

  function nav() {
    try {
      var feat = document.getElementById("navFeat");
      if (!feat || !feat.parentNode) return;
      var anchor = document.getElementById("navProf") || feat;
      if (!document.getElementById("navGames")) {
        var a = feat.cloneNode(true);
        a.id = "navGames";
        a.setAttribute("href", "#/games");
        a.removeAttribute("aria-current");
        var label = T("الألعاب", "Games");
        var spans = a.querySelectorAll("span");
        if (spans.length) spans[spans.length - 1].textContent = label;
        else a.appendChild(document.createTextNode(" " + label));
        anchor.parentNode.insertBefore(a, anchor.nextSibling);
      }
      if (!document.getElementById("navPkgs")) {
        var srcRow = document.getElementById("navPremium") || anchor;
        var pk = srcRow.cloneNode(true);
        pk.id = "navPkgs";
        pk.setAttribute("href", "#/assistant");
        pk.removeAttribute("aria-current");
        var lbl = T("باقات المساعد", "Assistant packages");
        var dsc = T("باقات ردود المساعد", "Reply plans");
        var spk = pk.querySelectorAll("span");
        if (spk.length >= 2) { spk[0].textContent = lbl; spk[1].textContent = dsc; }
        else if (spk.length === 1) { spk[0].textContent = lbl; }
        else pk.appendChild(document.createTextNode(" " + lbl));
        srcRow.parentNode.insertBefore(pk, srcRow.nextSibling);
        if (!document.getElementById("pbNavCss")) {
          var ns = document.createElement("style");
          ns.id = "pbNavCss";
          ns.textContent = "#navPkgs>span{white-space:nowrap}#navPkgs>span:first-of-type{flex:0 0 auto;overflow:visible;text-overflow:clip}#navPkgs>span.ar{overflow:hidden;text-overflow:ellipsis}";
          document.head.appendChild(ns);
        }
      }
      var g = document.getElementById("navGames") || anchor;
      if (!document.getElementById("navPlans")) {
        var b = feat.cloneNode(true);
        b.id = "navPlans";
        b.setAttribute("href", "#/plans");
        b.removeAttribute("aria-current");
        var lb = T("الخطط", "Plans");
        var sp = b.querySelectorAll("span");
        if (sp.length) sp[sp.length - 1].textContent = lb;
        else b.appendChild(document.createTextNode(" " + lb));
        g.parentNode.insertBefore(b, g.nextSibling);
      }
    } catch (e) {}
  }
  // المسار لازم يثبت: التطبيق يعيد رسم الرئيسية بعد أول رسم، فالرابط المباشر لـ #/games كان يطيح على الرئيسية
  function assertRoute() {
    try {
      var h = String(location.hash || "");
      var v = document.getElementById("view");
      if (!v) return;
      if (h.indexOf("#/games") === 0) {
        if (!document.getElementById("pbGamesRoot")) { v.innerHTML = viewGames(); nav(); }
      } else if (h.indexOf("#/plans") === 0 || h.indexOf("#/packages") === 0 || wantsAsst(h)) {
        if (!document.getElementById("pbAsstRoot")) { v.innerHTML = viewAssistant(); nav(); }
        scrollAsst(h);
      }
    } catch (e) {}
  }
  try {
    loadPremiumPlans(function () {
      try {
        var hh = String(location.hash || "");
        if (hh.indexOf("#/plans") === 0 || hh.indexOf("#/packages") === 0 || wantsAsst(hh)) {
          var v = document.getElementById("view");
          if (v) { v.innerHTML = viewPlans(); nav(); scrollAsst(hh); }
        }
      } catch (e) {}
    });
  } catch (e) {}
  try { setTimeout(nav, 400); setTimeout(nav, 1500); } catch (e) {}
  try {
    [60, 250, 600, 1200, 2200, 3500].forEach(function (d) { setTimeout(assertRoute, d); });
  } catch (e) {}
  // مفتاح شهري/سنوي — يبدّل بطاقات المساعد وحدها
  document.addEventListener("click", function (ev) {
    try {
      var b = ev.target && ev.target.closest ? ev.target.closest("[data-pkgp]") : null;
      if (!b) return;
      var p = b.getAttribute("data-pkgp");
      if (p === PKG_PERIOD) return;
      PKG_PERIOD = p;
      var v = document.getElementById("view");
      if (v) { v.innerHTML = viewAssistant(); nav(); }
    } catch (e) {}
  });
  window.addEventListener("hashchange", function () {
    try { setTimeout(nav, 120); } catch (e) {}
    try { [80, 350, 900].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {}
  });
})();

/* CAPS_PAGE_V1 */
