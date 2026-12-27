/* PromoBot — بطاقات الباقات من /api/plans/catalog نفسها: حدود رقمية، توفير السنة،
   الباقة الحالية، والميزة المدفوعة تظهر مقفولة لغير المشترك (ما فيه زر ميت). */
(function () {
  if (window.__pbPlans1) return;
  window.__pbPlans1 = 1;

  var API = "https://promobot.mohammed3032011q.workers.dev";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function tok() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  var CHECK = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px"><path d="m4 12.5 5.5 5.5L20 6"></path></svg>';
  var LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px"><rect x="4" y="10" width="16" height="10" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path></svg>';

  var ORDER = ["free", "plus", "premium"];

  function featsOf(t) {
    var n = Number(t.chat_channels) || 0;
    return [
      { k: "channels", v: n, label: n === 1 ? T("قناة واحدة للمساعد", "1 assistant channel") : T(ar(n) + " قنوات للمساعد", ar(n) + " assistant channels") },
      { k: "model", v: t.model, label: t.model === "small" ? T("موديل صغير", "Small model") : t.model === "big" ? T("موديل كبير", "Large model") : T("أي موديل متاح", "Any model") },
      { k: "replies", v: t.daily_replies, label: t.daily_replies ? T(ar(t.daily_replies) + " رد لكل عضو في اليوم", ar(t.daily_replies) + " replies per member per day") : "" },
      { k: "persona", v: t.persona, label: T("شخصية للمساعد", "Assistant persona") },
      { k: "embed", v: t.embed, label: T("ردود بإيمبد", "Embed replies") },
      { k: "translate", v: t.translate, label: T("ترجمة الردود", "Reply translation") },
      { k: "random_reply", v: t.random_reply, label: T("يرد من نفسه على رسائل عشوائية", "Replies on its own to random messages") },
      { k: "mention_only", v: t.mention_only, label: T("يرد على المنشن فقط", "Replies only when mentioned") },
      { k: "system_prompt", v: t.system_prompt, label: T("برومبت نظام كامل", "Full system prompt") },
      { k: "image", v: t.image, label: T("توليد صور", "Image generation") },
      { k: "tts", v: t.tts, label: T("رد صوتي", "Voice replies") }
    ];
  }

  var state = { cat: null, cur: "free", signed: false, tax: null, prem: null };

  function priceLine(t) {
    var p = t.price;
    if (!p) return { big: T("مجاني", "Free"), small: T("للأبد", "forever"), note: "" };
    var m = Number(p.monthly) || 0, y = Number(p.yearly) || 0;
    var save = (m && y) ? Math.round((1 - y / (m * 12)) * 100) : 0;
    return { big: ar(m), small: T("دايموند / شهر", "diamonds / month"), note: save > 0 ? T("أو " + ar(y) + " في السنة — توفير " + ar(save) + "٪", "or " + y + " a year — save " + save + "%") : "" };
  }

  function countLabel(n) {
    if (isAR()) return n === 1 ? "ميزة واحدة" : n === 2 ? "ميزتان" : n <= 10 ? ar(n) + " ميزات" : ar(n) + " ميزة";
    return n === 1 ? "1 feature" : n + " features";
  }

  function bestTierFor(key, cat) {
    for (var i = 0; i < ORDER.length; i++) {
      var t = cat[ORDER[i]];
      if (t && t[key]) return t.name;
    }
    return "";
  }

  function cardHTML(k, cat, cur, signed) {
    var t = cat[k];
    if (!t) return "";
    var isCur = k === cur;
    var pl = priceLine(t);
    var hot = k === "premium" ? " hot" : "";
    var locksBy = {};
    var feats = featsOf(t).filter(function (f) { return !!f.label; }).map(function (f) {
      if (f.v) return '<li class="ok"><i>' + CHECK + "</i>" + esc(f.label) + "</li>";
      var by = bestTierFor(f.k, cat) || "";
      if (by) locksBy[by] = (locksBy[by] || 0) + 1;
      return '<li class="lock"><i>' + LOCK + "</i>" + esc(f.label) + "</li>";
    }).join("");
    var lockNote = "";
    var parts = [];
    Object.keys(locksBy).forEach(function (by) { parts.push(countLabel(locksBy[by]) + " " + T("يفتحها " + by, "unlocked by " + by)); });
    if (parts.length) lockNote = '<div class="pr-locknote">' + esc(parts.join(T(" · ", " · "))) + "</div>";
    var badge = isCur ? '<span class="pr-cur">' + esc(T("باقتك الحالية", "Your current plan")) + "</span>" : "";
    var cta;
    if (isCur) cta = '<span class="btn-lp ghost pr-cta is-cur">' + esc(T("باقتك الحالية", "Your current plan")) + "</span>";
    else if (k === "free") cta = '<a class="btn-lp ghost pr-cta" href="https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071" target="_blank" rel="noopener">' + esc(T("ابدأ مجانًا", "Start free")) + "</a>";
    else if (signed) cta = '<a class="btn-lp ' + (k === "premium" ? "primary" : "ghost") + ' pr-cta" href="#/premium">' + esc(T("رقّي السيرفر", "Upgrade the server")) + "</a>";
    else cta = '<a class="btn-lp ' + (k === "premium" ? "primary" : "ghost") + ' pr-cta" href="' + API + '/auth">' + esc(T("سجّل دخولك للترقية", "Sign in to upgrade")) + "</a>";
    return '<div class="pr-card' + hot + '" data-tier="' + k + '" data-h1badge="1">'
      + '<div class="pr-name">' + esc(t.name) + badge + "</div>"
      + (k === "free"
          ? '<div class="pr-price pr-freeprice">' + esc(pl.big) + "<small>" + esc(pl.small) + "</small></div>"
          : '<div class="pr-price">' + pl.big + "<small> " + esc(pl.small) + "</small></div>")
      + (pl.note ? '<div class="pr-note pr-save">' + esc(pl.note) + "</div>" : "")
      + '<ul class="pr-feats pr-lim">' + feats + "</ul>"
      + lockNote
      + cta
      + "</div>";
  }

  function memberFeats() {
    var out = [];
    var tx = state.tax;
    if (tx) {
      var base = Number(tx.base), prem = Number(tx.premium);
      var pct = function (v) { return v > 0 && v <= 1 ? Math.round(v * 1000) / 10 : v; };
      base = pct(base); prem = pct(prem);
      if (isFinite(base) && isFinite(prem) && base > 0 && prem >= 0 && prem !== base) {
        out.push(T("ضريبة تحويل " + ar(prem) + "٪ بدل " + ar(base) + "٪", "Transfer tax " + prem + "% instead of " + base + "%"));
      }
    }
    out.push(T("معروضات البروفايل: سيارات وإطارات وخلفيات", "Profile showcase: cars, frames, backgrounds"));
    return out;
  }


  /* ==== p2 design system applied to the landing sections (same tokens as #/pricing) ==== */
  var ALIGN_CSS = [
    ".lp-hero{border-radius:20px!important;border:1px solid rgba(255,255,255,.08)!important;padding:22px 20px!important}",
    ".lp-h1{font-size:34px!important;font-weight:800!important;line-height:1.28!important;letter-spacing:-.4px}",
    ".lp-sub{font-size:13px!important;line-height:1.95!important;color:#a1a1aa!important}",
    ".lp-eyebrow,.lp-eyebrow2{border-radius:999px!important;border:1px solid rgba(255,255,255,.08)!important;font-size:11px!important;font-weight:800!important;padding:5px 11px!important}",
    ".lp-sec{border:1px solid rgba(255,255,255,.06)!important;border-radius:18px!important;padding:18px!important;margin:14px 0!important;background:rgba(255,255,255,.015)}",
    ".lp-sec-head{margin:0 0 14px!important}",
    ".lp-h2{font-size:15px!important;font-weight:800!important;line-height:1.6!important}",
    ".lp-lead{font-size:12px!important;color:#a1a1aa!important}",
    ".lp-stat{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:15px!important}",
    ".lp-why-card{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important}",
    ".lp-how-step{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important}",
    ".lp-shot-frame{border-radius:20px!important;border:1px solid rgba(255,255,255,.08)!important}",
    ".lp-cta{border-radius:14px!important}",
    ".pb-p2card{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important;background:rgba(255,255,255,.015)!important}",
    ".pb-p2card input,.pb-p2card select,.pb-p2card textarea{border-radius:14px!important;border-color:rgba(255,255,255,.06)!important}",
    ".dc1-card,.cm1-cmd{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important;background:rgba(255,255,255,.015)!important}",
    ".dc1-search,.cm1-search{border-radius:14px!important;border:1px solid rgba(255,255,255,.06)!important}",
    ".dc1-tier,.cm1-tier,.dc1-soon,.cm1-soon,.cm1-soon{border-radius:999px!important;border:1px solid rgba(255,255,255,.08)!important;font-size:11px!important;font-weight:800!important;padding:5px 11px!important}",
    ".dc1-cmd{border-radius:10px!important;border:1px solid rgba(255,255,255,.08)!important}",
    ".dc1-empty,.cm1-empty{border-radius:18px!important;border:1px dashed rgba(255,255,255,.08)!important}"
  ].join("");
  function alignDesign() {
    try {
      if (document.getElementById("pbP2Align")) return;
      var st = document.createElement("style");
      st.id = "pbP2Align";
      st.textContent = ALIGN_CSS;
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }


  /* ==== one number system per page: Arabic-Indic digits everywhere, except command codes / bdi / mono ==== */
  var AR_DIGITS = { "0": "٠", "1": "١", "2": "٢", "3": "٣", "4": "٤", "5": "٥", "6": "٦", "7": "٧", "8": "٨", "9": "٩" };
  function skipNode(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var tag = n.tagName;
      if (tag === "BDI" || tag === "CODE" || tag === "PRE" || tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "OPTION") return true;
      if (n.getAttribute && n.getAttribute("dir") === "ltr") return true;
      var cls = String(n.className || "");
      if (/(^|\s)(mono|pb-mono|cm1-name|dc1-cmd|cm1-soon)(\s|$)/.test(cls)) return true;
    }
    return false;
  }
  function toArabicDigits(s) {
    return String(s)
      .replace(/([0-9])(?:(,)([0-9]))/g, function (m, a, c, b) { return AR_DIGITS[a] + "٬" + AR_DIGITS[b]; })
      .replace(/[0-9]/g, function (d) { return AR_DIGITS[d]; });
  }


  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-lb]") : null;
    if (!b) return;
    LB.metric = b.getAttribute("data-lb");
    LB.data = null; LB.err = 0; LB.loading = 0; LB.code = "";
    var box = document.getElementById("pbLbWrap"); if (box) box.remove();
    lbTick();
  });
  var SUPPORT_INVITE = "https://discord.gg/f79FVyQSFj";
  var SUPPORT_MAIL = "promobotsupport@gmail.com";
  function contactPage() {
    try {
      if (location.hash.indexOf("#/contact") !== 0) return;
      var view = document.getElementById("view");
      if (!view) return;
      if (document.getElementById("pbContactRoot")) return;
      var isEn = document.documentElement.lang === "en";
      var T = function (a, b) { return isEn ? b : a; };
      var card = 'border:1px solid rgba(255,255,255,.06);border-radius:18px;padding:18px;background:rgba(255,255,255,.015);margin:0 0 14px';
      var row = 'display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:16px;margin:0 0 10px;text-decoration:none;color:inherit';
      var ttl = 'font-size:15px;font-weight:800;margin:0 0 6px';
      var sub = 'font-size:12px;color:#a1a1aa;line-height:1.9;margin:0';
      var btn = 'border-radius:14px;padding:9px 14px;font-size:12px;font-weight:800;background:#22c55e;color:#04170b;text-decoration:none;white-space:nowrap';
      var html = '<div style="' + card + '">'
        + '<div style="' + ttl + '">' + T("تواصل معنا", "Contact us") + '</div>'
        + '<p style="' + sub + '">' + T("الدعم كله عبر سيرفر ديسكورد — أسرع طريق للرد. البريد للحالات اللي تحتاج مرفقات أو متابعة رسمية.", "Support runs through our Discord server — the fastest way to a reply. Email is for cases that need attachments or an official follow-up.") + '</p>'
        + '</div>'
        + '<a style="' + row + '" href="' + SUPPORT_INVITE + '" target="_blank" rel="noopener"><span><b style="font-size:13px;display:block;margin-bottom:4px">' + T("سيرفر الدعم", "Support server") + '</b><span style="font-size:11.5px;color:#a1a1aa"><bdi dir="ltr">discord.gg/f79FVyQSFj</bdi></span></span><span style="' + btn + '">' + T("افتح ديسكورد", "Open Discord") + '</span></a>'
        + '<a style="' + row + '" href="mailto:' + SUPPORT_MAIL + '"><span><b style="font-size:13px;display:block;margin-bottom:4px">' + T("البريد", "Email") + '</b><span style="font-size:11.5px;color:#a1a1aa" dir="ltr">' + SUPPORT_MAIL + '</span></span><span style="' + btn + '">' + T("أرسل بريد", "Send email") + '</span></a>'
        + '<a style="' + row + '" href="#/status"><span><b style="font-size:13px;display:block;margin-bottom:4px">' + T("حالة الخدمة", "Service status") + '</b><span style="font-size:11.5px;color:#a1a1aa">' + T("أرقام البوت الحالية", "live bot numbers") + '</span></span><span style="' + btn + '">' + T("افتح الحالة", "Open status") + '</span></a>';
      view.innerHTML = html;
      view.setAttribute("data-pbcontact", "1");
    } catch (e) {}
  }


  /* ==== #/premium — package page (server tiers) in the p2 design language ==== */
  var PREM = { data: null, loading: 0 };
  function loadCatalog() {
    if (PREM.data || PREM.loading) return;
    PREM.loading = 1;
    fetch(API + "/api/plans/catalog", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      PREM.data = j; PREM.loading = 0;
      var v = document.getElementById("view");
      if (v) v.removeAttribute("data-pbprem");
      premiumPage();
    }).catch(function () { PREM.loading = 0; });
  }
  function featRows(tier) {
    var isEn = document.documentElement.lang === "en";
    var T = function (a, b) { return isEn ? b : a; };
    var rows = [
      [T("قنوات المحادثة", "chat channels"), String(tier.chat_channels)],
      [T("الموديل", "model"), tier.model === "big" ? T("الموديل الكبير", "large model") : T("الموديل الصغير", "small model")],
      [T("شخصية مخصصة", "custom persona"), tier.persona],
      [T("تضمين الصور", "image embed"), tier.embed],
      [T("ترجمة الردود", "reply translation"), tier.translate],
      [T("برومبت نظام", "system prompt"), tier.system_prompt],
      [T("توليد صور", "image generation"), tier.image],
      [T("رد صوتي", "voice reply"), tier.tts],
      [T("رد عشوائي", "random reply"), tier.random_reply],
      [T("يرد على المنشن فقط", "mention only"), tier.mention_only]
    ];
    return rows.map(function (r) {
      var val = r[1];
      var ok = val === true, no = val === false;
      var mark = ok ? "✓" : no ? "✕" : "";
      var missing = val === null || val === undefined || val === "";
      if (!ok && !no && missing) return "";
      var line = ok || no
        ? '<span style="color:' + (no ? "#8b93a1" : "#22c55e") + ';font-weight:800;margin-left:6px">' + mark + '</span>' + esc(r[0])
        : esc(r[0]) + ': <b style="font-weight:800">' + esc(val) + '</b>';
      return '<div style="font-size:11.5px;line-height:2;color:' + (no ? "#8b93a1" : "inherit") + '">' + line + '</div>';
    }).join("");
  }
  function premiumPage() {
    try {
      if (location.hash.indexOf("#/premium") !== 0) return;
      var view = document.getElementById("view");
      if (!view) return;
      if (document.getElementById("pbPremWrap")) return;
      if (!PREM.data) { loadCatalog(); return; }
      var isEn = document.documentElement.lang === "en";
      var T = function (a, b) { return isEn ? b : a; };
      var j = PREM.data, tiers = j.tiers || {}, order = j.order || Object.keys(tiers);
      var cur = j.currency === "diamond" ? T("دايموند", "diamonds") : (j.currency || "");
      var hero = 'border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:22px 20px;margin:0 0 14px;background:linear-gradient(180deg,rgba(34,197,94,.10),rgba(255,255,255,.01))';
      var sec = 'border:1px solid rgba(255,255,255,.06);border-radius:18px;padding:18px;margin:0 0 14px;background:rgba(255,255,255,.015)';
      var cardBase = 'border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:22px 14px 15px;background:rgba(255,255,255,.015);display:flex;flex-direction:column;gap:2px';
      var cards = order.map(function (id) {
        var tr = tiers[id] || {};
        var price = tr.price;
        var isBest = id === "premium";
        var num = function (v) { return String(v == null ? 0 : v).replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
      var priceLine = price
          ? '<div style="font-size:23px;font-weight:800;margin:2px 0 0">' + num(price.monthly || 0) + ' <span style="font-size:11px;font-weight:700;color:#a1a1aa">' + esc(T("دايموند / شهر", "diamonds / month")) + "</span></div>"
            + (price.yearly ? '<div style="font-size:11px;color:#a1a1aa;margin-top:2px">' + esc(T("أو ", "or ")) + num(price.yearly) + " " + esc(T("دايموند / سنة", "diamonds / year")) + "</div>" : "")
          : '<div style="font-size:23px;font-weight:800;margin:2px 0 0">' + esc(T("مجاني", "Free")) + "</div>";
        return '<div style="' + cardBase + (isBest ? ';border-color:rgba(34,197,94,.45)' : "") + '">'
          + (isBest ? '<div style="font-size:10.5px;font-weight:800;color:#22c55e;margin-bottom:4px">' + esc(T("الأكثر ميزات", "most features")) + "</div>" : "")
          + '<div style="font-size:13px;font-weight:800;text-align:center">' + esc(tr.name || id) + "</div>"
          + '<div style="text-align:center">' + priceLine + "</div>"
          + '<div style="margin-top:10px;border-top:1px solid rgba(255,255,255,.06);padding-top:8px">' + featRows(tr) + "</div>"
          + "</div>";
      }).join("");
      var hostEl = view; var box = document.getElementById("pbPremWrap");
      if (!box) { box = document.createElement("div"); box.id = "pbPremWrap"; hostEl.parentElement.insertBefore(box, hostEl.nextSibling); }
      var wrap = box;
      wrap.innerHTML = '<div style="' + hero + '">'
        + '<div style="font-size:11px;font-weight:800;border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:5px 11px;display:inline-block;margin-bottom:10px">' + esc(T("باقات PromoBot", "PromoBot packages")) + "</div>"
        + '<div style="font-size:26px;font-weight:800;line-height:1.35">' + esc(T("الباقة على السيرفر، مو على حسابك.", "The package belongs to the server, not your account.")) + "</div>"
        + '<p style="font-size:13px;color:#a1a1aa;line-height:1.95;margin:6px 0 0">' + esc(T("كل سيرفر يشتري لنفسه، وتفتح الميزات لأعضاء السيرفر كله.", "Each server buys for itself and unlocks the features for all its members.")) + "</p>"
        + "</div>"
        + '<div style="' + sec + '"><div style="font-size:15px;font-weight:800;margin-bottom:4px">' + esc(T("شنو تحصل في كل باقة", "What each package gives")) + "</div>"
        + '<div style="font-size:12px;color:#a1a1aa;margin-bottom:12px">' + esc(T("الأسعار بالـ", "Prices in ") + cur) + "</div>"
        + '<div style="display:grid;grid-template-columns:repeat(' + Math.min(order.length, 3) + ',1fr);gap:10px">' + cards + "</div></div>"
        + '<a href="#/pricing" style="' + sec + ';display:block;text-decoration:none;color:inherit">'
        + '<div style="font-size:15px;font-weight:800">' + esc(T("بريميوم حسابك (بالدايموند)", "Account premium (diamonds)")) + "</div>"
        + '<div style="font-size:12px;color:#a1a1aa;margin-top:4px">' + esc(T("مدة تفتح حدودك ومزاياك أنت في كل سيرفر — الأسعار والمدد في صفحة الأسعار.", "A duration that unlocks your own limits across every server — prices and durations on the pricing page.")) + "</div></a>";
      hostEl.style.display = "none";
    } catch (e) {}
  }


  /* ==== #/leaderboard — cross-server leaderboard (data contract pending from the bot) ==== */
  var LB = { metric: "diamonds", data: null, loading: 0, err: 0, code: "" };
  function lbFmt(n) { return String(n == null ? 0 : n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function lbTarget() {
    try {
      var h = location.hash;
      if (h.indexOf("#/leaderboard") === 0) return h;
      var s = sessionStorage.getItem("pbStartHash") || "";
      if (s.indexOf("#/leaderboard") === 0) return s;
    } catch (e) {}
    return "";
  }
  function lbRender() {
    try {
      if (!lbTarget()) return;
      var box = document.getElementById("pbLbWrap");
      if (!box) {
        var hostEl = document.getElementById("view");
        if (!hostEl) return;
        box = document.createElement("div");
        box.id = "pbLbWrap";
        hostEl.parentElement.insertBefore(box, hostEl.nextSibling);
        hostEl.style.display = "none";
      }
      var isEn = document.documentElement.lang === "en";
      var T = function (a, b) { return isEn ? b : a; };
      var hero = 'border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:22px 20px;margin:0 0 14px;background:linear-gradient(180deg,rgba(34,197,94,.10),rgba(255,255,255,.01))';
      var sec = 'border:1px solid rgba(255,255,255,.06);border-radius:18px;padding:18px;margin:0 0 14px;background:rgba(255,255,255,.015)';
      var tab = function (id, label) {
        var on = LB.metric === id;
        return '<button type="button" data-lb="' + id + '" style="border-radius:999px;padding:8px 14px;font-size:12px;font-weight:800;cursor:pointer;'
          + (on ? 'background:#22c55e;color:#04170b;border:1px solid #22c55e' : 'background:transparent;color:inherit;border:1px solid rgba(255,255,255,.08)')
          + '">' + label + "</button>";
      };
      var body;
      if (LB.err) {
        var msg = LB.code === "not_pushed"
          ? T("البيانات تتحدث كل ٥ دقائق — ننتظر أول لقطة من البوت.", "Data refreshes every 5 minutes — waiting for the bot's first snapshot.")
          : T("الليدربورد قيد التجهيز — ننتظر بيانات البوت (دايموند · XP · سمعة).", "Leaderboard is being set up — waiting on the bot data (diamonds · XP · reputation).");
        body = '<div style="font-size:12px;color:#a1a1aa;line-height:2">' + esc(msg) + "</div>";
      } else if (!LB.data) {
        body = '<div style="font-size:12px;color:#a1a1aa">' + T("…", "…") + "</div>";
      } else {
        var rows = Array.isArray(LB.data.rows) ? LB.data.rows : [];
        if (!rows.length) {
          body = '<div style="font-size:12px;color:#a1a1aa">' + T("ما فيه لاعبين في هذا المقياس بعد.", "No players on this metric yet.") + "</div>";
        } else {
          body = '<div style="display:flex;flex-direction:column;gap:6px">' + rows.map(function (r) {
            var nm = r.name && String(r.name).trim()
              ? esc(String(r.name))
              : (r.user_id ? '<bdi dir="ltr">#' + esc(String(r.user_id).slice(0, 6)) + "…</bdi>" : "—");
            return '<div style="display:flex;align-items:center;gap:10px;border:1px solid rgba(255,255,255,.06);border-radius:14px;padding:10px 12px">'
              + '<b style="font-size:12px;min-width:28px;text-align:center;color:#22c55e">' + lbFmt(r.rank) + "</b>"
              + '<span style="flex:1;font-size:12.5px;font-weight:700">' + nm + "</span>"
              + '<b style="font-size:12.5px">' + lbFmt(r.value) + "</b></div>";
          }).join("") + "</div>";
        }
      }
      var totals = LB.data && LB.data.totals ? LB.data.totals : null;
      var when = "";
      try {
        var ua = LB.data && LB.data.updated_at;
        if (ua) {
          var d = typeof ua === "number" ? new Date(ua < 1e12 ? ua * 1000 : ua) : new Date(ua);
          if (!isNaN(d.getTime())) when = d.toLocaleTimeString(isEn ? "en-GB" : "ar-EG", { hour: "2-digit", minute: "2-digit" });
        }
      } catch (e) {}
      var meta = totals ? '<div style="font-size:11px;color:#a1a1aa;margin-top:10px">'
        + esc(T("لاعبين مؤهلين: ", "eligible players: ") + lbFmt(totals.players) + " · " + T("سيرفرات: ", "servers: ") + lbFmt(totals.guilds))
        + (when ? esc(" · " + T("آخر تحديث ", "updated ") + when) : "") + "</div>" : "";
      box.innerHTML = '<div style="' + hero + '">'
        + '<div style="font-size:11px;font-weight:800;border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:5px 11px;display:inline-block;margin-bottom:10px">' + esc(T("ليدربورد PromoBot", "PromoBot leaderboard")) + "</div>"
        + '<div style="font-size:26px;font-weight:800;line-height:1.35">' + esc(T("أفضل اللاعبين عبر كل السيرفرات.", "Top players across every server.")) + "</div>"
        + '<p style="font-size:13px;color:#a1a1aa;line-height:1.95;margin:6px 0 0">' + esc(T("ثلاث خانات: الدايموند · الـXP · السمعة. الترتيب من البوت مباشرة.", "Three boards: diamonds · XP · reputation. Ranked straight from the bot.")) + "</p>"
        + "</div>"
        + '<div style="' + sec + '">'
        + '<div style="display:flex;gap:8px;margin-bottom:12px">' + tab("diamonds", T("الدايموند", "Diamonds")) + tab("xp", "XP") + tab("reputation", T("السمعة", "Reputation")) + "</div>"
        + body + meta + "</div>";
    } catch (e) {}
  }
  function lbLoad() {
    if (LB.loading) return;
    LB.loading = 1;
    fetch(API + "/api/public/leaderboard?metric=" + encodeURIComponent(LB.metric) + "&limit=50", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (j) { if (!j || j.ok !== true) { LB.code = (j && j.error) || "unavailable"; throw new Error("unavailable"); } LB.data = j; LB.err = 0; LB.loading = 0; var b = document.getElementById("pbLbWrap"); if (b) b.remove(); lbRender(); })
      .catch(function () { LB.err = 1; LB.code = LB.code || "unavailable"; LB.loading = 0; var b = document.getElementById("pbLbWrap"); if (b) b.remove(); lbRender(); });
  }
  function lbTick() {
    if (!lbTarget()) return;
    try { if (location.hash.indexOf("#/leaderboard") !== 0) history.replaceState(null, "", "#/leaderboard"); } catch (e) {}
    if (!LB.data && !LB.err) lbLoad();
    lbRender();
  }



  /* ==== assistant settings entry + keep #/assistant alive on a fresh load ==== */
  function aiNav() {
    try {
      var isEn = document.documentElement.lang === "en";
      var pk = document.getElementById("navPkgs") || document.querySelector('a[href="#/assistant"]');
      var a = document.getElementById("pbAiNav");
      if (!a) {
        if (!pk) return;
        a = document.createElement("a");
        a.id = "pbAiNav";
        a.className = "nav-item";
        a.setAttribute("data-nav", "");
        a.href = "#/ai";
        a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3a3 3 0 0 1 3 3v1h2a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h2V6a3 3 0 0 1 3-3z"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/></svg><span></span><span class="ar"></span>';
        pk.parentNode.insertBefore(a, pk);
      }
      var sp = a.querySelectorAll("span");
      var main = isEn ? "Assistant setup" : "إعداد المساعد";
      var sub = isEn ? "Channels and model" : "القنوات والنموذج";
      if (sp[0] && sp[0].textContent !== main) sp[0].textContent = main;
      if (sp[1] && sp[1].textContent !== sub) sp[1].textContent = sub;
      if (String(location.hash || "").indexOf("#/ai") === 0) a.classList.add("active");
      else a.classList.remove("active");
    } catch (e) {}
  }
  try { setInterval(aiNav, 700); } catch (e) {}
  var REPIN = { done: 0 };
  function repinStartRoute() {
    if (REPIN.done) return;
    REPIN.done = 1;
    try {
      var s = sessionStorage.getItem("pbStartHash") || "";
      if (s.indexOf("#/assistant") === 0 && location.hash !== "#/assistant") location.hash = "#/assistant";
    } catch (e) {}
  }

  function lbNav() {
    try {
      if (document.getElementById("pbLbNav")) return;
      var now = Date.now();
      var cached = null;
      try { cached = JSON.parse(sessionStorage.getItem("pbLbOk") || "null"); } catch (e) {}
      if (!cached || now - cached.at > 600000) {
        fetch(API + "/api/public/leaderboard?metric=diamonds&limit=1", { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (j) { try { sessionStorage.setItem("pbLbOk", JSON.stringify({ ok: !!(j && j.ok === true), at: Date.now() })); } catch (e) {} if (j && j.ok === true) lbNav(); })
          .catch(function () { try { sessionStorage.setItem("pbLbOk", JSON.stringify({ ok: false, at: Date.now() })); } catch (e) {} });
        if (!cached) return;
      }
      if (!cached || !cached.ok) return;
      var bar = document.querySelector("header .nav, header nav, .topbar .links, header");
      if (!bar) return;
      var a = document.createElement("a");
      a.id = "pbLbNav";
      a.href = "#/leaderboard";
      a.textContent = document.documentElement.lang === "en" ? "Leaderboard" : "الليدربورد";
      a.setAttribute("style", "cursor:pointer");
      var anchorEl = document.getElementById("hCmds") || document.getElementById("navCmds");
      if (anchorEl && anchorEl.parentNode) anchorEl.parentNode.insertBefore(a, anchorEl.nextSibling);
      else bar.appendChild(a);
    } catch (e) {}
  }

  function lbCleanup() {
    try {
      var box = document.getElementById("pbLbWrap");
      if (!box) return;
      if (lbTarget()) return;
      box.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }
  function premiumCleanup() {
    try {
      var box = document.getElementById("pbPremWrap");
      if (!box) return;
      if (location.hash.indexOf("#/premium") === 0) return;
      box.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }
  function tagStatusCards() {
    try {
      var h = location.hash;
      if (h.indexOf("#/status") !== 0 && h.indexOf("#/admin") !== 0) return;
      var cs = document.querySelectorAll("#view .card");
      for (var i = 0; i < cs.length; i++) if (cs[i].className.indexOf("pb-p2card") < 0) cs[i].className += " pb-p2card";
    } catch (e) {}
  }

  function normalizeDigits() {
    try {
      if (document.documentElement.lang === "en") return;
      var roots = document.querySelectorAll("#view, .lp, .p2, #pbPremWrap, #pbContactRoot, #pbLbWrap");
      for (var r = 0; r < roots.length; r++) {
        var w = document.createTreeWalker(roots[r], NodeFilter.SHOW_TEXT, null);
        var node, batch = [];
        while ((node = w.nextNode())) {
          if (!/[0-9]/.test(node.nodeValue)) continue;
          if (skipNode(node.parentElement)) continue;
          batch.push(node);
        }
        for (var i = 0; i < batch.length; i++) batch[i].nodeValue = toArabicDigits(batch[i].nodeValue);
      }
    } catch (e) {}
  }


  function diffLink() {
    try {
      if (location.hash.indexOf("#/pricing") !== 0) return;
      if (document.getElementById("pbDiffLink")) return;
      var host = document.querySelector(".p2-plans") || document.querySelector("#p2") || document.querySelector("#lpPricing");
      if (!host) return;
      var isEn = document.documentElement.lang === "en";
      var a = document.createElement("a");
      a.id = "pbDiffLink";
      a.href = "#/premium";
      a.textContent = isEn ? "What is the difference between the packages?" : "شنو الفرق بين الباقات؟";
      a.setAttribute("style", "display:inline-block;margin:12px 0 0;font-size:12px;font-weight:800;color:#22c55e;text-decoration:none;border:1px solid rgba(34,197,94,.35);border-radius:999px;padding:7px 13px");
      host.parentNode.insertBefore(a, host.nextSibling);
    } catch (e) {}
  }

  function diaStrip() {
    var strip = document.querySelector("#lpPricing .lp-dia-strip");
    if (!strip || !state.prem) return;
    var html = state.prem.map(function (p) {
      var save = Number(p.saving) || 0;
      return '<div class="lp-dia-cell"><b>' + ar(p.price) + "</b><span>" + ar(p.days) + " " + esc(T("يوم", "days")) + "</span>"
        + (save > 0 ? '<i class="pr-diasave">' + esc(T("توفير " + ar(save) + "٪", "save " + save + "%")) + "</i>" : "")
        + "</div>";
    }).join("");
    if (strip.getAttribute("data-sig") !== html) { strip.innerHTML = html; strip.setAttribute("data-sig", html); }
  }

  function diaHead() {
    var strip = document.querySelector("#lpPricing .lp-dia-strip");
    if (!strip) return;
    var feats = memberFeats().map(function (f) { return "<li><i>" + CHECK + "</i>" + esc(f) + "</li>"; }).join("");
    var html = "<b>" + esc(T("بريميوم حسابك", "Your account premium")) + "</b>"
      + "<span>" + esc(T("تفتح ميزاتك أنت في كل سيرفر تكون فيه.", "Unlocks your own perks in every server you are in.")) + "</span>"
      + '<ul class="pr-diafeats">' + feats + "</ul>";
    var head = document.querySelector("#lpPricing .pr-diahead");
    if (head) {
      if (head.getAttribute("data-sig") !== html) { head.innerHTML = html; head.setAttribute("data-sig", html); }
      return;
    }
    head = document.createElement("div");
    head.className = "pr-diahead";
    head.innerHTML = html;
    head.setAttribute("data-sig", html);
    strip.parentNode.insertBefore(head, strip);
  }

  function serverLine() {
    var head = document.querySelector("#lpPricing .lp-sec-head");
    if (!head || head.getAttribute("data-pl1srv") === "1") return;
    var line = document.createElement("div");
    line.className = "pr-ownline";
    line.textContent = T("باقة السيرفر — تفتح ميزات هذا السيرفر.", "Server plan — unlocks this server's features.");
    head.appendChild(line);
    head.setAttribute("data-pl1srv", "1");
  }

  function paint() {
    try { serverLine(); } catch (e) {}
    try { alignDesign(); } catch (e) {}
    try { contactPage(); premiumPage(); lbTick(); lbNav(); aiNav(); repinStartRoute(); lbCleanup(); premiumCleanup(); tagStatusCards(); normalizeDigits(); setInterval(function () { contactPage(); premiumPage(); lbTick(); lbNav(); aiNav(); lbCleanup(); premiumCleanup(); tagStatusCards(); normalizeDigits(); }, 900); } catch (e) {}
    try { diaStrip(); } catch (e) {}
    try { diffLink(); } catch (e) {}
    try { diaHead(); } catch (e) {}
    var cat = state.cat;
    if (!cat) return;
    var hosts = document.querySelectorAll("#lpPricing .pr-grid, #lpPricing .pr-cards");
    if (!hosts.length) return;
    var html = ORDER.map(function (k) { return cardHTML(k, cat, state.cur, state.signed); }).join("");
    for (var i = 0; i < hosts.length; i++) {
      var h = hosts[i];
      if (h.getAttribute("data-pl1") === "1") continue;
      h.innerHTML = html;
      h.setAttribute("data-pl1", "1");
    }
  }

  function style() {
    if (document.getElementById("pbPlans1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbPlans1CSS";
    st.textContent =
      "#lpPricing .pr-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}" +
      "@media(max-width:900px){#lpPricing .pr-grid{grid-template-columns:1fr}}" +
      "#lpPricing .pr-name{display:flex;align-items:center;gap:8px;flex-wrap:wrap}" +
      ".pr-cur{font-size:11px;font-weight:800;padding:4px 9px;border-radius:999px;background:rgba(0,255,94,.12);color:var(--neon,#00ff5e);border:1px solid rgba(0,255,94,.28)}" +
      ".pr-save{color:var(--gold,#ffcc00);font-weight:700}" +
      "#lpPricing .pr-lim li{display:flex;gap:7px;align-items:flex-start;font-size:12.5px;line-height:1.9}" +
      "#lpPricing .pr-lim li.lock{color:var(--muted,#8b93a1);opacity:.85}" +
      "#lpPricing .pr-freeprice{font-size:19px!important;font-weight:800;display:flex;align-items:baseline;gap:7px;margin:6px 0 10px;line-height:1.4}" +
      "#lpPricing .pr-freeprice small{font-size:12px;font-weight:600;color:var(--muted,#8b93a1)}" +
      ".pr-locknote{margin-top:10px;font-size:11.5px;font-weight:700;color:var(--muted,#8b93a1);border-top:1px dashed rgba(255,255,255,.12);padding-top:8px}" +
      "#lpPricing .pr-cta{display:block;width:100%;text-align:center;justify-content:center;margin-top:14px}" +
      "#lpPricing .pr-cta.is-cur{opacity:.75;cursor:default}" +
      ".pr-ownline{margin-top:6px;font-size:12.5px;font-weight:700;color:var(--neon,#00ff5e)}" +
      ".pr-diahead{max-width:760px;margin:40px auto 14px;padding-top:22px;border-top:1px dashed rgba(255,255,255,.22);text-align:center;display:flex;flex-direction:column;gap:6px}" +
      ".pr-diafeats{list-style:none;margin:8px 0 0;padding:0;display:flex;gap:18px;justify-content:center;flex-wrap:wrap}" +
      ".pr-diasave{display:block;margin-top:3px;font-size:10.5px;font-style:normal;font-weight:700;color:var(--gold,#ffcc00)}" +
      ".pr-diafeats li{font-size:12px;color:var(--muted,#8b93a1);display:flex;gap:6px;align-items:center}" +
      ".pr-diahead b{font-size:14px;color:var(--text,#fff)}" +
      ".pr-diahead span{font-size:11.5px;line-height:1.9;color:var(--muted,#8b93a1)}";
    (document.head || document.documentElement).appendChild(st);
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/plans/catalog", { cache: "no-store" });
      var j = await r.json();
      if (!j || !j.tiers) return;
      state.cat = j.tiers;
    } catch (e) { return; }
    try {
      var rp = await fetch(API + "/api/premium/plans", { cache: "no-store" });
      var jp = await rp.json();
      if (jp && Array.isArray(jp.plans) && jp.plans.length) state.prem = jp.plans;
    } catch (e) {}
    try {
      var rt = await fetch(API + "/api/store/tax", { cache: "no-store" });
      var jt = await rt.json();
      if (jt && jt.tax) state.tax = jt.tax;
    } catch (e) {}
    var t = tok();
    state.signed = !!t;
    state.cur = "free";
    if (t) {
      try {
        var r2 = await fetch(API + "/api/plans/state", { headers: { Authorization: "Bearer " + t }, cache: "no-store" });
        var s2 = await r2.json();
        var g = s2 && s2.guild_plan && s2.guild_plan.tier;
        var a = s2 && s2.plan && s2.plan.tier;
        if (g && ORDER.indexOf(g) >= 0) state.cur = g;
        else if (a && ORDER.indexOf(a) >= 0) state.cur = a;
      } catch (e) {}
    }
    style();
    paint();
  }

  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(function () { style(); paint(); }, 150); }

  function boot() {
    load();
    var host = document.getElementById("view");
    if (host && window.MutationObserver) new MutationObserver(soon).observe(host, { childList: true, subtree: true });
    document.addEventListener("hashchange", function () { setTimeout(load, 250); });
    var n = 0, iv = setInterval(function () { soon(); if (++n > 40) clearInterval(iv); }, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
