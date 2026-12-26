/* PromoBot ai3 — صفحة المساعد بتصميم الباقات: بطاقة عنوان، أقسام كبطاقات، وكل خيار مقفول ظاهر مع اسم الباقة.
   الحدود تجي من /api/ai/tiers نفسها اللي يفرضها الـworker، فالواجهة ما تكتب جدول ثاني. */
(function () {
  if (window.__pbAi3) return;
  window.__pbAi3 = 1;
  var ROOT = "pbAi3Root";
  var GUILDS = null, GID = "", ST = null, AT = 0, USAGE = null, MODELS = null, TIERS = null, TIER = "free", GATE = null, BUSY = false, CHANS = null, WZ = null;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function tk() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function curGid() {
    try {
      var q = new URLSearchParams(String(location.search || ""));
      var v = q.get("g") || q.get("guild") || q.get("guild_id");
      if (v && /^\d{5,25}$/.test(String(v))) return String(v);
    } catch (e) {}
    try {
      var h = String(location.hash || "").match(/[?&](?:g|guild|guild_id)=(\d{5,25})/);
      if (h) return h[1];
    } catch (e) {}
    try {
      var S = window.S || {};
      var c = S.guildId || S.gid || S.current || S.guild;
      if (c && typeof c === "object") c = c.id;
      if (c) return String(c);
    } catch (e) {}
    try { var m = String(location.hash || "").match(/guild=(\d{5,25})/); if (m) return m[1]; } catch (e) {}
    return "";
  }

  function css() {
    if (document.getElementById("pbAi3Css")) return;
    var st = document.createElement("style");
    st.id = "pbAi3Css";
    st.textContent =
      "#" + ROOT + "{max-width:980px;margin:0 auto;padding:16px}" +
      "#" + ROOT + " .c{background:linear-gradient(180deg,rgba(24,32,26,.96),rgba(14,20,16,.96));border:1px solid rgba(60,220,120,.18);border-radius:18px;padding:18px 20px;margin-bottom:14px}" +
      "#" + ROOT + " .hero{display:flex;gap:14px;align-items:center}" +
      "#" + ROOT + " .hero img{width:44px;height:44px;border-radius:12px}" +
      "#" + ROOT + " .h{font-size:20px;font-weight:800;color:#eaf7ee}" +
      "#" + ROOT + " .sub{font-size:12.5px;color:#8fa898;margin-top:6px;line-height:1.7}" +
      "#" + ROOT + " .sH{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;color:#dff3e6}" +
      "#" + ROOT + " .sD{font-size:12px;color:#8fa898;margin:4px 0 12px}" +
      "#" + ROOT + " .row{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-top:10px}" +
      "#" + ROOT + " .row>div{min-width:0}" +
      "#" + ROOT + " label.l{display:block;font-size:11.5px;color:#9db3a4;margin-bottom:5px}" +
      "#" + ROOT + " input,#" + ROOT + " select,#" + ROOT + " textarea{width:100%;background:#0d1512;border:1px solid rgba(60,220,120,.22);color:#e8f5ec;border-radius:12px;padding:10px 12px;font-size:13px}" +
      "#" + ROOT + " textarea{min-height:110px;line-height:1.7}" +
      "#" + ROOT + " .lock{border-color:rgba(255,255,255,.08)!important;opacity:.45}" +
      "#" + ROOT + " .chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}" +
      "#" + ROOT + " .cchip{background:rgba(34,224,106,.14);color:#bff7d2;border-radius:999px;padding:4px 10px;font-size:12px}" +
      "#" + ROOT + " .cchip b{cursor:pointer;margin-inline-start:6px;color:#8fe0ac}" +
      "#" + ROOT + " .addrow{display:flex;gap:8px;align-items:center}" +
      "#" + ROOT + " .addrow select{flex:1}" +
      "#" + ROOT + " .fixedmodel{background:rgba(255,255,255,.04);border:1px dashed rgba(255,255,255,.14);color:#cfe3d6;border-radius:12px;padding:10px 12px;font-size:13px;box-sizing:border-box;width:100%}" +
      "#" + ROOT + " .chip{font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(34,224,106,.16);color:#7ff0a8;margin-inline-start:6px;white-space:nowrap}" +
      "#" + ROOT + " .chip.pr{background:rgba(255,205,90,.16);color:#ffd66b}" +
      "#" + ROOT + " .lockline{font-size:11px;color:#8fa898;margin-top:5px}" +
      "#" + ROOT + " .feat{font-size:12px;color:#b7cbbf;line-height:1.9}" +
      "#" + ROOT + " button{cursor:pointer;border:0;border-radius:12px;padding:11px 18px;font-size:13px;font-weight:700}" +
      "#" + ROOT + " .go{background:#22e06a;color:#04140a}" +
      "#" + ROOT + " .gh{background:rgba(255,255,255,.08);color:#dff3e6;border:1px solid rgba(255,255,255,.14)}" +
      "#" + ROOT + " .msg{font-size:12.5px;margin-top:10px;min-height:18px}" +
      "#" + ROOT + " .msg.ok{color:#7ff0a8}#" + ROOT + " .msg.err{color:#ff9d9d}" +
      "#" + ROOT + " .g{display:flex;flex-wrap:wrap;gap:8px}" +
      "#" + ROOT + " .g button{background:rgba(255,255,255,.06);color:#cfe3d6;border:1px solid rgba(255,255,255,.1);padding:8px 12px;display:flex;align-items:center;gap:8px}" +
      "#" + ROOT + " .g button.on{background:rgba(34,224,106,.16);border-color:rgba(34,224,106,.5);color:#bff7d2}" +
      "#" + ROOT + " .g img{width:20px;height:20px;border-radius:6px}" +
      "#" + ROOT + " .reply{margin-top:10px;font-size:13px;color:#eaf7ee;background:rgba(0,0,0,.25);border-radius:12px;padding:12px;display:none}" +
      "#" + ROOT + " .reply.on{display:block}" +
      "#" + ROOT + " .meter{font-size:12.5px;color:#b7cbbf}" +
      "#" + ROOT + " .setup{background:#22e06a;color:#04140a;border:0;border-radius:12px;padding:12px 20px;font-weight:800;font-size:13.5px;cursor:pointer;margin-top:12px}" +
      "#wz{position:fixed;inset:0;background:rgba(4,8,6,.72);display:none;align-items:center;justify-content:center;z-index:9999;padding:16px}" +
      "#wz.on{display:flex}" +
      "#wz .box{width:min(560px,100%);background:linear-gradient(180deg,rgba(24,32,26,.99),rgba(12,18,14,.99));border:1px solid rgba(60,220,120,.28);border-radius:18px;padding:20px}" +
      "#wz .wh{font-size:16px;font-weight:800;color:#eaf7ee;margin-bottom:4px}" +
      "#wz .ws{font-size:12px;color:#8fa898;margin-bottom:14px}" +
      "#wz .st{font-size:11.5px;color:#7ff0a8;margin-bottom:10px}" +
      "#wz label{display:block;font-size:11.5px;color:#9db3a4;margin:10px 0 5px}" +
      "#wz input,#wz select{width:100%;background:#0d1512;border:1px solid rgba(60,220,120,.22);color:#e8f5ec;border-radius:12px;padding:10px 12px;font-size:13px}" +
      "#wz .lock{opacity:.45}" +
      "#wz .chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}" +
      "#wz .cchip{background:rgba(34,224,106,.14);color:#bff7d2;border-radius:999px;padding:4px 10px;font-size:12px}" +
      "#wz .cchip b{cursor:pointer;margin-inline-start:6px;color:#8fe0ac}" +
      "#wz .nav{display:flex;gap:10px;margin-top:16px}" +
      "#wz button{flex:1;border:0;border-radius:12px;padding:11px;font-weight:700;font-size:13px;cursor:pointer}" +
      "#wz .b1{background:rgba(255,255,255,.08);color:#dff3e6;border:1px solid rgba(255,255,255,.14)}" +
      "#wz .b2{background:#22e06a;color:#04140a}" +
      "#wz .b2[disabled]{background:rgba(255,255,255,.08);color:#7c8f84;cursor:not-allowed}" +
      "#wz .lockline{font-size:11px;color:#8fa898;margin-top:5px}" +
      "#wz .chip{font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(34,224,106,.16);color:#7ff0a8;margin-inline-start:6px}" +
      "#wz .chip.pr{background:rgba(255,205,90,.16);color:#ffd66b}" +
      "#wz .srvline{font-size:12.5px;color:#8fa898;margin:2px 0 10px}" +
      "#wz .srvline b{color:#dff3e6}";
    document.head.appendChild(st);
  }

  function fixedModel() {
    if (GATE && GATE.model === "small") return T("النموذج الصغير (Llama 3.1 8B)", "Small model (Llama 3.1 8B)");
    return "Llama 3.3 70B";
  }
  function tierName(t) { return t === "plus" ? T("بلس", "Plus") : (t === "premium" ? T("بريميوم", "Premium") : T("مجاني", "Free")); }
  function needChip(need) { return '<span class="chip' + (need === "premium" ? " pr" : "") + '">' + tierName(need) + "</span>"; }

  function locked(ok, need, extra) {
    if (ok) return "";
    return ' class="lock"' + (extra ? "" : "") ;
  }

  function html() {
    var s = ST || {}, g = GATE || {};
    var rows = (GUILDS || []).map(function (x) {
      var on = String(x.id) === String(GID) ? " on" : "";
      return '<button type="button" data-g="' + esc(x.id) + '" class="' + on.trim() + '">' + (x.icon ? '<img src="' + esc(x.icon) + '" alt="">' : "") + esc(x.name || "—") + "</button>";
    }).join("");
    var modelOpts = (MODELS || []).filter(function (m) { return m.kind === "chat"; }).map(function (m) {
      var sel = String(s.model || "") === String(m.id) ? " selected" : "";
      return '<option value="' + esc(m.id) + '"' + sel + ">" + esc(m.label || m.id) + "</option>";
    }).join("");
    var used = USAGE && USAGE.calls != null ? String(USAGE.calls) : "0";
    var cap = Number(s.user_cap) || 0;
    var sel = Array.isArray(s.chat_channels) ? s.chat_channels.map(String) : [];
    function chanName(id) {
      for (var i = 0; i < (CHANS || []).length; i++) { if (String(CHANS[i].id) === String(id)) return CHANS[i].name; }
      return T("قناة محذوفة", "deleted channel");
    }
    var pickOpts = '<option value="">' + T("اختر قناة", "Pick a channel") + "</option>" + (CHANS || []).filter(function (c) { return sel.indexOf(String(c.id)) < 0; }).map(function (c) {
      return '<option value="' + esc(c.id) + '">#' + esc(c.name) + "</option>";
    }).join("");

    function sec(icon, title, desc, body, feat) {
      return '<div class="c"><div class="sH">' + icon + " " + title + '</div><div class="sD">' + desc + "</div>" + body + (feat ? '<div class="feat">' + feat + "</div>" : "") + "</div>";
    }
    var lockChans = !(g.channels >= 3);
    var lockModel = g.model === "small";
    var lockPersona = !g.persona;
    var lockEmbed = !g.embed;
    var lockSystem = !g.system_prompt;

    return '<div id="' + ROOT + '">' +
      '<div class="c hero"><img src="/assets/logo.png" alt=""><div><div class="h">' + T("المساعد", "Assistant") + '</div><div class="sub">' + T("مساعد يرد داخل سيرفرك بلهجة أعضائه، وله ذاكرة آخر 12 رسالة في كل قناة.", "An assistant that answers inside your server in your members' dialect, with the last 12 messages of each channel in memory.") + "<br>" + T("الباقة الحالية: ", "Current plan: ") + "<b>" + tierName(TIER) + "</b>"
      "</div></div></div>" +
      sec("💬", T("المحادثة", "Conversation"), T("وين يشتغل المساعد، وبأي نموذج، وكم رد لكل عضو.", "Where it works, which model, and how many replies per member."),
        '<div class="g">' + (rows || '<span class="sub">' + T("ما عندك سيرفر أنت أدمن فيه.", "You are not an admin of any server.") + "</span>") + "</div>" +
        '<div><label class="l">' + T("القنوات", "Channels") + (TIER === "free" ? needChip("plus") : "") + "</label>" +
        '<div class="chips">' + (sel.map(function (id) { return '<span class="cchip">#' + esc(chanName(id)) + (lockChans && TIER === "free" ? "" : '<b data-rm="' + esc(id) + '">×</b>') + "</span>"; }).join("") || '<span class="sub">' + T("ما فيه قناة مختارة", "No channel selected") + "</span>") + "</div>" +
        '<div class="addrow"><select id="a3ChPick">' + pickOpts + '</select><button class="gh" id="a3ChAdd"' + (lockChans ? " disabled" : "") + ">" + T("أضف", "Add") + "</button></div>" +
        '<div class="lockline">' + sel.length + " " + T("من ", "of ") + (g.channels || 1) + " " + T("قناة مسموحة في باقتك.", "channels allowed on your plan.") + "</div></div>" +
        '<div><label class="l">' + T("النموذج", "Model") + (GATE && GATE.system_prompt ? "" : needChip("premium")) + '</label>' +
        (GATE && GATE.system_prompt
          ? '<select id="a3Model">' + modelOpts + "</select>"
          : '<div class="fixedmodel">' + esc(fixedModel()) + '</div><div class="lockline">' + T("النموذج يختاره البرنامج حسب الباقة. الاختيار اليدوي مع بريميوم.", "The model follows the plan. Choosing it by hand is Premium.") + "</div>") + "</div>" +
        '<div><label class="l">' + T("سقف العضو اليومي", "Per-member daily cap") + '</label><input id="a3Cap" type="number" min="0" max="500" value="' + (cap > 0 ? cap : "") + '" placeholder="' + (g.cap || 10) + '"><div class="lockline">' + T("الحد الأعلى للباقة: ", "Plan ceiling: ") + (g.cap || 10) + "</div></div></div>" +
        '<div class="row" style="margin-top:12px"><div><button class="gh" id="a3Test">' + T("جرّب المساعد", "Try the assistant") + '</button></div><div class="meter">' + T("استخدام اليوم: ", "Today: ") + "<b>" + used + "</b>" + T(" رسالة · السقف ", " replies · cap ") + (g.cap || 10) + '</div></div><div class="reply" id="a3Reply"></div>',
        T("✓ ردود بذاكرة آخر 12 رسالة في كل قناة", "✓ Replies with the last 12 messages in memory")) +
      sec("🎭", T("الشخصية", "Persona"), T("اسم وصورة وغلاف يظهرون مع ردود المساعد.", "Name, image and banner shown with the assistant's replies."),
        '<div class="row"><div><label class="l">' + T("الاسم", "Name") + (lockPersona ? needChip("plus") : "") + '</label><input id="a3Name" value="' + esc(s.persona_name || "") + '"' + (lockPersona ? ' disabled class="lock"' : "") + "></div>" +
        '<div><label class="l">' + T("الصورة", "Avatar") + '</label><input id="a3Ava" value="' + esc(s.persona_avatar || "") + '" placeholder="https://"' + (lockPersona ? ' disabled class="lock"' : "") + "></div>" +
        '<div><label class="l">' + T("الغلاف", "Banner") + '</label><input id="a3Ban" value="' + esc(s.persona_banner || "") + '" placeholder="https://"' + (lockPersona ? ' disabled class="lock"' : "") + "></div></div>" +
        (lockPersona ? '<div class="lockline">' + T("الشخصية تفتح مع بلس.", "Persona opens with Plus.") + "</div>" : ""),
        T("✓ اسم وصورة وغلاف باسم سيرفرك", "✓ Name, image and banner under your server's name")) +
      sec("🖼", T("شكل الرد", "Reply shape"), T("رسالة عادية أو داخل إطار، مع اسم السائل في التذييل.", "Plain message or an embed, with the asker named in the footer."),
        '<div class="row"><div><label class="l">' + T("إرسال الرد داخل إطار (embed)", "Send the reply inside an embed") + (lockEmbed ? needChip("plus") : "") + '</label><input id="a3Embed" type="checkbox"' + (s.embed ? " checked" : "") + (lockEmbed ? ' disabled class="lock"' : "") + "></div>" +
        '<div><label class="l">' + T("اسم السائل في التذييل", "Name the asker in the footer") + '</label><input id="a3Req" type="checkbox"' + (s.embedRequestedBy ? " checked" : "") + (lockEmbed || !s.embed ? " disabled" : "") + "><div class=\"lockline\">" + T("يفتح بعد ما تشغّل البطاقة.", "Unlocks after the embed is on.") + "</div></div></div>",
        T("✓ إطار اختياري، والافتراضي رسالة عادية", "✓ Optional embed, plain text by default")) +
      sec("⚙", T("التدريب", "Training"), T("تعليمات المساعد داخل سيرفرك بدل التعليمات الافتراضية.", "Instructions for the assistant inside your server instead of the default."),
        '<label class="l">' + T("التعليمات (system)", "Instructions (system)") + (lockSystem ? needChip("premium") : "") + '</label><textarea id="a3Sys"' + (lockSystem ? ' disabled class="lock"' : "") + ' placeholder="' + T("اتركه فاضي لتعليمات PromoBot الافتراضية", "Leave empty for the PromoBot default") + '">' + esc(s.system || "") + "</textarea>" +
        '<div class="lockline">' + T("الفاضي = البرومبت الافتراضي المحفوظ في الـworker.", "Empty = the default prompt stored in the worker.") + "</div>",
        T("✓ برومبت خاص بسيرفرك (بريميوم)", "✓ A prompt of your own (Premium)")) +
      '<div class="c"><div class="row"><div><button class="go" id="a3Save">' + T("حفظ التعديلات", "Save changes") + "</button></div></div><div class=\"msg\" id=\"a3Msg\"></div></div>" +
      "</div>";
  }

  function msg(t, k) { var m = document.getElementById("a3Msg"); if (m) { m.className = "msg " + (k || ""); m.textContent = t; } }

  function loadTiers(cb) {
    if (TIERS) return cb();
    fetch(api() + "/api/ai/tiers", { headers: { authorization: "Bearer " + tk() } })
      .then(function (r) { return r.json(); }).then(function (j) { TIERS = (j && j.tiers) || null; cb(); })
      .catch(function () { TIERS = null; cb(); });
  }
  function loadModels(cb) {
    if (MODELS) return cb();
    fetch(api() + "/api/ai/models").then(function (r) { return r.json(); }).then(function (d) { MODELS = (d && d.models) || []; cb && cb(); }).catch(function () { MODELS = []; cb && cb(); });
  }
  function loadGuilds(cb) {
    if (GUILDS) return cb();
    if (!GID) GID = curGid();
    fetch(api() + "/api/guilds", { headers: { authorization: "Bearer " + tk() } })
      .then(function (r) { return r.json(); }).then(function (j) {
        var a = j && (j.guilds || j.list || (Array.isArray(j) ? j : null));
        GUILDS = (a || []).map(function (x) { return { id: String(x.id || x.guild_id || ""), name: String(x.name || x.guild_name || ""), icon: x.icon || x.guild_icon || "" }; }).filter(function (x) { return x.id; });
        if (GUILDS.length && !GID) GID = String(GUILDS[0].id);
        cb();
      }).catch(function () { GUILDS = []; cb(); });
  }
  function loadSettings(cb) {
    if (!GID) return cb && cb();
    fetch(api() + "/api/ai/settings?guild_id=" + encodeURIComponent(GID), { headers: { authorization: "Bearer " + tk() } })
      .then(function (r) { return r.json(); }).then(function (j) {
        ST = (j && j.settings) || {}; AT = Number(j && j.updated_at) || 0;
        if (ST && ST.chat_channels && !Array.isArray(ST.chat_channels)) ST.chat_channels = Object.keys(ST.chat_channels);
        if (ST && Array.isArray(ST.chat_channels)) ST.chat_channels = ST.chat_channels.map(function (x) { return String(x); });
        TIER = String((j && j.tier) || "free"); GATE = (j && j.gate) || (TIERS && TIERS[TIER]) || null;
        loadChannels();
        cb && cb();
      }).catch(function () { cb && cb(); });
  }

  function loadChannels() {
    if (!GID) return;
    CHANS = CHANS || [];
    fetch(api() + "/api/ai/channels?guild_id=" + encodeURIComponent(GID), { headers: { authorization: "Bearer " + tk() } })
      .then(function (r) { return r.json(); }).then(function (j) { CHANS = (j && j.channels) || []; if (document.getElementById(ROOT)) paint(); })
      .catch(function () {});
  }


  function wizState() {
    var s = ST || {};
    WZ = {
      step: 1,
      ch: Array.isArray(s.chat_channels) ? s.chat_channels.map(String) : [],
      name: s.persona_name || "",
      ava: s.persona_avatar || "",
      ban: s.persona_banner || "",
      embed: !!s.embed,
      req: !!s.embedRequestedBy
    };
  }

  function openWiz() {
    wizState();
    renderWiz();
    var el = document.getElementById("wz");
    if (el) el.className = "on";
  }
  function closeWiz() {
    var el = document.getElementById("wz");
    if (el) el.className = "";
  }

  function renderWiz() {
    if (!WZ) return;
    var g = GATE || {};
    var lim = g.channels || 1;
    var el = document.getElementById("wz");
    if (!el) {
      el = document.createElement("div");
      el.id = "wz";
      document.body.appendChild(el);
    }
    var steps = T("خطوة 1 من 3", "Step 1 of 3");
    var body = "";
    if (WZ.step === 1) {
      steps = T("خطوة 1 من 3 · القنوات", "Step 1 of 3 · Channels");
      var opts = (CHANS || []).filter(function (c) { return WZ.ch.indexOf(String(c.id)) < 0; }).map(function (c) { return '<option value="' + esc(c.id) + '">#' + esc(c.name) + "</option>"; }).join("");
      body = '<div class="ws">' + T("وين يرد المساعد؟ اختر القنوات اللي يشتغل فيها.", "Where does it answer? Pick the channels it works in.") + "</div>" +
        '<div class="chips">' + (WZ.ch.map(function (id) {
          var nm = "", gone = true;
          for (var i = 0; i < (CHANS || []).length; i++) { if (String(CHANS[i].id) === String(id)) { nm = CHANS[i].name; gone = false; } }
          return '<span class="cchip">' + (gone ? esc(T("قناة محذوفة", "deleted channel")) : "#" + esc(nm)) + '<b data-wzrm="' + esc(id) + '">×</b></span>';
        }).join("") || '<span class="ws">' + T("ما فيه قناة بعد", "No channel yet") + "</span>") + "</div>" +
        '<select id="wzPick"><option value="">' + T("اختر قناة", "Pick a channel") + "</option>" + opts + "</select>" +
        '<div class="lockline">' + WZ.ch.length + " " + T("من ", "of ") + lim + " " + T("قناة مسموحة في باقتك (", "channels on your plan (") + tierName(TIER) + ")</div>";
    } else if (WZ.step === 2) {
      steps = T("خطوة 2 من 3 · الشكل", "Step 2 of 3 · Shape");
      var lp = !g.persona, le = !g.embed;
      body = '<div class="ws">' + T("الشكل يبان مع كل رد. المقفول مكتوب عليه الباقة اللي تفتحه.", "The shape shows with every reply. Locked items name the plan that opens them.") + "</div>" +
        '<label>' + T("اسم المساعد", "Assistant name") + (lp ? '<span class="chip">' + tierName("plus") + "</span>" : "") + '</label><input id="wzName" value="' + esc(WZ.name) + '"' + (lp ? ' disabled class="lock"' : "") + ">" +
        '<label>' + T("الصورة", "Avatar") + '</label><input id="wzAva" value="' + esc(WZ.ava) + '" placeholder="https://"' + (lp ? ' disabled class="lock"' : "") + ">" +
        '<label>' + T("إرسال الرد داخل إطار", "Send the reply inside an embed") + (le ? '<span class="chip">' + tierName("plus") + "</span>" : "") + '</label><input id="wzEmb" type="checkbox"' + (WZ.embed ? " checked" : "") + (le ? ' disabled class="lock"' : "") + ">" +
        (lp || le ? '<div class="lockline">' + T("الشخصية والإطار يفتحون مع بلس.", "Persona and embed open with Plus.") + "</div>" : "");
    } else {
      steps = T("خطوة 3 من 3 · التشغيل", "Step 3 of 3 · Turn it on");
      var nm2 = WZ.ch.map(function (id) {
        var n = "", gone = true;
        for (var i = 0; i < (CHANS || []).length; i++) { if (String(CHANS[i].id) === String(id)) { n = CHANS[i].name; gone = false; } }
        return gone ? T("قناة محذوفة", "deleted channel") : "#" + n;
      }).join("، ");
      body = '<div class="ws">' + T("هذا اللي راح ينحفظ. تضغط الزر ويشتغل المساعد على طول.", "This is what gets saved. One press and the assistant is on.") + "</div>" +
        '<div class="lockline">' + T("الباقة: ", "Plan: ") + tierName(TIER) + " · " + T("النموذج: ", "Model: ") + esc(fixedModel()) + "</div>" +
        '<div class="lockline">' + T("القنوات: ", "Channels: ") + (nm2 || T("ما اخترت شي", "none picked")) + "</div>" +
        '<div class="lockline">' + T("الشكل: ", "Shape: ") + (WZ.embed ? T("داخل إطار", "embed") : T("رسالة عادية", "plain message")) + (WZ.name ? " · " + esc(WZ.name) : "") + "</div>" +
        '<div class="lockline">' + T("سقف العضو: ", "Member cap: ") + (g.cap || 10) + T(" رسالة يوميًا", " replies a day") + "</div>";
    }
    var nextLabel = WZ.step < 3 ? T("التالي", "Next") : T("شغّل المساعد", "Turn the assistant on");
    var canNext = WZ.step === 1 ? WZ.ch.length > 0 : true;
    var srvName = "";
    for (var gi = 0; gi < (GUILDS || []).length; gi++) { if (String(GUILDS[gi].id) === String(GID)) srvName = GUILDS[gi].name; }
    if (!srvName) srvName = String(GID);
    el.innerHTML = '<div class="box"><div class="wh">' + T("إعداد المساعد", "Assistant setup") + '</div><div class="st">' + steps + '</div>' +
      '<div class="srvline">' + T("السيرفر: ", "Server: ") + '<b>' + esc(srvName) + "</b></div>" + body +
      '<div class="nav"><button class="b1" id="wzClose">' + T("إلغاء", "Cancel") + '</button><button class="b2" id="wzNext"' + (canNext ? "" : " disabled") + ">" + nextLabel + "</button></div></div>";
    var pk = document.getElementById("wzPick");
    if (pk) pk.onchange = function () {
      var v = String(pk.value || "");
      if (!v) return;
      if (WZ.ch.length >= lim) { return; }
      WZ.ch.push(v); renderWiz();
    };
    Array.prototype.forEach.call(document.querySelectorAll("#wz [data-wzrm]"), function (b) {
      b.onclick = function () { var id = String(b.getAttribute("data-wzrm")); WZ.ch = WZ.ch.filter(function (x) { return x !== id; }); renderWiz(); };
    });
    var nmI = document.getElementById("wzName"); if (nmI) nmI.oninput = function () { WZ.name = nmI.value; };
    var avI = document.getElementById("wzAva"); if (avI) avI.oninput = function () { WZ.ava = avI.value; };
    var emI = document.getElementById("wzEmb"); if (emI) emI.onchange = function () { WZ.embed = !!emI.checked; };
    document.getElementById("wzClose").onclick = closeWiz;
    document.getElementById("wzNext").onclick = function () {
      if (WZ.step < 3) { WZ.step = WZ.step + 1; renderWiz(); return; }
      wizSave();
    };
  }

  function wizSave() {
    if (BUSY || !GID) return;
    BUSY = true;
    var g = GATE || {};
    var patch = { on: true, chat_channels: WZ.ch.slice(0, g.channels || 1) };
    if (g.persona) { patch.persona_name = WZ.name; patch.persona_avatar = WZ.ava; }
    if (g.embed) { patch.embed = !!WZ.embed; patch.embedRequestedBy = !!(WZ.embed && WZ.req); }
    fetch(api() + "/api/ai/save", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + tk() }, body: JSON.stringify({ guild_id: GID, patch: patch }) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        BUSY = false;
        if (res.s !== 200) { msg(T("ما انحفظ: ", "Not saved: ") + ((res.j && (res.j.field || res.j.error)) || res.s), "err"); return; }
        closeWiz();
        msg(T("المساعد شغّال على ", "The assistant is on in ") + WZ.ch.length + T(" قناة.", " channel(s)."), "ok");
        loadSettings(paint);
      })
      .catch(function () { BUSY = false; msg(T("ما وصلنا رد.", "No response."), "err"); });
  }

  function paint() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    v.innerHTML = html();
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-g]"), function (b) {
      b.onclick = function () { GID = String(b.getAttribute("data-g")); paint(); loadSettings(paint); };
    });
    var em = document.getElementById("a3Embed");
    if (em) em.onchange = function () {
      var r = document.getElementById("a3Req");
      if (r) { r.disabled = !em.checked || !(GATE && GATE.embed); if (!em.checked) r.checked = false; }
    };
    var add = document.getElementById("a3ChAdd");
    if (add) add.onclick = function () {
      var pk = document.getElementById("a3ChPick");
      var v = pk ? String(pk.value || "") : "";
      if (!v) return;
      var cur = ((ST && ST.chat_channels) || []).slice(0);
      var lim = (GATE && GATE.channels) || 1;
      if (cur.length >= lim) { msg(T("وصلت حد باقتك: ", "Plan limit: ") + lim + " " + T("قناة.", "channels."), "err"); return; }
      cur.push(v);
      ST = ST || {}; ST.chat_channels = cur;
      paint();
    };
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-rm]"), function (b) {
      b.onclick = function () {
        var id = String(b.getAttribute("data-rm"));
        ST.chat_channels = ((ST && ST.chat_channels) || []).filter(function (x) { return String(x) !== id; });
        paint();
      };
    });
    try { if (String(location.hash || "") === "#/ai/setup" && !WZ) openWiz(); } catch (e) {}
    var sv = document.getElementById("a3Save");
    if (sv) sv.onclick = doSave;
    var ts = document.getElementById("a3Test");
    if (ts) ts.onclick = doTest;
  }

  function val(id) { var e = document.getElementById(id); return e ? e.value : ""; }
  function chk(id) { var e = document.getElementById(id); return !!(e && e.checked); }

  function doSave() {
    if (BUSY || !GID) return;
    BUSY = true;
    msg(T("نحفظ…", "Saving…"), "wait");
    var patch = {};
    var sys = val("a3Sys");
    if (!(GATE && !GATE.system_prompt)) patch.system = sys;
    var capN = Number(val("a3Cap")) || 0;
    if (capN) patch.user_cap = capN;
    if (!(GATE && !GATE.persona)) { patch.persona_name = val("a3Name"); patch.persona_avatar = val("a3Ava"); patch.persona_banner = val("a3Ban"); }
    if (!(GATE && !GATE.embed)) { patch.embed = chk("a3Embed"); patch.embedRequestedBy = chk("a3Req"); }
    patch.chat_channels = ((ST && ST.chat_channels) || []).slice(0, (GATE && GATE.channels) || 1);
    var mdl = val("a3Model");
    if (mdl && !(GATE && GATE.model === "small")) patch.model = mdl;
    fetch(api() + "/api/ai/save", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + tk() }, body: JSON.stringify({ guild_id: GID, patch: patch }) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        BUSY = false;
        if (res.s !== 200) {
          var j = res.j || {};
          msg(T("ما انحفظ: ", "Not saved: ") + (j.field ? j.field + " · " + (j.need ? tierName(j.need) : j.limit) : (j.error || j.code || res.s)), "err");
          return;
        }
        AT = Number(res.j && res.j.updated_at) || 0;
        msg(T("انحفظ. آخر حفظ: ", "Saved. Last save: ") + new Date(AT).toLocaleString(), "ok");
        loadSettings(paint);
      })
      .catch(function () { BUSY = false; msg(T("ما وصلنا رد.", "No response."), "err"); });
  }

  function doTest() {
    if (BUSY || !GID) return;
    BUSY = true;
    var out = document.getElementById("a3Reply");
    if (out) { out.className = "reply"; out.textContent = ""; }
    msg(T("نسأل النموذج…", "Asking the model…"), "wait");
    fetch(api() + "/api/ai/chat", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + tk() }, body: JSON.stringify({ guild_id: GID, channel_id: "site-test", message: T("هلا، عرّفني بنفسك بجملة واحدة.", "Hi, introduce yourself in one sentence.") }) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        BUSY = false;
        var j = res.j || {};
        if (!j.reply) { msg(T("ما رد النموذج: ", "No reply: ") + (j.code || res.s), "err"); return; }
        msg(T("رد النموذج ", "Model ") + (j.model || ""), "ok");
        if (out) { out.className = "reply on"; out.textContent = String(j.reply); }
      })
      .catch(function () { BUSY = false; msg(T("ما وصلنا رد.", "No response."), "err"); });
  }


  function ensureMenu() {
    try {
      var drawer = document.querySelector(".drawer");
      if (!drawer || drawer.querySelector("[data-pbai-menu]")) return;
      var first = drawer.querySelector("a.nav-item");
      if (!first) return;
      var a = first.cloneNode(true);
      a.setAttribute("href", "#/ai/setup");
      a.setAttribute("data-pbai-menu", "1");
      a.className = "nav-item";
      Array.prototype.slice.call(a.childNodes).forEach(function (n) { if (n.nodeType === 3) a.removeChild(n); });
      Array.prototype.slice.call(a.children).forEach(function (c) { if (String(c.tagName).toLowerCase() !== "svg") c.remove(); });
      var sv = a.querySelector("svg");
      if (sv) sv.innerHTML = '<path d="M12 3l1.8 4.6L18.5 9.4l-4.7 1.8L12 16l-1.8-4.8L5.5 9.4l4.7-1.8z"></path><path d="M18 15l.9 2.3L21 18.2l-2.1.9L18 21l-.9-1.9L15 18.2l2.1-.9z"></path>';
      a.appendChild(document.createTextNode(T("إعداد المساعد", "Assistant setup")));
      a.addEventListener("click", function () { try { setTimeout(function () { assertRoute(); syncMenu(); }, 200); setTimeout(function () { assertRoute(); syncMenu(); }, 700); setTimeout(function () { assertRoute(); syncMenu(); }, 1500); } catch (e) {} });
      if (first.parentNode) first.parentNode.insertBefore(a, first.nextSibling);
    } catch (e) {}
  }
  function syncMenu() {
    try {
      var m = document.querySelector("[data-pbai-menu]");
      if (!m) { ensureMenu(); return; }
      var on = String(location.hash || "").indexOf("#/ai") === 0;
      m.className = "nav-item" + (on ? " active" : "");
    } catch (e) {}
  }

  function isAi(h) { return h.indexOf("#/ai") === 0 || h.indexOf("#/dashboard/ai") === 0; }
  function enter() {
    css();
    loadTiers(function () { loadModels(function () { loadGuilds(function () { loadSettings(paint); }); }); });
  }
  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      try { if (isAi(String(location.hash || "")) && !document.getElementById(ROOT)) { enter(); return; } } catch (e) {}
      return origRender.apply(this, arguments);
    };
  }
  function assertRoute() {
    try { if (isAi(String(location.hash || "")) && !document.getElementById(ROOT)) enter(); } catch (e) {}
  }
  window.addEventListener("hashchange", function () { try { [80, 350, 900, 1600].forEach(function (d) { setTimeout(function () { assertRoute(); syncMenu(); }, d); }); } catch (e) {} });
  try { [60, 250, 600, 1200, 2200].forEach(function (d) { setTimeout(function () { assertRoute(); syncMenu(); }, d); }); } catch (e) {}
  try { setInterval(function () { assertRoute(); syncMenu(); }, 500); } catch (e) {}
})();
