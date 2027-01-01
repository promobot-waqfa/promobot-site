/* pbprem2: admin premium cards (grant / revoke / log) for #/admin -> tab «الباقات».
   Three cards that queue jobs through POST /api/feat/job:
     premium_grant  {discord_id, days, guild?:true, reason}
     premium_revoke {discord_id, guild?:true, reason}
     premium_log    {limit}
   Envelope: {kind, guild, payload}. The worker replaces payload.userId with the actor id,
   so the target is always sent as `discord_id`.
   The jobs stay pending until the bot publishes; the card shows the job id and its state. */
(function () {
  if (window.__pbPrem2) return;
  window.__pbPrem2 = 1;

  function en() { try { return document.documentElement.lang === "en"; } catch (e) { return false; } }
  function T(ar, e) { return en() ? e : ar; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function api(path, opts) {
    if (typeof window.api !== "function") return Promise.resolve({ ok: false, status: 0, data: { error: "no_api" } });
    return Promise.resolve()
      .then(function () { return window.api(path, opts); })
      .catch(function (e) { return { ok: false, status: 0, data: { error: (e && e.message) || "error" } }; });
  }
  function txt(el, msg, tone) {
    if (!el) return;
    el.textContent = msg;
    el.style.color = tone === "err" ? "#ff7b7b" : tone === "ok" ? "#00E356" : "var(--muted)";
  }

  var IN = "width:100%;background:#0b120d;border:1px solid var(--line);border-radius:10px;padding:10px;color:var(--text);font-size:12.5px;font-family:inherit;box-sizing:border-box";
  var HDR = "display:flex;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap";
  var BT = "font-size:13.5px";
  var SUB = "font-size:11px;color:var(--muted)";
  var OUT = "font-size:12px;color:var(--muted);margin-top:9px;line-height:1.7;white-space:pre-wrap";
  var ROW = "display:flex;gap:8px;margin-top:9px;flex-wrap:wrap;align-items:center";

  var GUILDS = null; // cached [{id,name}]
  var GUILD_FAIL = false;

  function currentGuild() {
    var sel = document.getElementById("pbpGuild");
    var v = sel ? String(sel.value || "").trim() : "";
    if (/^\d{5,25}$/.test(v)) return v;
    var t = document.getElementById("pbpGuildTxt");
    v = t ? String(t.value || "").trim() : "";
    return /^\d{5,25}$/.test(v) ? v : "";
  }

  function fillGuilds() {
    var sel = document.getElementById("pbpGuild");
    if (!sel) return;
    if (!GUILDS || !GUILDS.length) return;
    var keep = sel.value;
    sel.innerHTML = GUILDS.map(function (g) {
      return '<option value="' + esc(g.id) + '">' + esc(g.name || g.id) + "</option>";
    }).join("");
    if (keep) sel.value = keep;
    var t = document.getElementById("pbpGuildTxt");
    if (t) t.style.display = "none";
  }

  function guildFallback() {
    var t = document.getElementById("pbpGuildTxt");
    var s = document.getElementById("pbpGuild");
    if (t) t.style.display = "";
    if (s) s.style.display = "none";
  }

  function loadGuilds() {
    if (GUILDS || GUILD_FAIL) return;
    api("/api/guilds").then(function (r) {
      var d = (r && r.data) || {};
      var list = Array.isArray(d.guilds) ? d.guilds : (Array.isArray(d) ? d : []);
      if (!list.length) { GUILD_FAIL = true; guildFallback(); return; }
      GUILDS = list.map(function (g) {
        return { id: String(g.id || g.guild_id || ""), name: String(g.name || "") };
      }).filter(function (g) { return /^\d{5,25}$/.test(g.id); });
      if (!GUILDS.length) { GUILD_FAIL = true; guildFallback(); return; }
      fillGuilds();
    });
  }

  function card(id, title, sub, body) {
    return '<section class="card pad" id="' + id + '" style="margin-bottom:12px">'
      + '<div style="' + HDR + '"><b style="' + BT + '">' + title + '</b><span style="' + SUB + '">' + sub + "</span></div>"
      + body + "</section>";
  }

  function markup() {
    var grant = card("pfPremGrant", T("منح بريميوم", "Grant premium"), T("تمديد لا استبدال — كل منح يُسجَّل", "Extends, never replaces — every grant is logged"),
      '<input id="pbpGrantId" placeholder="' + T("آيدي العضو", "User id") + '" inputmode="numeric" autocomplete="off" style="' + IN + '">'
      + '<div style="' + ROW + '">'
      + '<input id="pbpGrantDays" type="number" min="1" max="3650" step="1" value="30" placeholder="' + T("الأيام", "Days") + '" style="' + IN + ';width:110px;flex:0 0 110px">'
      + '<label style="font-size:12px;display:inline-flex;align-items:center;gap:7px;color:var(--muted)"><input id="pbpGrantSrv" type="checkbox" style="width:16px;height:16px;accent-color:#00E356">' + T("على السيرفر المحدد", "On the selected server") + "</label>"
      + "</div>"
      + '<input id="pbpGrantReason" placeholder="' + T("السبب (اختياري)", "Reason (optional)") + '" autocomplete="off" style="' + IN + ';margin-top:8px">'
      + '<div style="' + ROW + '"><button class="btn ad3-primary" id="pbpGrantGo" type="button">' + T("منح البريميوم", "Grant premium") + "</button></div>"
      + '<div id="pbpGrantOut" style="' + OUT + '"></div>');

    var revoke = card("pfPremRevoke", T("سحب بريميوم", "Revoke premium"), T("يسحب الصلاحية ويُسجَّل السبب", "Removes access and records the reason"),
      '<input id="pbpRevId" placeholder="' + T("آيدي العضو", "User id") + '" inputmode="numeric" autocomplete="off" style="' + IN + '">'
      + '<div style="' + ROW + '">'
      + '<label style="font-size:12px;display:inline-flex;align-items:center;gap:7px;color:var(--muted)"><input id="pbpRevSrv" type="checkbox" style="width:16px;height:16px;accent-color:#00E356">' + T("على السيرفر المحدد", "On the selected server") + "</label>"
      + "</div>"
      + '<input id="pbpRevReason" placeholder="' + T("السبب (اختياري)", "Reason (optional)") + '" autocomplete="off" style="' + IN + ';margin-top:8px">'
      + '<div style="' + ROW + '"><button class="btn ad3-primary" id="pbpRevGo" type="button">' + T("سحب البريميوم", "Revoke premium") + "</button></div>"
      + '<div id="pbpRevOut" style="' + OUT + '"></div>');

    var log = card("pfPremLog", T("سجل البريميوم", "Premium log"), T("آخر العمليات: منح، سحب، شراء", "Latest grants, revokes and purchases"),
      '<div style="' + ROW + ';margin-top:0">'
      + '<input id="pbpLogLimit" type="number" min="1" max="200" step="1" value="20" placeholder="' + T("العدد", "Limit") + '" style="' + IN + ';width:110px;flex:0 0 110px">'
      + '<button class="btn ad3-primary" id="pbpLogGo" type="button">' + T("تحديث السجل", "Load log") + "</button>"
      + "</div>"
      + '<div id="pbpLogOut" style="' + OUT + '"></div>');

    var head = '<div id="pbpGuildBar" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 10px">'
      + '<span style="font-size:11.5px;font-weight:800;color:var(--muted)">' + T("السيرفر", "Server") + "</span>"
      + '<select id="pbpGuild" style="' + IN + ';max-width:280px;flex:1 1 200px"></select>'
      + '<input id="pbpGuildTxt" placeholder="' + T("آيدي السيرفر", "Server id") + '" inputmode="numeric" autocomplete="off" style="' + IN + ';max-width:200px;flex:0 1 200px;display:none">'
      + "</div>";

    return head + grant + revoke + log;
  }

  function plansTabActive() {
    var on = document.querySelector("#pbAdm3Bar button.on");
    if (on) return on.getAttribute("data-tab") === "plans";
    try { return localStorage.getItem("promobot_admin_tab") === "plans"; } catch (e) { return false; }
  }

  function applyVisibility() {
    var box = document.getElementById("pbPremAdmin");
    if (!box) return;
    box.style.display = plansTabActive() ? "" : "none";
  }

  function ensure() {
    if ((location.hash || "").indexOf("#/admin") !== 0) return;
    if (!document.getElementById("pbAdm3Bar")) return;
    var view = document.getElementById("view");
    if (!view) return;
    var box = document.getElementById("pbPremAdmin");
    if (!box) {
      var anchor = document.getElementById("pfProjAdmin");
      box = document.createElement("div");
      box.id = "pbPremAdmin";
      box.innerHTML = markup();
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling);
      else view.appendChild(box);
      wire(box);
      loadGuilds();
    }
    applyVisibility();
  }

  function say(el, msg, tone) { txt(el, msg, tone); }

  function pollJob(id, outEl) {
    var tries = 0;
    (function tick() {
      api("/api/job/" + encodeURIComponent(id)).then(function (r) {
        var d = (r && r.data) || {};
        if (d.status && d.status !== "pending" && d.status !== "running") {
          var res = d.result || null;
          var bad = d.error || (res && res.ok === false ? (res.error || "failed") : null);
          if (bad) say(outEl, T("فشل التنفيذ: " + bad, "Job failed: " + bad), "err");
          else { say(outEl, T("تم التنفيذ — الطلب #" + id, "Done — job #" + id), "ok"); renderLog(res, outEl); }
          return;
        }
        if (++tries >= 4) {
          say(outEl, T("الطلب #" + id + " في الطابور. ينفّذ عند نشر تحديث البوت.", "Job #" + id + " is queued. It runs when the bot update publishes."));
          return;
        }
        setTimeout(tick, 2500);
      });
    })();
  }

  function renderLog(res, outEl) {
    if (!res) return;
    var rows = Array.isArray(res.rows) ? res.rows : (Array.isArray(res.log) ? res.log : (Array.isArray(res) ? res : null));
    if (!rows) { say(outEl, String(JSON.stringify(res)).slice(0, 1200)); return; }
    if (!rows.length) { say(outEl, T("السجل فاضي.", "The log is empty.")); return; }
    var lines = rows.slice(0, 50).map(function (r) {
      var who = r.discord_id || r.userId || r.user || r.id || "";
      var act = r.action || r.kind || r.type || "";
      var plan = r.plan || r.tier || "";
      var price = (r.price != null ? r.price : (r.amount != null ? r.amount : ""));
      var days = (r.days != null ? r.days : "");
      var at = r.at || r.created_at || r.time || "";
      var when = "";
      if (at) { var n = Number(at); when = Number.isFinite(n) && n > 1e12 ? new Date(n).toISOString().slice(0, 16).replace("T", " ") : String(at); }
      return [who, act, plan, price !== "" ? String(price) : "", days !== "" ? String(days) : "", when].filter(Boolean).join(" · ");
    });
    say(outEl, lines.join("\n"));
  }

  function submit(kind, payload, outEl) {
    var g = currentGuild();
    if (!g) { say(outEl, T("اختر السيرفر أولاً.", "Pick the server first."), "err"); return; }
    say(outEl, T("جارٍ الإرسال…", "Sending…"));
    api("/api/feat/job", { method: "POST", body: JSON.stringify({ kind: kind, guild: g, payload: payload }) }).then(function (r) {
      var d = (r && r.data) || {};
      if (!r || !r.ok || !d.id) {
        var e = d.error || (r && r.status ? "http_" + r.status : "request_failed");
        var msg = e === "unauthorized" || e === "no_session" ? T("انتهت الجلسة — سجّل الدخول من جديد.", "Session expired — sign in again.")
          : e === "forbidden" ? T("ما تملك صلاحية الإدارة في هذا السيرفر.", "You do not manage that server.")
          : e === "bad_kind" ? T("هذا النوع غير مقبول في الوركر بعد.", "The worker does not accept this kind yet.")
          : T("فشل الإرسال: " + e, "Send failed: " + e);
        say(outEl, msg, "err");
        return;
      }
      say(outEl, T("تم الإرسال — الطلب #" + d.id + " في الطابور.", "Sent — job #" + d.id + " queued."), "ok");
      pollJob(d.id, outEl);
    });
  }

  function num(el, def) {
    var v = el ? Number(String(el.value || "").trim()) : NaN;
    return Number.isFinite(v) && v > 0 ? Math.trunc(v) : def;
  }

  function wire(box) {
    var grantGo = box.querySelector("#pbpGrantGo");
    if (grantGo) grantGo.addEventListener("click", function () {
      var out = box.querySelector("#pbpGrantOut");
      var id = String((box.querySelector("#pbpGrantId") || {}).value || "").trim();
      if (!/^\d{5,25}$/.test(id)) { say(out, T("آيدي العضو غير صحيح.", "That user id is not valid."), "err"); return; }
      var days = num(box.querySelector("#pbpGrantDays"), 0);
      if (!days || days > 3650) { say(out, T("عدد الأيام غير صحيح (1-3650).", "Days must be 1-3650."), "err"); return; }
      var payload = { discord_id: id, days: days };
      if (box.querySelector("#pbpGrantSrv") && box.querySelector("#pbpGrantSrv").checked) payload.guild = true;
      var reason = String((box.querySelector("#pbpGrantReason") || {}).value || "").trim().slice(0, 200);
      if (reason) payload.reason = reason;
      submit("premium_grant", payload, out);
    });

    var revGo = box.querySelector("#pbpRevGo");
    if (revGo) revGo.addEventListener("click", function () {
      var out = box.querySelector("#pbpRevOut");
      var id = String((box.querySelector("#pbpRevId") || {}).value || "").trim();
      if (!/^\d{5,25}$/.test(id)) { say(out, T("آيدي العضو غير صحيح.", "That user id is not valid."), "err"); return; }
      var payload = { discord_id: id };
      if (box.querySelector("#pbpRevSrv") && box.querySelector("#pbpRevSrv").checked) payload.guild = true;
      var reason = String((box.querySelector("#pbpRevReason") || {}).value || "").trim().slice(0, 200);
      if (reason) payload.reason = reason;
      submit("premium_revoke", payload, out);
    });

    var logGo = box.querySelector("#pbpLogGo");
    if (logGo) logGo.addEventListener("click", function () {
      var out = box.querySelector("#pbpLogOut");
      var limit = num(box.querySelector("#pbpLogLimit"), 20);
      if (limit > 200) limit = 200;
      submit("premium_log", { limit: limit }, out);
    });

    var bar = document.getElementById("pbAdm3Bar");
    if (bar && !bar.__pbpWire) {
      bar.__pbpWire = 1;
      bar.addEventListener("click", function () { setTimeout(applyVisibility, 0); setTimeout(applyVisibility, 120); }, true);
    }
  }

  ensure();
  window.addEventListener("hashchange", function () { setTimeout(ensure, 60); setTimeout(ensure, 400); });
  setInterval(ensure, 1500);
})();
