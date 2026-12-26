/* PromoBot admin2 — «الأدمن»: منح باقة المساعد لسيرفر (بلس / بريميوم)، المدة، الإلغاء، وسجل المنح.
   كل رقم من راوته: /api/admin/ai-grant (الصف نفسه اللي تبيعه صفحة الباقات) و /api/guilds. */
(function () {
  if (window.__pbAdm2) return;
  window.__pbAdm2 = 1;
  var ROOT = "pbAdm2Root";
  var GUILDS = null, GID = "", CUR = null, TIER = "plus", DAYS = "30", FOREVER = false, BUSY = false, ADMIN = null;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function tk() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var ARD = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function d(v) { var s = String(v == null ? "" : v); return en() ? s : s.replace(/[0-9]/g, function (c) { return ARD[Number(c)]; }); }
  function when(ms) {
    try {
      if (!ms) return "—";
      var dt = new Date(Number(ms));
      var s = dt.toLocaleDateString(en() ? "en-GB" : "ar-EG", { year: "numeric", month: "2-digit", day: "2-digit" });
      return d(s.replace(/[٠-٩]/g, function (c) { return String(ARD.indexOf(c)); }));
    } catch (e) { return "—"; }
  }
  function bdi(v) { return '<bdi dir="ltr" style="unicode-bidi:isolate">' + esc(v) + "</bdi>"; }
  function tierName(t) { return t === "plus" ? T("بلس", "Plus") : t === "premium" ? T("بريميوم", "Premium") : T("مجاني", "Free"); }

  function css() {
    if (document.getElementById("pbAdm2Css")) return;
    var st = document.createElement("style");
    st.id = "pbAdm2Css";
    st.textContent =
      "#" + ROOT + "{display:block}" +
      "#" + ROOT + " .ad2-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}" +
      "@media(max-width:900px){#" + ROOT + " .ad2-grid{grid-template-columns:1fr}}" +
      "#" + ROOT + " .ad2-card{display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(24,32,26,.97),rgba(13,19,15,.97));border:1px solid rgba(60,220,120,.18);border-radius:16px;padding:16px 18px}" +
      "#" + ROOT + " .ad2-card.wide{grid-column:1/-1;margin-top:14px}" +
      "#" + ROOT + " .ad2-h{font-size:14px;font-weight:800;color:#e6f7ec;margin:0 0 4px}" +
      "#" + ROOT + " .ad2-sub{font-size:12px;color:#8fa898;line-height:1.75;margin:0 0 10px}" +
      "#" + ROOT + " .ad2-lbl{font-size:11.5px;color:#a9c3b3;margin:12px 0 5px}" +
      "#" + ROOT + " select,#" + ROOT + " input{width:100%;box-sizing:border-box;background:rgba(9,14,11,.9);border:1px solid rgba(60,220,120,.22);color:#eaf7ee;border-radius:10px;padding:9px 11px;font:inherit;font-size:12.5px}" +
      "#" + ROOT + " .ad2-now{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px}" +
      "#" + ROOT + " .ad2-tier{font-size:15px;font-weight:800;color:#7ff0a8}" +
      "#" + ROOT + " .ad2-tier.free{color:#b9c8bf}" +
      "#" + ROOT + " .ad2-chip{font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(34,224,106,.14);color:#7ff0a8}" +
      "#" + ROOT + " .ad2-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}" +
      "#" + ROOT + " .ad2-btn{border:0;border-radius:11px;padding:11px 22px;font:inherit;font-size:13px;font-weight:800;cursor:pointer}" +
      "#" + ROOT + " .ad2-go{background:#22e06a;color:#04140a}" +
      "#" + ROOT + " .ad2-no{background:rgba(255,90,90,.14);color:#ff9d9d;border:1px solid rgba(255,90,90,.35)}" +
      "#" + ROOT + " .ad2-btn:disabled{opacity:.5;cursor:not-allowed}" +
      "#" + ROOT + " .ad2-msg{font-size:12px;margin-top:10px;min-height:18px}" +
      "#" + ROOT + " .ad2-msg.ok{color:#7ff0a8}#" + ROOT + " .ad2-msg.err{color:#ff9d9d}#" + ROOT + " .ad2-msg.wait{color:#ffd66b}" +
      "#" + ROOT + " table{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px}" +
      "#" + ROOT + " th{text-align:start;padding:8px 6px;color:#8fa898;font-weight:700;border-bottom:1px solid rgba(255,255,255,.08)}" +
      "#" + ROOT + " td{text-align:start;padding:8px 6px;color:#cfe3d6;border-bottom:1px solid rgba(255,255,255,.05)}" +
      "#" + ROOT + " .ad2-empty{font-size:12px;color:#8fa898;padding:10px 0}" +
      "#" + ROOT + " .ad2-lock{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:22px;text-align:center;color:#cfe3d6;font-size:13px}";
    document.head.appendChild(st);
  }

  function html() {
    var list = (GUILDS || []).slice(0);
    var has = false;
    for (var i = 0; i < list.length; i++) { if (String(list[i].id) === String(GID)) { has = true; break; } }
    if (GID && !has) list.unshift({ id: String(GID), name: String(GID) });
    var opts = list.map(function (g) {
      var sel = String(g.id) === String(GID) ? " selected" : "";
      return '<option value="' + esc(g.id) + '"' + sel + ">" + esc(g.name || g.id) + "</option>";
    }).join("");
    var cur = (CUR && CUR.current) || null;
    var rows = ((CUR && CUR.grants) || []).map(function (g) {
      return "<tr><td>" + esc(tierName(g.tier)) + "</td><td>" + (Number(g.days) ? d(g.days) + " " + T("يوم", "days") : T("حتى إشعار آخر", "no end")) + "</td><td>" + when(g.granted_at) + "</td><td>" + (g.revoked_at ? T("ملغي", "revoked") : T("ساري", "active")) + "</td></tr>";
    }).join("");
    return '<div class="head"><div><h2>' + T("الأدمن", "Admin") + "</h2><p>" + T("منح باقة المساعد لسيرفر، والمدة، والإلغاء — وكل منح يتسجل بمن فعله ومتى.", "Grant the assistant plan to a server, set its length, revoke it - and every grant is logged with who and when.") + "</p></div></div>" +
      '<div id="' + ROOT + '"><div class="ad2-grid">' +
        '<div class="ad2-card"><div class="ad2-h">' + T("السيرفر والباقة", "Server and plan") + "</div>" +
          '<div class="ad2-sub">' + T("نفس الصف اللي تبيعه صفحة الباقات.", "The same row the packages page sells.") + "</div>" +
          '<div class="ad2-lbl">' + T("السيرفر", "Server") + '</div><select id="ad2Guild">' + (opts || '<option value="">—</option>') + "</select>" +
          '<div class="ad2-lbl">' + T("أو اكتب معرّف السيرفر", "Or type the server id") + '</div><input id="ad2Gid" value="" placeholder="' + T("الصق معرّف السيرفر", "Paste the server id") + '" dir="ltr">' +
          '<div class="ad2-lbl">' + T("الباقة الحالية", "Current plan") + "</div>" +
          '<div class="ad2-now"><span class="ad2-tier' + ((CUR && CUR.tier === "free") || !CUR ? " free" : "") + '">' + (CUR && CUR.tier ? tierName(CUR.tier) : "—") + "</span>" +
          (cur && cur.until ? '<span class="ad2-chip">' + T("تنتهي ", "ends ") + when(cur.until) + "</span>" : "") +
          '<span class="ad2-sub" style="margin:0">' + bdi(GID) + "</span></div></div>" +
        '<div class="ad2-card"><div class="ad2-h">' + T("المنح", "Grant") + "</div>" +
          '<div class="ad2-sub">' + T("اختر الباقة والمدة، ثم طبّق.", "Pick the plan and the length, then apply.") + "</div>" +
          '<div class="ad2-lbl">' + T("الباقة", "Plan") + '</div><select id="ad2Tier"><option value="plus"' + (TIER === "plus" ? " selected" : "") + ">" + tierName("plus") + '</option><option value="premium"' + (TIER === "premium" ? " selected" : "") + ">" + tierName("premium") + "</option></select>" +
          '<div class="ad2-lbl">' + T("المدة بالأيام", "Length in days") + '</div><input id="ad2Days" type="number" min="0" max="3650" value="' + esc(DAYS) + '"' + (FOREVER ? " disabled" : "") + ">" +
          '<label class="ad2-sub" style="display:block;margin-top:10px"><input id="ad2Forever" type="checkbox" style="width:auto;margin-inline-end:8px"' + (FOREVER ? " checked" : "") + ">" + T("حتى إشعار آخر", "Until further notice") + "</label>" +
          '<div class="ad2-row"><button class="ad2-btn ad2-go" id="ad2Apply">' + T("تطبيق المنح", "Apply grant") + '</button><button class="ad2-btn ad2-no" id="ad2Revoke">' + T("إلغاء الباقة", "Revoke plan") + "</button></div>" +
          '<div class="ad2-msg" id="ad2Msg"></div></div>' +
      "</div>" +
      '<div class="ad2-card wide"><div class="ad2-h">' + T("سجل المنح", "Grant log") + "</div>" +
        (rows ? "<table><tr><th>" + T("الباقة", "Plan") + "</th><th>" + T("المدة", "Length") + "</th><th>" + T("التاريخ", "Date") + "</th><th>" + T("الحالة", "State") + "</th></tr>" + rows + "</table>"
              : '<div class="ad2-empty">' + T("ما فيه منح مسجّل لهذا السيرفر.", "No grants logged for this server.") + "</div>") +
      "</div></div>";
  }

  function msg(t, k) { var m = document.getElementById("ad2Msg"); if (m) { m.className = "ad2-msg " + (k || ""); m.textContent = t; } }

  function loadMe(cb) {
    if (ADMIN !== null) return cb();
    fetch(api() + "/api/me", { headers: { authorization: "Bearer " + tk() } })
      .then(function (r) { return r.json(); }).then(function (j) { ADMIN = !!(j && (j.is_admin || j.is_owner)); cb(); })
      .catch(function () { ADMIN = false; cb(); });
  }
  function loadGuilds(cb) {
    if (GUILDS) return cb();
    var H = { headers: { authorization: "Bearer " + tk() } };
    Promise.all([
      fetch(api() + "/api/guilds", H).then(function (r) { return r.json(); }).catch(function () { return null; }),
      fetch(api() + "/api/plans/guilds", H).then(function (r) { return r.json(); }).catch(function () { return null; })
    ]).then(function (res) {
      var seen = {}, out = [];
      var a = res[0] && (res[0].guilds || res[0].list || (Array.isArray(res[0]) ? res[0] : null));
      (a || []).forEach(function (g) {
        var id = String((g && (g.id || g.guild_id)) || "");
        if (!id || seen[id]) return;
        seen[id] = 1;
        out.push({ id: id, name: String(g.name || g.guild_name || id) });
      });
      var pl = res[1] && res[1].plans;
      if (pl && typeof pl === "object") Object.keys(pl).forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push({ id: id, name: id }); } });
      GUILDS = out;
      var has = false;
      for (var i = 0; i < GUILDS.length; i++) { if (String(GUILDS[i].id) === String(GID)) { has = true; break; } }
      if (GUILDS.length && (!GID || !has)) GID = String(GUILDS[0].id);
      cb();
    });
  }
  function loadCur(cb) {
    if (!GID) return cb && cb();
    fetch(api() + "/api/admin/ai-grant?guild_id=" + encodeURIComponent(GID), { headers: { authorization: "Bearer " + tk() } })
      .then(function (r) { return r.json(); }).then(function (j) { CUR = j || null; cb && cb(); })
      .catch(function () { CUR = null; cb && cb(); });
  }

  function host() {
    var v = document.getElementById("view");
    if (!v) return null;
    var box = document.getElementById(ROOT + "Box");
    if (!box) {
      box = document.createElement("div");
      box.id = ROOT + "Box";
      v.appendChild(box);
    }
    return box;
  }

  function paint() {
    var v = host();
    if (!v) return;
    css();
    if (ADMIN === false) {
      v.innerHTML = '<div id="' + ROOT + '"><div class="ad2-lock">' + T("باقة المساعد: هذي الأداة لصاحب الموقع فقط.", "Assistant plan: this tool is for the site owner only.") + "</div></div>";
      return;
    }
    v.innerHTML = '<div class="head" style="margin-top:18px"><div><h2>' + T("باقة المساعد (إدارة)", "Assistant plan (admin)") + "</h2><p>" + T("منح بلس أو بريميوم لسيرفر، والمدة، والإلغاء.", "Grant Plus or Premium to a server, set the length, revoke it.") + "</p></div></div>" + html();
    var g = document.getElementById("ad2Guild");
    if (g) g.onchange = function () { GID = String(g.value || ""); CUR = null; loadCur(paint); };
    var gi = document.getElementById("ad2Gid");
    if (gi) gi.onchange = function () { var x = String(gi.value || "").replace(/\D/g, ""); if (x) { GID = x; CUR = null; loadCur(paint); } };
    var t = document.getElementById("ad2Tier");
    if (t) t.onchange = function () { TIER = String(t.value || "plus"); };
    var dd = document.getElementById("ad2Days");
    if (dd) dd.oninput = function () { DAYS = String(dd.value || "0"); };
    var f = document.getElementById("ad2Forever");
    if (f) f.onchange = function () { FOREVER = !!f.checked; paint(); };
    var ap = document.getElementById("ad2Apply");
    if (ap) ap.onclick = doApply;
    var rv = document.getElementById("ad2Revoke");
    if (rv) rv.onclick = doRevoke;
  }

  function post(body, okText, cb) {
    if (BUSY || !GID) return;
    BUSY = true;
    msg(T("نرسل…", "Sending…"), "wait");
    fetch(api() + "/api/admin/ai-grant", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + tk() }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        BUSY = false;
        if (res.s !== 200) { msg(T("ما انحفظ: ", "Not saved: ") + ((res.j && (res.j.message || res.j.error || res.j.code)) || d(res.s)), "err"); return; }
        msg(okText, "ok");
        cb && cb();
      })
      .catch(function () { BUSY = false; msg(T("ما وصلنا رد.", "No response."), "err"); });
  }
  function gLabel(id) {
    for (var i = 0; i < (GUILDS || []).length; i++) { if (String(GUILDS[i].id) === String(id)) return GUILDS[i].name + " · " + id; }
    return String(id || "");
  }
  function doApply() {
    var body = { guild_id: GID, tier: TIER };
    if (!FOREVER) body.days = Math.max(1, Number(DAYS) || 0);
    var dur = FOREVER ? T("حتى إشعار آخر", "no end") : d(Math.max(1, Number(DAYS) || 0)) + " " + T("يوم", "days");
    post(body, T("تم المنح: ", "Granted: ") + tierName(TIER) + " · " + dur + " · " + gLabel(GID), function () { loadCur(paint); });
  }
  function doRevoke() { post({ guild_id: GID, action: "revoke" }, T("تم إلغاء الباقة.", "Plan revoked."), function () { loadCur(paint); }); }

  function isAdm(h) { return h.indexOf("#/admin") === 0; }
  function enter() { css(); loadMe(function () { loadGuilds(function () { loadCur(paint); }); }); }

  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      try { if (isAdm(String(location.hash || "")) && !document.getElementById(ROOT)) { enter(); return; } } catch (e) {}
      return origRender.apply(this, arguments);
    };
  }
  function assertRoute() {
    try {
      var h = String(location.hash || "");
      if (!isAdm(h)) return;
      if (!document.getElementById(ROOT)) enter();
      else if (!document.getElementById(ROOT + "Box")) paint();
    } catch (e) {}
  }
  window.addEventListener("hashchange", function () { try { [80, 350, 900].forEach(function (x) { setTimeout(assertRoute, x); }); } catch (e) {} });
  try { [60, 250, 600, 1200, 2200].forEach(function (x) { setTimeout(assertRoute, x); }); } catch (e) {}
  // لوحة الأدمن تعيد رسم الصفحة بعد ما توصل بياناتها، فنرجّع قسمنا بعد كل رسم
  try { setInterval(assertRoute, 900); } catch (e) {}
  window.__pbAdm2Paint = function () { try { enter(); return "entered"; } catch (e) { return "err:" + e.message; } };
  window.__pbAdm2State = function () { return JSON.stringify({ gid: GID, admin: ADMIN, guilds: (GUILDS || []).length, cur: !!CUR, box: !!document.getElementById(ROOT + "Box") }); };
  try {
    var viewEl = document.getElementById("view");
    if (viewEl && window.MutationObserver) {
      new MutationObserver(function () {
        try { if (!isAdm(String(location.hash || ""))) return; if (!document.getElementById(ROOT + "Box")) paint(); } catch (e) {}
      }).observe(viewEl, { childList: true });
    }
  } catch (e) {}
})();
