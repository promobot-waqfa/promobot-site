/* PromoBot - features section (after the hero). Green #00E356, SVG only, no emoji. */
(function () {
  if (window.__pbFeat1) return;
  window.__pbFeat1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var C = "#00E356";

  function ic(p) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="' + C + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>";
  }
  var IC = {
    ticket: ic('<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M12 6v12"/>'),
    shield: ic('<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    form: ic('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5"/>'),
    level: ic('<path d="M4 18h3v-4H4zM10.5 18h3V9h-3zM17 18h3V5h-3z"/>'),
    store: ic('<path d="M4 9h16l-1.5 10H5.5z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>'),
    chart: ic('<path d="M4 19h16"/><path d="M7 16V9M12 16V5M17 16v-4"/>')
  };

  var CARDS = [
    { i: "ticket", t: "\u0627\u0644\u062a\u0630\u0627\u0643\u0631", d: "\u062a\u0630\u0643\u0631\u0629 \u0628\u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062d\u062f\u0629\u060c \u0642\u0646\u0627\u0629 \u062e\u0627\u0635\u0629 \u062a\u0646\u0641\u062a\u062d \u0648\u062d\u062f\u0647\u0627\u060c \u0627\u0633\u062a\u0644\u0627\u0645 \u0648\u0625\u063a\u0644\u0627\u0642 \u0648\u062a\u0642\u064a\u064a\u0645.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>\u0627\u0644\u064a\u0648\u0645 \u0661\u0662:\u0664\u0660</span></div><div class="pbfm-e"><b>\u062a\u0630\u0643\u0631\u0629 #0142</b><p>\u0642\u0646\u0627\u0629 \u062e\u0627\u0635\u0629 \u0644\u0643 \u0648\u0644\u0644\u0641\u0631\u064a\u0642. \u0627\u0643\u062a\u0628 \u0633\u0624\u0627\u0644\u0643 \u0648\u0628\u064a\u0648\u0635\u0644\u0643 \u0631\u062f.</p><div class="pbfm-b"><span>\u0627\u0633\u062a\u0644\u0627\u0645</span><span>\u0625\u063a\u0644\u0627\u0642</span></div></div>' },
    { i: "shield", t: "\u0627\u0644\u062d\u0645\u0627\u064a\u0629", d: "\u0633\u0628\u0627\u0645 \u0648\u0631\u0648\u0627\u0628\u0637 \u0648\u062f\u0639\u0648\u0627\u062a \u062a\u0646\u062d\u062c\u0628 \u0642\u0628\u0644 \u0645\u0627 \u062a\u0648\u0635\u0644\u060c \u0648\u0633\u062c\u0644 \u0628\u0643\u0644 \u062d\u0627\u0644\u0629.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>log</span></div><div class="pbfm-e"><b>\u062d\u062c\u0628 \u062a\u0644\u0642\u0627\u0626\u064a</b><p>\u0663 \u0631\u0633\u0627\u0626\u0644 \u0641\u064a\u0647\u0627 \u0631\u0648\u0627\u0628\u0637 \u2014 \u0627\u0646\u062d\u062c\u0628\u062a \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631.</p></div>' },
    { i: "form", t: "\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0627\u062a", d: "\u0623\u0633\u0626\u0644\u0629 \u0644\u0643\u0644 \u0646\u0648\u0639\u060c \u0648\u0627\u0644\u0631\u062f\u0648\u062f \u062a\u0648\u0635\u0644 \u0645\u0631\u062a\u0628\u0629 \u062f\u0627\u062e\u0644 \u0642\u0646\u0627\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u0629.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>forms</span></div><div class="pbfm-e"><b>\u0631\u062f \u062c\u062f\u064a\u062f</b><p>\u0627\u0644\u0627\u0633\u0645: \u0633\u0627\u0631\u0629 \u00b7 \u0627\u0644\u0646\u0648\u0639: \u0634\u0631\u0627\u0643\u0629 \u00b7 \u00ab\u062c\u0627\u0647\u0632\u064a\u0646 \u0646\u0628\u062f\u0623\u00bb.</p></div>' },
    { i: "level", t: "\u0627\u0644\u0645\u0633\u062a\u0648\u064a\u0627\u062a \u0648\u0627\u0644\u0633\u062a\u0631\u064a\u0643", d: "\u062e\u0628\u0631\u0629 \u0645\u0646 \u0627\u0644\u0634\u0627\u062a \u0648\u0627\u0644\u0635\u0648\u062a\u060c \u0631\u062a\u0628 \u062a\u0644\u0642\u0627\u0626\u064a\u0629\u060c \u0648\u062a\u0648\u0628 \u064a\u062a\u062d\u0633\u0628 \u0644\u062d\u0638\u064a\u0627\u064b.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>/top</span></div><div class="pbfm-e"><b>\u0627\u0644\u0645\u062a\u0635\u062f\u0631\u0648\u0646</b><p>\u0661) \u0644\u064a\u0646\u0627 \u2014 \u0661\u0662\u0664\u0660 \u062e\u0628\u0631\u0629 \u00b7 \u0662) \u0639\u0645\u0631 \u2014 \u0669\u0668\u0660</p></div>' },
    { i: "store", t: "\u0627\u0644\u0645\u062a\u062c\u0631", d: "\u0645\u0646\u062a\u062c\u0627\u062a \u0648\u0623\u0643\u0648\u0627\u062f \u0648\u062a\u0633\u0644\u064a\u0645 \u062a\u0644\u0642\u0627\u0626\u064a\u060c \u0648\u0627\u0644\u0631\u0635\u064a\u062f \u064a\u062a\u062e\u0635\u0645 \u0645\u0646 \u0646\u0641\u0633 \u0627\u0644\u062d\u0633\u0627\u0628.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>store</span></div><div class="pbfm-e"><b>\u0637\u0644\u0628 \u0645\u0643\u062a\u0645\u0644</b><p>\u062a\u0645 \u062e\u0635\u0645 \u0665\u0660 \u062f\u0627\u064a\u0645\u0648\u0646\u062f \u0648\u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u0643\u0648\u062f.</p></div>' },
    { i: "chart", t: "\u0627\u0644\u062a\u062d\u0644\u064a\u0644\u0627\u062a", d: "\u0623\u0631\u0642\u0627\u0645 \u0633\u064a\u0631\u0641\u0631\u0643 \u062a\u062a\u062d\u062f\u0651\u062b \u0644\u062d\u0638\u064a\u0627\u064b: \u0623\u0639\u0636\u0627\u0621\u060c \u0631\u0633\u0627\u0626\u0644\u060c \u062a\u0641\u0627\u0639\u0644.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>analytics</span></div><div class="pbfm-e"><b>\u0627\u0644\u064a\u0648\u0645</b><p>+\u0664\u0668 \u0639\u0636\u0648 \u00b7 \u0661\u0662\u0663\u0660 \u0631\u0633\u0627\u0644\u0629 \u00b7 \u0630\u0631\u0648\u0629 \u0662\u0661:\u0660\u0660</p></div>' }
  ];

  function css() {
    if (document.getElementById("pbftCss")) return;
    var s = document.createElement("style");
    s.id = "pbftCss";
    s.textContent = [
      "#pbftSec{max-width:1080px;margin:34px auto 8px;padding:0 14px;font-family:inherit;color:#e8f5ec}",
      "#pbftSec .pbft-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.3px;color:" + C + ";background:rgba(0,227,86,.09);border:1px solid rgba(0,227,86,.25);padding:6px 12px;border-radius:999px}",
      "#pbftSec h2{font-size:30px;line-height:1.25;margin:14px 0 8px;font-weight:900}",
      "#pbftSec .pbft-sub{margin:0 0 20px;color:#9fb3a8;font-size:14px;line-height:1.8;max-width:640px}",
      "#pbftSec .pbft-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}",
      "@media(max-width:860px){#pbftSec .pbft-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "@media(max-width:560px){#pbftSec .pbft-grid{grid-template-columns:1fr}#pbftSec h2{font-size:24px}}",
      "#pbftSec .pbft-c{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));border:1px solid rgba(255,255,255,.09);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px}",
      "#pbftSec .pbft-ic{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(0,227,86,.12);border:1px solid rgba(0,227,86,.28)}",
      "#pbftSec .pbft-t{font-weight:900;font-size:16px}",
      "#pbftSec .pbft-d{color:#9fb3a8;font-size:13px;line-height:1.75;margin:0}",
      "#pbftSec .pbfm{background:#0d1117;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:10px;font-size:11.5px;color:#c8d3ce}",
      "#pbftSec .pbfm-h{display:flex;justify-content:space-between;color:#8b98a5;font-size:10.5px;margin-bottom:6px}",
      "#pbftSec .pbfm-h b{color:" + C + "}",
      "#pbftSec .pbfm-e{border-right:3px solid " + C + ";background:rgba(0,227,86,.06);border-radius:8px;padding:8px 10px}",
      "#pbftSec .pbfm-e b{display:block;font-size:11.5px;margin-bottom:3px}",
      "#pbftSec .pbfm-e p{margin:0;color:#9fb3a8;line-height:1.7}",
      "#pbftSec .pbfm-b{display:flex;gap:6px;margin-top:8px}",
      "#pbftSec .pbfm-b span{background:rgba(88,101,242,.25);border:1px solid rgba(88,101,242,.5);color:#cdd3ff;border-radius:6px;padding:3px 9px;font-size:10.5px}",
      "#pbftSec .pbft-strip{margin-top:16px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between;border:1px solid rgba(0,227,86,.22);background:rgba(0,227,86,.06);border-radius:16px;padding:12px 16px}",
      "#pbftSec .pbft-nums{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#cfe6d8}",
      "#pbftSec .pbft-nums b{color:#fff;font-weight:900}",
      "#pbftSec .pbft-go{color:#04170b;background:" + C + ";border-radius:10px;padding:8px 14px;font-weight:900;font-size:13px;text-decoration:none}"
    ].join("");
    document.head.appendChild(s);
  }

  function html(nums) {
    var cards = CARDS.map(function (c) {
      return '<div class="pbft-c"><div class="pbft-ic">' + IC[c.i] + "</div>" +
        '<div class="pbft-t">' + c.t + "</div>" +
        '<p class="pbft-d">' + c.d + "</p>" +
        '<div class="pbfm">' + c.m + "</div></div>";
    }).join("");
    var n = nums || {};
    var strip = '<div class="pbft-strip"><div class="pbft-nums">' +
      "<span><b>" + (n.cmds || "\u2014") + "</b> \u0623\u0645\u0631 \u062c\u0627\u0647\u0632</span>" +
      "<span><b>" + (n.guilds || "\u2014") + "</b> \u0633\u064a\u0631\u0641\u0631</span>" +
      "<span>\u0639\u0631\u0628\u064a \u0648\u0625\u0646\u062c\u0644\u064a\u0632\u064a</span></div>" +
      '<a class="pbft-go" href="#/cmds">\u0643\u0644 \u0627\u0644\u0623\u0648\u0627\u0645\u0631</a></div>';
    return '<section id="pbftSec"><span class="pbft-eyebrow">\u0627\u0644\u0645\u0645\u064a\u0632\u0627\u062a</span>' +
      "<h2>\u0643\u0644 \u0634\u064a \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639\u060c \u0648\u0623\u062b\u0631\u0647 \u064a\u0628\u064a\u0646 \u062f\u0627\u062e\u0644 \u0633\u064a\u0631\u0641\u0631\u0643</h2>" +
      '<p class="pbft-sub">\u0645\u0648 \u0642\u0627\u0626\u0645\u0629 \u0623\u0648\u0627\u0645\u0631. \u0643\u0644 \u0645\u064a\u0632\u0629 \u062a\u062d\u062a \u062a\u0634\u0648\u0641 \u0634\u0643\u0644\u0647\u0627 \u0627\u0644\u062d\u0642\u064a\u0642\u064a \u062f\u0627\u062e\u0644 \u062f\u064a\u0633\u0643\u0648\u0631\u062f \u0642\u0628\u0644 \u0645\u0627 \u062a\u0634\u063a\u0651\u0644\u0647\u0627\u060c \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0641\u0648\u0642 \u0645\u0646 \u0627\u0644\u0628\u0648\u062a \u0645\u0628\u0627\u0634\u0631\u0629.</p>' +
      '<div class="pbft-grid">' + cards + "</div>" + strip + "</section>";
  }

  function place(nums) {
    var hero = document.getElementById("pbLd2Hero");
    if (!hero) return;
    var sec = document.getElementById("pbftSec");
    if (sec) { if (nums) { var st = sec.querySelector(".pbft-strip"); if (st) st.outerHTML = html(nums).match(/<div class="pbft-strip">[\s\S]*?<\/div><\/section>/)[0].replace("</section>", ""); } return; }
    css();
    var d = document.createElement("div");
    d.innerHTML = html(nums);
    hero.parentNode.insertBefore(d.firstChild, hero.nextSibling);
  }

  function boot() {
    var guest = false;
    try { guest = !localStorage.getItem("promobot_token"); } catch (e) { guest = true; }
    var h = String(location.hash || "").replace(/^#/, "").split("?")[0];
    if (!guest || (h !== "" && h !== "/")) return;
    place(null);
    fetch(API + "/api/public", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      var s = (j && j.stats) || {};
      place({ guilds: s.guilds || null, cmds: window.__pbCmds || null });
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 900); });
  else setTimeout(boot, 900);
  setInterval(function () {
    try {
      var guest = !localStorage.getItem("promobot_token");
      var h = String(location.hash || "").replace(/^#/, "").split("?")[0];
      if (guest && (h === "" || h === "/") && document.getElementById("pbLd2Hero") && !document.getElementById("pbftSec")) boot();
    } catch (e) {}
  }, 1500);
})();

/* PromoBot - keeps the features section right under the hero. */
(function () {
  if (window.__pbFeat2) return;
  window.__pbFeat2 = 1;
  function order() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || !hero.parentNode) return;
    if (hero.parentNode !== sec.parentNode) return;
    var s = hero.nextElementSibling, target = null;
    while (s) {
      if (s !== sec && s.tagName === "SECTION") { target = s; break; }
      s = s.nextElementSibling;
    }
    if (!target) return;
    // is target already after sec? then nothing to do
    var pos = target.compareDocumentPosition(sec);
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) return;
    target.parentNode.insertBefore(sec, target);
  }
  setInterval(function () { try { order(); } catch (e) {} }, 1000);
})();

/* PromoBot - keeps the features section directly under the hero, fills the real command count. */
(function () {
  if (window.__pbFeat3) return;
  window.__pbFeat3 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var cmds = null;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || hero.parentNode !== sec.parentNode) return;
    if (hero.nextElementSibling !== sec) hero.parentNode.insertBefore(sec, hero.nextElementSibling);
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
    if (cmds != null) {
      var b = sec.querySelector(".pbft-nums b");
      if (b && b.textContent.trim() === "\u2014") b.textContent = cmds.toLocaleString("en-US");
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 900);
  fetch(API + "/api/public/commands", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
    if (j && typeof j.count === "number") cmds = j.count;
    else if (j && j.commands) cmds = j.commands.length;
    try { fix(); } catch (e) {}
  }).catch(function () {});
})();

/* PromoBot - pins the features section right after the hero and shows its link. */
(function () {
  if (window.__pbFeat4) return;
  window.__pbFeat4 = 1;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || !hero.parentNode) return;
    var go = sec.querySelector(".pbft-go");
    if (go && (go.style.display === "none" || go.style.visibility === "hidden")) { go.style.display = ""; go.style.visibility = ""; }
    if (hero.nextElementSibling !== sec) {
      try { hero.parentNode.insertBefore(sec, hero.nextElementSibling); } catch (e) {}
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 700);
  try { fix(); } catch (e) {}
})();

/* PromoBot - place the features section directly under the hero card. */
(function () {
  if (window.__pbFeat5) return;
  window.__pbFeat5 = 1;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec) return;
    var card = hero.querySelector(".ld2-hero");
    if (!card) return;
    if (sec.parentNode === hero && card.nextElementSibling === sec) return;
    try { hero.insertBefore(sec, card.nextElementSibling); } catch (e) {}
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 600);
  try { fix(); } catch (e) {}
})();

