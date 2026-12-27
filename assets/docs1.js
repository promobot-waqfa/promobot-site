/* PromoBot — صفحة الدليل العامة: تُبنى من GET /api/public/features (نفس إرسال الأوامر). */
(function () {
  if (window.__pbDocs1) return;
  window.__pbDocs1 = 1;
  window.__pbDocsPublic = 1;

  var API = "https://promobot.mohammed3032011q.workers.dev";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  var state = { data: null, q: "" };

  function style() {
    if (document.getElementById("pbDocs1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbDocs1CSS";
    st.textContent =
      ".dc1-wrap{max-width:960px;margin:0 auto;padding:8px 0 40px}" +
      ".dc1-head h2{font-size:24px;margin:0 0 6px}" +
      ".dc1-head p{color:var(--muted,#8b93a1);font-size:13px;margin:0 0 16px}" +
      ".dc1-search{width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font-size:13.5px;margin-bottom:18px}" +
      ".dc1-card{border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:13px 15px;margin-bottom:10px;background:rgba(255,255,255,.02)}" +
      ".dc1-title{font-size:14px;font-weight:800;color:#fff;display:flex;gap:8px;align-items:center;flex-wrap:wrap}" +
      ".dc1-tier{font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.16);color:var(--muted,#8b93a1)}" +
      ".dc1-tier.paid{color:var(--gold,#ffcc00);border-color:rgba(255,204,0,.35)}" +
      ".dc1-soon{font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;border:1px dashed rgba(255,255,255,.28);color:var(--muted,#8b93a1)}" +
      ".dc1-body{font-size:12.5px;line-height:1.95;color:#cfd5df;margin-top:6px}" +
      ".dc1-meta{font-size:11px;color:var(--muted,#8b93a1);margin-top:8px;display:flex;gap:14px;flex-wrap:wrap}" +
      ".dc1-cmd{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:1px 7px}" +
      ".dc1-empty{border:1px dashed rgba(255,255,255,.18);border-radius:14px;padding:26px;text-align:center;color:var(--muted,#8b93a1);font-size:13px;line-height:2}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    style();
    var d = state.data;
    var head = '<div class="dc1-head"><h2>' + esc(T("دليل PromoBot", "PromoBot docs")) + "</h2><p>"
      + esc(d && d.count ? T(ar(d.count) + " ميزة، موصوفة من البوت نفسه.", ar(d.count) + " features, described by the bot itself.")
        : T("الوصف يُرسله البوت مع سجل الأوامر.", "The bot sends this with its command registry.")) + "</p></div>";
    if (!d || !d.count) {
      view.innerHTML = '<div class="dc1-wrap">' + head
        + '<div class="dc1-empty">' + esc(T("ما وصل دليل الميزات بعد.", "The feature guide has not arrived yet."))
        + "<br>" + esc(T("نفس الإرسال اللي يجيب الأوامر يجيب الميزات — أول ما يوصل تظهر هنا.", "The same sync that brings the commands brings the features; they appear here once it lands."))
        + "</div></div>";
      return;
    }
    var q = state.q.trim().toLowerCase();
    var rows = d.features.filter(function (f) {
      if (!q) return true;
      return (f.title_ar + " " + f.what_it_does + " " + (f.commands || []).join(" ")).toLowerCase().indexOf(q) > -1;
    });
    var body = rows.map(function (f) {
      var paid = f.tier && f.tier !== "free";
      var tierTxt = f.tier === "premium" ? T("بريميوم", "Premium") : f.tier === "plus" ? T("بلس", "Plus") : T("مجاني", "Free");
      var planned = String(f.tier_planned || "");
      var planTxt = planned === "premium" ? T("بريميوم", "Premium") : planned === "plus" ? T("بلس", "Plus") : "";
      var soon = (planned && planned !== "free" && planned !== String(f.tier || "")) ? '<span class="dc1-soon">' + esc(T("قريبًا", "soon") + (planTxt ? ": " + planTxt : "")) + "</span>" : "";
      return '<div class="dc1-card"><div class="dc1-title">' + esc(f.title_ar || f.key)
        + '<span class="dc1-tier' + (paid ? " paid" : "") + '">' + esc(tierTxt) + "</span>" + soon + "</div>"
        + (f.what_it_does ? '<div class="dc1-body">' + esc(f.what_it_does) + "</div>" : "")
        + '<div class="dc1-meta">'
        + (f.needs ? "<span>" + esc(T("يحتاج: ", "needs: ") + f.needs) + "</span>" : "")
        + (f.limit ? "<span>" + esc(T("الحد: ", "limit: ") + f.limit) + "</span>" : "")
        + ((f.commands && f.commands.length) ? "<span>" + f.commands.map(function (c) { var lab = String(c); if (!/^[\/!.]/.test(lab) && /^[a-z0-9_-]+$/i.test(lab)) lab = "/" + lab; return '<span class="dc1-cmd"><bdi dir="ltr">' + esc(lab) + "</bdi></span>"; }).join(" ") + "</span>" : "")
        + "</div></div>";
    }).join("");
    if (!rows.length) body = '<div class="dc1-empty">' + esc(T("ما فيه ميزة تطابق بحثك.", "No feature matches your search.")) + "</div>";
    view.innerHTML = '<div class="dc1-wrap">' + head
      + '<input class="dc1-search" id="dc1q" placeholder="' + esc(T("ابحث في الميزات…", "Search the features…")) + '" value="' + esc(state.q) + '" />'
      + body + "</div>";
    var inp = document.getElementById("dc1q");
    if (inp) inp.addEventListener("input", function () { state.q = inp.value; render(); var i2 = document.getElementById("dc1q"); if (i2) { i2.focus(); i2.setSelectionRange(i2.value.length, i2.value.length); } });
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/features", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.features)) state.data = j;
    } catch (e) { state.data = null; }
    render();
  }

  function isDocs() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === "/docs"; }

  function boot() {
    if (isDocs()) load();
    document.addEventListener("hashchange", function () { if (isDocs()) load(); });
    var n = 0, iv = setInterval(function () { if (isDocs()) render(); if (++n > 40) clearInterval(iv); }, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
