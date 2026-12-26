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

  // صفحة الخطط: اشتراك الذكاء الاصطناعي شيء، وبريميوم الحساب شيء ثاني — ما يتقاطعان
  var PREMIUM_PLANS = null;
  function loadPremiumPlans(cb) {
    if (PREMIUM_PLANS) { try { cb(); } catch (e) {} return; }
    try {
      fetch("/api/premium/plans", { credentials: "include" })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          PREMIUM_PLANS = (d && d.plans) || [];
          try { cb(); } catch (e) {}
        })
        .catch(function () {});
    } catch (e) {}
  }

  function aiCard(r) {
    var on = r.cur;
    return '<section class="card pad" style="margin-bottom:12px;border-color:' + (on ? "rgba(0,255,94,.42)" : "var(--line)") + '">' +
      '<div style="display:flex;align-items:center;gap:8px">' +
      '<b style="font-size:14px">' + T(r.ar, r.en) + "</b>" +
      (on ? '<span class="tag bot" style="font-size:10px;padding:1px 8px">' + T("اشتراكك الحالي", "Your subscription") + "</span>" : "") +
      '<div style="margin-inline-start:auto;text-align:end">' +
      '<div style="font-size:18px;font-weight:800;line-height:1;display:flex;align-items:center;gap:6px;justify-content:flex-end">' +
      (r.price > 0 ? ICON.diamond + " " + num(r.price) : T("مجاني", "Free")) + "</div>" +
      '<div style="font-size:10px;color:var(--muted)">' + (r.price > 0 ? T("دايموند", "diamonds") : T("بدون اشتراك", "no subscription")) + "</div>" +
      "</div></div>" +
      '<div style="display:flex;align-items:baseline;gap:6px;margin-top:10px">' +
      '<b style="font-size:22px;line-height:1">' + num(r.q) + "</b>" +
      '<span style="font-size:11.5px;color:var(--muted)">' + T("رد ذكاء اصطناعي في اليوم لكل سيرفر", "AI replies per day per server") + "</span>" +
      "</div></section>";
  }

  function viewPlans() {
    var m = me() || {};
    var prem = m.premium || {};
    var active = !!prem.active;

    var aiRows = [
      { ar: "مجاني", en: "Free", q: 100, price: 0, cur: !active ? true : false },
      { ar: "بلس", en: "Plus", q: 300, price: 199, cur: false },
      { ar: "بريميوم", en: "Premium", q: 700, price: 549, cur: false }
    ];
    var aiHead = '<div class="head" style="margin-bottom:8px"><div><h2>' + T("اشتراك الذكاء الاصطناعي", "AI subscription") + "</h2><p>" +
      T("اشتراك مستقل تماماً عن بريميوم الحساب. تحدده بعدد الردود في اليوم لكل سيرفر تملكه.",
        "A subscription completely separate from account premium. It sets how many AI replies per day each server of yours gets.") + "</p></div></div>";
    var aiCards = aiRows.map(aiCard).join("");
    var aiNote = '<div style="font-size:11.5px;color:var(--muted);line-height:1.9;padding:2px 4px 18px">' +
      T("بريميوم الحساب ما يفتح اشتراك الذكاء الاصطناعي، ولا يزيد حدوده. الحد يجي من هذا الاشتراك وحده.",
        "Account premium does not unlock the AI subscription and does not raise its limits. The limit comes from this subscription alone.") + "</div>";

    var acctHead = '<div class="head" style="margin-bottom:8px"><div><h2>' + T("بريميوم الحساب", "Account premium") + "</h2><p>" +
      T("يتبع حسابك ويغطي كل سيرفراتك، ويتجدد بالمدة اللي تختارها. ما له علاقة بردود الذكاء الاصطناعي.",
        "Follows your account and covers every server you own, for the length you choose. It has nothing to do with AI replies.") + "</p></div></div>";
    var state = active
      ? '<section class="card pad" style="margin-bottom:12px"><div style="font-size:12px;color:var(--muted);line-height:1.9">' +
        T("حسابك مشترك حتى " + (typeof dateStr === "function" ? dateStr(prem.expires_at) : "") + ". البريميوم يتبع حسابك ويغطي كل سيرفراتك، فما تحتاج تشتريه لكل سيرفر.",
          "Your account is subscribed until " + (typeof dateStr === "function" ? dateStr(prem.expires_at) : "") + ". Premium follows your account and covers every server you own, so you do not buy it per server.") +
        "</div></section>"
      : "";
    var plans = PREMIUM_PLANS || [];
    var planCards = plans.map(function (p) {
      var name = p.id === "1w" ? T("أسبوع", "One week") : p.id === "1m" ? T("شهر", "One month") : p.id === "3m" ? T("ثلاثة أشهر", "Three months") : T("سنة", "One year");
      return '<section class="card pad" style="margin-bottom:10px;display:flex;align-items:center;gap:10px">' +
        '<div><div style="font-size:13.5px;font-weight:700">' + name + "</div>" +
        '<div style="font-size:11px;color:var(--muted);margin-top:3px">' + num(p.days) + " " + T("يوم", "days") + " · " + num(p.per_day) + " " + T("في اليوم", "per day") + "</div></div>" +
        '<div style="margin-inline-start:auto;display:flex;align-items:center;gap:6px;font-weight:800;font-size:15px">' + ICON.diamond + " " + num(p.price) + "</div>" +
        "</section>";
    }).join("");
    var plansBlock = planCards || '<section class="card pad"><div style="font-size:12px;color:var(--muted)">' + T("جاري تحميل المدد…", "Loading durations…") + "</div></section>";

    return '<div id="pbPlansRoot">' + aiHead + aiCards + aiNote + acctHead + state + plansBlock + "</div>";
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
        if (h.indexOf("#/plans") === 0) {
          var v2 = document.getElementById("view");
          if (v2) { v2.innerHTML = viewPlans(); nav(); return; }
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
      } else if (h.indexOf("#/plans") === 0) {
        if (!document.getElementById("pbPlansRoot")) { v.innerHTML = viewPlans(); nav(); }
      }
    } catch (e) {}
  }
  try {
    loadPremiumPlans(function () {
      try {
        if (String(location.hash || "").indexOf("#/plans") === 0) {
          var v = document.getElementById("view");
          if (v) { v.innerHTML = viewPlans(); nav(); }
        }
      } catch (e) {}
    });
  } catch (e) {}
  try { setTimeout(nav, 400); setTimeout(nav, 1500); } catch (e) {}
  try {
    [60, 250, 600, 1200, 2200, 3500].forEach(function (d) { setTimeout(assertRoute, d); });
  } catch (e) {}
  window.addEventListener("hashchange", function () {
    try { setTimeout(nav, 120); } catch (e) {}
    try { [80, 350, 900].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {}
  });
})();
