/* PromoBot patch56 — باقات السيرفر: شِعار كل سيرفر من باقته، ونصوص تتكلم عن السيرفر
   ---------------------------------------------------------------------------------------------
   يقرأ /api/plans/guilds مرة واحدة، ويضبط شِعار كل صف في صفحة السيرفرات على باقة ذلك السيرفر
   (بلس أو بريميوم)، ويخفي الشِعار وشرح «البريميوم على حسابك يغطي هذا السيرفر» عن أي سيرفر ما عليه
   باقة. ويصلّح جملتين تقولان إن الباقة تغطي كل السيرفرات.
   لا يلمس لوحة الشراء ولا أي نداء كتابة.
*/
(function () {
  if (window.__pbGuild56) return;
  window.__pbGuild56 = 1;

  var PLANS = null, ASKED = 0, WALKED = 0;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function token() {
    try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; }
  }
  function dstr(ms) {
    try {
      var d = new Date(Number(ms));
      var m = d.getMonth() + 1, day = d.getDate();
      return day + "/" + m + "/" + d.getFullYear();
    } catch (e) { return ""; }
  }

  function swapText(from, to) {
    if (!from || document.body.innerText.indexOf(from) < 0) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeValue && n.nodeValue.indexOf(from) >= 0) n.nodeValue = n.nodeValue.split(from).join(to);
    }
  }

  function copyFixes() {
    swapText("المزايا مفتوحة في كل سيرفر تملكه", "على حسابك");
    swapText("اختر كم رد مساعد ياخذ كل سيرفر تملكه في اليوم",
             "اختر الباقة والسيرفر — كل باقة تنزل على سيرفر واحد تديره");
  }

  function gidOf(card) {
    var b = card.querySelector("[data-manage]");
    if (b) {
      var v = String(b.getAttribute("data-manage") || "");
      if (/^\d{5,25}$/.test(v)) return v;
    }
    var img = card.querySelector("img.gicon");
    var m = img ? String(img.getAttribute("src") || "").match(/\/icons\/(\d{5,25})\//) : null;
    return m ? m[1] : "";
  }

  function setBadge(badge, txt) {
    if (!badge) return;
    if (!badge.__pbOrig) badge.__pbOrig = badge.innerHTML;
    badge.innerHTML = badge.__pbOrig.replace(/بريميوم|بلس/g, txt);
    badge.style.display = "";
  }

  function paint() {
    copyFixes();
    var cards = document.querySelectorAll("#view .card.guild");
    if (!cards.length) return;
    if (!PLANS) {
      if (!ASKED || Date.now() - ASKED > 60000) loadPlans();
      return;
    }
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i], id = gidOf(card);
      if (!id) continue;
      var plan = PLANS[id] || null;
      var badge = card.querySelector(".gname .tag.bot");
      var chip = card.querySelector(".gsub .p2-chip");
      if (plan && plan.tier) {
        setBadge(badge, plan.tier === "plus" ? "بلس" : "بريميوم");
        if (chip) {
          chip.style.display = "";
          chip.setAttribute("title", "باقة هذا السيرفر حتى " + dstr(plan.until));
        }
      } else {
        if (badge) badge.style.display = "none";
        if (chip) chip.style.display = "none";
      }
    }
  }

  function loadPlans() {
    var tk = token();
    if (!tk) return;
    ASKED = Date.now();
    fetch(api() + "/api/plans/guilds", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) { PLANS = (d && d.plans) || {}; paint(); })
      .catch(function () {});
  }

  var LAST = 0, T = null;
  function soon() {
    var now = Date.now(), gap = 400;
    if (now - LAST >= gap) { LAST = now; paint(); return; }
    if (T) return;
    T = setTimeout(function () { T = null; LAST = Date.now(); paint(); }, gap - (now - LAST));
  }
  var ticks = 0;
  var iv = setInterval(function () { soon(); if (++ticks > 30) clearInterval(iv); }, 400);

  var root = document.getElementById("view") || document.body;
  try {
    new MutationObserver(soon).observe(root, { childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener("click", soon);
  window.addEventListener("hashchange", function () { PLANS = null; ASKED = 0; soon(); });
  soon();
})();
