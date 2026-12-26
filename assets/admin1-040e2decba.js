/* PromoBot admin — منح باقة المساعد لسيرفر: بلس / بريميوم، مدة، إلغاء، وسجل المنح.
   يقرأ الباقة الفعلية من نفس صف الباقة اللي تبيعه صفحة الباقات (guild_plan_state). */
(function () {
  if (window.__pbAdmAi) return;
  window.__pbAdmAi = 1;
  var ROOT = "pbAdmRoot";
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
  function when(ms) { try { return ms ? new Date(Number(ms)).toLocaleDateString() : "—"; } catch (e) { return "—"; } }

  function css() {
    if (document.getElementById("pbAdmCss")) return;
    var st = document.createElement("style");
    st.id = "pbAdmCss";
    st.textContent =
      "#" + ROOT + "{max-width:980px;margin:0 auto;padding:16px}" +
      "#" + ROOT + " .aCard{background:linear-gradient(180deg,rgba(24,32,26,.96),rgba(14,20,16,.96));border:1px solid rgba(60,220,120,.18);border-radius:18px;padding:18px 20px;margin-bottom:14px}" +
      "#" + ROOT + " .aTitle{font-size:20px;font-weight:800;color:#eaf7ee}" +
      "#" + ROOT + " .aSub{font-size:12.5px;color:#8fa898;margin-top:6px;line-height:1.7}" +
      "#" + ROOT + " .aLbl{font-size:12px;color:#9db3a4;margin:12px 0 6px}" +
      "#" + ROOT + " select,#" + ROOT + " input{width:100%;background:#0d1512;border:1px solid rgba(60,220,120,.22);color:#e8f5ec;border-radius:12px;padding:10px 12px;font-size:13px}" +
      "#" + ROOT + " .aRow{display:flex;gap:10px;flex-wrap:wrap}" +
      "#" + ROOT + " .aRow>div{flex:1;min-width:180px}" +
      "#" + ROOT + " button{cursor:pointer;border:0;border-radius:12px;padding:11px 18px;font-size:13px;font-weight:700}" +
      "#" + ROOT + " .aGo{background:#22e06a;color:#04140a}" +
      "#" + ROOT + " .aNo{background:rgba(255,90,90,.14);color:#ff9d9d;border:1px solid rgba(255,90,90,.35)}" +
      "#" + ROOT + " .aChip{display:inline-block;font-size:11px;padding:3px 8px;border-radius:999px;background:rgba(34,224,106,.14);color:#7ff0a8;margin-inline-start:8px}" +
      "#" + ROOT + " .aChip.free{background:rgba(255,255,255,.08);color:#b9c8bf}" +
      "#" + ROOT + " table{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px}" +
      "#" + ROOT + " td,#" + ROOT + " th{text-align:start;padding:7px 6px;border-bottom:1px solid rgba(255,255,255,.06);color:#cfe3d6}" +
      "#" + ROOT + " .aMsg{font-size:12.5px;margin-top:10px;min-height:18px}" +
      "#" + ROOT + " .aMsg.ok{color:#7ff0a8}#" + ROOT + " .aMsg.err{color:#ff9d9d}" +
      "#" + ROOT + " .aFeat{font-size:12.5px;color:#b7cbbf;line-height:2}";
    document.head.appendChild(st);
  }

  function html() {
    var list = (GUILDS || []).slice(0);
    var hasG = false;
    for (var i = 0; i < list.length; i++) { if (String(list[i].id) === String(GID)) { hasG = true; break; } }
    if (GID && !hasG) list.unshift({ id: String(GID), name: String(GID) });
    var opts = list.map(function (g) {
      var sel = String(g.id) === String(GID) ? " selected" : "";
      return '<option value="' + esc(g.id) + '"' + sel + ">" + esc(g.name || g.id) + "</option>";
    }).join("");
    var tierName = CUR && CUR.tier ? (CUR.tier === "plus" ? T("بلس", "Plus") : (CUR.tier === "premium" ? T("بريميوم", "Premium") : T("مجاني", "Free"))) : "—";
    var rows = ((CUR && CUR.grants) || []).map(function (g) {
      return "<tr><td>" + esc(g.tier) + "</td><td>" + (Number(g.days) ? esc(g.days) + " " + T("يوم", "d") : T("حتى إشعار آخر", "no end")) + "</td><td>" + when(g.granted_at) + "</td><td>" + (g.revoked_at ? T("ملغي", "revoked") : T("ساري", "active")) + "</td></tr>";
    }).join("");
    return '<div id="' + ROOT + '">' +
      '<div class="aCard"><div class="aTitle">' + T("باقة المساعد", "Assistant plan") + "</div>" +
      '<div class="aSub">' + T("امنح سيرفر بلس أو بريميوم للمساعد. نفس الصف اللي تبيعه صفحة الباقات، وكل منح يتسجل بمن فعله ومتى.", "Grant a server Plus or Premium for the assistant. Same row the packages page sells, and every grant is logged with who and when.") + "</div></div>" +
      '<div class="aCard"><div class="aLbl">' + T("السيرفر", "Server") + "</div><select id=\"aGuild\">" + (opts || '<option value="">—</option>') + "</select>" +
      '<div class="aLbl">' + T("أو اكتب ID السيرفر", "Or type a server id") + '</div><input id="aGidIn" value="' + esc(GID) + '" placeholder="123456789012345678">' +
      '<div class="aLbl">' + T("الباقة الحالية", "Current plan") + '</div><div class="aSub">' + T("السيرفر المختار: ", "Selected server: ") + esc(gLabel(GID)) + '</div><div class="aSub"><b style="color:#eaf7ee">' + esc(tierName) + "</b>" +
      (CUR && CUR.current && CUR.current.until ? ' <span class="aChip' + (CUR.tier === "free" ? " free" : "") + '">' + T("تنتهي", "ends") + " " + when(CUR.current.until) + "</span>" : "") + "</div></div>" +
      '<div class="aCard"><div class="aRow"><div><div class="aLbl">' + T("الباقة", "Plan") + '</div><select id="aTier"><option value="plus"' + (TIER === "plus" ? " selected" : "") + ">" + T("بلس", "Plus") + '</option><option value="premium"' + (TIER === "premium" ? " selected" : "") + ">" + T("بريميوم", "Premium") + "</option></select></div>" +
      '<div><div class="aLbl">' + T("المدة بالأيام", "Days") + '</div><input id="aDays" type="number" min="0" max="3650" value="' + esc(DAYS) + '"' + (FOREVER ? " disabled" : "") + "></div></div>" +
      '<label class="aSub" style="display:block;margin-top:10px"><input id="aForever" type="checkbox" style="width:auto;margin-inline-end:8px"' + (FOREVER ? " checked" : "") + ">" + T("حتى إشعار آخر", "Until further notice") + "</label>" +
      '<div class="aRow" style="margin-top:14px"><div><button class="aGo" id="aApply">' + T("تطبيق", "Apply") + '</button></div><div><button class="aNo" id="aRevoke">' + T("إلغاء الباقة", "Revoke") + "</button></div></div>" +
      '<div class="aMsg" id="aMsg"></div></div>' +
      '<div class="aCard"><div class="aLbl">' + T("سجل المنح", "Grant log") + "</div>" +
      "<table><tr><th>" + T("الباقة", "Plan") + "</th><th>" + T("المدة", "Duration") + "</th><th>" + T("التاريخ", "When") + "</th><th>" + T("الحالة", "State") + "</th></tr>" + (rows || "<tr><td colspan=\"4\">—</td></tr>") + "</table></div>" +
      "</div>";
  }

  function msg(t, k) { var m = document.getElementById("aMsg"); if (m) { m.className = "aMsg " + (k || ""); m.textContent = t; } }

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
      if (pl && typeof pl === "object") {
        Object.keys(pl).forEach(function (id) {
          if (seen[id]) return;
          seen[id] = 1;
          out.push({ id: id, name: id });
        });
      }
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

  function paint() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    if (ADMIN === false) { v.innerHTML = '<div id="' + ROOT + '"><div class="aCard"><div class="aTitle">' + T("هذي الصفحة لصاحب الموقع فقط.", "This page is for the site owner only.") + "</div></div></div>"; return; }
    v.innerHTML = html();
    var g = document.getElementById("aGuild");
    if (g) g.onchange = function () { GID = String(g.value || ""); loadCur(paint); };
    var gi = document.getElementById("aGidIn");
    if (gi) gi.onchange = function () { var v = String(gi.value || "").replace(/\D/g, ""); if (v) { GID = v; loadCur(paint); } };
    var t = document.getElementById("aTier");
    if (t) t.onchange = function () { TIER = String(t.value || "plus"); };
    var d = document.getElementById("aDays");
    if (d) d.oninput = function () { DAYS = String(d.value || "0"); };
    var f = document.getElementById("aForever");
    if (f) f.onchange = function () { FOREVER = !!f.checked; paint(); };
    var ap = document.getElementById("aApply");
    if (ap) ap.onclick = doApply;
    var rv = document.getElementById("aRevoke");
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
        if (res.s !== 200) { msg(T("ما انحفظ: ", "Not saved: ") + (res.j && (res.j.error || res.j.code) || res.s), "err"); return; }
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
    var dur = FOREVER ? T("حتى إشعار آخر", "no end") : (Math.max(1, Number(DAYS) || 0) + " " + T("يوم", "days"));
    post(body, T("تم المنح: ", "Granted: ") + (TIER === "plus" ? T("بلس", "Plus") : T("بريميوم", "Premium")) + " · " + dur + " · " + gLabel(GID), function () { loadCur(paint); });
  }
  function doRevoke() { post({ guild_id: GID, action: "revoke" }, T("تم الإلغاء.", "Revoked."), function () { loadCur(paint); }); }

  function isAdm(h) { return h.indexOf("#/admin/ai") === 0 || h.indexOf("#/admin/assistant") === 0; }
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
      if (isAdm(h) && !document.getElementById(ROOT)) enter();
    } catch (e) {}
  }
  window.addEventListener("hashchange", function () { try { [80, 350, 900].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {} });
  try { [60, 250, 600, 1200, 2200].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {}
})();
