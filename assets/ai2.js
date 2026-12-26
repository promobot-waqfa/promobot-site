/* PromoBot ai1 — صفحة المساعد: البرومبت، الشخصية، سقف العضو، مفتاحا الإطار، عدّاد الاستخدام، وزر تجربة حقيقي
   ---------------------------------------------------------------------------------------------
   الإعدادات تُحفظ كجسم كامل (read-modify-write) ويُعرض updated_at اللي يرجعه الـworker.
   زر التجربة ينادي /api/ai/chat نداءً واحدًا ويعرض اسم النموذج والرد فقط.
*/
(function () {
  if (window.__pbAi1) return;
  window.__pbAi1 = 1;

  var ROOT = "pbAiRoot";
  var GUILDS = null, GID = "", ST = null, AT = 0, USAGE = null, MODELS = null, BUSY = false;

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
      var S = window.S || {};
      var c = S.guildId || S.gid || S.current || S.guild;
      if (c && typeof c === "object") c = c.id;
      if (c) return String(c);
    } catch (e) {}
    try { var m = String(location.hash || "").match(/guild=(\d{5,25})/); if (m) return m[1]; } catch (e) {}
    return "";
  }

  function html() {
    var rows = (GUILDS || []).map(function (g) {
      var on = String(g.id) === String(GID) ? " on" : "";
      return '<button type="button" class="pbAig' + on + '" data-aig="' + esc(g.id) + '">' +
        (g.icon ? '<img src="' + esc(g.icon) + '" alt="">' : '<span class="pbAiph"></span>') +
        "<b>" + esc(g.name || "—") + "</b></button>";
    }).join("");
    var s = ST || {};
    var modelOpts = (MODELS || []).filter(function (m) { return m.kind === "chat"; }).map(function (m) {
      var sel = String(s.model || "") === String(m.id) ? " selected" : "";
      return '<option value="' + esc(m.id) + '"' + sel + ">" + esc(m.label) + (m.premium ? " · " + T("بريميوم", "premium") : "") + "</option>";
    }).join("");
    var used = USAGE && USAGE.calls != null ? String(USAGE.calls) : "—";
    var cap = Number(s.user_cap) || 0;
    return '' +
      '<div id="' + ROOT + '">' +
      '<div class="card hero"><div class="pbAiH">' + T("المساعد", "Assistant") + "</div>" +
      '<p class="pbAiSub">' + T("المحادثة هي المنتج: اختر السيرفر، اكتب شخصية المساعد، وجرّبه من هنا.", "The conversation is the product: pick the server, write the persona, and try it here.") + "</p></div>" +
      '<div class="card pad"><div class="pbAiL">' + T("السيرفر", "Server") + '</div><div class="pbAigs">' + (rows || '<div class="pbAiNone">' + T("ما عندك سيرفر أنت أدمن فيه.", "You are not an admin of any server.") + "</div>") + "</div></div>" +
      '<div class="card pad"><div class="pbAiL">' + T("التعليمات (system)", "Instructions (system)") + "</div>" +
      '<textarea id="pbAiSys" class="pbAiTa" rows="6" placeholder="' + T("اتركه فاضي لتعليمات PromoBot الافتراضية", "Leave empty to use the PromoBot default") + '">' + esc(s.system || "") + "</textarea>" +
      '<div class="pbAiHint">' + T("الفاضي = البرومبت الافتراضي المحفوظ في الـworker.", "Empty = the default prompt stored in the worker.") + "</div></div>" +
      '<div class="card pad"><div class="pbAiL">' + T("الشخصية", "Persona") + "</div>" +
      '<div class="pbAiRow"><label>' + T("الاسم", "Name") + '</label><input id="pbAiName" class="pbAiIn" value="' + esc(s.persona_name || "") + '"></div>' +
      '<div class="pbAiRow"><label>' + T("الصورة", "Avatar") + '</label><input id="pbAiAva" class="pbAiIn" value="' + esc(s.persona_avatar || "") + '" placeholder="https://"></div>' +
      '<div class="pbAiRow"><label>' + T("الغلاف", "Banner") + '</label><input id="pbAiBan" class="pbAiIn" value="' + esc(s.persona_banner || "") + '" placeholder="https://"></div>' +
      '<div class="pbAiRow"><label>' + T("سقف العضو اليومي", "Per-member daily cap") + '</label><input id="pbAiCap" class="pbAiIn" type="number" min="0" max="500" value="' + (cap || 0) + '"></div>' +
      '<div class="pbAiRow"><label>' + T("النموذج", "Model") + '</label><select id="pbAiModel" class="pbAiIn">' + modelOpts + "</select></div>" +
      "</div>" +
      '<div class="card pad"><div class="pbAiL">' + T("شكل الرد", "Reply shape") + "</div>" +
      '<label class="pbAiSw"><input type="checkbox" id="pbAiEmbed"' + (s.embed ? " checked" : "") + "><span>" + T("إرسال الرد داخل إطار (embed)", "Send the reply inside an embed") + "</span></label>" +
      '<label class="pbAiSw' + (s.embed ? "" : " off") + '" id="pbAiReqWrap"><input type="checkbox" id="pbAiReq"' + (s.embedRequestedBy ? " checked" : "") + (s.embed ? "" : " disabled") + "><span>" + T("اسم السائل في التذييل", "Name the asker in the footer") + "</span><em class=\"pbAiHint\">" + T("يفتح بعد ما تشغّل البطاقة", "Unlocks after the embed is on") + "</em></label>" +
      '<div class="pbAiHint">' + T("الافتراضي رسالة عادية. الخيار الثاني ما يشتغل إلا مع الإطار.", "Plain text is the default. The second switch only works with the embed.") + "</div></div>" +
      '<div class="card pad"><div class="pbAiL">' + T("استخدام اليوم", "Today's usage") + "</div>" +
      '<div class="pbAiMeter"><b>' + used + "</b> " + T("نداء", "calls") + (cap ? " · " + T("السقف", "cap") + " " + cap : "") + "</div>" +
      '<div class="pbAiHint">' + T("يُحدّث مع كل نداء، ويظهر سقف السيرفر في الأعلى.", "Updates with every call; the server cap sits at the top.") + "</div>" +
      '<div class="pbAiBtns"><button type="button" class="btn btn-primary" id="pbAiSave">' + T("حفظ", "Save") + '</button>' +
      '<button type="button" class="btn btn-ghost" id="pbAiTest">' + T("جرّب المساعد", "Test the assistant") + "</button></div>" +
      '<div class="pbAiMsg" id="pbAiMsg"></div>' +
      '<div class="pbAiReply" id="pbAiReply"></div>' +
      '<div class="pbAiHint" id="pbAiAt"></div>' +
      "</div></div>";
  }

  function css() {
    if (document.getElementById("pbAiCss")) return;
    var st = document.createElement("style");
    st.id = "pbAiCss";
    st.textContent =
      "#pbAiRoot .pbAiH{font-size:19px;font-weight:900;margin:0 0 6px}" +
      "#pbAiRoot .pbAiSub{margin:0;font-size:12px;color:var(--muted);line-height:1.95}" +
      "#pbAiRoot .pbAiL{font-size:11px;font-weight:800;color:var(--muted);margin:0 0 10px}" +
      "#pbAiRoot .pbAiHint{font-size:11px;color:var(--muted);margin-top:8px;line-height:1.9}" +
      "#pbAiRoot .pbAigs{display:flex;flex-direction:column;gap:8px;max-height:200px;overflow:auto}" +
      "#pbAiRoot .pbAig{display:flex;align-items:center;gap:10px;width:100%;text-align:start;padding:9px 11px;border-radius:14px;cursor:pointer;border:1px solid rgba(0,255,94,.14);background:rgba(255,255,255,.02);color:inherit;font:inherit}" +
      "#pbAiRoot .pbAig.on{border-color:rgba(0,255,94,.55);background:rgba(0,255,94,.10)}" +
      "#pbAiRoot .pbAig img{width:24px;height:24px;border-radius:8px;object-fit:cover}" +
      "#pbAiRoot .pbAiph{width:24px;height:24px;border-radius:8px;background:rgba(0,255,94,.16)}" +
      "#pbAiRoot .pbAig b{font-size:12.5px;font-weight:800}" +
      "#pbAiRoot .pbAiNone{font-size:12px;color:#ffb3b3;line-height:1.9}" +
      "#pbAiRoot .pbAiTa,#pbAiRoot .pbAiIn{width:100%;background:rgba(0,0,0,.28);border:1px solid rgba(0,255,94,.18);color:inherit;border-radius:12px;padding:10px 12px;font:inherit;font-size:12.5px}" +
      "#pbAiRoot .pbAiTa{min-height:120px;resize:vertical;line-height:1.9}" +
      "#pbAiRoot .pbAiRow{display:flex;align-items:center;gap:10px;margin-top:10px}" +
      "#pbAiRoot .pbAiRow label{flex:0 0 130px;font-size:12px;color:var(--muted)}" +
      "#pbAiRoot .pbAiSw{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12.5px;cursor:pointer}" +
      "#pbAiRoot .pbAiSw.off{opacity:.4;cursor:not-allowed;filter:grayscale(1)}" +
      "#pbAiRoot .pbAiSw.off span{color:#6f6f6f}" +
      "#pbAiRoot .pbAiHint{display:none;font-style:normal;font-size:11px;color:#8a8a8a;background:rgba(255,255,255,.06);border-radius:6px;padding:2px 6px}" +
      "#pbAiRoot .pbAiSw.off .pbAiHint{display:inline-block}" +
      "#pbAiRoot .pbAiMeter{font-size:13px}" +
      "#pbAiRoot .pbAiMeter b{font-size:22px;font-weight:900;color:var(--neon,#00ff5e)}" +
      "#pbAiRoot .pbAiBtns{display:flex;gap:10px;margin-top:16px}" +
      "#pbAiRoot .pbAiBtns .btn{flex:1}" +
      "#pbAiRoot .pbAiMsg{margin-top:12px;font-size:12px;line-height:1.9;display:none}" +
      "#pbAiRoot .pbAiMsg.on{display:block}" +
      "#pbAiRoot .pbAiReply{margin-top:12px;font-size:13px;line-height:1.95;display:none;white-space:pre-wrap;border-inline-start:2px solid rgba(0,255,94,.5);padding-inline-start:10px}" +
      "#pbAiRoot .pbAiReply.on{display:block}";
    (document.head || document.documentElement).appendChild(st);
  }

  function msg(t, kind) {
    var m = document.getElementById("pbAiMsg");
    if (!m) return;
    m.className = "pbAiMsg on";
    m.style.color = kind === "err" ? "#ffb3b3" : (kind === "ok" ? "#bfffd6" : "var(--muted)");
    m.textContent = t;
  }
  function atLine(v) {
    var el = document.getElementById("pbAiAt");
    if (!el) return;
    el.textContent = v ? T("آخر حفظ: ", "Last save: ") + new Date(Number(v) * 1000).toLocaleString() : "";
  }

  function loadGuilds(cb) {
    var t = tk();
    if (!t) { GUILDS = []; cb(); return; }
    fetch(api() + "/api/guilds", { headers: { authorization: "Bearer " + t } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var list = (d && (d.guilds || d.list)) || [];
        GUILDS = list.filter(function (g) { return g && (g.admin || g.manage); });
        var want = curGid();
        GID = "";
        for (var i = 0; i < GUILDS.length; i++) { if (want && String(GUILDS[i].id) === String(want)) { GID = String(GUILDS[i].id); break; } }
        if (!GID && GUILDS.length) GID = String(GUILDS[0].id);
        cb();
      })
      .catch(function () { GUILDS = []; cb(); });
  }

  function loadSettings() {
    var t = tk();
    if (!t || !GID) return;
    fetch(api() + "/api/ai/settings?guild_id=" + encodeURIComponent(GID), { headers: { authorization: "Bearer " + t } })
      .then(function (r) { return r.json(); })
      .then(function (d) { ST = (d && d.settings) || {}; AT = (d && d.updated_at) || 0; USAGE = (d && d.usage) || null; paint(); })
      .catch(function () {});
  }
  function loadModels() {
    fetch(api() + "/api/ai/models").then(function (r) { return r.json(); }).then(function (d) { MODELS = (d && d.models) || []; }).catch(function () {});
  }

  function paint() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    v.innerHTML = html();
    atLine(AT);
    var emb = document.getElementById("pbAiEmbed");
    var req = document.getElementById("pbAiReq");
    var wrap = document.getElementById("pbAiReqWrap");
    if (emb) emb.onchange = function () {
      var on = !!emb.checked;
      if (req) { req.disabled = !on; if (!on) req.checked = false; }
      if (wrap) wrap.className = "pbAiSw" + (on ? "" : " off");
    };
    var save = document.getElementById("pbAiSave");
    if (save) save.onclick = doSave;
    var test = document.getElementById("pbAiTest");
    if (test) test.onclick = doTest;
  }

  function doSave() {
    if (BUSY || !GID) return;
    BUSY = true;
    var t = tk();
    var patch = {
      system: (document.getElementById("pbAiSys") || {}).value || "",
      persona_name: (document.getElementById("pbAiName") || {}).value || "",
      persona_avatar: (document.getElementById("pbAiAva") || {}).value || "",
      persona_banner: (document.getElementById("pbAiBan") || {}).value || "",
      user_cap: Number((document.getElementById("pbAiCap") || {}).value) || 0,
      model: (document.getElementById("pbAiModel") || {}).value || "",
      embed: !!(document.getElementById("pbAiEmbed") || {}).checked,
      embedRequestedBy: !!(document.getElementById("pbAiReq") || {}).checked,
    };
    msg(T("جاري الحفظ…", "Saving…"), "wait");
    fetch(api() + "/api/ai/save", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + t }, body: JSON.stringify({ guild_id: GID, patch: patch }) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        BUSY = false;
        if (res.s === 401) { msg(T("جلستك انتهت. سجّل دخولك من جديد.", "Your session expired. Sign in again."), "err"); return; }
        if (res.s === 403) { msg(T("ما تقدر تحفظ لهذا السيرفر — لازم تكون أدمن.", "You cannot save for this server — you must be an admin."), "err"); return; }
        if (!res.j || !res.j.ok) { msg(T("ما انحفظ. جرّب مرة ثانية.", "It did not save. Try again."), "err"); return; }
        AT = res.j.updated_at;
        msg(T("انحفظ.", "Saved."), "ok");
        atLine(AT);
      })
      .catch(function () { BUSY = false; msg(T("ما وصلنا رد. تأكد من اتصالك.", "No response. Check your connection."), "err"); });
  }

  function doTest() {
    if (BUSY || !GID) return;
    BUSY = true;
    var t = tk();
    var out = document.getElementById("pbAiReply");
    if (out) { out.className = "pbAiReply"; out.textContent = ""; }
    msg(T("نسأل النموذج…", "Asking the model…"), "wait");
    fetch(api() + "/api/ai/chat", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + t },
      body: JSON.stringify({ guild_id: GID, channel_id: "site-test", discord_id: "site", messages: [{ role: "user", content: T("هلا، عرّفني بنفسك بجملة واحدة.", "Hi, introduce yourself in one sentence.") }] }),
    })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        BUSY = false;
        var j = res.j || {};
        if (res.s === 429) {
          var code = j.code === "cooldown" ? T("انتظر شوي قبل النداء التالي.", "Wait a moment before the next call.") : T("وصلت سقف الاستخدام اليومي.", "You hit the daily usage cap.");
          msg(code, "err"); return;
        }
        if (res.s === 403 && j.code === "premium_only") { msg(T("هذا النموذج للمشتركين.", "That model is for subscribers."), "err"); return; }
        if (!j.reply) { msg(T("ما رد النموذج. جرّب بعد شوي.", "The model did not answer. Try shortly."), "err"); return; }
        msg(T("رد النموذج " + (j.model || ""), "Model " + (j.model || "")), "ok");
        if (out) { out.className = "pbAiReply on"; out.textContent = String(j.reply); }
        USAGE = { calls: (USAGE && USAGE.calls ? USAGE.calls + 1 : 1) };
        var meter = document.querySelector("#pbAiRoot .pbAiMeter b");
        if (meter) meter.textContent = String(USAGE.calls);
      })
      .catch(function () { BUSY = false; msg(T("ما وصلنا رد.", "No response."), "err"); });
  }

  function isAi(h) { return h.indexOf("#/ai") === 0 || h.indexOf("#/dashboard/ai") === 0; }

  function enter() {
    css();
    loadModels();
    loadGuilds(function () {
      paint();
      loadSettings();
    });
  }

  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      try {
        var h = String(location.hash || "");
        if (isAi(h)) {
          if (!document.getElementById(ROOT)) { enter(); return; }
        }
      } catch (e) {}
      return origRender.apply(this, arguments);
    };
  }

  function assertRoute() {
    try {
      var h = String(location.hash || "");
      var v = document.getElementById("view");
      if (!v) return;
      if (isAi(h) && !document.getElementById(ROOT)) enter();
    } catch (e) {}
  }

  document.addEventListener("click", function (ev) {
    try {
      var b = ev.target && ev.target.closest ? ev.target.closest("[data-aig]") : null;
      if (!b) return;
      GID = String(b.getAttribute("data-aig"));
      paint();
      loadSettings();
    } catch (e) {}
  });
  window.addEventListener("hashchange", function () {
    try { [80, 350, 900].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {}
  });
  try { [60, 250, 600, 1200, 2200].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {}
})();
