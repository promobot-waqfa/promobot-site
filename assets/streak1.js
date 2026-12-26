/* PromoBot streak1 — «الستريك» كصفحة حقيقية على مسار #/streak.
   تُرسم من راوتر الموقع نفسه (window.__pbStreakRender) وكل قسم فيها يُحفظ على حدة.
   التصميم على نفس لغة صفحة الباقات: هيرو + شريط + كروت. */
(function () {
  if (window.__pbStreak1) return;
  window.__pbStreak1 = 1;

  var ROOT = "pbStreakRoot";
  var GID = "", ST = null, UP = 0, OV = null, REM = null, CHANS = null, BUSY = false, LOADING = false;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function tk() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  // الأرقام في النص عربية-هندية مثل صفحة الباقات، وفي الحقول تبقى لاتينية
  function ar(n) { return String(n == null ? "" : n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }

  // الاسم من الـ worker؛ وإذا ما وصل، «عضو» + آخر أربعة أرقام بدل الرقم الكامل
  function who(x) {
    var n = x && x.name ? String(x.name) : "";
    if (n) return n;
    var id = String((x && x.discord_id) || "");
    return T("عضو ", "member ") + (id.length > 4 ? id.slice(-4) : id);
  }

  function j(p, o) {
    o = o || {};
    o.headers = o.headers || {};
    o.headers.authorization = "Bearer " + tk();
    return fetch(api() + p, o).then(function (r) { return r.json().catch(function () { return {}; }); });
  }
  function curGid() {
    try { var st = localStorage.getItem("promobot_guild"); if (st && /^\d{5,25}$/.test(String(st))) return String(st); } catch (e) {}
    try { var S = window.S || {}; var c = S.protGuild || S.guildId || S.gid || S.current; if (c && typeof c === "object") c = c.id; if (c && /^\d{5,25}$/.test(String(c))) return String(c); } catch (e) {}
    return "";
  }

  function css() {
    if (document.getElementById("pbStreakCss")) return;
    var st = document.createElement("style");
    st.id = "pbStreakCss";
    st.textContent =
      "#" + ROOT + "{direction:inherit}" +
      "#" + ROOT + " .pbsHero{background:linear-gradient(180deg,rgba(24,32,26,.96),rgba(12,18,14,.96));border:1px solid rgba(60,220,120,.18);border-radius:20px;padding:18px 20px;margin-bottom:14px}" +
      "#" + ROOT + " .pbsKicker{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:800;color:#7ff0a8;background:rgba(34,224,106,.12);border:1px solid rgba(34,224,106,.25);border-radius:999px;padding:4px 11px}" +
      "#" + ROOT + " .pbsTitle{font-size:19px;font-weight:900;color:#eaf7ee;margin:10px 0 6px}" +
      "#" + ROOT + " .pbsLead{font-size:12.5px;color:#8fa898;line-height:1.9;margin:0}" +
      "#" + ROOT + " .pbsCard{background:linear-gradient(180deg,rgba(24,32,26,.96),rgba(14,20,16,.96));border:1px solid rgba(60,220,120,.18);border-radius:18px;padding:16px 18px;margin-bottom:14px}" +
      "#" + ROOT + " .pbsH{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;color:#dff3e6;margin-bottom:6px}" +
      "#" + ROOT + " .pbsN{width:22px;height:22px;border-radius:50%;background:rgba(34,224,106,.16);color:#7ff0a8;font-size:11.5px;display:inline-flex;align-items:center;justify-content:center}" +
      "#" + ROOT + " .pbsSub{font-size:12px;color:#8fa898;line-height:1.8;margin-bottom:10px}" +
      "#" + ROOT + " label{display:block;font-size:12px;color:#a9c3b3;margin:10px 0 4px}" +
      "#" + ROOT + " input[type=text],#" + ROOT + " input[type=number],#" + ROOT + " select{width:100%;background:rgba(9,14,11,.9);border:1px solid rgba(60,220,120,.22);color:#eaf7ee;border-radius:10px;padding:9px 11px;font:inherit;font-size:13px}" +
      "#" + ROOT + " .pbsChips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}" +
      "#" + ROOT + " .pbsChip{background:rgba(34,224,106,.14);color:#bff7d2;border-radius:999px;padding:4px 10px;font-size:12px}" +
      "#" + ROOT + " .pbsChip b{cursor:pointer;margin-inline-start:6px;color:#8fe0ac}" +
      "#" + ROOT + " .pbsRow{display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap}" +
      "#" + ROOT + " .pbsB1{background:rgba(34,224,106,.14);color:#bff7d2;border:1px solid rgba(34,224,106,.35);border-radius:10px;padding:8px 16px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}" +
      "#" + ROOT + " .pbsB2{background:#22e06a;color:#04140a;border:0;border-radius:10px;padding:9px 18px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}" +
      "#" + ROOT + " .pbsB2:disabled,#" + ROOT + " .pbsB1:disabled{opacity:.5;cursor:not-allowed}" +
      "#" + ROOT + " .pbsMsg{font-size:12px;margin-top:8px}" +
      "#" + ROOT + " .pbsMsg.ok{color:#7ff0a8}#" + ROOT + " .pbsMsg.err{color:#ff9b9b}" +
      "#" + ROOT + " .pbsUp{font-size:11px;color:#7f9788;margin-top:6px}" +
      "#" + ROOT + " .pbsChart{display:flex;direction:ltr;align-items:flex-end;gap:3px;height:96px;margin-top:10px}" +
      "#" + ROOT + " .pbsBar{flex:1;background:linear-gradient(180deg,#2ee06a,#12833f);border-radius:3px 3px 0 0;min-height:3px;opacity:.9}" +
      "#" + ROOT + " .pbsBar.zero{background:rgba(60,220,120,.16)}" +
      "#" + ROOT + " .pbsLegend{display:flex;direction:ltr;justify-content:space-between;font-size:10.5px;color:#7f9788;margin-top:6px}" +
      "#" + ROOT + " .pbsList{display:flex;flex-direction:column;gap:6px;margin-top:8px}" +
      "#" + ROOT + " .pbsItem{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:#cfe8d8;background:rgba(9,14,11,.55);border:1px solid rgba(60,220,120,.14);border-radius:10px;padding:7px 10px}" +
      "#" + ROOT + " .pbsNum{font-weight:800;color:#7ff0a8}" +
      "#" + ROOT + " .pbsMs{display:flex;gap:6px;align-items:center;margin-top:8px}" +
      "#" + ROOT + " .pbsMs input{flex:1}" +
      "#" + ROOT + " .pbsEmpty{font-size:12px;color:#8fa898;margin-top:8px}";
    document.head.appendChild(st);
  }

  function load() {
    if (!GID || LOADING) return;
    LOADING = true;
    var left = 3;
    function done() { left -= 1; if (left <= 0) { LOADING = false; paint(); } }
    j("/api/streak/settings?guild_id=" + encodeURIComponent(GID)).then(function (x) {
      ST = (x && x.settings) || {};
      UP = Number((x && x.updated_at) || 0);
      if (ST.channels && !Array.isArray(ST.channels)) ST.channels = Object.keys(ST.channels);
      if (Array.isArray(ST.channels)) ST.channels = ST.channels.map(String);
      if (!Array.isArray(ST.reminders)) ST.reminders = ["", "", ""];
      if (!Array.isArray(ST.milestones)) ST.milestones = [];
      done();
    }).catch(function () { done(); });
    j("/api/streak/overview?guild_id=" + encodeURIComponent(GID) + "&days=30").then(function (x) { OV = x || null; done(); }).catch(function () { done(); });
    j("/api/streak/remaining?guild_id=" + encodeURIComponent(GID)).then(function (x) { REM = x || null; done(); }).catch(function () { done(); });
    j("/api/ai/channels?guild_id=" + encodeURIComponent(GID)).then(function (x) { CHANS = (x && x.channels) || []; }).catch(function () { CHANS = CHANS || []; });
  }

  function chLabel(id) {
    for (var i = 0; i < (CHANS || []).length; i++) { if (String(CHANS[i].id) === String(id)) return "#" + (CHANS[i].name || id); }
    return "#" + id;
  }

  function html() {
    var s = ST || {};
    var on = s.on === true;
    var mode = String(s.mode || "activity");
    var chans = Array.isArray(s.channels) ? s.channels : [];
    var rem = Array.isArray(s.reminders) ? s.reminders : ["", "", ""];
    var ms = Array.isArray(s.milestones) ? s.milestones : [];
    var h = "";
    h += '<div id="' + ROOT + '">';
    h += '<div class="pbsHero"><div class="pbsKicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px"><path d="M12 3c1.8 3.4 1 5.6-1 7.4C9 12.2 8 14 8 15.8 8 18.7 10 21 12 21s4-2.2 4-5.2c0-4-3-6.6-4-12.8z"></path></svg><span>' + T("الستريك اليومي", "Daily streak") + "</span></div>";
    h += '<h2 class="pbsTitle">' + T("الستريك", "Streak") + "</h2>";
    h += '<p class="pbsLead">' + T("كل عضو يسجّل يومه مرة وحدة. الدرع يحمي سلسلته إذا غاب يومًا، والسعر بالدايموند.", "Each member records one day. A shield protects the streak if they miss a day, priced in diamonds.") + "</p></div>";

    if (!GID) { h += '<div class="pbsCard"><div class="pbsEmpty">' + T("اختر سيرفرًا من أعلى الصفحة أولًا.", "Pick a server at the top first.") + "</div></div>" + "</div>"; return h; }

    // 1 — تشغيل الستريك والوضع
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">1</span>' + T("التشغيل", "Enable") + "</div>";
    h += '<div class="pbsSub">' + T("لما يكون مطفي، ما ينحسب لأحد يوم.", "When off, no day is counted for anyone.") + "</div>";
    h += '<label>' + T("الحالة", "State") + '</label><select id="pbsOn"><option value="1"' + (on ? " selected" : "") + ">" + T("مشغّل", "On") + '</option><option value="0"' + (on ? "" : " selected") + ">" + T("مطفي", "Off") + "</option></select>";
    h += '<label>' + T("شرط احتساب اليوم", "What counts as a day") + '</label><select id="pbsMode">' +
      '<option value="activity"' + (mode === "activity" ? " selected" : "") + ">" + T("أي رسالة", "Any message") + "</option>" +
      '<option value="media"' + (mode === "media" ? " selected" : "") + ">" + T("رسالة فيها مرفق", "A message with an attachment") + "</option>" +
      '<option value="either"' + (mode === "either" ? " selected" : "") + ">" + T("أي من الاثنين", "Either of the two") + "</option></select>";
    {
      h += '<label>' + T("القنوات (فاضية = كل القنوات)", "Channels (empty = every channel)") + '</label><div class="pbsChips">';
      if (!chans.length) h += '<span class="pbsEmpty">' + T("ما فيه قنوات مضافة.", "No channels added.") + "</span>";
      for (var i = 0; i < chans.length; i++) h += '<span class="pbsChip">' + esc(chLabel(chans[i])) + '<b data-pbsdel="' + esc(chans[i]) + '">×</b></span>';
      h += "</div>";
      h += '<div class="pbsRow"><select id="pbsPick"><option value="">' + T("أضف قناة…", "Add a channel…") + "</option>";
      for (var c = 0; c < (CHANS || []).length; c++) {
        var cid = String(CHANS[c].id || "");
        if (!cid || chans.indexOf(cid) >= 0) continue;
        h += '<option value="' + esc(cid) + '">' + esc("#" + (CHANS[c].name || cid)) + "</option>";
      }
      h += "</select></div>";
    }
    h += '<label>' + T("التذكيرات (وقت محلي، اختياري)", "Reminders (local time, optional)") + "</label>";
    for (var r = 0; r < 3; r++) h += '<div class="pbsMs"><input type="text" id="pbsRem' + r + '" placeholder="—" value="' + esc(rem[r] || "") + '"></div>';
    h += '<div class="pbsRow"><button class="pbsB2" id="pbsSaveMain">' + T("حفظ", "Save") + '</button></div><div class="pbsMsg" id="pbsMsgMain"></div>';
    if (UP) h += '<div class="pbsUp">' + T("آخر حفظ: ", "Last saved: ") + esc(new Date(UP * 1000).toLocaleString()) + "</div>";
    h += "</div>";

    // 2 — الدرع
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">2</span>' + T("الدرع", "Shield") + "</div>";
    h += '<div class="pbsSub">' + T("سعر الدرع بالدايموند. الدرع يستهلك نفسه تلقائيًا إذا غاب العضو يومًا واحدًا.", "Shield price in diamonds. A shield is spent automatically if a member misses one day.") + "</div>";
    h += '<label>' + T("السعر", "Price") + '</label><input type="number" id="pbsPrice" min="0" max="100000" value="' + esc(Number(s.shield_price) || 0) + '">';
    h += '<div class="pbsRow"><button class="pbsB2" id="pbsSaveShield">' + T("حفظ السعر", "Save price") + '</button></div><div class="pbsMsg" id="pbsMsgShield"></div></div>';

    // 3 — المحطات
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">3</span>' + T("المحطات", "Milestones") + "</div>";
    h += '<div class="pbsSub">' + T("كل محطة: عدد أيام + رقم الرتبة اللي تنعطى عندها.", "Each milestone: number of days + the role id granted at it.") + "</div>";
    if (!ms.length) h += '<div class="pbsEmpty">' + T("ما فيه محطات.", "No milestones.") + "</div>";
    for (var m = 0; m < ms.length; m++) {
      h += '<div class="pbsMs"><input type="number" min="1" max="3650" id="pbsMsDays' + m + '" value="' + esc(Number(ms[m].days) || 0) + '" placeholder="7"><input type="text" id="pbsMsRole' + m + '" value="' + esc(ms[m].role || "") + '" placeholder="' + T("رقم الرتبة", "role id") + '"><button class="pbsB1" data-pbsmsdel="' + m + '">×</button></div>';
    }
    h += '<div class="pbsRow"><button class="pbsB1" id="pbsMsAdd">' + T("أضف محطة", "Add milestone") + '</button><button class="pbsB2" id="pbsSaveMs">' + T("حفظ المحطات", "Save milestones") + '</button></div><div class="pbsMsg" id="pbsMsgMs"></div></div>';

    // 4 — آخر ٣٠ يوم
    var chart = (OV && OV.chart) || [];
    var max = 1;
    for (var k = 0; k < chart.length; k++) { if (Number(chart[k].count) > max) max = Number(chart[k].count); }
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">4</span>' + T("آخر ٣٠ يوم", "Last 30 days") + "</div>";
    h += '<div class="pbsSub">' + T("عدد الأعضاء اللي سجّلوا كل يوم.", "Members who recorded each day.") + "</div>";
    if (!chart.length) h += '<div class="pbsEmpty">' + T("ما فيه بيانات بعد.", "No data yet.") + "</div>";
    else {
      h += '<div class="pbsChart">';
      for (var b = 0; b < chart.length; b++) {
        var n = Number(chart[b].count) || 0;
        var hh = Math.round((n / max) * 88) + 4;
        h += '<div class="pbsBar' + (n ? "" : " zero") + '" style="height:' + hh + 'px" title="' + esc(ar(n) + " عضوًا") + '"></div>';
      }
      h += "</div>";
      h += '<div class="pbsLegend"><span>' + T("قبل ٣٠ يوم", "30 days ago") + "</span><span>" + T("اليوم", "Today") + "</span></div>";
    }
    h += "</div>";

    // 5 — لوحة المتصدرين + من ما سجّل اليوم
    var board = (OV && OV.leaderboard) || [];
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">5</span>' + T("المتصدرون", "Leaderboard") + "</div>";
    if (!board.length) h += '<div class="pbsEmpty">' + T("ما فيه أحد بعد.", "Nobody yet.") + "</div>";
    else {
      h += '<div class="pbsList">';
      for (var p = 0; p < board.length && p < 10; p++) {
        h += '<div class="pbsItem"><span>' + esc(who(board[p])) + "</span><span>" + T("الحالي ", "now ") + '<b class="pbsNum">' + ar(board[p].current) + "</b> · " + T("الأطول ", "best ") + ar(board[p].longest) + " · " + T("دروع ", "shields ") + ar(board[p].shields) + "</span></div>";
      }
      h += "</div>";
    }
    var left = (REM && REM.remaining) || [];
    h += '<div class="pbsSub" style="margin-top:14px">' + T("ما سجّلوا اليوم", "Not recorded today") + "</div>";
    if (!left.length) h += '<div class="pbsEmpty">' + T("الكل سجّل اليوم.", "Everyone recorded today.") + "</div>";
    else {
      h += '<div class="pbsList">';
      for (var q = 0; q < left.length && q < 10; q++) h += '<div class="pbsItem"><span>' + esc(who(left[q])) + '</span><span class="pbsNum">' + ar(left[q].current) + "</span></div>";
      if (left.length > 10) h += '<div class="pbsEmpty">' + T("وغيرهم ", "and ") + ar(left.length - 10) + T(" عضوًا", " more") + "</div>";
      h += "</div>";
    }
    h += '<div class="pbsRow"><button class="pbsB1" id="pbsReload">' + T("تحديث", "Refresh") + "</button></div></div>";

    h += "</div>";
    return h;
  }

  function msg(id, text, cls) {
    var el = document.getElementById(id);
    if (!el) return;
    el.className = "pbsMsg" + (cls ? " " + cls : "");
    el.textContent = text || "";
  }

  function save(patch, msgId, btn) {
    if (BUSY) return;
    BUSY = true;
    if (btn) btn.disabled = true;
    msg(msgId, T("جارٍ الحفظ…", "Saving…"), "");
    j("/api/streak/save", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ guild_id: GID, patch: patch }) })
      .then(function (x) {
        BUSY = false;
        if (btn) btn.disabled = false;
        if (x && x.error) { msg(msgId, T("ما انحفظ: ", "Not saved: ") + String(x.message || x.error), "err"); return; }
        if (x && x.updated_at) UP = Number(x.updated_at) || UP;
        msg(msgId, T("انحفظ.", "Saved."), "ok");
        load();
      })
      .catch(function () { BUSY = false; if (btn) btn.disabled = false; msg(msgId, T("ما وصل للسيرفر.", "Did not reach the server."), "err"); });
  }

  function bind() {
    var on = document.getElementById("pbsOn");
    var mode = document.getElementById("pbsMode");
    var pick = document.getElementById("pbsPick");
    var add = document.getElementById("pbsMsAdd");
    var saveMain = document.getElementById("pbsSaveMain");
    var saveShield = document.getElementById("pbsSaveShield");
    var saveMs = document.getElementById("pbsSaveMs");
    var reload = document.getElementById("pbsReload");

    if (mode) mode.onchange = function () { if (ST) ST.mode = mode.value; paint(); };
    if (pick) pick.onchange = function () {
      var v = String(pick.value || "");
      if (!v || !ST) return;
      var list = Array.isArray(ST.channels) ? ST.channels.slice() : [];
      if (list.indexOf(v) < 0) list.push(v);
      ST.channels = list;
      paint();
    };
    if (add) add.onclick = function () {
      if (!ST) return;
      var list = Array.isArray(ST.milestones) ? ST.milestones.slice() : [];
      list.push({ days: 0, role: "" });
      ST.milestones = list;
      paint();
    };
    if (reload) reload.onclick = function () { load(); };
    if (saveMain) saveMain.onclick = function () {
      if (!ST) return;
      var rem = [];
      for (var r = 0; r < 3; r++) { var el = document.getElementById("pbsRem" + r); rem.push(el ? String(el.value || "").trim() : ""); }
      save({ on: on && on.value === "1", mode: mode ? mode.value : "activity", channels: Array.isArray(ST.channels) ? ST.channels : [], reminders: rem }, "pbsMsgMain", saveMain);
    };
    if (saveShield) saveShield.onclick = function () {
      var p = document.getElementById("pbsPrice");
      save({ shield_price: Math.max(0, Math.min(100000, Math.trunc(Number(p && p.value) || 0))) }, "pbsMsgShield", saveShield);
    };
    if (saveMs) saveMs.onclick = function () {
      if (!ST) return;
      var out = [];
      var src = Array.isArray(ST.milestones) ? ST.milestones : [];
      for (var i = 0; i < src.length; i++) {
        var d = document.getElementById("pbsMsDays" + i);
        var ro = document.getElementById("pbsMsRole" + i);
        out.push({ days: Math.max(0, Math.trunc(Number(d && d.value) || 0)), role: String((ro && ro.value) || "").replace(/\D/g, "").slice(0, 25) });
      }
      save({ milestones: out }, "pbsMsgMs", saveMs);
    };
    Array.prototype.forEach.call(document.querySelectorAll("[data-pbsdel]"), function (b) {
      b.onclick = function () {
        var id = String(b.getAttribute("data-pbsdel") || "");
        if (!ST || !Array.isArray(ST.channels)) return;
        ST.channels = ST.channels.filter(function (x) { return String(x) !== id; });
        paint();
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pbsmsdel]"), function (b) {
      b.onclick = function () {
        var i = Number(b.getAttribute("data-pbsmsdel"));
        if (!ST || !Array.isArray(ST.milestones)) return;
        ST.milestones = ST.milestones.filter(function (x, k) { return k !== i; });
        paint();
      };
    });
  }

  function paint() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    try {
      v.innerHTML = html();
      bind();
    } catch (e) {
      v.innerHTML = '<div class="card pad" style="text-align:center;padding:30px"><p style="color:#ff9b9b;font-size:12px">خطأ في العرض: ' + esc(String((e && e.message) || e)) + "</p></div>";
    }
  }

  function ensureMenu() {
    try {
      if (document.querySelector("[data-pbstreak-menu]")) return;
      var first = document.querySelector(".drawer a.nav-item") || document.querySelector("a.nav-item");
      if (!first) return;
      var a = first.cloneNode(false);
      a.setAttribute("href", "#/streak");
      a.setAttribute("data-pbstreak-menu", "1");
      a.className = first.className.replace(/\bactive\b/g, "").trim();
      a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:18px;height:18px"><path d="M12 3c1.8 3.4 1 5.6-1 7.4C9 12.2 8 14 8 15.8 8 18.7 10 21 12 21s4-2.2 4-5.2c0-4-3-6.6-4-12.8z"></path></svg><span>' + T("الستريك", "Streak") + "</span>";
      if (first.parentNode) first.parentNode.insertBefore(a, first.nextSibling);
    } catch (e) {}
  }

  window.__pbStreakRender = function () {
    css();
    ensureMenu();
    var g = curGid();
    if (g !== GID) { GID = g; ST = null; OV = null; REM = null; UP = 0; }
    if (!GID) { paint(); return; }
    paint();
    load();
  };

  try { [80, 400, 1200, 2500].forEach(function (d) { setTimeout(ensureMenu, d); }); } catch (e) {}
})();
