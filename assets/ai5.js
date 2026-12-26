/* PromoBot ai5 — «إعداد المساعد» (#/ai): أربع بطاقات في صف واحد، حفظ واحد للصفحة،
   وكل رقم من راوته الحقيقي (/api/ai/settings, /api/ai/tiers, /api/ai/channels, /api/ai/memory).
   الأرقام تُعرض بالأرقام العربية مثل صفحة الباقات، والحالة سطر + مفتاح مثل صفحة الستريك. */
(function () {
  if (window.__pbAi5) return;
  window.__pbAi5 = 1;
  var ROOT = "pbAi5Root";
  var GUILDS = null, GID = "", ST = null, TIERS = null, TIER = "free", GATE = null, CHANS = null, USAGE = null, MEM = null;
  var DRAFT = null, BUSY = false;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function tk() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  // الأرقام العربية مثل صفحة الباقات
  var ARD = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function d(v) {
    var s = String(v == null ? "" : v);
    if (en()) return s;
    return s.replace(/[0-9]/g, function (c) { return ARD[Number(c)]; });
  }
  function tierName(t) { return t === "premium" ? T("بريميوم", "Premium") : t === "plus" ? T("بلس", "Plus") : T("مجاني", "Free"); }
  function j(p, o) {
    o = o || {};
    o.headers = o.headers || {};
    o.headers.authorization = "Bearer " + tk();
    return fetch(api() + p, o).then(function (r) { return r.json().catch(function () { return {}; }); });
  }
  function curGid() {
    try { var st = localStorage.getItem("promobot_guild"); if (st && /^\d{5,25}$/.test(String(st))) return String(st); } catch (e) {}
    try { var S = window.S || {}; var c = S.protGuild || S.guildId || S.gid || S.current; if (c && typeof c === "object") c = c.id; if (c && /^\d{5,25}$/.test(String(c))) return String(c); } catch (e) {}
    try { var q = new URLSearchParams(String(location.search || "")); var v = q.get("g") || q.get("guild") || q.get("guild_id"); if (v && /^\d{5,25}$/.test(String(v))) return String(v); } catch (e) {}
    try { var h = String(location.hash || "").match(/[?&](?:g|guild|guild_id)=(\d{5,25})/); if (h) return h[1]; } catch (e) {}
    return "";
  }
  function css() {
    if (document.getElementById("pbAi5Css")) return;
    var st = document.createElement("style");
    st.id = "pbAi5Css";
    st.textContent =
      "#" + ROOT + "{display:block}" +
      "#" + ROOT + " .pba5-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;align-items:stretch}" +
      "@media(max-width:1100px){#" + ROOT + " .pba5-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
      "@media(max-width:720px){#" + ROOT + " .pba5-grid{grid-template-columns:1fr}}" +
      "#" + ROOT + " .pba5-card{display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(24,32,26,.97),rgba(13,19,15,.97));border:1px solid rgba(60,220,120,.18);border-radius:16px;padding:15px 16px;min-height:100%}" +
      "#" + ROOT + " .pba5-card.wide{grid-column:1/-1;margin-top:14px}" +
      "#" + ROOT + " .pba5-h{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;color:#e6f7ec;margin:0 0 4px}" +
      "#" + ROOT + " .pba5-n{width:20px;height:20px;border-radius:50%;background:rgba(34,224,106,.16);color:#7ff0a8;font-size:11px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}" +
      "#" + ROOT + " .pba5-sub{font-size:12px;color:#8fa898;line-height:1.75;margin:0 0 10px}" +
      "#" + ROOT + " .pba5-body{flex:1 1 auto}" +
      "#" + ROOT + " label{display:block;font-size:11.5px;color:#a9c3b3;margin:10px 0 4px}" +
      "#" + ROOT + " input[type=text],#" + ROOT + " input[type=url],#" + ROOT + " select{width:100%;background:rgba(9,14,11,.9);border:1px solid rgba(60,220,120,.22);color:#eaf7ee;border-radius:10px;padding:9px 11px;font:inherit;font-size:12.5px;box-sizing:border-box}" +
      "#" + ROOT + " input.lock,#" + ROOT + " select.lock{opacity:.55;cursor:not-allowed}" +
      "#" + ROOT + " .pba5-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px;min-height:26px}" +
      "#" + ROOT + " .pba5-chip{background:rgba(34,224,106,.14);color:#bff7d2;border-radius:999px;padding:4px 10px;font-size:11.5px;display:inline-flex;align-items:center;gap:6px}" +
      "#" + ROOT + " .pba5-chip b{cursor:pointer;color:#8fe0ac;font-weight:700}" +
      "#" + ROOT + " .pba5-tag{font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(34,224,106,.16);color:#7ff0a8;white-space:nowrap}" +
      "#" + ROOT + " .pba5-tag.pr{background:rgba(255,205,90,.16);color:#ffd66b}" +
      "#" + ROOT + " .pba5-note{font-size:11px;color:#8fa898;margin-top:8px;line-height:1.7}" +
      "#" + ROOT + " .pba5-state{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0 2px}" +
      "#" + ROOT + " .pba5-stateTx{font-size:13px;font-weight:800}" +
      "#" + ROOT + " .pba5-sw{position:relative;width:52px;height:28px;border-radius:999px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.14);cursor:pointer;transition:background .15s;flex:0 0 auto}" +
      "#" + ROOT + " .pba5-sw i{position:absolute;top:3px;inset-inline-start:3px;width:20px;height:20px;border-radius:50%;background:#e6f7ec;transition:inset-inline-start .15s}" +
      "#" + ROOT + " .pba5-sw.on{background:rgba(34,224,106,.55);border-color:rgba(34,224,106,.7)}" +
      "#" + ROOT + " .pba5-sw.on i{inset-inline-start:27px;background:#04140a}" +
      "#" + ROOT + " .pba5-sw.lock{opacity:.5;cursor:not-allowed}" +
      "#" + ROOT + " .pba5-kv{font-size:12px;color:#cfe8d8;line-height:2}" +
      "#" + ROOT + " .pba5-kv b{color:#8fa898;font-weight:600}" +
      "#" + ROOT + " .pba5-savebar{display:flex;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap}" +
      "#" + ROOT + " .pba5-save{background:#22e06a;color:#04140a;border:0;border-radius:11px;padding:11px 26px;font:inherit;font-size:13px;font-weight:800;cursor:pointer}" +
      "#" + ROOT + " .pba5-save:disabled{opacity:.5;cursor:not-allowed}" +
      "#" + ROOT + " .pba5-msg{font-size:12px}" +
      "#" + ROOT + " .pba5-msg.ok{color:#7ff0a8}#" + ROOT + " .pba5-msg.err{color:#ff9b9b}#" + ROOT + " .pba5-msg.dirty{color:#ffd66b}" +
      "#" + ROOT + " bdi{unicode-bidi:isolate;direction:ltr;display:inline-block}" +
      "html.pba5-ai #ubMirror_end,html.pba5-ai .tk-actions{display:none!important}";
    document.head.appendChild(st);
  }

  function loadTiers(cb) { if (TIERS) return cb(); j("/api/ai/tiers").then(function (x) { TIERS = (x && x.tiers) || null; cb(); }).catch(function () { cb(); }); }
  function loadGuilds(cb) {
    if (GUILDS) return cb();
    if (!GID) GID = curGid();
    j("/api/guilds").then(function (x) {
      var a = x && (x.guilds || x.list || (Array.isArray(x) ? x : null));
      GUILDS = (a || []).map(function (g) { return { id: String(g.id || g.guild_id || ""), name: String(g.name || g.guild_name || "") }; }).filter(function (g) { return g.id; });
      if (GUILDS.length && !GID) GID = String(GUILDS[0].id);
      cb();
    }).catch(function () { GUILDS = []; cb(); });
  }
  function srvName() {
    for (var i = 0; i < (GUILDS || []).length; i++) { if (String(GUILDS[i].id) === String(GID)) return GUILDS[i].name || GID; }
    return GID;
  }
  function chanLabel(id) {
    for (var i = 0; i < (CHANS || []).length; i++) { if (String(CHANS[i].id) === String(id)) return "#" + CHANS[i].name; }
    return T("قناة محذوفة", "deleted channel");
  }
  function tierRow() { return (TIERS && TIERS[TIER]) || null; }
  function modelLabel(id) {
    var v = String(id || "");
    if (/gemini/i.test(v)) return "Gemini (flash)";
    if (/70b/i.test(v)) return "Llama 3.3 70B";
    if (/8b/i.test(v)) return "Llama 8B";
    return v || T("افتراضي", "default");
  }
  function fixedModel() {
    var r = tierRow();
    if (r && r.model_pref) return modelLabel(r.model_pref);
    return TIER === "plus" ? modelLabel("cf-llama-3.3-70b") : modelLabel("gemini-flash");
  }
  function serverCap() {
    if (USAGE && USAGE.cap) return USAGE.cap;
    var r = tierRow();
    if (r && r.server_cap) return r.server_cap;
    return TIER === "premium" ? 1500 : TIER === "plus" ? 1000 : 100;
  }
  function planLimit() { return (GATE && GATE.channels) || 1; }

  function draftFromSt() {
    var s = ST || {};
    return {
      on: s.on === true,
      persona_name: String(s.persona_name || ""),
      persona_avatar: String(s.persona_avatar || ""),
      embed: s.embed === true,
      chat_channels: Array.isArray(s.chat_channels) ? s.chat_channels.map(String) : []
    };
  }
  function dirty() {
    if (!DRAFT || !ST) return false;
    var base = draftFromSt();
    return JSON.stringify(base) !== JSON.stringify(DRAFT);
  }

  function cardState(on, lock) {
    return '<div class="pba5-card">' +
      '<div class="pba5-h"><span class="pba5-n">١</span>' + T("الحالة", "State") + "</div>" +
      '<div class="pba5-sub">' + T("المفتاح الرئيسي. وهو مطفي ما يرد في أي قناة.", "The master switch. While it is off it answers nowhere.") + "</div>" +
      '<div class="pba5-body"><div class="pba5-state">' +
        '<span class="pba5-stateTx" style="color:' + (on ? "#7ff0a8" : "#ffd66b") + '">' + (on ? T("شغّال", "On") : T("مطفي", "Off")) + "</span>" +
        '<button type="button" class="pba5-sw' + (on ? " on" : "") + (lock ? " lock" : "") + '" id="pba5Sw" role="switch" aria-checked="' + (on ? "true" : "false") + '" aria-label="' + T("تشغيل المساعد", "Assistant switch") + '"><i></i></button>' +
      "</div>" +
      '<div class="pba5-note">' + T("الباقة: ", "Plan: ") + tierName(TIER) + " · " + T("النموذج: ", "Model: ") + "<bdi>" + esc(fixedModel()) + "</bdi>" + "</div>" +
      "</div></div>";
  }

  function cardChannels(dr) {
    var sel = dr.chat_channels;
    var opts = (CHANS || []).filter(function (c) { return sel.indexOf(String(c.id)) < 0; }).map(function (c) {
      return '<option value="' + esc(c.id) + '">#' + esc(c.name) + "</option>";
    }).join("");
    var full = sel.length >= planLimit();
    return '<div class="pba5-card">' +
      '<div class="pba5-h"><span class="pba5-n">٢</span>' + T("القنوات", "Channels") + '<span class="pba5-tag' + (TIER === "premium" ? " pr" : "") + '">' + T("باقتك: ", "Plan: ") + tierName(TIER) + "</span></div>" +
      '<div class="pba5-sub">' + T("وين يرد المساعد؟", "Where does it answer?") + "</div>" +
      '<div class="pba5-body">' +
        '<div class="pba5-chips">' + (sel.map(function (id) { return '<span class="pba5-chip"><bdi>' + esc(chanLabel(id)) + '</bdi><b data-rm="' + esc(id) + '">×</b></span>'; }).join("") || '<span class="pba5-sub" style="margin:0">' + T("ما فيه قناة مختارة", "No channel selected") + "</span>") + "</div>" +
        '<label>' + T("أضف قناة", "Add a channel") + "</label>" +
        '<select id="pba5Pick"' + (full ? ' disabled class="lock"' : "") + '><option value="">' + T("اختر قناة", "Pick a channel") + "</option>" + opts + "</select>" +
        '<div class="pba5-note">' + d(sel.length) + " " + T("من ", "of ") + d(planLimit()) + " " + T("قناة مسموحة في باقتك", "channels on your plan") + "</div>" +
      "</div></div>";
  }

  function cardShape(dr, g) {
    var personaLock = !g.persona, embedLock = !g.embed;
    return '<div class="pba5-card">' +
      '<div class="pba5-h"><span class="pba5-n">٣</span>' + T("الشكل", "Shape") + "</div>" +
      '<div class="pba5-sub">' + T("يظهر مع كل رد.", "Shows with every reply.") + "</div>" +
      '<div class="pba5-body">' +
        '<label>' + T("اسم المساعد", "Assistant name") + (personaLock ? '<span class="pba5-tag">' + tierName("plus") + "</span>" : "") + "</label>" +
        '<input type="text" id="pba5Name" value="' + esc(dr.persona_name) + '"' + (personaLock ? ' disabled class="lock"' : "") + ">" +
        '<label>' + T("رابط الصورة", "Avatar link") + "</label>" +
        '<input type="url" id="pba5Ava" value="' + esc(dr.persona_avatar) + '"' + (personaLock ? ' disabled class="lock"' : "") + ">" +
        '<div class="pba5-state" style="margin-top:12px"><span style="font-size:12px;color:#cfe8d8">' + T("الرد داخل إطار", "Reply inside an embed") + (embedLock ? ' <span class="pba5-tag">' + tierName("plus") + "</span>" : "") + "</span>" +
        '<button type="button" class="pba5-sw' + (dr.embed ? " on" : "") + (embedLock ? " lock" : "") + '" id="pba5Emb" role="switch" aria-checked="' + (dr.embed ? "true" : "false") + '" aria-label="' + T("الرد داخل إطار", "Embed") + '"><i></i></button></div>' +
        ((personaLock || embedLock) ? '<div class="pba5-note">' + T("الشخصية والإطار يفتحون مع بلس.", "Persona and embed open with Plus.") + "</div>" : "") +
      "</div></div>";
  }

  function cardUsage(dr) {
    return '<div class="pba5-card">' +
      '<div class="pba5-h"><span class="pba5-n">٤</span>' + T("التشغيل", "Usage") + "</div>" +
      '<div class="pba5-sub">' + T("أرقام من السيرفر نفسه.", "Numbers from the server itself.") + "</div>" +
      '<div class="pba5-body"><div class="pba5-kv">' +
        "<div><b>" + T("السيرفر: ", "Server: ") + "</b>" + esc(srvName()) + "</div>" +
        "<div><b>" + T("القنوات: ", "Channels: ") + "</b>" + (dr.chat_channels.map(function (c) { return "<bdi>" + esc(chanLabel(c)) + "</bdi>"; }).join("، ") || T("ما اخترت شي", "none picked")) + "</div>" +
        "<div><b>" + T("سقف السيرفر: ", "Server cap: ") + "</b>" + d(serverCap()) + T(" رسالة يوميًا", " replies a day") + "</div>" +
        "<div><b>" + T("استخدام اليوم: ", "Used today: ") + "</b>" + d((USAGE && USAGE.calls != null) ? USAGE.calls : 0) + T(" رسالة", " replies") + "</div>" +
      "</div></div></div>";
  }

  function cardMemory() {
    var facts = (MEM && MEM.facts) || [];
    return '<div class="pba5-card wide">' +
      '<div class="pba5-h"><span class="pba5-n">٥</span>' + T("ذاكرة المساعد", "Assistant memory") + "</div>" +
      '<div class="pba5-sub">' + T("اللي يتذكره عنك في هذا السيرفر. تقدر تحذف أي شي.", "What it remembers about you on this server. You can delete any of it.") + "</div>" +
      '<div class="pba5-chips">' + (facts.map(function (f) { return '<span class="pba5-chip">' + esc(f) + '<b data-rmfact="' + esc(f) + '">×</b></span>'; }).join("") || '<span class="pba5-sub" style="margin:0">' + T("ما فيه شي محفوظ عنك", "Nothing stored about you") + "</span>") + "</div>" +
      ((MEM && MEM.summary) ? '<div class="pba5-note">' + T("ملخص المحادثات: ", "Conversation summary: ") + esc(String(MEM.summary).slice(0, 300)) + "</div>" : "") +
      "</div>";
  }

  function html() {
    var g = GATE || {};
    var dr = DRAFT || draftFromSt();
    return '<div class="head"><div><h2>' + T("إعداد المساعد", "Assistant setup") + "</h2><p>" + T("كل شي في الصفحة ينحفظ بزر واحد.", "Everything on the page saves with one button.") + "</p></div></div>" +
      '<div id="' + ROOT + '">' +
      '<div class="pba5-grid">' + cardState(dr.on, false) + cardChannels(dr) + cardShape(dr, g) + cardUsage(dr) + "</div>" +
      cardMemory() +
      '<div class="pba5-savebar"><button class="pba5-save" id="pba5Save">' + T("حفظ التغييرات", "Save changes") + '</button><span class="pba5-msg" id="pba5Msg"></span></div>' +
      "</div>";
  }

  function msg(text, kind) {
    var el = document.getElementById("pba5Msg");
    if (!el) return;
    el.className = "pba5-msg " + (kind || "");
    el.textContent = text;
  }
  function markDirty() { msg(T("فيه تغييرات ما انحفظت.", "Unsaved changes."), "dirty"); }

  function paint() {
    var v = document.getElementById("view");
    setTimeout(hideForeignSave, 0);
    if (!v) return;
    css();
    if (!DRAFT && ST) DRAFT = draftFromSt();
    try { v.innerHTML = html(); bind(); }
    catch (e) { v.innerHTML = '<div class="card pad" style="text-align:center;padding:30px"><p style="color:#ff9b9b;font-size:12px">' + esc(String((e && e.message) || e)) + "</p></div>"; }
  }

  function save() {
    if (BUSY) return;
    var dr = DRAFT || draftFromSt();
    BUSY = true;
    var btn = document.getElementById("pba5Save");
    if (btn) btn.disabled = true;
    msg(T("جارٍ الحفظ…", "Saving…"), "");
    j("/api/ai/save", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ guild_id: GID, patch: dr }) })
      .then(function (x) {
        BUSY = false;
        if (btn) btn.disabled = false;
        if (x && x.error) { msg(T("ما انحفظ: ", "Not saved: ") + String(x.error), "err"); return; }
        if (x && x.settings) { ST = x.settings; if (ST.chat_channels && !Array.isArray(ST.chat_channels)) ST.chat_channels = Object.keys(ST.chat_channels); }
        DRAFT = null;
        msg(T("انحفظ.", "Saved."), "ok");
        reload();
      })
      .catch(function () { BUSY = false; if (btn) btn.disabled = false; msg(T("ما وصل للسيرفر.", "Did not reach the server."), "err"); });
  }

  function bind() {
    var sw = document.getElementById("pba5Sw");
    if (sw) sw.onclick = function () { if (!DRAFT) DRAFT = draftFromSt(); DRAFT.on = !DRAFT.on; paint(); markDirty(); };
    var emb = document.getElementById("pba5Emb");
    if (emb && !emb.classList.contains("lock")) emb.onclick = function () { if (!DRAFT) DRAFT = draftFromSt(); DRAFT.embed = !DRAFT.embed; paint(); markDirty(); };
    var nm = document.getElementById("pba5Name");
    if (nm && !nm.disabled) nm.oninput = function () { if (!DRAFT) DRAFT = draftFromSt(); DRAFT.persona_name = String(nm.value || ""); markDirty(); };
    var av = document.getElementById("pba5Ava");
    if (av && !av.disabled) av.oninput = function () { if (!DRAFT) DRAFT = draftFromSt(); DRAFT.persona_avatar = String(av.value || ""); markDirty(); };
    var pick = document.getElementById("pba5Pick");
    if (pick) pick.onchange = function () {
      var v = String(pick.value || "");
      if (!v) return;
      if (!DRAFT) DRAFT = draftFromSt();
      if (DRAFT.chat_channels.length >= planLimit()) { paint(); return; }
      DRAFT.chat_channels = DRAFT.chat_channels.concat([v]);
      paint(); markDirty();
    };
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-rm]"), function (b) {
      b.onclick = function () {
        var id = String(b.getAttribute("data-rm"));
        if (!DRAFT) DRAFT = draftFromSt();
        DRAFT.chat_channels = DRAFT.chat_channels.filter(function (x) { return String(x) !== id; });
        paint(); markDirty();
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-rmfact]"), function (b) {
      b.onclick = function () {
        var f = String(b.getAttribute("data-rmfact"));
        j("/api/ai/memory?guild_id=" + encodeURIComponent(GID), { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ fact: f }) })
          .then(function (x) { MEM = MEM || {}; MEM.facts = (x && x.facts) || []; paint(); })
          .catch(function () {});
      };
    });
    var sv = document.getElementById("pba5Save");
    if (sv) sv.onclick = save;
  }

  function reload() {
    if (!GID) return;
    return Promise.all([
      j("/api/ai/settings?guild_id=" + encodeURIComponent(GID)).then(function (x) {
        ST = (x && x.settings) || {};
        if (ST.chat_channels && !Array.isArray(ST.chat_channels)) ST.chat_channels = Object.keys(ST.chat_channels);
        if (Array.isArray(ST.chat_channels)) ST.chat_channels = ST.chat_channels.map(String);
        TIER = String((x && x.tier) || "free");
        USAGE = (x && x.usage) || null;
        GATE = (x && x.gate) || (TIERS && TIERS[TIER]) || null;
        DRAFT = null;
      }).catch(function () {}),
      j("/api/ai/channels?guild_id=" + encodeURIComponent(GID)).then(function (x) { CHANS = (x && x.channels) || []; }).catch(function () { CHANS = CHANS || []; }),
      j("/api/ai/memory?guild_id=" + encodeURIComponent(GID)).then(function (x) { MEM = { facts: (x && x.facts) || [], summary: (x && x.summary) || "" }; }).catch(function () { MEM = MEM || { facts: [], summary: "" }; })
    ]).then(function () { paint(); });
  }

  function enter() {
    css();
    var sel = curGid();
    if (sel && sel !== GID) { GID = sel; ST = null; CHANS = null; USAGE = null; DRAFT = null; }
    if (!GID) GID = sel;
    var pending = 2;
    function done() { pending -= 1; if (pending <= 0) { reload(); } }
    loadTiers(done);
    loadGuilds(done);
    if (!GID) { paint(); }
  }

  function skeleton() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    v.innerHTML = '<div class="head"><div><h2>' + T("إعداد المساعد", "Assistant setup") + "</h2><p>" + T("جارٍ التحميل…", "Loading…") + '</p></div></div><div id="' + ROOT + '"></div>';
  }

  window.__pbAiRender = function () {
    var sel = curGid();
    if (sel && sel !== GID) { GID = sel; ST = null; CHANS = null; USAGE = null; DRAFT = null; skeleton(); enter(); return; }
    if (!document.getElementById(ROOT)) { skeleton(); enter(); } else paint();
  };

  // زر حفظ الموقع العائم مكرر علينا: نخفيه على مسار المساعد بس
  function hideForeignSave() {
    try {
      var onAi = String(location.hash || "").indexOf("#/ai") === 0;
      document.documentElement.classList.toggle("pba5-ai", onAi);
    } catch (e) {}
  }

  // الهيدر: القوائم بلغة الصفحة نفسها (عربي في الصفحة العربية)
  function fixHeader() {
    try {
      var ar = !en();
      var m = ar
        ? { hCmds: "الأوامر", hDocs: "الدليل", hPricing: "الأسعار", hContact: "تواصل" }
        : { hCmds: "Commands", hDocs: "Docs", hPricing: "Pricing", hContact: "Contact" };
      Object.keys(m).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = m[id];
      });
    } catch (e) {}
  }
  try {
    var run = function () { fixHeader(); hideForeignSave(); };
    if (document.readyState === "complete" || document.readyState === "interactive") { [0, 300, 900, 2000].forEach(function (t) { setTimeout(run, t); }); }
    else document.addEventListener("DOMContentLoaded", function () { [0, 300, 900, 2000].forEach(function (t) { setTimeout(run, t); }); });
    window.addEventListener("hashchange", function () { setTimeout(function () { fixHeader(); hideForeignSave(); }, 60); });
  } catch (e) {}

  function bootPaint() {
    try {
      if (String(location.hash || "").indexOf("#/ai") !== 0) return;
      if (document.getElementById(ROOT)) return;
      window.__pbAiRender();
    } catch (_) {}
  }
  try {
    if (document.readyState === "complete" || document.readyState === "interactive") { [0, 150, 500, 1200, 2500].forEach(function (t) { setTimeout(bootPaint, t); }); }
    else window.addEventListener("DOMContentLoaded", function () { [0, 150, 500, 1200, 2500].forEach(function (t) { setTimeout(bootPaint, t); }); });
  } catch (e) {}
  window.addEventListener("storage", function (e) { try { if (e && e.key === "promobot_guild") { GID = ""; DRAFT = null; window.__pbAiRender(); } } catch (_) {} });
  try { setInterval(function () { try { hideForeignSave(); if (location.hash.indexOf("#/ai") !== 0) return; var sel = curGid(); if (sel && sel !== GID) window.__pbAiRender(); } catch (_) {} }, 800); } catch (e) {}
})();