/* PromoBot - pin the features section under the hero card with a wrapper + MutationObserver. */
(function () {
  if (window.__pbFeat6) return;
  window.__pbFeat6 = 1;
  function place() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec) return;
    var card = hero.querySelector(".ld2-hero");
    if (!card) return;
    var wrap = document.getElementById("pbFeatWrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.id = "pbFeatWrap"; }
    if (sec.parentNode !== wrap) wrap.appendChild(sec);
    if (card.nextElementSibling !== wrap) hero.insertBefore(wrap, card.nextElementSibling);
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
  }
  function watch() {
    var hero = document.getElementById("pbLd2Hero");
    if (!hero || hero.__pbObs) return;
    try {
      hero.__pbObs = new MutationObserver(function () { try { place(); } catch (e) {} });
      hero.__pbObs.observe(hero, { childList: true });
    } catch (e) {}
  }
  setInterval(function () { try { place(); watch(); } catch (e) {} }, 800);
  try { place(); watch(); } catch (e) {}
})();

/* PromoBot - put the features eyebrow badge on the same row as the heading. */
(function () {
  if (window.__pbFeat7) return;
  window.__pbFeat7 = 1;
  function fix() {
    var sec = document.getElementById("pbftSec");
    if (!sec || sec.querySelector(".pbft-head")) return;
    var eb = sec.querySelector(".pbft-eyebrow");
    var h2 = sec.querySelector("h2");
    if (!eb || !h2) return;
    var row = document.createElement("div");
    row.className = "pbft-head";
    sec.insertBefore(row, eb);
    row.appendChild(eb);
    row.appendChild(h2);
    if (!document.getElementById("pbftHeadCss")) {
      var st = document.createElement("style");
      st.id = "pbftHeadCss";
      st.textContent = "#pbftSec .pbft-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px}" +
        "#pbftSec .pbft-head h2{margin:0!important}" +
        "#pbftSec .pbft-head .pbft-eyebrow{margin:0}";
      document.head.appendChild(st);
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 500);
  try { fix(); } catch (e) {}
})();

/* PromoBot - numbers never block the page: 3s timeout, cached last-good values, never zero. */
(function () {
  if (window.__pbFeat8) return;
  window.__pbFeat8 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var KEY = "pbStatsLast";
  function cached() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "null"); return (v && v.guilds > 0 && v.members > 0) ? v : null; } catch (e) { return null; }
  }
  function setNum(el, v) {
    if (v == null || !isFinite(v) || Number(v) <= 0) return;
    var t = Number(v).toLocaleString("en-US");
    if (el.textContent.trim() !== t) el.textContent = t;
  }
  function paint(s) {
    if (!s) return;
    var nodes = [].slice.call(document.querySelectorAll("#pbLd2Hero bdi")).slice(0, 3);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var p = el.parentElement;
      var ctx = (p ? p.textContent : "") + (p && p.parentElement ? p.parentElement.textContent : "");
      if (ctx.indexOf("\u0623\u0645\u0631") >= 0) setNum(el, s.cmds);
      else if (ctx.indexOf("\u0639\u0636\u0648") >= 0) setNum(el, s.members);
      else if (ctx.indexOf("\u0633\u064a\u0631\u0641\u0631") >= 0) setNum(el, s.guilds);
    }
  }
  function fromCache() { var c = cached(); if (c) paint(c); }
  function timed(url) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 3000) : null;
    return fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (r) {
      if (t) clearTimeout(t);
      return r.json();
    }, function (e) { if (t) clearTimeout(t); throw e; });
  }
  setInterval(fromCache, 700);
  fromCache();
  timed(API + "/api/public").then(function (j) {
    var s = (j && j.stats) || {};
    var g = Number(s.guilds) || 0, m = Number(s.members) || 0;
    if (g > 0 && m > 0) {
      var prev = cached() || {};
      var next = { guilds: g, members: m, cmds: prev.cmds || null };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
      paint(next);
    }
  }).catch(function () {});
  timed(API + "/api/public/commands").then(function (j) {
    var n = (j && typeof j.count === "number") ? j.count : (j && j.commands ? j.commands.length : 0);
    if (n > 0) {
      var prev = cached() || {};
      var next = { guilds: prev.guilds || null, members: prev.members || null, cmds: n };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
      paint(next);
    }
  }).catch(function () {});
})();
