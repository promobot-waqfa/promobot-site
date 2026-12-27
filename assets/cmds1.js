/* PromoBot — صفحة الأوامر العامة: تُبنى من GET /api/public/commands،
   وحالة واضحة لما ما يوصل السجل من البوت. */
(function () {
  if (window.__pbCmds1) return;
  window.__pbCmds1 = 1;
  window.__pbCmdsPublic = 1;

  var API = "https://promobot.mohammed3032011q.workers.dev";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function tierName(v) {
    return v === "premium" ? T("بريميوم", "Premium") : v === "plus" ? T("بلس", "Plus") : T("مجاني", "Free");
  }
  function norm(s) { return String(s == null ? "" : s).replace(/[\s\u200f\u200e]+/g, " ").replace(/[.،,؛;:!?…]+$/g, "").trim(); }
  function hintTxt(c) {
    var h = norm(c.hint), d = norm(c.description_ar);
    if (!h) return "";
    if (!d) return c.hint;
    if (h === d) return "";
    if (d.indexOf(h) === 0 || h.indexOf(d) === 0) return "";
    return c.hint;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  var CAT = {
    "Applications": "الاستمارات", "Backup": "النسخ الاحتياطي", "Currency": "الاقتصاد",
    "General": "عام", "Levels": "المستويات", "Moderator": "الإشراف", "Modarator": "الإشراف",
    "Premium": "البريميوم", "Streak": "الستريك", "TempVoice": "الصوت المؤقت", "Utility": "أدوات"
  };
  function catLabel(k) {
    var v = String(k || "").trim();
    if (!v) return isAR() ? "عام" : "General";
    return (isAR() && CAT[v]) ? CAT[v] : v;
  }

  var state = { data: null, q: "", at: 0 };

  function style() {
    if (document.getElementById("pbCmds1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbCmds1CSS";
    st.textContent =
      ".cm1-wrap{max-width:960px;margin:0 auto;padding:8px 0 40px}" +
      ".cm1-head h2{font-size:24px;margin:0 0 6px}" +
      ".cm1-head p{color:var(--muted,#8b93a1);font-size:13px;margin:0 0 16px}" +
      ".cm1-search{width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font-size:13.5px;margin-bottom:18px}" +
      ".cm1-cat{margin:22px 0 8px;font-size:13px;font-weight:800;color:var(--neon,#00ff5e)}" +
      ".cm1-cmd{border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:11px 13px;margin-bottom:8px;background:rgba(255,255,255,.02)}" +
      ".cm1-name{font-family:ui-monospace,Menlo,monospace;font-size:13px;font-weight:700;color:#fff;display:flex;align-items:center;gap:8px;flex-wrap:wrap}" +
      ".cm1-tier{font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.16);color:var(--muted,#8b93a1)}" +
      ".cm1-tier.paid{color:var(--gold,#ffcc00);border-color:rgba(255,204,0,.35)}" +
      ".cm1-desc{font-size:12.5px;line-height:1.9;color:#cfd5df;margin-top:5px}" +
      ".cm1-soon{font-size:10.5px;font-weight:700;color:#ffcc00;margin-top:5px}" +
      ".cm1-hint{font-size:11.5px;line-height:1.85;color:var(--muted,#8b93a1);margin-top:4px}" +
      ".cm1-meta{font-size:11px;color:var(--muted,#8b93a1);margin-top:6px;display:flex;gap:14px;flex-wrap:wrap}" +
      ".cm1-empty{border:1px dashed rgba(255,255,255,.18);border-radius:14px;padding:26px;text-align:center;color:var(--muted,#8b93a1);font-size:13px;line-height:2}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    style();
    var d = state.data;
    var head = '<div class="cm1-head"><h2>' + esc(T("أوامر PromoBot", "PromoBot commands")) + "</h2><p>"
      + esc(d && d.count ? T(ar(d.count) + " أمر، مسجّلة من البوت نفسه.", ar(d.count) + " commands, synced from the bot itself.")
        : T("السجل يُرسله البوت عند الإقلاع.", "The bot sends this list when it starts.")) + "</p></div>";
    if (!d || !d.count) {
      view.innerHTML = '<div class="cm1-wrap">' + head
        + '<div class="cm1-empty">' + esc(T("ما وصلت الأوامر بعد.", "The command list has not arrived yet."))
        + "<br>" + esc(T("هذي الصفحة تُبنى من سجل البوت — أول ما يرسله تظهر الأوامر هنا تلقائيًا.", "This page is built from the bot's registry; the commands appear here as soon as it syncs."))
        + "</div></div>";
      return;
    }
    var q = state.q.trim().toLowerCase();
    var rows = d.commands.filter(function (c) {
      if (!q) return true;
      return (c.name + " " + c.description_ar + " " + (c.aliases || []).join(" ") + " " + c.category).toLowerCase().indexOf(q) > -1;
    });
    var byCat = {};
    rows.forEach(function (c) { var k = catLabel(c.category); (byCat[k] = byCat[k] || []).push(c); });
    var body = Object.keys(byCat).map(function (cat) {
      return '<div class="cm1-cat">' + esc(cat) + "</div>" + byCat[cat].map(function (c) {
        var paid = c.tier && c.tier !== "free";
        var tierTxt = tierName(c.tier);
        var nm = (/^[\/!.]/.test(c.name) || !/^[a-z0-9_-]+$/i.test(c.name)) ? c.name : "/" + c.name;
        return '<div class="cm1-cmd"><div class="cm1-name"><bdi dir="ltr">' + esc(nm) + "</bdi>"
          + '<span class="cm1-tier' + (paid ? " paid" : "") + '">' + esc(tierTxt) + "</span></div>"
          + (c.description_ar ? '<div class="cm1-desc">' + esc(c.description_ar) + "</div>" : "")
          + (hintTxt(c) ? '<div class="cm1-hint">' + esc(hintTxt(c)) + "</div>" : "")
          + (c.tier_planned ? '<div class="cm1-soon">' + esc(T("قريبًا: ", "soon: ") + tierName(c.tier_planned)) + "</div>" : "")
          + '<div class="cm1-meta">'
          + (c.usage && String(c.usage).replace(/^[\/!.]/, "").toLowerCase() !== String(c.name).toLowerCase() ? '<span><bdi dir="ltr">' + esc(c.usage) + "</bdi></span>" : "")
          + (c.permissions ? "<span>" + esc(T("يحتاج: ", "needs: ") + c.permissions) + "</span>" : "")
          + ((c.aliases && c.aliases.length) ? "<span>" + esc(T("اختصارات: ", "aliases: ") + c.aliases.join(" · ")) + "</span>" : "")
          + "</div></div>";
      }).join("");
    }).join("");
    if (!rows.length) body = '<div class="cm1-empty">' + esc(T("ما فيه أمر يطابق بحثك.", "No command matches your search.")) + "</div>";
    view.innerHTML = '<div class="cm1-wrap">' + head
      + '<input class="cm1-search" id="cm1q" placeholder="' + esc(T("ابحث باسم الأمر أو وصفه…", "Search a command or its description…")) + '" value="' + esc(state.q) + '" />'
      + body + "</div>";
    var inp = document.getElementById("cm1q");
    if (inp) {
      inp.addEventListener("input", function () { state.q = inp.value; render(); var i2 = document.getElementById("cm1q"); if (i2) { i2.focus(); i2.setSelectionRange(i2.value.length, i2.value.length); } });
    }
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) state.data = j;
    } catch (e) { state.data = null; }
    render();
  }

  function isCmds() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === "/cmds"; }

  function tick() { if (isCmds()) render(); }

  function boot() {
    if (isCmds()) load();
    document.addEventListener("hashchange", function () { if (isCmds()) load(); });
    var n = 0, iv = setInterval(function () { tick(); if (++n > 40) clearInterval(iv); }, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
