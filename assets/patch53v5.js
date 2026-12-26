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
  var GUILDS = null, PICK = null, GPLAN = null;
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
      "#modal.pbPlanModal .pbMsg.wait{border:1px solid rgba(0,255,94,.18);background:rgba(0,255,94,.04);color:var(--muted)}" +
      "#modal.pbPlanModal .pbGl{font-size:11px;color:var(--muted);font-weight:700;margin:0 0 8px}" +
      "#modal.pbPlanModal .pbGrows{display:flex;flex-direction:column;gap:8px;max-height:186px;overflow:auto;margin:0 0 6px}" +
      "#modal.pbPlanModal .pbGrow{display:flex;align-items:center;gap:10px;width:100%;text-align:start;padding:9px 11px;border-radius:14px;cursor:pointer;" +
      "border:1px solid rgba(0,255,94,.14);background:rgba(255,255,255,.02);color:inherit;font:inherit}" +
      "#modal.pbPlanModal .pbGrow.on{border-color:rgba(0,255,94,.55);background:rgba(0,255,94,.10)}" +
      "#modal.pbPlanModal .pbGrow img{width:26px;height:26px;border-radius:9px;flex:0 0 26px;object-fit:cover}" +
      "#modal.pbPlanModal .pbGph{width:26px;height:26px;border-radius:9px;flex:0 0 26px;background:rgba(0,255,94,.16)}" +
      "#modal.pbPlanModal .pbGrow b{font-size:12.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
      "#modal.pbPlanModal .pbGnone{font-size:12px;line-height:1.95;color:#ffb3b3;border:1px solid rgba(255,93,93,.28);background:rgba(255,93,93,.07);border-radius:14px;padding:11px 13px}" +
      "#modal.pbPlanModal .pbGplan{font-size:11.5px;color:#bfffd6;margin:8px 0 0}" +
      "#modal.pbPlanModal .btn[disabled]{opacity:.45;cursor:not-allowed}";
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
      '<div class="sub">' + L("اختر السيرفر بعدين راجع التفاصيل.", "Pick the server, then review the details.") + "</div>" +
      '<div class="pbGl">' + L("السيرفر", "Server") + "</div>" +
      '<div class="pbGrows"></div>' +
      '<div class="pbGplan" style="display:none"></div>' +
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
      var gr = ev.target && ev.target.closest ? ev.target.closest("[data-pbg]") : null;
      if (gr) {
        var id = gr.getAttribute("data-pbg");
        for (var i = 0; i < (GUILDS || []).length; i++) {
          if (String(GUILDS[i].id) === String(id)) { PICK = GUILDS[i]; break; }
        }
        paintGuilds();
        if (PICK) guildPlan(PICK.id);
        return;
      }
      if (ev.target && ev.target.closest && ev.target.closest("[data-pbbuy]")) { confirmBuy(tier, p); }
    });

    loadGuilds();
    loadBalance(price);
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function lockConfirm(off) {
    var b = document.querySelector("#modal [data-pbbuy]");
    if (!b) return;
    b.disabled = !!off;
    b.style.opacity = off ? ".45" : "";
    b.style.cursor = off ? "not-allowed" : "";
  }
  function currentGuildId() {
    try {
      var S = window.S || {};
      var c = S.guildId || S.gid || S.current || S.guild;
      if (c && typeof c === "object") c = c.id;
      if (c) return String(c);
    } catch (e) {}
    try {
      var m = String(location.hash || "").match(/#\/servers?\/(\d{5,25})/);
      if (m) return m[1];
    } catch (e) {}
    try {
      var h = String(location.hash || "");
      if (h.indexOf("guild=") > 0) {
        var m2 = h.match(/guild=(\d{5,25})/);
        if (m2) return m2[1];
      }
    } catch (e) {}
    return "";
  }
  function paintGuilds() {
    var box = document.querySelector("#modal .pbGrows");
    if (!box) return;
    if (!GUILDS || !GUILDS.length) {
      box.innerHTML = '<div class="pbGnone">' + L("ما عندك سيرفر أنت أدمن فيه. صرت أدمن في سيرفر بعدها ارجع.", "You are not an admin of any server yet. Become one, then come back.") + "</div>";
      lockConfirm(true);
      return;
    }
    box.innerHTML = GUILDS.map(function (g) {
      var on = PICK && String(PICK.id) === String(g.id) ? " on" : "";
      return '<button type="button" class="pbGrow' + on + '" data-pbg="' + esc(g.id) + '">' +
        (g.icon ? '<img src="' + esc(g.icon) + '" alt="">' : '<span class="pbGph"></span>') +
        "<b>" + esc(g.name || "—") + "</b></button>";
    }).join("");
    lockConfirm(!PICK);
  }
  function guildPlan(id) {
    var row = document.querySelector("#modal .pbGplan");
    if (!row) return;
    row.style.display = "none";
    row.textContent = "";
    GPLAN = null;
    var tk = token();
    if (!tk || !id) return;
    fetch(api() + "/api/plans/state?guild=" + encodeURIComponent(id), { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var gp = d && d.guild_plan;
        if (!gp || !gp.tier) return;
        GPLAN = gp;
        var nm = gp.tier === "premium" ? NAMES.premium : NAMES.plus;
        row.textContent = L("هذا السيرفر عليه " + (lang() === "en" ? nm.en : nm.ar) + " حتى " + dateStr(gp.until) + ".",
                            "This server has " + nm.en + " until " + dateStr(gp.until) + ".");
        row.style.display = "block";
      })
      .catch(function () {});
  }
  function loadGuilds() {
    var tk = token();
    if (!tk) {
      GUILDS = [];
      paintGuilds();
      return;
    }
    var cached = null;
    try { cached = (window.S && window.S.guilds) || null; } catch (e) {}
    if (cached && cached.length) {
      GUILDS = cached;
      var pre = currentGuildId();
      PICK = null;
      for (var i = 0; i < GUILDS.length; i++) {
        if (pre && String(GUILDS[i].id) === String(pre)) { PICK = GUILDS[i]; break; }
      }
      if (!PICK && GUILDS.length === 1) PICK = GUILDS[0];
      paintGuilds();
      if (PICK) guildPlan(PICK.id);
      return;
    }
    fetch(api() + "/api/guilds", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var list = (d && (d.guilds || d.list)) || [];
        GUILDS = list.filter(function (g) { return g && (g.admin || g.manage); });
        var pre = currentGuildId();
        PICK = null;
        for (var i = 0; i < GUILDS.length; i++) {
          if (pre && String(GUILDS[i].id) === String(pre)) { PICK = GUILDS[i]; break; }
        }
        if (!PICK && GUILDS.length === 1) PICK = GUILDS[0];
        paintGuilds();
        if (PICK) guildPlan(PICK.id);
      })
      .catch(function () {
        GUILDS = [];
        paintGuilds();
      });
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
    if (!PICK) {
      msg(L("اختر السيرفر أول — الباقة تنزل على سيرفر واحد.", "Pick the server first — the plan goes to one server."), "err");
      return;
    }
    var btn = document.querySelector("#modal [data-pbbuy]");
    if (btn) { btn.disabled = true; btn.textContent = L("جاري التنفيذ…", "Working…"); }
    msg(L("أرسلنا طلبك. البوت يخصم ويؤكد خلال ثوانٍ.", "Request sent. The bot charges and confirms within seconds."), "wait");

    fetch(api() + "/api/plans/buy", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + tk },
      body: JSON.stringify({ tier: tier, period: p === "y" ? "yearly" : "monthly", guild_id: String(PICK.id) })
    })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        if (res.s === 404) { done(L("الشراء مو موصول بالبوت بعد.", "Buying is not connected to the bot yet."), "err", btn); return; }
        if (res.j && res.j.error === "not_manager") { done(L("ما تقدر تشتري لهذا السيرفر — لازم تكون أدمن فيه.", "You cannot buy for this server — you must be an admin there."), "err", btn); return; }
        if (res.j && res.j.error === "no_guild") { done(L("اختر السيرفر أول.", "Pick the server first."), "err", btn); return; }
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
    var q = PICK ? ("?guild=" + encodeURIComponent(PICK.id)) : "";
    fetch(api() + "/api/plans/state" + q, { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var b = document.querySelector("#modal .pbAfter");
        if (b && d && d.balance !== undefined) { b.textContent = num(d.balance); var _d=document.createElement("span"); _d.className="diamond"; b.appendChild(_d); }
        if (d && d.pending) { setTimeout(function () { poll(n + 1, btn); }, 2000); return; }
        var last = d && d.last;
        if (!last) { setTimeout(function () { poll(n + 1, btn); }, 2000); return; }
        if (last.status === "done") {
          done(L("تم. سيرفر «" + (PICK ? PICK.name : "") + "» عليه الباقة حتى " + dateStr(last.until) + "، ورصيدك الآن " + num(d.balance) + " دايموند.",
                 "Done. «" + (PICK ? PICK.name : "") + "» has the plan until " + dateStr(last.until) + ", and your balance is now " + num(d.balance) + " diamonds."), "ok", btn, true);
          return;
        }
        var why = String(last.error || "");
        if (why === "poor") {
          var need = Number(last.price) || 0;
          var have = Number(d.balance) || 0;
          var short = Math.max(0, need - have);
          done(L("رصيدك ما يكفي: تحتاج " + num(need) + " وعندك " + num(have) + ". ينقصك " + num(short) + " دايموند — تزيده من متجر الدايموند. سيرفر «" + (PICK ? PICK.name : "") + "» ما عليه شيء وما انخصم منك.",
                 "Not enough diamonds: you need " + num(need) + " and have " + num(have) + ". You are " + num(short) + " short — top up from the diamond shop. «" + (PICK ? PICK.name : "") + "» got nothing and nothing was charged."), "err", btn);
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
