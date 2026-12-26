/* PromoBot prem1 — صفحة الباقات بتصميم واحد: الأسعار والحدود من /api/plans/catalog نفسها اللي يفرضها الـworker. */
(function () {
  if (window.__pbPrem1) return;
  window.__pbPrem1 = 1;
  var ROOT = "pbPremRoot";
  var CAT = null, GUILDS = null, GID = "", PERIOD = "monthly", STATE = null, BUSY = false;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function tk() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function num(n) { return Number(n || 0).toLocaleString("en-US"); }

  function css() {
    if (document.getElementById("pbPremCss")) return;
    var st = document.createElement("style");
    st.id = "pbPremCss";
    st.textContent =
      "#" + ROOT + "{max-width:1040px;margin:0 auto;padding:16px}" +
      "#" + ROOT + " .c{background:linear-gradient(180deg,rgba(24,32,26,.96),rgba(14,20,16,.96));border:1px solid rgba(60,220,120,.18);border-radius:18px;padding:18px 20px;margin-bottom:14px}" +
      "#" + ROOT + " .hero{display:flex;gap:14px;align-items:center}" +
      "#" + ROOT + " .hero img{width:44px;height:44px;border-radius:12px}" +
      "#" + ROOT + " .h{font-size:20px;font-weight:800;color:#eaf7ee}" +
      "#" + ROOT + " .sub{font-size:12.5px;color:#8fa898;margin-top:6px;line-height:1.7}" +
      "#" + ROOT + " .tiers{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;align-items:start}" +
      "#" + ROOT + " .tier{background:linear-gradient(180deg,rgba(20,28,22,.98),rgba(12,18,14,.98));border:1px solid rgba(60,220,120,.22);border-radius:18px;padding:18px}" +
      "#" + ROOT + " .tier.pr{border-color:rgba(255,205,90,.35)}" +
      "#" + ROOT + " .tn{font-size:15px;font-weight:800;color:#eaf7ee}" +
      "#" + ROOT + " .tp{font-size:26px;font-weight:800;color:#22e06a;margin:10px 0 2px}" +
      "#" + ROOT + " .tp small{font-size:12px;color:#8fa898;font-weight:600}" +
      "#" + ROOT + " .feat{font-size:12.5px;color:#b7cbbf;line-height:2;margin-top:10px}" +
      "#" + ROOT + " .buy{width:100%;margin-top:14px;background:#22e06a;color:#04140a;border:0;border-radius:12px;padding:11px;font-weight:800;cursor:pointer}" +
      "#" + ROOT + " .buy.off{background:rgba(255,255,255,.08);color:#8fa898;cursor:not-allowed}" +
      "#" + ROOT + " .seg{display:flex;gap:8px;margin-top:12px}" +
      "#" + ROOT + " .seg button{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#cfe3d6;border-radius:999px;padding:8px 16px;font-size:12.5px;cursor:pointer}" +
      "#" + ROOT + " .seg button.on{background:rgba(34,224,106,.18);border-color:rgba(34,224,106,.5);color:#bff7d2}" +
      "#" + ROOT + " .g{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}" +
      "#" + ROOT + " .g button{background:rgba(255,255,255,.06);color:#cfe3d6;border:1px solid rgba(255,255,255,.1);padding:8px 12px;border-radius:12px;cursor:pointer}" +
      "#" + ROOT + " .g button.on{background:rgba(34,224,106,.16);border-color:rgba(34,224,106,.5);color:#bff7d2}" +
      "#" + ROOT + " .msg{font-size:12.5px;margin-top:10px;min-height:18px}" +
      "#" + ROOT + " .msg.ok{color:#7ff0a8}#" + ROOT + " .msg.err{color:#ff9d9d}";
    document.head.appendChild(st);
  }

  function priceOf(t) {
    if (!CAT || !CAT.tiers || !CAT.tiers[t]) return null;
    var p = CAT.tiers[t].price;
    if (!p) return null;
    return PERIOD === "yearly" ? p.yearly : p.monthly;
  }

  function tierCard(key) {
    var t = (CAT && CAT.tiers && CAT.tiers[key]) || null;
    if (!t) return "";
    var isPremium = key === "premium";
    var price = priceOf(key);
    var per = PERIOD === "yearly" ? T("سنة", "year") : T("شهر", "month");
    var feats = [];
    feats.push(T("✓ ", "✓ ") + (t.chat_channels === 1 ? T("قناة واحدة للمساعد", "1 assistant channel") : t.chat_channels + T(" قنوات للمساعد", " assistant channels")));
    feats.push(T("✓ ", "✓ ") + (t.model === "small" ? T("النموذج الصغير", "The small model") : t.model === "big" ? T("نموذج 70B", "The 70B model") : T("اختيار النموذج", "Model choice")));
    feats.push(T("✓ ", "✓ ") + T("سقف ", "cap ") + t.user_cap + T(" رسالة لكل عضو يوميًا", " replies per member per day"));
    if (t.persona) feats.push(T("✓ الشخصية: اسم وصورة وغلاف", "✓ Persona: name, image, banner"));
    if (t.embed) feats.push(T("✓ ردود داخل إطار، واسم السائل في التذييل", "✓ Embed replies, asker named in the footer"));
    if (t.translate) feats.push(T("✓ ترجمة القنوات", "✓ Channel translate"));
    if (t.system_prompt) feats.push(T("✓ تعليمات خاصة بسيرفرك", "✓ A prompt of your own"));
    if (t.random_reply) feats.push(T("✓ رد عشوائي ووضع المنشن فقط", "✓ Random reply and mention-only"));
    if (t.image) feats.push(T("✓ أدوات الصور", "✓ Image tools"));
    if (t.tts) feats.push(T("✓ تحويل النص لصوت", "✓ Text to speech"));
    var curTier = STATE && STATE.guild_plan && STATE.guild_plan.tier ? String(STATE.guild_plan.tier) : "free";
    var isCur = curTier === key && !(curTier === "free" && key === "free" && !(STATE && STATE.guild_plan && STATE.guild_plan.until));
    return '<div class="tier' + (isPremium ? " pr" : "") + '">' +
      (isPremium ? '<div class="badge">' + T("الأكثر ميزات", "Most features") + "</div>" : "") +
      '<div class="tn">' + esc(t.name) + (isCur ? '<span class="cur">' + T("باقتك الحالية", "Current plan") + "</span>" : "") + "</div>" +
      (price ? '<div class="tp">' + num(price) + " <small>" + T("دايموند / ", "diamonds / ") + per + "</small></div>" : '<div class="tp">' + T("مجاني", "Free") + "</div>") +
      (price && PERIOD === "yearly" ? '<div class="sub">' + T("يعني ", "about ") + num(Math.round(price / 12)) + T(" بالشهر، وتوفير ", " a month, saving ") + num((CAT.tiers[key].price.monthly * 12) - price) + T(" في السنة", " a year") + "</div>" : "") +
      '<div class="feat">' + feats.join("<br>") + "</div>" +
      (price ? '<button class="buy' + (GID ? "" : " off") + '" data-buy="' + esc(key) + '">' + (GID ? T("ارقّي هذا السيرفر", "Upgrade this server") : T("اختر سيرفر أولًا", "Pick a server first")) + "</button>" : "") +
      "</div>";
  }

  function html() {
    var rows = (GUILDS || []).map(function (g) {
      return '<button data-g="' + esc(g.id) + '" class="' + (String(g.id) === String(GID) ? "on" : "") + '">' + esc(g.name || g.id) + "</button>";
    }).join("");
    var cur = STATE && STATE.guild_plan ? STATE.guild_plan : null;
    var curLine = cur && cur.tier && cur.tier !== "free"
      ? T("باقة هذا السيرفر: ", "This server's plan: ") + esc(cur.tier) + (cur.until ? " · " + T("تنتهي ", "ends ") + new Date(Number(cur.until)).toLocaleDateString() : "")
      : T("باقة هذا السيرفر: مجاني", "This server's plan: free");
    return '<div id="' + ROOT + '">' +
      '<div class="c hero"><img src="/assets/logo.png" alt=""><div><div class="h">' + T("باقات PromoBot", "PromoBot plans") + '</div><div class="sub">' + T("الباقة على السيرفر، مو على حسابك: كل سيرفر يشتري لنفسه.", "The plan belongs to the server, not your account: each server buys its own.") + "<br>" + esc(curLine) + "</div></div></div>" +
      '<div class="c"><div class="sub">' + T("السيرفر", "Server") + '</div><div class="g">' + (rows || '<span class="sub">' + T("ما عندك سيرفر أنت أدمن فيه.", "You are not an admin of any server.") + "</span>") + "</div>" +
      '<div class="seg"><button data-p="monthly" class="' + (PERIOD === "monthly" ? "on" : "") + '">' + T("شهري", "Monthly") + '</button><button data-p="yearly" class="' + (PERIOD === "yearly" ? "on" : "") + '">' + T("سنوي", "Yearly") + "</button></div>" +
      '<div class="msg" id="pMsg"></div></div>' +
      '<div class="c"><div class="tiers">' + tierCard("free") + tierCard("plus") + tierCard("premium") + "</div></div>" +
      "</div>";
  }

  function msg(t, k) { var m = document.getElementById("pMsg"); if (m) { m.className = "msg " + (k || ""); m.textContent = t; } }

  function loadCatalog(cb) {
    if (CAT) return cb();
    fetch(api() + "/api/plans/catalog").then(function (r) { return r.json(); }).then(function (j) { CAT = j || null; cb(); }).catch(function () { CAT = null; cb(); });
  }
  function loadGuilds(cb) {
    if (GUILDS) return cb();
    fetch(api() + "/api/guilds", { headers: { authorization: "Bearer " + tk() } })
      .then(function (r) { return r.json(); }).then(function (j) {
        var a = j && (j.guilds || j.list || (Array.isArray(j) ? j : null));
        GUILDS = (a || []).map(function (x) { return { id: String(x.id || x.guild_id || ""), name: String(x.name || x.guild_name || "") }; }).filter(function (x) { return x.id; });
        if (GUILDS.length && !GID) GID = String(GUILDS[0].id);
        cb();
      }).catch(function () { GUILDS = []; cb(); });
  }
  function loadState(cb) {
    if (!GID) return cb && cb();
    fetch(api() + "/api/plans/state?guild=" + encodeURIComponent(GID), { headers: { authorization: "Bearer " + tk() } })
      .then(function (r) { return r.json(); }).then(function (j) { STATE = j || null; cb && cb(); }).catch(function () { cb && cb(); });
  }

  function paint() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    v.innerHTML = html();
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-g]"), function (b) {
      b.onclick = function () { GID = String(b.getAttribute("data-g")); paint(); loadState(paint); };
    });
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-p]"), function (b) {
      b.onclick = function () { PERIOD = String(b.getAttribute("data-p")); paint(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-buy]"), function (b) {
      b.onclick = function () { doBuy(String(b.getAttribute("data-buy"))); };
    });
  }

  function doBuy(tier) {
    if (BUSY || !GID) return;
    BUSY = true;
    msg(T("نرسل الطلب…", "Sending the order…"), "wait");
    fetch(api() + "/api/plans/buy", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + tk() }, body: JSON.stringify({ tier: tier, period: PERIOD, guild_id: GID }) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        BUSY = false;
        var j = res.j || {};
        if (res.s !== 200) {
          var why = j.error === "not_manager" ? T("ما أنت أدمن هذا السيرفر.", "You are not an admin of that server.") : (j.error || j.code || res.s);
          msg(T("ما انطلب: ", "Not ordered: ") + why, "err");
          return;
        }
        msg(T("انطلب. ينخصم ", "Ordered. It charges ") + num(j.price || 0) + T(" دايموند من رصيدك، ويوصلك الرد في الخاص.", " diamonds from your balance, and you get the result in DMs."), "ok");
        loadState(paint);
      })
      .catch(function () { BUSY = false; msg(T("ما وصلنا رد.", "No response."), "err"); });
  }

  function isPrem(h) { return h.indexOf("#/premium") === 0 || h.indexOf("#/packages") === 0; }
  function enter() { css(); loadCatalog(function () { loadGuilds(function () { loadState(paint); }); }); }
  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      try { if (isPrem(String(location.hash || "")) && !document.getElementById(ROOT)) { enter(); return; } } catch (e) {}
      return origRender.apply(this, arguments);
    };
  }
  function assertRoute() {
    try { if (isPrem(String(location.hash || "")) && !document.getElementById(ROOT)) enter(); } catch (e) {}
  }
  window.addEventListener("hashchange", function () { try { [80, 350, 900].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {} });
  try { [60, 250, 600, 1200, 2200].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {}
})();
