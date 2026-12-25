/* PromoBot patch38 — إدارة القيف أواي (giveaways)
   إدارة فقط: نعرض القيف أواي الشغّالة ونعطي زر إعادة سحب. الإنشاء يصير من ديسكورد بأمر /giveaway.
   ---------------------------------------------------------------------------------------------
   العقد: { giveaways: { action: "reroll", messageId } } داخل باتش feat_save.
   القائمة تُقرأ من الـmirror: settings.giveaways — نقبل { items:[...] } أو مصفوفة مباشرة.
   كل صف: { messageId, prize, endsAt, entries } والمفاتيح البديلة مقبولة (id/name/ends/participants).
*/
(function () {
  if (window.__pbGw38) return;
  window.__pbGw38 = 1;

  function EN() {
    try { if (typeof LANG !== "undefined" && LANG) return LANG === "en"; } catch (e) {}
    try { return document.documentElement.lang === "en"; } catch (e) { return false; }
  }
  function T(a, b) { return EN() ? b : a; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function gid() { try { return String(S.protGuild || ""); } catch (e) { return ""; } }
  function items() {
    try {
      var g = ((S.feat || {}).settings || {}).giveaways;
      if (!g) return [];
      if (Array.isArray(g)) return g;
      if (Array.isArray(g.items)) return g.items;
      if (Array.isArray(g.active)) return g.active;
      return [];
    } catch (e) { return []; }
  }
  function idOf(it) { return String(it.messageId || it.id || it.message_id || ""); }
  function prizeOf(it) { return String(it.prize || it.name || it.title || "—"); }
  function endsOf(it) {
    var v = Number(it.endsAt || it.ends || it.endAt || 0);
    if (!v) return "—";
    try { return new Date(v).toLocaleString(EN() ? "en-GB" : "ar-EG"); } catch (e) { return "—"; }
  }
  function entriesOf(it) { return Number(it.entries || it.participants || it.count || 0) || 0; }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12v9H4v-9"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/></svg>';

  function rowsHTML() {
    var list = items();
    if (!list.length) {
      return '<div style="font-size:12px;color:var(--muted)">' + T("ما فيه قيف أواي شغّال في هذا السيرفر.", "No active giveaways in this server.") + "</div>";
    }
    return list.slice(0, 20).map(function (it) {
      var id = idOf(it);
      return '<div class="kv" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
        '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
        "<b>" + esc(prizeOf(it)) + "</b>" +
        '<span style="color:var(--muted);font-size:11px"> · ' + esc(T("ينتهي", "ends")) + " " + esc(endsOf(it)) +
        " · " + esc(T("مشاركات", "entries")) + " " + esc(String(entriesOf(it))) + "</span></span>" +
        (id ? '<button class="btn btn-ghost sm" type="button" data-gw-reroll="' + esc(id) + '">' + T("إعادة سحب", "Reroll") + "</button>" : "") +
        "</div>";
    }).join("");
  }

  function sectionHTML() {
    return '' +
      '<section class="card pad" id="secGw" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("القيف أواي", "Giveaways") + "</b>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("هنا تدير القيف أواي الشغّال. إنشاء قيف أواي جديد يصير من ديسكورد بأمر /giveaway.",
        "Manage running giveaways here. Creating a new one happens in Discord with /giveaway.") + "</div>" +
      '<div style="margin-top:10px;display:flex;flex-direction:column;gap:6px">' + rowsHTML() + "</div>" +
      '<div id="gwState" style="font-size:11.5px;color:var(--muted);margin-top:10px"></div>' +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("gwState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function bind() {
    document.querySelectorAll("[data-gw-reroll]").forEach(function (b) {
      if (b.__pbBound) return;
      b.__pbBound = 1;
      b.addEventListener("click", function () {
        var g = gid();
        if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
        var id = b.getAttribute("data-gw-reroll");
        if (b.__pbBusy) { setState(T("الطلب السابق لسا شغال…", "The previous request is still running…")); return; }
        b.__pbBusy = 1;
        setState(T("جارٍ إعادة السحب…", "Rerolling…"));
        function fail(code) {
          b.__pbBusy = 0;
          setState((typeof window.pbErrMsg === "function") ? window.pbErrMsg(code) : T("ما قدرنا نرسل الطلب — جرّب مرة ثانية.", "Could not send the request — try again."), true);
        }
        api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: { giveaways: { action: "reroll", messageId: id } } }) }).then(function (r) {
          if (!r || !r.ok || (r.data && r.data.error)) { fail(r && r.data && r.data.error); return; }
          if (!(r.data && r.data.id && typeof waitJob === "function")) { b.__pbBusy = 0; setState(T("انرسل الطلب للبوت.", "The request reached the bot.")); return; }
          return Promise.resolve(waitJob(r.data.id, 25000)).then(function (job) {
            b.__pbBusy = 0;
            if (!job) { setState(T("البوت ما رد بالوقت المتوقع. جرّب مرة ثانية.", "The bot did not answer in time. Try again."), true); return; }
            if (job.status === "failed") { setState(T("البوت رفض إعادة السحب.", "The bot refused the reroll."), true); return; }
            var res = job.result || {};
            setState(res.winner ? (T("الفائز الجديد: ", "New winner: ") + esc(String(res.winner))) : T("تمت إعادة السحب. البوت ينشر الفائز في القناة.", "Rerolled. The bot posts the winner in the channel."));
          }).catch(function () { fail("network"); });
        }).catch(function () { fail("network"); });
      });
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secGw"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + sectionHTML() + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 70); }
        }
      } catch (e) {}
      return out;
    };
  }
  var origBind = window.bindFeat;
  if (typeof origBind === "function") {
    window.bindFeat = function () {
      var r = origBind.apply(this, arguments);
      try { bind(); } catch (e) {}
      return r;
    };
  }
})();
