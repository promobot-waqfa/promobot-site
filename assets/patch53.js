/* PromoBot patch53 — لوحة شراء باقات المساعد
   ---------------------------------------------------------------------------------------------
   البطاقة نفسها هي مدخل الشراء: الضغط عليها يفتح لوحة فيها الباقة والمدة والسعر ورصيدك،
   وزر تأكيد واحد. التأكيد ينزل صف pending في الـworker، والبوت يسحبه ويخصم في سجله،
   والصفحة تنتظر النتيجة وتعرضها في نفس اللوحة — بجملة عربية واضحة، مو كود.
   ما فيه نداء للبوت من المتصفح، والسعر المعروض هو نفس اللي في الصفحة.
*/
(function () {
  if (window.__pbBuy53) return;
  window.__pbBuy53 = 1;

  var PRICES = { plus: { m: 199, y: 1999 }, premium: { m: 549, y: 5499 } };
  var NAMES = { plus: { ar: "بلس", en: "Plus" }, premium: { ar: "بريميوم", en: "Premium" } };
  var CSS_ID = "pbBuyCss53";

  function lang() {
    try {
      var h = document.documentElement.getAttribute("lang");
      if (h) return String(h).indexOf("en") === 0 ? "en" : "ar";
    } catch (e) {}
    return "ar";
  }
  function L(ar, en) { return lang() === "en" ? en : ar; }
  function num(n) {
    var s = String(n);
    if (lang() === "en") return s;
    var d = "٠١٢٣٤٥٦٧٨٩";
    return s.replace(/[0-9]/g, function (c) { return d[+c]; });
  }
  function dateStr(ms) {
    try {
      var d = new Date(Number(ms));
      var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
      return lang() === "en" ? (y + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day)) : (num(day) + "/" + num(m) + "/" + num(y));
    } catch (e) { return ""; }
  }
  function period() {
    try {
      var on = document.querySelector(".pbPeriod .pbSeg.on");
      if (on && on.getAttribute("data-pkgp") === "y") return "y";
    } catch (e) {}
    return "m";
  }
  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function token() {
    try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; }
  }

  function injectCss() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.textContent =
      ".pbBuyWrap{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;" +
      "background:rgba(2,8,5,.72);backdrop-filter:blur(3px);padding:0}" +
      "@media(min-width:640px){.pbBuyWrap{align-items:center;padding:20px}}" +
      ".pbBuyBox{width:100%;max-width:440px;border-radius:22px 22px 0 0;padding:22px 20px 26px;position:relative;" +
      "border:1px solid rgba(0,255,94,.28);background:linear-gradient(165deg,rgba(0,255,94,.07),rgba(0,0,0,0) 60%),#08130d;" +
      "box-shadow:0 -18px 50px rgba(0,0,0,.6)}" +
      "@media(min-width:640px){.pbBuyBox{border-radius:22px}}" +
      ".pbBuyX{position:absolute;inset-inline-end:14px;top:12px;width:30px;height:30px;border-radius:10px;border:1px solid rgba(0,255,94,.22);" +
      "background:rgba(255,255,255,.03);color:var(--muted);font:inherit;font-size:16px;line-height:1;cursor:pointer}" +
      ".pbBuyH{font-size:17px;font-weight:900;margin:0 0 4px}" +
      ".pbBuySub{font-size:11.5px;color:var(--muted);margin:0 0 16px;line-height:1.9}" +
      ".pbBuyRow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-top:1px solid rgba(0,255,94,.12);font-size:12.5px}" +
      ".pbBuyRow span:first-child{color:var(--muted)}" +
      ".pbBuyRow b{font-weight:800}" +
      ".pbBuyPrice{display:flex;align-items:center;gap:6px;font-size:20px;font-weight:900;color:var(--neon)}" +
      ".pbBuyPrice .diamond{width:14px;height:14px}" +
      ".pbBuyBtn{width:100%;margin-top:18px;padding:14px;border-radius:14px;border:0;cursor:pointer;font:inherit;font-weight:900;font-size:13.5px;" +
      "color:#04170c;background:var(--neon);box-shadow:0 10px 26px rgba(0,255,94,.28)}" +
      ".pbBuyBtn:disabled{opacity:.6;cursor:default}" +
      ".pbBuyMsg{margin-top:14px;padding:12px 14px;border-radius:14px;font-size:12px;line-height:1.95;display:none}" +
      ".pbBuyMsg.show{display:block}" +
      ".pbBuyMsg.err{border:1px solid rgba(255,93,93,.28);background:rgba(255,93,93,.07);color:#ffb3b3}" +
      ".pbBuyMsg.ok{border:1px solid rgba(0,255,94,.28);background:rgba(0,255,94,.07);color:#bfffd6}" +
      ".pbBuyMsg.wait{border:1px solid rgba(0,255,94,.18);background:rgba(0,255,94,.04);color:var(--muted)}";
    (document.head || document.documentElement).appendChild(st);
  }

  var box = null;

  function close() {
    if (box && box.parentNode) box.parentNode.removeChild(box);
    box = null;
  }

  function msg(text, kind) {
    if (!box) return;
    var m = box.querySelector(".pbBuyMsg");
    if (!m) return;
    m.className = "pbBuyMsg show " + (kind || "wait");
    m.textContent = text;
  }

  function open(tier) {
    injectCss();
    close();
    var p = period();
    var price = PRICES[tier][p === "y" ? "y" : "m"];
    var planName = lang() === "en" ? NAMES[tier].en : NAMES[tier].ar;

    box = document.createElement("div");
    box.className = "pbBuyWrap";
    box.innerHTML =
      '<div class="pbBuyBox" role="dialog" aria-modal="true">' +
      '<button class="pbBuyX" type="button" aria-label="' + L("إغلاق", "Close") + '">×</button>' +
      '<h3 class="pbBuyH">' + L("تأكيد الاشتراك", "Confirm subscription") + "</h3>" +
      '<p class="pbBuySub">' + L("باقة ردود المساعد على حسابك، تغطي كل سيرفراتك.", "An assistant reply package on your account, covering every server you own.") + "</p>" +
      '<div class="pbBuyRow"><span>' + L("الباقة", "Package") + "</span><b>" + planName + "</b></div>" +
      '<div class="pbBuyRow"><span>' + L("المدة", "Period") + "</span><b>" + (p === "y" ? L("سنة كاملة", "A full year") : L("شهر", "One month")) + "</b></div>" +
      '<div class="pbBuyRow"><span>' + L("السعر", "Price") + '</span><b class="pbBuyPrice"><span class="diamond"></span>' + num(price) + "</b></div>" +
      '<div class="pbBuyRow"><span>' + L("رصيدك", "Your balance") + '</span><b class="pbBuyBal">… <small style="font-weight:600;opacity:.65">' + L("دايموند", "diamonds") + '</small></b></div>' +
      '<button class="pbBuyBtn" type="button">' + L("اشترك في " + planName + " — " + num(price) + " دايموند", "Subscribe to " + planName + " — " + num(price) + " diamonds") + "</button>" +
      '<div class="pbBuyMsg"></div>' +
      "</div>";
    document.body.appendChild(box);
    try { var _b = box.querySelector('.pbBuyBtn'); if (_b) _b.setAttribute('data-label', _b.textContent); } catch (e) {}

    box.addEventListener("click", function (ev) {
      if (ev.target === box) close();
      if (ev.target && ev.target.closest && ev.target.closest(".pbBuyX")) close();
      if (ev.target && ev.target.closest && ev.target.closest(".pbBuyBtn")) confirmBuy(tier, p);
    });

    loadBalance();
  }

  function loadBalance() {
    var tk = token();
    if (!tk || !box) return;
    fetch(api() + "/api/plans/state", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!box) return;
        var b = box.querySelector(".pbBuyBal");
        if (b && d && d.balance !== undefined) b.textContent = num(d.balance);
      })
      .catch(function () {});
  }

  function confirmBuy(tier, p) {
    var tk = token();
    if (!tk) { msg(L("سجّل دخولك أول، بعدها تكمّل الشراء.", "Sign in first, then complete the purchase."), "err"); return; }
    var btn = box ? box.querySelector(".pbBuyBtn") : null;
    if (btn) { btn.disabled = true; btn.textContent = L("جاري التنفيذ…", "Working…"); }
    msg(L("أرسلنا طلبك. البوت يخصم ويؤكد خلال ثوانٍ.", "Request sent. The bot charges and confirms within seconds."), "wait");

    fetch(api() + "/api/plans/buy", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + tk },
      body: JSON.stringify({ tier: tier, period: p === "y" ? "yearly" : "monthly" })
    })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        if (res.s === 404) { done(L("الشراء مو موصول بالبوت بعد.", "Buying is not connected to the bot yet."), "err", btn); return; }
        if (res.s === 401) { done(L("جلستك انتهت. سجّل دخولك من جديد.", "Your session expired. Please sign in again."), "err", btn); return; }
        if (res.s >= 500) { done(L("صار خطأ عندنا. ما انخصم منك شيء، جرّب بعد شوي.", "Something failed on our side. Nothing was charged, try again shortly."), "err", btn); return; }
        if (res.j && res.j.error === "bad_tier") { done(L("الباقة غير معروفة.", "Unknown package."), "err", btn); return; }
        poll(0, btn);
      })
      .catch(function () { done(L("ما وصلنا رد. تأكد من اتصالك وجرّب.", "No response. Check your connection and try again."), "err", btn); });
  }

  function poll(n, btn) {
    if (!box) return;
    if (n > 15) { done(L("الطلب ما تأكد بعد. رصيدك ما تغيّر، وتراجع صفحة الباقات بعد شوي.", "The request has not confirmed yet. Your balance is unchanged; check the packages page shortly."), "err", btn); return; }
    var tk = token();
    fetch(api() + "/api/plans/state", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!box) return;
        var b = box.querySelector(".pbBuyBal");
        if (b && d && d.balance !== undefined) b.textContent = num(d.balance);
        if (d && d.pending) { setTimeout(function () { poll(n + 1, btn); }, 2000); return; }
        var last = d && d.last;
        if (!last) { setTimeout(function () { poll(n + 1, btn); }, 2000); return; }
        if (last.status === "done") {
          done(L("تم. اشتراكك فعّال حتى " + dateStr(last.until) + "، ورصيدك الآن " + num(d.balance) + " دايموند.",
                 "Done. Your subscription is active until " + dateStr(last.until) + ", and your balance is now " + num(d.balance) + " diamonds."), "ok", btn, true);
          return;
        }
        var why = String(last.error || "");
        if (why === "poor") {
          var need = Number(last.price) || 0;
          var have = Number(d.balance) || 0;
          var short = Math.max(0, need - have);
          done(L("رصيدك ما يكفي: تحتاج " + num(need) + " وعندك " + num(have) + ". ينقصك " + num(short) + " دايموند — تزيده من متجر الدايموند.",
                 "Not enough diamonds: you need " + num(need) + " and have " + num(have) + ". You are " + num(short) + " short — top up from the diamond shop."), "err", btn);
        } else if (why === "already_active") {
          done(L("عندك باقة فعّالة بالفعل. تمديدها يصير بعد ما تنتهي أو من صفحة الإدارة.", "You already have an active package. It can be extended when it ends or from the management page."), "err", btn);
        } else if (why === "price_mismatch") {
          done(L("تغيّر سعر الباقة قبل التنفيذ، وما انخصم منك شيء. جرّب مرة ثانية.", "The price changed before it went through and nothing was charged. Try again."), "err", btn);
        } else if (why === "bad_user") {
          done(L("ما قدرنا نتحقق من حسابك. سجّل دخولك من جديد.", "We could not verify your account. Please sign in again."), "err", btn);
        } else {
          done(L("ما تم الشراء، وما انخصم منك شيء. جرّب بعد شوي.", "The purchase did not go through and nothing was charged. Try again shortly."), "err", btn);
        }
      })
      .catch(function () { setTimeout(function () { poll(n + 1, btn); }, 2500); });
  }

  function done(text, kind, btn, refresh) {
    msg(text, kind);
    if (btn) { btn.disabled = false; btn.textContent = kind === "ok" ? L("تم", "Done") : (btn.getAttribute("data-label") || L("تأكيد الشراء", "Confirm purchase")); }
    if (refresh) setTimeout(function () { try { window.location.reload(); } catch (e) {} }, 2200);
  }

  document.addEventListener("click", function (ev) {
    try {
      var card = ev.target && ev.target.closest ? ev.target.closest("[data-plan]") : null;
      if (!card) return;
      open(card.getAttribute("data-plan"));
    } catch (e) {}
  });
  document.addEventListener("keydown", function (ev) {
    try {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      var card = ev.target && ev.target.closest ? ev.target.closest("[data-plan]") : null;
      if (!card) return;
      ev.preventDefault();
      open(card.getAttribute("data-plan"));
    } catch (e) {}
  });
})();
