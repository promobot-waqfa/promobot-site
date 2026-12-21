/* PromoBot: public status page at #/status, built from /api/public. */
(function () {
  if (window.__pbStatus10) return;
  window.__pbStatus10 = true;
  var API_BASE = "https://promobot.mohammed3032011q.workers.dev";
  var last = null;
  function lang() { try { return (typeof LANG !== "undefined" && LANG) || "ar"; } catch (e) { return "ar"; } }
  function t(ar, en) { return lang() === "en" ? en : ar; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function fmt(n) { return Number(n || 0).toLocaleString(lang() === "en" ? "en-US" : "ar-EG"); }
  function view() {
    var d = last || {};
    var s = d.stats || {};
    var online = !!s.online;
    var cards = [
      [t("حالة البوت", "Bot status"), online ? t("متصل", "Online") : t("غير متصل", "Offline"), online ? "#00ff5e" : "#ff6b6b"],
      [t("السيرفرات", "Servers"), fmt(s.guilds), ""],
      [t("الأعضاء", "Members"), fmt(d.total_members || s.members), ""],
      [t("بريميوم", "Premium"), fmt(d.premium_count), ""],
      [t("الحماية", "Protection"), fmt(s.protection), ""]
    ];
    var cardsHtml = cards.map(function (c) {
      return '<div class="card pad" style="text-align:center;padding:14px 10px"><div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + esc(c[0]) + '</div><div style="font-size:22px;font-weight:800;color:' + (c[2] || "var(--text)") + '">' + esc(c[1]) + '</div></div>';
    }).join("");
    var news = [
      [t("صفحة حالة مباشرة", "Live status page"), t("أرقام حقيقية من البوت، تتحدث كل دقيقة.", "Real numbers from the bot, refreshed every minute.")],
      [t("لوحة التحكم: الرتب التلقائية", "Dashboard: auto roles"), t("القوائم تعرض رتب سيرفرك وتُحفظ فعلياً.", "Your server's roles now load and save properly.")],
      [t("الموقع بالإنجليزي", "English across the site"), t("صفحات النماذج والتحليلات والديسكفري صارت إنجليزية بالكامل.", "Forms, analytics and discovery are now fully English.")],
      [t("الحركة على الصفحة الرئيسية", "Motion on the homepage"), t("أقسام تتحرك عند الوصول إليها، وإضاءة تتبع إصبعك.", "Sections animate as you reach them; the light follows your finger.")]
    ].map(function (x) {
      return '<div class="card pad" style="padding:12px 14px;margin-bottom:8px"><b style="font-size:13.5px">' + esc(x[0]) + '</b><p style="margin:4px 0 0;font-size:12px;color:var(--muted);line-height:1.9">' + esc(x[1]) + '</p></div>';
    }).join("");
    return '<div class="head"><div><h2>' + t("حالة PromoBot", "PromoBot status") + '</h2><p>' + t("أرقام حقيقية من البوت مباشرة — بدون تقديرات.", "Real numbers straight from the bot — no estimates.") + '</p></div></div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:14px">' + cardsHtml + '</div>'
      + '<div class="head"><div><h2>' + t("آخر التحديثات", "What's new") + '</h2></div></div>' + news
      + '<p style="font-size:11px;color:var(--muted);margin-top:12px">' + t("آخر تحديث: ", "Updated: ") + esc(d.__at || "—") + '</p>';
  }
  function paint() {
    if (String(location.hash || "").indexOf("#/status") !== 0) return;
    var v = document.getElementById("view");
    if (!v) return;
    v.innerHTML = view();
    if (last) return;
    fetch(API_BASE + "/api/public", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      j.__at = new Date().toLocaleTimeString(lang() === "en" ? "en-GB" : "ar-EG", { hour: "2-digit", minute: "2-digit" });
      last = j;
      if (String(location.hash || "").indexOf("#/status") === 0) { var vv = document.getElementById("view"); if (vv) vv.innerHTML = view(); }
    }).catch(function () {});
  }
  window.addEventListener("hashchange", function () { setTimeout(paint, 60); });
  setInterval(function () { if (String(location.hash || "").indexOf("#/status") === 0) { last = null; paint(); } }, 60000);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(paint, 500); });
  else setTimeout(paint, 500);

  (function(){
    try{
      var v=document.getElementById("view");
      if(!v) return;
      if(window.__pbStatusObs) return;
      window.__pbStatusObs = new MutationObserver(function(){
        if(String(location.hash||"").indexOf("#/status")!==0) return;
        var el=document.getElementById("view");
        if(!el) return;
        if(el.getAttribute("data-pbstatus")==="1") return;
        el.setAttribute("data-pbstatus","1");
        setTimeout(paint,0);
      });
      window.__pbStatusObs.observe(v,{childList:true});
    }catch(e){}
  })();
})();