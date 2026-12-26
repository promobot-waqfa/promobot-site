/* PromoBot home — أرقام الصفحة عربية، شارة «باقتك الحالية» على بطاقة المجاني،
   وسطر عربي تحت كل لقطة توضيحية. ما يلمس محتوى اللقطات نفسها. */
(function () {
  if (window.__pbHome1) return;
  window.__pbHome1 = 1;

  var AR = "٠١٢٣٤٥٦٧٨٩";
  var SKIP = ".mk,.pb-asm,script,style,svg,input,textarea,select,[data-h1keep]";

  function isAR() {
    try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; }
  }
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function T(a, e) { return isAR() ? a : e; }

  /* ---------- 1) أرقام عربية داخل الصفحة (بدون اللقطات) ---------- */
  function digits(root) {
    if (!isAR() || !root) return 0;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [], c = 0;
    while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) {
      var nd = list[i], p = nd.parentNode;
      if (!p || !p.closest || p.closest(SKIP)) continue;
      var v = nd.nodeValue;
      if (!/[0-9]/.test(v)) continue;
      var nv = ar(v);
      if (nv !== v) { nd.nodeValue = nv; c++; }
    }
    return c;
  }

  /* ---------- 2) شارة الباقة الحالية على بطاقة المجاني ---------- */
  function freeBadge() {
    var host = document.getElementById("lpPricing");
    if (!host) return 0;
    var cards = [].slice.call(host.querySelectorAll(".pr-card"));
    if (!cards.length) return 0;
    var free = null;
    cards.forEach(function (c) {
      if (free) return;
      var nm = c.querySelector(".pr-name");
      var txt = nm ? nm.textContent.trim() : "";
      if (!c.classList.contains("hot") && /مجاني|Free/i.test(txt)) free = c;
    });
    if (!free) free = cards[0];
    if (!free || free.getAttribute("data-h1badge") === "1") return 0;
    var pr = free.querySelector(".pr-price");
    if (!pr) return 0;
    pr.innerHTML = '<span class="h1cur">' + T("باقتك الحالية", "Your current plan") + "</span>";
    free.setAttribute("data-h1badge", "1");
    return 1;
  }

  /* ---------- 3) سطر عربي تحت كل لقطة ---------- */
  var CAPS = {
    "تذاكر": "هذا شكل قناة التذاكر داخل ديسكورد: العضو يفتح تذكرة، والفريق يستلم ويقفل من نفس اللوحة.",
    "استمارات": "هذا شكل الاستمارة: الأسئلة تنزل للعضو واحدًا بعد واحد، والردود توصل للفريق للتصويت.",
    "حماية وإشراف": "هذا شكل سجل الحماية: كل حظر وتايم أوت وتحذير يتسجل بالوقت والسبب، تلقائي أو يدوي.",
    "متجر": "هذا شكل المتجر: المنتج وسعره بالدايموند وحالة التوفّر، والشراء يتم داخل السيرفر.",
    "ديسكفري": "هذا شكل الديسكفري: سيرفرات PromoBot مع عدد الأعضاء وحالة التوثيق.",
    "تحليلات": "هذا شكل التحليلات: عدد الأعضاء والرسائل اليومية في سيرفرك."
  };
  var CAPS_EN = {
    "تذاكر": "What the ticket channel looks like in Discord: a member opens a ticket, the team claims and closes it from the same panel.",
    "استمارات": "What a form looks like: questions come one at a time, and answers reach the team for review.",
    "حماية وإشراف": "What the protection log looks like: every ban, timeout and warning logged with time and reason, automatic or manual.",
    "متجر": "What the store looks like: item, diamond price and stock, with buying inside the server.",
    "ديسكفري": "What discovery looks like: PromoBot servers with member counts and verification.",
    "تحليلات": "What analytics looks like: members and daily messages in your server."
  };

  function captions() {
    var chs = document.querySelectorAll("#view .lp-ch");
    var added = 0;
    for (var i = 0; i < chs.length; i++) {
      var ch = chs[i];
      if (ch.getAttribute("data-h1cap") === "1") continue;
      var mk = ch.querySelector(".mk");
      if (!mk) continue;
      var h = ch.querySelector("h3");
      var key = h ? h.textContent.trim() : "";
      var text = isAR() ? CAPS[key] : CAPS_EN[key];
      if (!text) continue;
      var cap = document.createElement("div");
      cap.className = "lp-mk-cap";
      cap.textContent = text;
      if (mk.parentNode) mk.parentNode.insertBefore(cap, mk.nextSibling);
      ch.setAttribute("data-h1cap", "1");
      added++;
    }
    return added;
  }

  /* ---------- style ---------- */
  function style() {
    if (document.getElementById("pbHome1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbHome1CSS";
    st.textContent =
      ".lp-mk-cap{margin:12px 0 0;font-size:12px;line-height:1.95;color:var(--muted,#8b93a1);text-align:center;border-top:1px solid rgba(255,255,255,.07);padding-top:9px}" +
      ".h1cur{display:inline-block;font-size:13px;font-weight:800;padding:7px 14px;border-radius:999px;background:rgba(0,255,94,.12);color:var(--neon,#00ff5e);border:1px solid rgba(0,255,94,.28);line-height:1.2}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- run ---------- */
  function run() {
    var lp = document.querySelector("#view .lp");
    if (!lp) return;
    style();
    try { freeBadge(); } catch (e) {}
    try { captions(); } catch (e) {}
    try { digits(lp); } catch (e) {}
  }

  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(run, 120); }

  function boot() {
    run();
    var view = document.getElementById("view");
    if (view && window.MutationObserver) {
      new MutationObserver(function () { soon(); }).observe(view, { childList: true, subtree: false });
    }
    document.addEventListener("hashchange", soon);
    var n = 0, iv = setInterval(function () { run(); if (++n > 25) clearInterval(iv); }, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
