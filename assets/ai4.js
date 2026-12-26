/* PromoBot ai4 — «إعداد المساعد» كصفحة حقيقية على مسار #/ai/setup.
   تُرسم من راوتر الموقع نفسه (window.__pbAiRender) وكل قسم فيها يُحفظ على حدة. */
(function () {
  if (window.__pbAi4) return;
  window.__pbAi4 = 1;
  var ROOT = "pbAi4Root";
  var GUILDS = null, GID = "", ST = null, TIERS = null, TIER = "free", GATE = null, CHANS = null, MODELS = null, BUSY = false, USAGE = null, MEM = null;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function tk() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function tierName(t) { return t === "premium" ? T("بريميوم", "Premium") : t === "plus" ? T("بلس", "Plus") : T("مجاني", "Free"); }
  function j(p, o) {
    o = o || {};
    o.headers = o.headers || {};
    o.headers.authorization = "Bearer " + tk();
    return fetch(api() + p, o).then(function (r) { return r.json().catch(function () { return {}; }); });
  }
  function curGid() {
    // السيرفر المختار في الموقع هو الحكم، وأي رابط ?g= ما يغيّره
    try { var st = localStorage.getItem("promobot_guild"); if (st && /^\d{5,25}$/.test(String(st))) return String(st); } catch (e) {}
    try { var S = window.S || {}; var c = S.protGuild || S.guildId || S.gid || S.current; if (c && typeof c === "object") c = c.id; if (c && /^\d{5,25}$/.test(String(c))) return String(c); } catch (e) {}
    try { var q = new URLSearchParams(String(location.search || "")); var v = q.get("g") || q.get("guild") || q.get("guild_id"); if (v && /^\d{5,25}$/.test(String(v))) return String(v); } catch (e) {}
    try { var h = String(location.hash || "").match(/[?&](?:g|guild|guild_id)=(\d{5,25})/); if (h) return h[1]; } catch (e) {}
    return "";
  }
  function css() {
    if (document.getElementById("pbAi4Css")) return;
    var st = document.createElement("style");
    st.id = "pbAi4Css";
    st.textContent =
      "#" + ROOT + " .sec{background:linear-gradient(180deg,rgba(24,32,26,.96),rgba(14,20,16,.96));border:1px solid rgba(60,220,120,.18);border-radius:18px;padding:16px 18px;margin-bottom:14px}" +
      "#" + ROOT + "#" + ROOT + " .pbaiBar{display:flex;align-items:center;gap:10px;margin-top:10px;height:auto;overflow:visible;background:none;border-radius:0}" +
      " .sH{display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:800;color:#dff3e6;margin-bottom:6px}" +
      "#" + ROOT + " .sN{width:22px;height:22px;border-radius:50%;background:rgba(34,224,106,.16);color:#7ff0a8;font-size:11.5px;display:inline-flex;align-items:center;justify-content:center}" +
      "#" + ROOT + " .sub{font-size:12.5px;color:#8fa898;line-height:1.8;margin-bottom:10px}" +
      "#" + ROOT + " label{display:block;font-size:12px;color:#a9c3b3;margin:10px 0 4px}" +
      "#" + ROOT + " input[type=text],#" + ROOT + " input[type=url],#" + ROOT + " select{width:100%;background:rgba(9,14,11,.9);border:1px solid rgba(60,220,120,.22);color:#eaf7ee;border-radius:10px;padding:9px 11px;font:inherit;font-size:13px}" +
      "#" + ROOT + " input.lock,#" + ROOT + " select.lock{opacity:.55;cursor:not-allowed}" +
      "#" + ROOT + " .chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}" +
      "#" + ROOT + " .cchip{background:rgba(34,224,106,.14);color:#bff7d2;border-radius:999px;padding:4px 10px;font-size:12px}" +
      "#" + ROOT + " .cchip b{cursor:pointer;margin-inline-start:6px;color:#8fe0ac}" +
      "#" + ROOT + " .chip{font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(34,224,106,.16);color:#7ff0a8;margin-inline-start:6px;white-space:nowrap}" +
      "#" + ROOT + " .chip.pr{background:rgba(255,205,90,.16);color:#ffd66b}" +
      "#" + ROOT + " .lockline{font-size:11.5px;color:#8fa898;margin-top:6px}" +
      "#" + ROOT + " .row{display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap}" +
      "#" + ROOT + " .row > *{flex:0 0 auto}" +
      "#" + ROOT + " .b1{background:rgba(34,224,106,.14);color:#bff7d2;border:1px solid rgba(34,224,106,.35);border-radius:10px;padding:8px 16px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}" +
      "#" + ROOT + " .b2{background:#22e06a;color:#04140a;border:0;border-radius:10px;padding:9px 18px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}" +
      "#" + ROOT + " .b2:disabled,#" + ROOT + " .b1:disabled{opacity:.5;cursor:not-allowed}" +
      "#" + ROOT + " .msg{font-size:12px;margin-top:8px}" +
      "#" + ROOT + " .msg.ok{color:#7ff0a8}#" + ROOT + " .msg.err{color:#ff9b9b}" +
      "#" + ROOT + " .sum{font-size:12.5px;color:#cfe8d8;line-height:1.9}" +
      "#" + ROOT + " .srv{display:inline-flex;align-items:center;gap:6px;background:rgba(34,224,106,.10);border:1px solid rgba(34,224,106,.25);color:#cfe8d8;border-radius:999px;padding:4px 12px;font-size:12px}";
    document.head.appendChild(st);
  }

  function loadTiers(cb) {
    if (TIERS) return cb();
    j("/api/ai/tiers").then(function (x) { TIERS = (x && x.tiers) || null; cb(); }).catch(function () { cb(); });
  }
  function loadModels(cb) {
    if (MODELS) return cb();
    j("/api/ai/models").then(function (x) { MODELS = (x && x.models) || []; cb(); }).catch(function () { MODELS = []; cb(); });
  }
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
  function loadSettings(cb) {
    if (!GID) return cb && cb();
    j("/api/ai/settings?guild_id=" + encodeURIComponent(GID)).then(function (x) {
      ST = (x && x.settings) || {};
      if (ST.chat_channels && !Array.isArray(ST.chat_channels)) ST.chat_channels = Object.keys(ST.chat_channels);
      if (Array.isArray(ST.chat_channels)) ST.chat_channels = ST.chat_channels.map(String);
      TIER = String((x && x.tier) || "free");
      USAGE = (x && x.usage) || null;
      GATE = (x && x.gate) || (TIERS && TIERS[TIER]) || null;
      loadChannels(cb);
    }).catch(function () { cb && cb(); });
  }
  function loadChannels(cb) {
    if (!GID) return cb && cb();
    j("/api/ai/channels?guild_id=" + encodeURIComponent(GID)).then(function (x) {
      CHANS = (x && x.channels) || [];
      cb && cb();
    }).catch(function () { CHANS = CHANS || []; cb && cb(); });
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

  function html() {
    var s = ST || {}, g = GATE || {};
    var sel = Array.isArray(s.chat_channels) ? s.chat_channels.map(String) : [];
    var opts = (CHANS || []).filter(function (c) { return sel.indexOf(String(c.id)) < 0; }).map(function (c) {
      return '<option value="' + esc(c.id) + '">#' + esc(c.name) + "</option>";
    }).join("");
    var personaLock = !g.persona, embedLock = !g.embed;
    var on = s.on === true;
    return '<div class="head pbai-head"><div><h2>' + T("إعداد المساعد", "Assistant setup") + '</h2><p>' + T("كل شي هنا يُحفظ على حدة، وتقدر ترجع تعدّل أي وقت.", "Everything here saves on its own, and you can come back and edit any time.") + "</p></div></div>" +
      '<div id="' + ROOT + '">' +
      '<div class="sec" style="border-color:rgba(34,224,106,' + (on ? '.45' : '.16') + ')">' +
        '<div class="sH">' + T("المساعد: ", "Assistant: ") + '<span style="color:' + (on ? "#7ff0a8" : "#ffd66b") + '">' + (on ? T("شغّال", "on") : T("موقوف", "off")) + "</span></div>" +
        '<div class="sub">' + T("المفتاح الرئيسي. إذا كان موقوفًا ما يرد في أي قناة.", "The master switch. While it is off it answers nowhere.") + "</div>" +
        '<div class="pbaiBar" style="margin-top:6px"><button class="' + (on ? "b1" : "b2") + '" id="ai4Toggle">' + (on ? T("إيقاف المساعد", "Turn it off") : T("تشغيل المساعد", "Turn it on")) + '</button><span class="msg" id="ai4MsgOn2"></span></div></div>' +
      '<div class="sec"><div class="sH"><span class="sN">1</span>' + T("القنوات", "Channels") + "</div>" +
        '<div class="sub">' + T("وين يرد المساعد؟ اختر القنوات اللي يشتغل فيها.", "Where does it answer? Pick the channels it works in.") + "</div>" +
        '<div class="pbaiBar" style="margin-top:0"><span class="srv">' + esc(srvName()) + '</span><span class="chip' + (TIER === "premium" ? " pr" : "") + '">' + tierName(TIER) + "</span></div>" +
        '<div class="chips">' + (sel.map(function (id) { return '<span class="cchip">' + esc(chanLabel(id)) + '<b data-rm="' + esc(id) + '">×</b></span>'; }).join("") || '<span class="sub">' + T("ما فيه قناة مختارة", "No channel selected") + "</span>") + "</div>" +
        '<select id="ai4Pick"><option value="">' + T("اختر قناة", "Pick a channel") + "</option>" + opts + "</select>" +
        '<div class="lockline">' + sel.length + " " + T("من ", "of ") + planLimit() + " " + T("قناة مسموحة في باقتك (", "channels on your plan (") + tierName(TIER) + ")</div>" +
        '<div class="pbaiBar"><button class="b2" id="ai4SaveCh">' + T("حفظ القنوات", "Save channels") + '</button><span class="msg" id="ai4MsgCh"></span></div></div>' +
      '<div class="sec"><div class="sH"><span class="sN">2</span>' + T("الشكل", "Shape") + "</div>" +
        '<div class="sub">' + T("الشكل يبان مع كل رد. المقفول مكتوب عليه الباقة اللي تفتحه.", "The shape shows with every reply. Locked items name the plan that opens them.") + "</div>" +
        '<label>' + T("اسم المساعد", "Assistant name") + (personaLock ? '<span class="chip">' + tierName("plus") + "</span>" : "") + "</label>" +
        '<input type="text" id="ai4Name" value="' + esc(s.persona_name || "") + '"' + (personaLock ? ' disabled class="lock"' : "") + ">" +
        '<label>' + T("الصورة", "Avatar") + "</label>" +
        '<input type="url" id="ai4Ava" value="' + esc(s.persona_avatar || "") + '" placeholder="https://"' + (personaLock ? ' disabled class="lock"' : "") + ">" +
        '<label>' + T("إرسال الرد داخل إطار", "Send the reply inside an embed") + (embedLock ? '<span class="chip">' + tierName("plus") + "</span>" : "") + "</label>" +
        '<label style="display:flex;gap:8px;align-items:center;margin-top:2px"><input type="checkbox" id="ai4Emb"' + (s.embed ? " checked" : "") + (embedLock ? " disabled" : "") + "><span style=\"font-size:12.5px;color:#cfe8d8\">" + T("مفعّل", "on") + "</span></label>" +
        (personaLock || embedLock ? '<div class="lockline">' + T("الشخصية والإطار يفتحون مع بلس.", "Persona and embed open with Plus.") + "</div>" : "") +
        '<div class="pbaiBar"><button class="b2" id="ai4SaveShape">' + T("حفظ الشكل", "Save shape") + '</button><span class="msg" id="ai4MsgShape"></span></div></div>' +
      '<div class="sec"><div class="sH"><span class="sN">3</span>' + T("التشغيل", "Turn it on") + "</div>" +
        '<div class="sub">' + T("هذا اللي راح ينحفظ. تضغط الزر ويشتغل المساعد على طول.", "This is what gets saved. One press and the assistant is on.") + "</div>" +
        '<div class="sum">' + T("الباقة: ", "Plan: ") + tierName(TIER) + " · " + T("النموذج: ", "Model: ") + esc(fixedModel()) + "<br>" +
          T("القنوات: ", "Channels: ") + (sel.map(chanLabel).join("، ") || T("ما اخترت شي", "none picked")) + "<br>" +
          T("الشكل: ", "Shape: ") + (s.embed ? T("داخل إطار", "embed") : T("رسالة عادية", "plain message")) + (s.persona_name ? " · " + esc(s.persona_name) : "") + "<br>" +
          T("سقف السيرفر: ", "Server cap: ") + serverCap() + T(" رسالة يوميًا", " replies a day") + "<br>" +
          T("استخدام اليوم: ", "Used today: ") + ((USAGE && USAGE.calls != null) ? USAGE.calls : "0") + T(" رسالة", " replies") + "</div>" +
        '<label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="ai4On"' + (on ? " checked" : "") + '><span style="font-size:12.5px;color:#cfe8d8">' + T("المساعد شغّال", "Assistant is on") + "</span></label>" +
        '<div class="pbaiBar"><button class="b2" id="ai4SaveOn">' + (on ? T("حفظ", "Save") : T("شغّل المساعد", "Turn the assistant on")) + '</button><span class="msg" id="ai4MsgOn"></span></div></div>' +
      '<div class="sec"><div class="sH"><span class="sN">4</span>' + T("ذاكرة المساعد", "Assistant memory") + "</div>" +
        '<div class="sub">' + T("هذا اللي يتذكره المساعد عنك في هذا السيرفر. تقدر تحذف أي شي.", "What the assistant remembers about you on this server. You can delete any of it.") + "</div>" +
        '<div class="chips">' + (((MEM && MEM.facts) || []).map(function (f) { return '<span class="cchip">' + esc(f) + '<b data-rmfact="' + esc(f) + '">×</b></span>'; }).join("") || '<span class="sub">' + T("ما فيه شي محفوظ عنك", "Nothing stored about you") + "</span>") + "</div>" +
        ((MEM && MEM.summary) ? '<div class="lockline">' + T("ملخص المحادثات: ", "Conversation summary: ") + esc(String(MEM.summary).slice(0, 300)) + "</div>" : "") +
        '<div class="pbaiBar"><span class="msg" id="ai4MsgMem"></span></div></div>' +
      "</div>";
  }

  function msg(id, text, kind) {
    var el = document.getElementById(id);
    if (!el) return;
    el.className = "msg " + (kind || "");
    el.textContent = text;
  }

  function paint() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    try {
      v.innerHTML = html();
      bind();
    } catch (e) {
      v.innerHTML = '<div class="card pad" style="text-align:center;padding:30px"><p style="color:#ff9b9b;font-size:12px">خطأ في العرض: ' + esc(String(e && e.message || e)) + "</p></div>";
    }
  }

  function save(patch, msgId, btn, doneText) {
    if (BUSY) return;
    BUSY = true;
    if (btn) btn.disabled = true;
    msg(msgId, T("جارٍ الحفظ…", "Saving…"), "");
    j("/api/ai/save", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ guild_id: GID, patch: patch }) })
      .then(function (x) {
        BUSY = false;
        if (btn) btn.disabled = false;
        if (x && x.error) { msg(msgId, T("ما انحفظ: ", "Not saved: ") + String(x.error), "err"); return; }
        if (x && x.settings) ST = x.settings;
        msg(msgId, doneText || T("انحفظ.", "Saved."), "ok");
        loadSettings(paint);
      })
      .catch(function () { BUSY = false; if (btn) btn.disabled = false; msg(msgId, T("ما وصل للسيرفر.", "Did not reach the server."), "err"); });
  }

  function bind() {
    var pick = document.getElementById("ai4Pick");
    if (pick) pick.onchange = function () {
      var v = String(pick.value || "");
      if (!v) return;
      var sel = (ST && Array.isArray(ST.chat_channels)) ? ST.chat_channels.map(String) : [];
      if (sel.length >= planLimit()) { paint(); return; }
      sel.push(v);
      ST.chat_channels = sel;
      paint();
    };
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-rm]"), function (b) {
      b.onclick = function () {
        var id = String(b.getAttribute("data-rm"));
        ST.chat_channels = (ST.chat_channels || []).filter(function (x) { return String(x) !== id; });
        paint();
      };
    });
    var sc = document.getElementById("ai4SaveCh");
    if (sc) sc.onclick = function () {
      var list = (ST.chat_channels || []).map(String);
      var names = list.map(chanLabel).join("، ");
      save({ chat_channels: list, on: true }, "ai4MsgCh", sc, T("انحفظ: ", "Saved: ") + (names || T("بدون قنوات", "no channels")) + T(" — والمساعد شغّال.", " — and the assistant is on."));
    };
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-rmfact]"), function (b) {
      b.onclick = function () {
        var f = String(b.getAttribute("data-rmfact"));
        j("/api/ai/memory?guild_id=" + encodeURIComponent(GID), { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ fact: f }) })
          .then(function (x) { MEM = MEM || {}; MEM.facts = (x && x.facts) || []; paint(); })
          .catch(function () {});
      };
    });
    var tg = document.getElementById("ai4Toggle");
    if (tg) tg.onclick = function () {
      var nowOn = !(ST && ST.on === true);
      save({ on: nowOn }, "ai4MsgOn2", tg, nowOn ? T("المساعد شغّال الآن.", "The assistant is on.") : T("تم إيقافه.", "Turned off."));
    };
    var ss = document.getElementById("ai4SaveShape");
    if (ss) ss.onclick = function () {
      var n = document.getElementById("ai4Name"), a = document.getElementById("ai4Ava"), e = document.getElementById("ai4Emb");
      save({ persona_name: n ? String(n.value || "") : "", persona_avatar: a ? String(a.value || "") : "", embed: !!(e && e.checked) }, "ai4MsgShape", ss);
    };
    var so = document.getElementById("ai4SaveOn");
    if (so) so.onclick = function () {
      var o = document.getElementById("ai4On");
      save({ on: !!(o && o.checked) }, "ai4MsgOn", so, (o && o.checked) ? T("المساعد شغّال الآن.", "The assistant is on.") : T("تم إيقافه.", "Turned off."));
    };
  }

  function currentSel() {
    try { var v = localStorage.getItem("promobot_guild"); if (v && /^\d{5,25}$/.test(String(v))) return String(v); } catch (e) {}
    try { var S = window.S || {}; if (S.protGuild && /^\d{5,25}$/.test(String(S.protGuild))) return String(S.protGuild); } catch (e) {}
    return "";
  }

  function enter() {
    css();
    var sel = currentSel();
    if (sel && sel !== GID) { GID = sel; ST = null; CHANS = null; USAGE = null; }
    if (!GID) GID = sel;
    // كل النداءات بالتوازي: الصفحة ما تنتظر بعضها
    var pending = 5;
    function done() { pending -= 1; if (pending <= 0) paint(); }
    loadTiers(done);
    loadModels(done);
    loadGuilds(done);
    if (!GID) { paint(); return; }
    j("/api/ai/settings?guild_id=" + encodeURIComponent(GID)).then(function (x) {
      ST = (x && x.settings) || {};
      if (ST.chat_channels && !Array.isArray(ST.chat_channels)) ST.chat_channels = Object.keys(ST.chat_channels);
      if (Array.isArray(ST.chat_channels)) ST.chat_channels = ST.chat_channels.map(String);
      TIER = String((x && x.tier) || "free");
      USAGE = (x && x.usage) || null;
      GATE = (x && x.gate) || (TIERS && TIERS[TIER]) || null;
      done();
    }).catch(function () { done(); });
    j("/api/ai/channels?guild_id=" + encodeURIComponent(GID)).then(function (x) { CHANS = (x && x.channels) || []; }).catch(function () { CHANS = CHANS || []; });    j("/api/ai/memory?guild_id=" + encodeURIComponent(GID)).then(function (x) {
      MEM = { facts: (x && x.facts) || [], summary: (x && x.summary) || "" };
      done();
    }).catch(function () { MEM = MEM || { facts: [], summary: "" }; done(); });
  }

  function paintSkeleton() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    v.innerHTML = '<div class="head"><div><h2>' + T("إعداد المساعد", "Assistant setup") + '</h2><p>' + T("جارٍ التحميل…", "Loading…") + '</p></div></div><div id="' + ROOT + '"><div class="sec"><div class="sub">' + T("نجيب بيانات السيرفر الحين.", "Fetching the server now.") + "</div></div></div>";
  }

  window.__pbAiRender = function () {
    // السيرفر المختار في الموقع يتغيّر من صفحة السيرفرات، فنقرأه كل مرة
    var sel = currentSel();
    if (sel && sel !== GID) { GID = sel; ST = null; CHANS = null; USAGE = null; paintSkeleton(); enter(); return; }
    if (!document.getElementById(ROOT)) { paintSkeleton(); enter(); } else paint();
  };

  // أول تحميل: الموقع يرسم لوحته قبل ما يوصل المسار لراوتره، فنرسم صفحتنا بنفسنا
  function bootPaint() {
    try {
      if (String(location.hash || "").indexOf("#/ai") !== 0) return;
      if (document.getElementById(ROOT)) return;
      window.__pbAiRender();
    } catch (_) {}
  }
  try {
    if (document.readyState === "complete" || document.readyState === "interactive") {
      [0, 150, 500, 1200, 2500].forEach(function (d) { setTimeout(bootPaint, d); });
    } else {
      window.addEventListener("DOMContentLoaded", function () { [0, 150, 500, 1200, 2500].forEach(function (d) { setTimeout(bootPaint, d); }); });
    }
  } catch (e) {}

  window.addEventListener("storage", function (e) { try { if (e && e.key === "promobot_guild") { GID = ""; window.__pbAiRender(); } } catch (_) {} });
  try { setInterval(function () { try { if (location.hash.indexOf("#/ai") !== 0) return; var sel = currentSel(); if (sel && sel !== GID) window.__pbAiRender(); } catch (_) {} }, 1500); } catch (e) {}

  function isAi(h) { return String(h || "").indexOf("#/ai") === 0; }
  function syncMenu() {
    try {
      var items = document.querySelectorAll(".drawer a.nav-item, aside a.nav-item, nav a.nav-item");
      for (var i = 0; i < items.length; i++) {
        var a = items[i];
        if (a.getAttribute("data-pbai-menu") !== null) {
          if (isAi(location.hash)) a.classList.add("active"); else a.classList.remove("active");
        }
      }
    } catch (e) {}
  }
  function ensureMenu() {
    try {
      if (document.querySelector("[data-pbai-menu]")) return;
      var first = document.querySelector(".drawer a.nav-item") || document.querySelector("a.nav-item");
      if (!first) return;
      var a = first.cloneNode(false);
      a.setAttribute("href", "#/ai/setup");
      a.setAttribute("data-pbai-menu", "1");
      a.className = first.className.replace(/\bactive\b/g, "").trim();
      a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:18px;height:18px"><path d="M12 3l1.8 4.6L18.5 9.4l-4.7 1.8L12 16l-1.8-4.8L5.5 9.4l4.7-1.8z"></path><path d="M18 15l.9 2.3L21 18.2l-2.1.9L18 21l-.9-1.9L15 18.2l2.1-.9z"></path></svg><span>' + T("إعداد المساعد", "Assistant setup") + "</span>";
      if (first.parentNode) first.parentNode.insertBefore(a, first.nextSibling);
    } catch (e) {}
  }
  window.addEventListener("hashchange", function () { try { syncMenu(); } catch (e) {} });
  try { [80, 400, 1200, 2500].forEach(function (d) { setTimeout(function () { ensureMenu(); syncMenu(); }, d); }); } catch (e) {}
})();
