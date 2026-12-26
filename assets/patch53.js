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
      "#modal.pbPlanModal .kv b .diamond{width:11px;height:11px;margin-inline-start:4px}" +
      "#modal.pbPlanModal .sub{color:var(--muted);font-size:12px;margin:2px 0 14px;line-height:1.9}" +
      "#modal.pbPlanModal h3{font-size:17px;font-weight:900;margin:0}" +
      "#modal.pbPlanModal .kv{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;" +
      "border-top:1px solid rgba(0,255,94,.12);font-size:12.5px}" +
      "#modal.pbPlanModal .kv span{color:var(--muted)}" +
      "#modal.pbPlanModal .kv b{font-weight:800}" +
      "#modal.pbPlanModal .actions{display:flex;gap:10px;margin-top:18px}" +
      "#modal.pbPlanModal .actions .btn{flex:1}" +
      "#modal.pbPlanModal .pbMsg{margin-top:14px;padding:12px 14px;border-radius:14px;font-size:12px;line-height:1.95;display:none}" +
      "#modal.pbPlanModal .pbMsg.show{display:block}" +
      "#modal.pbPlanModal .pbMsg.err{border:1px solid rgba(255,93,93,.28);background:rgba(255,93,93,.07);color:#ffb3b3}" +
      "#modal.pbPlanModal .pbMsg.ok{border:1px solid rgba(0,255,94,.28);background:rgba(0,255,94,.07);color:#bfffd6}" +
      "#modal.pbPlanModal .pbMsg.wait{border:1px solid rgba(0,255,94,.18);background:rgba(0,255,94,.04);color:var(--muted)}";
    (document.head || document.documentElement).appendChild(st);
  }

  var box = null;

  function close() {
    var w = document.getElementById("modalWrap");
    var m = document.getElementById("modal");
    if (w) w.classList.remove("on");
    if (m) { m.classList.remove("pbPlanModal"); m.innerHTML = ""; }
  }

  function msg(text, kind) {
    var m = document.querySelector("#modal .pbMsg");
    if (!m) return;
    m.className = "pbMsg show " + (kind || "wait");
    m.textContent = text;
  }

  function open(tier) {
    injectCss();
    var p = period();
    var price = PRICES[tier][p === "y" ? "y" : "m"];
    var planName = lang() === "en" ? NAMES[tier].en : NAMES[tier].ar;
    var wrap = document.getElementById("modalWrap");
    var modal = document.getElementById("modal");
    if (!wrap || !modal) return;

    modal.className = "modal card pbPlanModal";
    modal.innerHTML =
      "<h3>" + L("تأكيد الشراء", "Confirm purchase") + "</h3>" +
      '<div class="sub">' + L("راجع التفاصيل قبل الخصم.", "Review the details before the charge.") + "</div>" +
      '<div class="kv"><span>' + L("الباقة", "Package") + "</span><b>" + planName + " · " + (p === "y" ? L("سنوي", "yearly") : L("شهري", "monthly")) + "</b></div>" +
      '<div class="kv"><span>' + L("السعر", "Price") + '</span><b>' + num(price) + '<span class="diamond"></span></b></div>' +
      '<div class="kv"><span>' + L("رصيدك بعد الشراء", "Balance after") + '</span><b class="pbAfter">…</b></div>' +
      '<div class="kv"><span>' + L("المدة", "Period") + "</span><b>" + (p === "y" ? L("سنة كاملة (365 يوم)", "A full year (365 days)") : L("شهر (30 يوم)", "One month (30 days)")) + "</b></div>" +
      '<div class="kv" style="display:none"><span style="color:var(--danger)">' + L("رصيدك ما يكفي", "Not enough balance") + "</span><b></b></div>" +
      '<div class="pbMsg"></div>' +
      '<div class="actions">' +
      '<button class="btn btn-ghost" type="button" data-pbcancel="1">' + L("إلغاء", "Cancel") + "</button>" +
      '<button class="btn btn-primary" type="button" data-pbbuy="1" data-label="' + L("تأكيد الشراء", "Confirm purchase") + '">' + L("تأكيد الشراء", "Confirm purchase") + "</button>" +
      "</div>";
    wrap.classList.add("on");

    modal.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("[data-pbcancel]")) { close(); return; }
      if (ev.target && ev.target.closest && ev.target.closest("[data-pbbuy]")) { confirmBuy(tier, p); }
    });

    loadBalance(price);
  }

  function loadBalance(price) {
    var tk = token();
    if (!tk) return;
    fetch(api() + "/api/plans/state", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var b = document.querySelector("#modal .pbAfter");
        if (!b || !d) return;
        var bal = Number(d.balance) || 0;
        var after = bal - price;
        b.textContent = num(after);
        var dia = document.createElement("span"); dia.className = "diamond"; b.appendChild(dia);
        if (after < 0) b.style.color = "var(--danger)";
        var row = document.querySelector("#modal .kv[style*=\"display:none\"]");
        if (row && after < 0) row.style.display = "flex";
      })
      .catch(function () {});
  }

  function confirmBuy(tier, p) {
    var tk = token();
    if (!tk) { msg(L("سجّل دخولك أول، بعدها تكمّل الشراء.", "Sign in first, then complete the purchase."), "err"); return; }
    var btn = document.querySelector("#modal [data-pbbuy]");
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
    if (!document.querySelector("#modal .pbMsg")) return;
    if (n > 15) { done(L("الطلب ما تأكد بعد. رصيدك ما تغيّر، وتراجع صفحة الباقات بعد شوي.", "The request has not confirmed yet. Your balance is unchanged; check the packages page shortly."), "err", btn); return; }
    var tk = token();
    fetch(api() + "/api/plans/state", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var b = document.querySelector("#modal .pbAfter");
        if (b && d && d.balance !== undefined) { b.textContent = num(d.balance); var _d=document.createElement("span"); _d.className="diamond"; b.appendChild(_d); }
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
    if (refresh) setTimeout(function () { close(); try { window.location.reload(); } catch (e) {} }, 2200);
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
