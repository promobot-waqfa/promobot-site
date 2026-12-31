/* ---- guestnav2.js ---- */
/* PromoBot — قائمة الزائر غير المسجّل: إخفاء «الأوامر» و«الدليل» (ما يفتحان للزائر) وإضافة «الميزات». */
(function () {
  if (window.__pbGuestNav2) return;
  window.__pbGuestNav2 = 1;
  var TARGET = "/features";
  function tok() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }

  function style() {
    if (document.getElementById("pbGuestNav2Css")) return;
    var st = document.createElement("style");
    st.id = "pbGuestNav2Css";
    st.textContent = '#hCmds,#hDocs,#navCmds,#footDocs,a[href="#/cmds"],a[href="#/docs"]{display:none!important}';
    document.head.appendChild(st);
  }
  function run() {
    var guest = !tok();
    if (guest) {
      style();
      ["hCmds", "hDocs", "navCmds", "footDocs"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.style.display = "none";
      });
      var dead = document.querySelectorAll('a[href="#/cmds"],a[href="#/docs"]');
      for (var i = 0; i < dead.length; i++) dead[i].style.display = "none";
    }
    var hdr = document.querySelector("header.topbar");
    if (!hdr || document.getElementById("hFeat")) return;
    var a = document.createElement("a");
    a.id = "hFeat";
    a.href = TARGET;
    a.textContent = T("الميزات", "Features");
    var anchor = document.getElementById("hPricing") || document.getElementById("hContact");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(a, anchor);
    else hdr.appendChild(a);
  }
  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(run, 80); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon);
  else soon();
  document.addEventListener("hashchange", soon);
  var n = 0, iv = setInterval(function () { run(); if (++n > 30) clearInterval(iv); }, 800);
})();

/* ---- badges1.js ---- */
/* PromoBot — شارات البروفايل: العضو يختار أي شارة تظهر على بطاقته (حد ٤).
   يشتغل جوّا صفحة تعديل البروفايل (#/profile) ويستخدم api() مال الموقع نفسه
   (نفس التوكن والـ origin) على /api/profile/me + /api/profile/badges/visibility. */
(function () {
  if (window.__pbBadgesUI) return;
  window.__pbBadgesUI = 1;
  var MAXD = 4;
  var API_FALLBACK = "https://promobot.mohammed3032011q.workers.dev";
  var STATE = { list: null, max: MAXD, busy: false, err: "", tries: 0 };
  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function onProfile() { return String(location.hash || "").indexOf("#/profile") === 0 || window.__pbForceProfile === 1; }
  var SHIELD = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>';

  // نفس مسار الموقع: api(path, opts) → {ok, status, data}
  function call(path, opts) {
    if (typeof window.api === "function") return window.api(path, opts);
    var tok = "";
    try { tok = localStorage.getItem("promobot_token") || ""; } catch (e) {}
    var h = { "content-type": "application/json" };
    if (tok) h.authorization = "Bearer " + tok;
    return fetch(API_FALLBACK + path, {
      method: (opts && opts.method) || "GET",
      headers: h,
      body: opts && opts.body,
      credentials: "include",
      cache: "no-store"
    }).then(function (r) {
      return r.json().then(function (j) { return { ok: r.ok, status: r.status, data: j }; });
    });
  }

  function host() {
    var sw = document.getElementById("pbSw");
    if (sw) { var sec = sw.closest ? sw.closest("section") : null; if (sec && sec.parentElement) return sec.parentElement; }
    var h = null, hs = document.querySelectorAll(".head h2");
    for (var i = 0; i < hs.length; i++) if (/بروفايلي|My profile/.test(hs[i].textContent || "")) h = hs[i];
    if (h) { var hd = h.closest ? h.closest(".head") : null; if (hd && hd.parentElement) return hd.parentElement; }
    return null;
  }

  function row(b, full) {
    var on = !!b.visible;
    var locked = !on && full;
    return '<div class="pbBadgeRow" data-b="' + esc(b.id) + '" style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid rgba(255,255,255,.07)' + (locked ? ';opacity:.5' : '') + '">'
      + '<span style="color:' + (on ? "var(--neon,#00E356)" : "#6f7a88") + ';display:flex">' + SHIELD + "</span>"
      + '<b style="font-size:13px">' + esc(b.name) + "</b>"
      + '<button type="button" data-t="' + esc(b.id) + '" aria-pressed="' + (on ? "true" : "false") + '"' + (locked ? " disabled" : "") + ' aria-label="' + esc(b.name) + '"'
      + ' style="margin-inline-start:auto;position:relative;width:42px;height:24px;border-radius:999px;border:1px solid ' + (on ? "rgba(0,227,86,.6)" : "rgba(255,255,255,.18)") + ';background:' + (on ? "rgba(0,227,86,.35)" : "rgba(255,255,255,.08)") + ';cursor:' + (locked ? "not-allowed" : "pointer") + '">'
      + '<i style="position:absolute;top:2px;' + (on ? "inset-inline-start:20px" : "inset-inline-start:2px") + ';width:18px;height:18px;border-radius:50%;background:' + (on ? "#00E356" : "#9aa4b2") + '"></i></button></div>';
  }

  function paint() {
    if (!onProfile()) { var old = document.getElementById("pbBadges"); if (old) old.remove(); return; }
    if (!STATE.list) return;
    var h = host();
    if (!h) return;
    var box = document.getElementById("pbBadges");
    if (!box) { box = document.createElement("section"); box.id = "pbBadges"; box.className = "card pad"; box.style.marginBottom = "12px"; h.appendChild(box); }
    var shown = STATE.list.filter(function (b) { return b.visible; }).length;
    var full = shown >= STATE.max;
    var sig = STATE.list.map(function (b) { return b.id + ":" + (b.visible ? 1 : 0); }).join("|") + "#" + STATE.err + "#" + STATE.max;
    if (box.getAttribute("data-sig") === sig) return;
    box.setAttribute("data-sig", sig);
    var rows = STATE.list.map(function (b) { return row(b, full); }).join("");
    box.innerHTML = '<div style="display:flex;align-items:center;gap:8px"><span style="color:var(--neon,#00E356);display:flex">' + SHIELD + "</span>"
      + '<b style="font-size:14px">' + esc(T("الشارات على البطاقة", "Badges on your card")) + "</b>"
      + '<span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted,#9aa4b2)"><bdi dir="ltr">' + shown + " / " + STATE.max + "</bdi></span></div>"
      + '<div style="font-size:11.5px;color:var(--muted,#9aa4b2);margin-top:4px">' + esc(T("اختر الشارات اللي تظهر على بطاقتك. الحد " + STATE.max + " شارات.", "Pick the badges shown on your card. Limit " + STATE.max + ".")) + "</div>"
      + (full ? '<div style="font-size:11.5px;color:#ffb454;margin-top:6px">' + esc(T("وصلت الحد: " + STATE.max + " شارات ظاهرة. أخفِ وحدة عشان تقدر تشغّل غيرها.", "Limit reached: " + STATE.max + " badges visible. Hide one to switch on another.")) + "</div>" : "")
      + (STATE.err ? '<div style="font-size:11.5px;color:#ff8080;margin-top:6px">' + esc(STATE.err) + "</div>" : "")
      + '<div style="margin-top:6px">' + rows + "</div>";
  }

  function load() {
    if (!onProfile()) return;
    call("/api/profile/me").then(function (res) {
      var d = (res && res.data) || {};
      if (!d.badges) return;
      STATE.list = d.badges || [];
      STATE.max = Number(d.maxBadges) || MAXD;
      paint();
    }).catch(function () {});
  }

  function toggle(id) {
    if (STATE.busy) return;
    var b = (STATE.list || []).filter(function (x) { return x.id === id; })[0];
    if (!b) return;
    if (!b.visible && STATE.list.filter(function (x) { return x.visible; }).length >= STATE.max) return;
    STATE.busy = true; STATE.err = "";
    call("/api/profile/badges/visibility", {
      method: "POST",
      body: JSON.stringify({ badgeId: id, visible: !b.visible })
    }).then(function (res) {
      STATE.busy = false;
      var d = (res && res.data) || {};
      if (!res || !res.ok || d.error) {
        STATE.err = d.error === "max_badges"
          ? T("وصلت الحد: " + STATE.max + " شارات ظاهرة. أخفِ وحدة أول.", "Limit reached: " + STATE.max + " badges visible. Hide one first.")
          : T("ما ضبط الحفظ، جرّب مرة ثانية.", "Could not save, try again.");
        paint();
        return;
      }
      STATE.list = d.badges || STATE.list;
      STATE.max = Number(d.max) || STATE.max;
      paint();
    }).catch(function () { STATE.busy = false; STATE.err = T("ما ضبط الحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-t]") : null;
    if (!b || !b.closest("#pbBadges") || b.disabled) return;
    e.preventDefault();
    toggle(b.getAttribute("data-t"));
  });

  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(function () { load(); paint(); }, 250); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon); else soon();
  window.addEventListener("hashchange", soon);
  try { var vw = document.getElementById("view") || document.body; new MutationObserver(function () { if (onProfile()) paint(); }).observe(vw, { childList: true }); } catch (e) {}

  // محاولات محدودة لين توصل بيانات البروفايل (الصفحة تتبني بعد التحميل)
  var n = 0;
  var iv = setInterval(function () {
    if (STATE.list || ++n > 8) { clearInterval(iv); return; }
    if (onProfile()) load();
  }, 1200);
})();

/* ---- pcard2.js ---- */
/* PromoBot — محرر بطاقة البروفايل: يقرأ من البوت (/api/profile/full) ويعرض معاينة
   بنفس القيم، والحفظ يمرّ من الوركر إلى البوت (POST /api/profile/save) ثم يتحقق من البطاقة. عربي/إنجليزي. */
(function () {
  if (window.__pbCardUI) return;
  window.__pbCardUI = 1;

  var MAXB = 4;
  var S = { premium: false, readonlyBadges: false, full: null, bio: "", color: "#FFD700", badges: {}, order: [], maxBio: 160, busy: false, err: "", ok: "", real: null, realBusy: false, dirty: false, gid: "" };

  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function onProfile() { return String(location.hash || "").indexOf("#/profile") === 0 || window.__pbForceProfile === 1; }
  function guildId() { try { return localStorage.getItem("promobot_guild") || ""; } catch (e) { return ""; } }

  var WORKER = "https://promobot.mohammed3032011q.workers.dev";
  function call(path, opts) {
    if (typeof window.api === "function") return window.api(path, opts);
    var tok = ""; try { tok = localStorage.getItem("promobot_token") || ""; } catch (e) {}
    var h = { "content-type": "application/json" };
    if (tok) h.authorization = "Bearer " + tok;
    return fetch(WORKER + path, { method: (opts && opts.method) || "GET", headers: h, body: opts && opts.body, credentials: "include", cache: "no-store" })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, data: j }; }); });
  }

  var SHIELD = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/></svg>';
  var BADGE_EN = { partner: "Partner", developer: "Developer", founder: "Founder", verified: "Verified", staff: "Staff", premium: "Premium" };
  var BADGE_AR = { partner: "شريك", developer: "مطوّر", founder: "مؤسس", verified: "موثّق", staff: "مشرف", premium: "بريميوم" };
  function badgeName(id) { return AR() ? (BADGE_AR[id] || id) : (BADGE_EN[id] || id); }

  function host() {
    var sw = document.getElementById("pbSw");
    if (sw) {
      var sec = sw.closest ? sw.closest("section") : null;
      if (sec && sec.parentElement) return sec.parentElement;
    }
    var head = document.querySelector("#view .head") || document.querySelector(".head");
    if (head && head.parentElement) return head.parentElement;
    return document.getElementById("view") || null;
  }

  function normBadges(f) {
    S.readonlyBadges = false;
    var owned = f.badges_owned || f.badgesOwned || [];
    var vis = f.badges_visible || f.badgesVisible || [];
    var visMap = {};
    (vis || []).forEach(function (x) { visMap[typeof x === "string" ? x : (x && x.id)] = 1; });
    var ids = [];
    (owned || []).forEach(function (x) {
      var id = typeof x === "string" ? x : (x && x.id);
      if (id && ids.indexOf(id) < 0) ids.push(id);
    });
    (vis || []).forEach(function (x) {
      var id = typeof x === "string" ? x : (x && x.id);
      if (id && ids.indexOf(id) < 0) ids.push(id);
    });
    if (!ids.length) {
      if (f.owner) ids.push("founder");
      if (f.developer) ids.push("developer");
      if (f.partner) ids.push("partner");
      if (f.premium) ids.push("premium");
      S.readonlyBadges = ids.length > 0;
      ids.forEach(function (id) { visMap[id] = 1; });
    }
    S.order = ids;
    S.badges = {};
    ids.forEach(function (id) { S.badges[id] = !!visMap[id]; });
  }

  function badgeRow(id) {
    var on = !!S.badges[id];
    if (S.readonlyBadges) {
      return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid rgba(255,255,255,.07)">'
        + '<span style="color:var(--neon,#00E356);display:flex">' + SHIELD + '</span>'
        + '<b style="font-size:12.5px">' + esc(badgeName(id)) + '</b>'
        + '<span style="margin-inline-start:auto;font-size:11px;color:#7d8a94">' + esc(AR() ? "من البوت" : "from the bot") + '</span></div>';
    }
    var shown = 0; for (var k in S.badges) if (S.badges[k]) shown++;
    var locked = !on && shown >= MAXB;
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid rgba(255,255,255,.07)' + (locked ? ";opacity:.5" : "") + '">'
      + '<span style="color:' + (on ? "var(--neon,#00E356)" : "#6f7a88") + ';display:flex">' + SHIELD + "</span>"
      + '<b style="font-size:12.5px">' + esc(badgeName(id)) + "</b>"
      + '<button type="button" data-act="badge" data-id="' + esc(id) + '" aria-pressed="' + (on ? "true" : "false") + '"' + (locked ? " disabled" : "")
      + ' aria-label="' + esc(badgeName(id)) + '" style="margin-inline-start:auto;position:relative;width:40px;height:23px;border-radius:999px;border:1px solid '
      + (on ? "rgba(0,227,86,.6)" : "rgba(255,255,255,.18)") + ";background:" + (on ? "rgba(0,227,86,.35)" : "rgba(255,255,255,.08)")
      + ";cursor:" + (locked ? "not-allowed" : "pointer") + '">'
      + '<i style="position:absolute;top:2px;' + (on ? "inset-inline-start:19px" : "inset-inline-start:2px") + ';width:17px;height:17px;border-radius:50%;background:' + (on ? "#00E356" : "#9aa4b2") + '"></i></button></div>';
  }

  function previewCard() {
    var f = S.full || {};
    var vis = S.order.filter(function (id) { return S.badges[id]; });
    var icons = vis.map(function () { return '<span style="color:var(--neon,#00E356);display:flex">' + SHIELD + "</span>"; }).join("");
    var bgUrl = f.background && f.background.has ? (f.background.url || "") : "";
    var bg = bgUrl ? "background-image:url('" + esc(bgUrl) + "');background-size:cover;background-position:center;" : "background:linear-gradient(135deg,#12241c,#0a1310);";
    var pct = Number(f.percent || 0); if (!(pct >= 0)) pct = 0; if (pct > 100) pct = 100;
    var lvl = f.level != null ? f.level : "—";
    return '<div style="position:relative;border-radius:16px;overflow:hidden;border:2px solid ' + esc(S.color) + ";" + bg + 'box-shadow:0 0 18px ' + esc(S.color) + '33">'
      + '<div style="padding:14px 16px;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.55))">'
      + '<div style="display:flex;align-items:center;gap:10px">'
      + (f.avatar_url ? '<img src="' + esc(f.avatar_url) + '" alt="" style="width:46px;height:46px;border-radius:50%;border:2px solid ' + esc(S.color) + '">'
        : '<div style="width:46px;height:46px;border-radius:50%;border:2px solid ' + esc(S.color) + ';background:rgba(0,0,0,.4)"></div>')
      + '<div><div style="font-size:15px;font-weight:800;color:' + esc(S.color) + '">' + esc(f.name || T("اسمك", "Your name")) + "</div>"
      + '<div style="font-size:11px;color:#9aa4b2">@' + esc(f.username || "—") + "</div></div>"
      + '<div style="margin-inline-start:auto;text-align:center"><div style="font-size:17px;font-weight:800">' + esc(String(lvl)) + '</div><div style="font-size:9px;color:#9aa4b2">LEVEL</div></div>'
      + "</div>"
      + '<div style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:11px;color:#cfe3d8">'
      + '<span style="border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:2px 8px">' + esc(T("الرتبة", "RANK")) + " #" + esc(String(f.rank || "—")) + (f.members ? " / " + esc(String(f.members)) : "") + "</span>"
      + '<span>' + esc(T("انضم", "Joined")) + " " + esc(String(f.joined || "—")) + "</span></div>"
      + '<div style="display:flex;gap:12px;margin-top:10px;font-size:11px;color:#cfe3d8">'
      + '<span><b style="color:#fff">' + esc(String(f.diamonds != null ? f.diamonds : "—")) + "</b> 💎</span>"
      + '<span><b style="color:#fff">' + esc(String(f.rep != null ? f.rep : "—")) + "</b> REP</span>"
      + '<span><b style="color:#fff">' + esc(String(f.streak != null ? f.streak : "—")) + "</b> STREAK</span>"
      + '<span style="margin-inline-start:auto;display:flex;gap:4px">' + icons + "</span></div>"
      + '<div style="margin-top:10px;font-size:12.5px;color:#e7f0ea;min-height:16px">' + (S.bio ? esc(S.bio) : '<span style="color:#7d8a94">' + esc(T("الوصف يظهر هنا", "Your description shows here")) + "</span>") + "</div>"
      + '<div style="margin-top:10px;height:8px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden"><div style="height:100%;width:' + pct + "%;background:" + esc(S.color) + '"></div></div>'
      + '<div style="display:flex;justify-content:space-between;font-size:10.5px;color:#9aa4b2;margin-top:4px"><span>' + esc(String(f.xp_into != null ? f.xp_into : "—")) + " / " + esc(String(f.xp_need != null ? f.xp_need : "—")) + " XP</span><span>" + esc(String(f.xp_total != null ? f.xp_total : "")) + " TOTAL</span></div>"
      + "</div></div>";
  }

  function paint() {
    if (!onProfile()) { var old = document.getElementById("pbCardPage"); if (old) old.remove(); return; }
    if (!S.full) return;
    var h = host();
    if (!h) return;
    // إخفاء أقسام patch48 اللي يستبدلها المحرّر (بايو/لون/تصفير)
    ["pbBio", "pbHex", "pbReset", "pbBioSave", "pbHexApply", "pbColorChip", "pbSw"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var sec = el.closest ? el.closest("section") : null;
      if (sec && sec.style.display !== "none") sec.style.display = "none";
    });
    // جذر واحد فقط: أي نسخة مكرّرة تُحذف قبل الرسم (منع تراكم المحتوى)
    var dups = document.querySelectorAll("#pbCardPage");
    for (var di = 1; di < dups.length; di++) { try { dups[di].remove(); } catch (e) {} }
    var root = document.getElementById("pbCardPage");
    if (!root) {
      root = document.createElement("div");
      root.id = "pbCardPage";
      var anchor = h.getAttribute("data-pbcard-hidden") === "1" ? h : (h.nextSibling || null);
      h.parentElement.insertBefore(root, anchor);
    }
    var shown = 0; for (var k in S.badges) if (S.badges[k]) shown++;
    var sig = JSON.stringify({ b: S.badges, bio: S.bio, c: S.color, d: S.dirty, e: S.err, o: S.ok, r: !!S.real, l: AR() ? "ar" : "en", n: (S.full && S.full.name) || "", p: !!S.premium });
    if (root.getAttribute("data-sig") === sig) return;
    root.setAttribute("data-sig", sig);

    var presets = (S.full.presets || ["#FFD700", "#FF4757", "#FF9F43", "#2ECC71", "#3498DB", "#9B59B6", "#FF6B9D", "#00D2D3", "#A3E635", "#FFFFFF"]);
    var controls = ''
      + '<section class="card pad" style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:13.5px">' + esc(T("لون الاسم والإطار", "Name and frame colour")) + "</b></div>"
      + '<div style="font-size:11.5px;color:var(--muted,#9aa4b2);margin-top:3px">' + esc(T("نفس اللون يرسم اسمك وإطار بطاقتك.", "The same colour draws your name and the card frame.")) + "</div>"
      + '<div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:10px">'
      + presets.map(function (c) {
        var on = String(S.color).toUpperCase() === String(c).toUpperCase();
        return '<button type="button" data-act="color" data-c="' + esc(c) + '" title="' + esc(c) + '" style="width:26px;height:26px;border-radius:8px;cursor:pointer;background:' + esc(c) + ";border:2px solid " + (on ? "#fff" : "rgba(255,255,255,.15)") + '"></button>';
      }).join("") + "</div></section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:8px"><span style="color:var(--neon,#00E356);display:flex">' + SHIELD + '</span><b style="font-size:13.5px">' + esc(T("الشارات على البطاقة", "Badges on your card")) + "</b>"
      + '<span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted,#9aa4b2)"><bdi dir="ltr">' + shown + " / " + MAXB + "</bdi></span></div>"
      + (S.order.length ? '<div style="margin-top:6px">' + S.order.map(badgeRow).join("") + "</div>" : '<div style="font-size:11.5px;color:var(--muted,#9aa4b2);margin-top:8px">' + esc(T("ما عندك شارات بعد.", "You have no badges yet.")) + "</div>")
      + "</section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:8px"><b style="font-size:13.5px">' + esc(T("الوصف", "Description")) + "</b>"
      + '<span id="pbCardBioCount" style="margin-inline-start:auto;font-size:11.5px;color:var(--muted,#9aa4b2)"><bdi dir="ltr">' + S.bio.length + " / " + S.maxBio + "</bdi></span></div>"
      + '<textarea data-act="bio" maxlength="' + S.maxBio + '" rows="2" style="width:100%;margin-top:8px;resize:vertical;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px" placeholder="' + esc(T("اكتب وصف قصير يظهر على بطاقتك", "Write a short description for your card")) + '">' + esc(S.bio) + "</textarea></section>"
      + '<div style="font-size:11px;color:var(--muted,#9aa4b2)">' + esc(T("صورة الخلفية تتغيّر من قسم الخلفية تحت.", "The background image is managed in the background section below.")) + "</div>";

    var preview = '<div style="position:sticky;top:16px"><div id="pbCardPrev">' + previewCard() + '</div>'
      + '<div style="display:flex;gap:8px;margin-top:10px"><button type="button" data-act="real" style="flex:1;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#e7edf3;font-size:12px;cursor:pointer">' + esc(S.realBusy ? T("جاري الجلب…", "Loading…") : T("شوف الكرت الحقيقي", "See the real card")) + "</button></div>"
      + (S.real ? '<img src="' + S.real + '" alt="card" style="width:100%;border-radius:12px;margin-top:10px;border:1px solid rgba(255,255,255,.1)">' : "")
      + '<div style="font-size:11px;color:var(--muted,#9aa4b2);margin-top:8px">' + esc(T("المعاينة من نفس بيانات البوت — وزر الكرت الحقيقي يجيب الصورة.", "The preview uses the bot's own data — the real-card button loads the image.")) + "</div></div>";

    root.innerHTML = '<div class="head" style="margin-bottom:10px"><h2 style="font-size:18px">' + esc(T("بطاقة البروفايل", "Profile card")) + "</h2>"
      + '<p style="color:var(--muted,#9aa4b2);font-size:12px;margin-top:4px">' + esc(T("القيم هنا هي نفسها اللي يشوفها الناس على بطاقتك.", "These are the values people see on your card.")) + "</p></div>"
      + (S.premium ? "" : '<div style="margin-bottom:10px;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,215,0,.35);background:rgba(255,215,0,.08);font-size:12px">' + esc(T("اللون والوصف والشارات تُطبَّق على البطاقة للبريميوم فقط — التخصيص محفوظ لكنه ما يظهر على بطاقتك.", "Colour, description and badges apply to the card for premium only — your changes are kept but will not show on your card.")) + "</div>")
      + '<div style="display:grid;grid-template-columns:minmax(0,1fr);gap:14px;align-items:start"><div' + (S.premium ? "" : ' style="opacity:.55"') + '>' + controls + "</div></div>"
      + (S.err ? '<div style="margin-top:10px;font-size:12px;color:#ff8080">' + esc(S.err) + "</div>" : "")
      + (S.ok ? '<div style="margin-top:10px;font-size:12px;color:#7ee787">' + esc(S.ok) + "</div>" : "")
      + '<div id="pbCardBar" style="display:' + (S.dirty ? "flex" : "none") + ';position:fixed;inset-inline:0;bottom:0;z-index:60;gap:10px;align-items:center;padding:12px 16px;background:#101820;border-top:1px solid rgba(255,255,255,.12)">'
      + '<span style="font-size:12.5px">' + esc(T("فيه تغييرات ما انحفظت.", "You have unsaved changes.")) + "</span>"
      + '<button type="button" data-act="save" id="pbCardSaveBtn"' + (S.premium ? "" : " disabled") + ' style="margin-inline-start:auto;padding:9px 18px;border-radius:10px;border:0;background:var(--neon,#00E356);color:#04140a;font-weight:700;font-size:12.5px;cursor:' + (S.premium ? "pointer" : "not-allowed") + '">' + esc(T("حفظ", "Save")) + "</button>"
      + '<button type="button" data-act="revert" style="padding:9px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#e7edf3;font-size:12.5px;cursor:pointer">' + esc(T("تراجع", "Discard")) + "</button></div>";
  }

  function load() {
    if (!onProfile()) return;
    var gid = guildId();
    S.gid = gid;
    call("/api/card/full" + (gid ? "?guild_id=" + encodeURIComponent(gid) : "")).then(function (res) {
      var d = (res && res.data) || {};
      if (!d || (!d.name && !d.username && !d.badges_owned)) return;
      S.full = d;
      S.bio = d.bio || "";
      S.color = d.color || d.color_used || "#FFD700";
      S.premium = d.premium_state ? !!d.premium_state.active : (d.premium_active != null ? !!d.premium_active : !!d.premium);
      normBadges(d);
      paint();
    }).catch(function () {});
  }


  // زر «تعديل البروفايل» في القائمة: يظهر للمسجّل فقط، والزائر يشوف زر الدخول
  function syncNavProfile() {
    var tok = "";
    try { tok = localStorage.getItem("promobot_token") || ""; } catch (e) {}
    ["hProfile", "navProfile"].forEach(function (id) {
      var a = document.getElementById(id);
      if (!a) return;
      if (tok) { a.hidden = false; a.style.display = ""; } else { a.hidden = true; a.style.display = "none"; }
    });
  }

  function markDirty() { S.dirty = true; S.ok = ""; paint(); }

  function visibleList() { return S.order.filter(function (id) { return !!S.badges[id]; }); }
  function listOf(v) { return (v || []).map(function (x) { return typeof x === "string" ? x : (x && x.id); }).filter(Boolean); }
  function errText(code) {
    var c = String(code || "");
    if (c === "bad_color") return T("اللون غير صالح — اختر لون من اللي فوق.", "That colour is not valid — pick one above.");
    if (c.indexOf("bad_badge") === 0) return T("شارة غير معروفة: " + c.split(":")[1], "Unknown badge: " + c.split(":")[1]);
    if (c === "max_badges") return T("الحد " + MAXB + " شارات ظاهرة.", "Limit is " + MAXB + " visible badges.");
    if (c === "nothing_to_save") return T("ما فيه شي للحفظ.", "Nothing to save.");
    if (c === "bad_id") return T("تعريف الحساب غير صالح.", "Bad account id.");
    if (c === "write_failed") return T("البوت ما قدر يكتب الحفظ — جرّب مرة ثانية.", "The bot could not write the save — try again.");
    if (c === "bot_route_missing") return T("مسار الحفظ عند البوت مو منشور بعد.", "The bot's save route is not live yet.");
    if (c === "backend_unreachable") return T("ما وصلنا للبوت — جرّب بعد شوي.", "Could not reach the bot — try again shortly.");
    if (c === "no_backend") return T("إعداد البوت ناقص على الوركر.", "The bot is not configured on the worker.");
    return T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again.");
  }

  function save() {
    if (S.busy || !S.premium) return;
    S.busy = true; S.err = ""; S.ok = "";
    var sb = document.getElementById("pbCardSaveBtn"); if (sb) sb.textContent = T("جاري الحفظ…", "Saving…");
    var want = { color: String(S.color).toUpperCase(), bio: String(S.bio).trim(), badges: visibleList().slice().sort() };
    call("/api/profile/card/save", { method: "POST", body: JSON.stringify({ color: S.color, bio: S.bio, badges: want.badges }) }).then(function (res) {
      var d = (res && res.data) || {};
      if (!res || !res.ok || d.error) { S.busy = false; S.err = errText(d.error || ("http_" + (res && res.status))); paint(); return; }
      if (d.applied_on_card === false || d.premium_active === false) {
        S.busy = false;
        S.err = T("انحفظ عند البوت، لكن البطاقة تطبّق اللون والوصف للبريميوم فقط — فما راح يظهر.", "Saved on the bot, but the card applies colour and description for premium only, so it will not show.");
        paint(); return;
      }
      S.busy = false;
      S.dirty = false;
      S.ok = T("انحفظ ✓", "Saved ✓");
      paint();
      // التحقق في الخلفية بهدوء — ما نأخّر إعلان الحفظ
      (function verifyLater() {
        var tries = 3;
        (function again() {
          setTimeout(function () {
            call("/api/card/full" + (S.gid ? "?guild_id=" + encodeURIComponent(S.gid) : "")).then(function (r) {
              var f = (r && r.data) || {};
              if (f && !f.error) {
                var gotColor = String(f.color || f.color_used || "").toUpperCase();
                var gotBio = String(f.bio == null ? "" : f.bio).trim();
                var gotBadges = listOf(f.badges_visible).slice().sort();
                if (gotColor === want.color && gotBio === want.bio && gotBadges.join(",") === want.badges.join(",")) {
                  S.full = f; S.bio = f.bio || ""; S.color = f.color || f.color_used || S.color; normBadges(f); paint(); return;
                }
              }
              if (--tries > 0) { again(); return; }
              S.err = T("الحفظ وصل، لكن البطاقة ما حدّثت قيمها بعد — تطّلع بعد دقيقة تقريباً.", "The save went through, but the card has not refreshed yet — it shows up in about a minute.");
              paint();
            }).catch(function () { if (--tries > 0) again(); });
          }, 3000);
        })();
      })();
      return;
      if (d.applied_on_card === false || d.premium_active === false) {
        S.busy = false;
        S.err = T("انحفظ عند البوت، لكن البطاقة تطبّق اللون والوصف للبريميوم فقط — فما راح يظهر.", "Saved on the bot, but the card applies colour and description for premium only, so it will not show.");
        paint(); return;
      }
      // البوت عنده كاش ~٤٥ ثانية: نعيد القراءة ٣ مرات على ~٨ ثواني قبل الحكم
      function readFull() { return call("/api/card/full" + (S.gid ? "?guild_id=" + encodeURIComponent(S.gid) : "")); }
      function matches(f) {
        var gotColor = String((f && (f.color || f.color_used)) || "").toUpperCase();
        var gotBio = String(f && f.bio == null ? "" : (f && f.bio) || "").trim();
        var gotBadges = listOf(f && f.badges_visible).slice().sort();
        return gotColor === want.color && gotBio === want.bio && gotBadges.join(",") === want.badges.join(",");
      }
      function retryRead(n) {
        return readFull().then(function (r) {
          var f = (r && r.data) || {};
          if (f && !f.error && matches(f)) return f;
          if (n <= 1) return null;
          return new Promise(function (res) { setTimeout(res, 3000); }).then(function () { return retryRead(n - 1); });
        });
      }
      return retryRead(3).then(function (f) {
        if (!f) {
          S.busy = false;
          S.err = T("الحفظ وصل للبوت، لكن البطاقة ما حدّثت قيمها خلال ٨ ثواني — تطّلع بعد دقيقة تقريباً. أعد تحميل الصفحة بعد شوي.", "The save reached the bot, but the card has not refreshed within 8 seconds — it shows up in about a minute. Reload shortly.");
          paint(); return;
        }
        return { ok: true, f: f };
      }).then(function (done) {
        if (!done || !done.ok) return;
        var f = done.f;
        S.busy = false;
        S.full = f;
        S.bio = f.bio || "";
        S.color = f.color || f.color_used || S.color;
        normBadges(f);
        S.dirty = false; S.ok = T("انحفظ وظهر على البطاقة ✓", "Saved and showing on the card ✓");
        paint();
      }).then(function(){ return; }).catch(function (e) { S.busy = false; S.err = T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); });

      return call("/api/card/full" + (S.gid ? "?guild_id=" + encodeURIComponent(S.gid) : "")).then(function (r2) {
        S.busy = false;
        var f = (r2 && r2.data) || {};
        if (!f || f.error) { S.err = T("انحفظ عند البوت، لكن ما قدرنا نقرأ البطاقة للتأكيد — أعد التحميل.", "Saved on the bot, but the card could not be read back — reload to check."); paint(); return; }
        var gotColor = String(f.color || f.color_used || "").toUpperCase();
        var gotBio = String(f.bio == null ? "" : f.bio).trim();
        var gotBadges = listOf(f.badges_visible).slice().sort();
        var bad = [];
        if (gotColor !== want.color) bad.push(T("اللون", "colour"));
        if (gotBio !== want.bio) bad.push(T("الوصف", "description"));
        if (gotBadges.join(",") !== want.badges.join(",")) bad.push(T("الشارات", "badges"));
        if (bad.length) {
          S.err = T("البوت ردّ بأنه انحفظ، لكن البطاقة رجعت قيمة مختلفة في: " + bad.join("، ") + ". ما اعتبرته محفوظ — أعد المحاولة.", "The bot reported it saved, but the card came back different for: " + bad.join(", ") + ". Not treated as saved — try again.");
          paint(); return;
        }
        S.full = f;
        S.bio = f.bio || "";
        S.color = f.color || f.color_used || S.color;
        normBadges(f);
        S.dirty = false; S.ok = T("انحفظ وظهر على البطاقة ✓", "Saved and showing on the card ✓");
        paint();
      });
    }).catch(function () { S.busy = false; S.err = T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); });
  }

  function realCard() {
    if (S.realBusy) return;
    S.realBusy = true; paint();
    var tok = ""; try { tok = localStorage.getItem("promobot_token") || ""; } catch (e) {}
    var url = window.PB_CARD_IMG || (WORKER + "/api/profile/card.png" + (S.gid ? "?guild_id=" + encodeURIComponent(S.gid) : ""));
    fetch(url, { credentials: "include", cache: "no-store", headers: tok ? { authorization: "Bearer " + tok } : {} })
      .then(function (r) { if (!r.ok) throw new Error("bad"); return r.blob(); })
      .then(function (b) { if (S.real) URL.revokeObjectURL(S.real); S.real = URL.createObjectURL(b); S.realBusy = false; paint(); })
      .catch(function () { S.realBusy = false; S.err = T("ما وصلت صورة الكرت.", "Could not load the card image."); paint(); });
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!el || !el.closest("#pbCardPage")) return;
    var act = el.getAttribute("data-act");
    if (act === "color") { S.color = el.getAttribute("data-c"); markDirty(); }
    else if (act === "badge") {
      if (el.disabled) return;
      var bid = el.getAttribute("data-id");
      S.badges[bid] = !S.badges[bid];
      markDirty();
    } else if (act === "save") { save(); }
    else if (act === "revert") { S.dirty = false; S.err = ""; S.ok = ""; load(); }
    else if (act === "real") { realCard(); }
  });

  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || t.getAttribute("data-act") !== "bio") return;
    S.bio = t.value;
    var root = document.getElementById("pbCardPage");
    if (root) {
      var pv = root.querySelector("#pbCardPrev");
      if (pv) pv.innerHTML = previewCard();
      var c = root.querySelector("#pbCardBioCount");
      if (c) c.innerHTML = '<bdi dir="ltr">' + S.bio.length + " / " + S.maxBio + "</bdi>";
      var bar = root.querySelector("#pbCardBar");
      if (bar && bar.style.display === "none") bar.style.display = "flex";
      S.dirty = true;
    }
  });

  var t2 = null;
  function soon() { clearTimeout(t2); t2 = setTimeout(function () { if (!S.dirty) load(); paint(); }, 250); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon); else soon();
  window.addEventListener("hashchange", soon);
  try { syncNavProfile(); } catch (e) {}
  try {
    var vw = document.getElementById("view") || document.body;
    new MutationObserver(function () { if (onProfile()) paint(); }).observe(vw, { childList: true });
  } catch (e) {}

  var n = 0;
  var iv = setInterval(function () {
    if (document.getElementById("pbCardPage") || ++n > 12) { clearInterval(iv); return; }
    if (onProfile()) load();
  }, 1200);
})();

/* ---- act1.js ---- */
/* PromoBot — إعدادات مستوى النشاط للسيرفر: تُقرأ وتُحفظ عبر /api/activity/settings?guild_id=
   (وسيط الوركر يتحقق من صلاحية إدارة السيرفر). عربي/إنجليزي، شريط تغييرات غير محفوظة، حفظ واحد. */
(function () {
  if (window.__pbActUI) return;
  window.__pbActUI = 1;

  var WORKER = "https://promobot.mohammed3032011q.workers.dev";
  var S = { gid: "", data: null, form: null, busy: false, err: "", ok: "", dirty: false, open: false };

  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function gidFromHash() { var m = String(location.hash || "").match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }
  function onServer() { return !!gidFromHash(); }

  function call(path, opts) {
    if (typeof window.api === "function") return window.api(path, opts);
    var tok = ""; try { tok = localStorage.getItem("promobot_token") || ""; } catch (e) {}
    var h = { "content-type": "application/json" };
    if (tok) h.authorization = "Bearer " + tok;
    return fetch(WORKER + path, { method: (opts && opts.method) || "GET", headers: h, body: opts && opts.body, credentials: "include", cache: "no-store" })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, data: j }; }); });
  }

  function num(v, d) { var n = Number(v); return Number.isFinite(n) ? n : d; }
  function csv(a) { return (a || []).join(", "); }
  function parseCsv(s) {
    return String(s || "").split(/[,\s]+/).map(function (x) { return x.replace(/\D/g, ""); }).filter(Boolean).slice(0, 200);
  }
  function multLines(o) {
    return Object.keys(o || {}).map(function (k) { return k + "=" + o[k]; }).join("\n");
  }
  function parseMult(s) {
    var out = {};
    String(s || "").split(/[\n,]+/).forEach(function (line) {
      var m = line.match(/(\d{5,25})\s*[=:]\s*([0-9.]+)/);
      if (m) out[m[1]] = Number(m[2]);
    });
    return out;
  }

  function fromServer(d) {
    var s = (d && d.settings) || {};
    return {
      on: !!s.on,
      mode: s.mode || "messages",
      xpMin: num(s.xpMin, 15),
      xpMax: num(s.xpMax, 25),
      cooldownSec: num(s.cooldownSec, 60),
      voiceXp: num(s.voiceXp, 10),
      voiceMinMembers: num(s.voiceMinMembers, 1),
      announce: !!s.announce,
      announceChannel: s.announceChannel ? String(s.announceChannel) : "",
      announceText: s.announceText || "",
      rewards: (s.rewards || []).map(function (r) { return { level: num(r.level, 1), roleId: String(r.roleId || "") }; }),
      stackRoles: !!s.stackRoles,
      excludedChannels: (s.excludedChannels || []).slice(),
      excludedRoles: (s.excludedRoles || []).slice(),
      multGlobal: num((s.mult && s.mult.global) || 1, 1),
      multChannels: (s.mult && s.mult.channels) || {},
      multRoles: (s.mult && s.mult.roles) || {},
      boostMode: s.boostMode || "combined"
    };
  }

  function payload() {
    var f = S.form;
    var out = {
      guild_id: S.gid,
      on: !!f.on,
      mode: f.mode,
      xpMin: num(f.xpMin, 15),
      xpMax: num(f.xpMax, 25),
      cooldownSec: num(f.cooldownSec, 60),
      voiceXp: num(f.voiceXp, 10),
      voiceMinMembers: num(f.voiceMinMembers, 1),
      announce: !!f.announce,
      announceChannel: f.announceChannel ? String(f.announceChannel).replace(/\D/g, "") : null,
      announceText: f.announceText || "",
      rewards: (f.rewards || []).slice(0, 25).map(function (r) { return { level: num(r.level, 1), roleId: String(r.roleId || "").replace(/\D/g, "") }; }).filter(function (r) { return r.roleId; }),
      stackRoles: !!f.stackRoles,
      excludedChannels: f.excludedChannels || [],
      excludedRoles: f.excludedRoles || [],
      mult: { global: num(f.multGlobal, 1), channels: f.multChannels || {}, roles: f.multRoles || {} },
      boostMode: f.boostMode
    };
    return { guild_id: out.guild_id, settings: out };
  }

  function field(label, sub, inner) {
    return '<div style="margin-top:12px"><div style="font-size:12px;font-weight:600">' + esc(label) + "</div>"
      + (sub ? '<div style="font-size:11px;color:var(--muted,#9aa4b2);margin-top:2px">' + esc(sub) + "</div>" : "")
      + '<div style="margin-top:6px">' + inner + "</div></div>";
  }
  function input(act, val, type, extra) {
    return '<input data-act="' + act + '" type="' + (type || "text") + '" value="' + esc(val) + '" ' + (extra || "")
      + ' style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px">';
  }
  function toggle(act, on, label) {
    return '<div style="display:flex;align-items:center;gap:10px;padding:6px 0">'
      + '<b style="font-size:12.5px">' + esc(label) + "</b>"
      + '<button type="button" data-act="' + act + '" aria-pressed="' + (on ? "true" : "false") + '" style="margin-inline-start:auto;position:relative;width:42px;height:24px;border-radius:999px;border:1px solid '
      + (on ? "rgba(0,227,86,.6)" : "rgba(255,255,255,.18)") + ";background:" + (on ? "rgba(0,227,86,.35)" : "rgba(255,255,255,.08)") + ';cursor:pointer">'
      + '<i style="position:absolute;top:2px;' + (on ? "inset-inline-start:20px" : "inset-inline-start:2px") + ';width:18px;height:18px;border-radius:50%;background:' + (on ? "#00E356" : "#9aa4b2") + '"></i></button></div>';
  }

  function paint() {
    var gid = gidFromHash();
    if (!gid) { var old = document.getElementById("pbActPage"); if (old) old.remove(); return; }
    if (!S.form) return;
    var v = document.getElementById("view") || document.body;
    var root = document.getElementById("pbActPage");
    if (!root) {
      root = document.createElement("div");
      root.id = "pbActPage";
      root.style.marginTop = "14px";
      v.appendChild(root);
    }
    var f = S.form;
    var sig = JSON.stringify([f, S.dirty, S.err, S.ok, S.open, AR() ? "ar" : "en"]);
    if (root.getAttribute("data-sig") === sig) return;
    root.setAttribute("data-sig", sig);

    var head = '<div class="head" style="margin-bottom:10px"><h2 style="font-size:18px">' + esc(T("مستوى النشاط", "Activity level")) + "</h2>"
      + '<p style="color:var(--muted,#9aa4b2);font-size:12px;margin-top:4px">' + esc(T("نظام لفل منفصل عن مستوى البروفايل: خبرة من الرسائل والصوت، رتب مكافأة، استثناءات، ومضاعفات.", "A level system separate from the profile level: XP from messages and voice, reward roles, exclusions and multipliers.")) + "</p></div>";

    if (!S.open) {
      root.innerHTML = head + '<section class="card pad"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">'
        + '<b style="font-size:13.5px">' + esc(f.on ? T("مستوى النشاط شغّال", "Activity level is on") : T("مستوى النشاط مطفي", "Activity level is off")) + "</b>"
        + '<span style="font-size:11.5px;color:var(--muted,#9aa4b2)">' + esc(T("الوضع", "Mode")) + ": " + esc(f.mode) + " · XP " + f.xpMin + "-" + f.xpMax + " · " + esc(T("كولداون", "Cooldown")) + " " + f.cooldownSec + "s · " + esc(T("مضاعف عام", "Global mult")) + " ×" + f.multGlobal + "</span>"
        + '<button type="button" data-act="open" style="margin-inline-start:auto;padding:9px 16px;border-radius:10px;border:0;background:var(--neon,#00E356);color:#04140a;font-weight:700;font-size:12.5px;cursor:pointer">' + esc(T("تعديل الإعدادات", "Edit settings")) + "</button>"
        + "</div></section>";
      return;
    }

    var rewards = (f.rewards || []).map(function (r, i) {
      return '<div style="display:flex;gap:6px;margin-top:6px">'
        + '<input data-act="rw-level" data-i="' + i + '" type="number" min="1" value="' + esc(r.level) + '" style="width:90px;padding:7px;border-radius:9px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:12.5px">'
        + '<input data-act="rw-role" data-i="' + i + '" value="' + esc(r.roleId) + '" placeholder="' + esc(T("آي دي الرتبة", "Role ID")) + '" style="flex:1;padding:7px;border-radius:9px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:12.5px">'
        + '<button type="button" data-act="rw-del" data-i="' + i + '" style="padding:7px 10px;border-radius:9px;border:1px solid rgba(255,120,120,.3);background:transparent;color:#ff9c9c;font-size:12px;cursor:pointer">✕</button>'
        + "</div>";
    }).join("");

    var body = ''
      + '<section class="card pad" style="margin-bottom:12px">'
      + toggle("f-on", f.on, T("تشغيل مستوى النشاط", "Enable activity level"))
      + field(T("الوضع", "Mode"), T("من وين تجي الخبرة", "Where XP comes from"),
        '<select data-act="f-mode" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:#101820;color:#e7edf3;font-size:13px">'
        + ["messages", "voice", "both"].map(function (m) { return '<option value="' + m + '"' + (f.mode === m ? " selected" : "") + ">" + esc(T(m === "messages" ? "رسائل" : m === "voice" ? "صوت" : "الاثنين", m)) + "</option>"; }).join("")
        + "</select>")
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
      + field(T("أقل XP", "Min XP"), T("لكل رسالة", "per message"), input("f-xpMin", f.xpMin, "number", 'min="1"'))
      + field(T("أكثر XP", "Max XP"), T("لكل رسالة", "per message"), input("f-xpMax", f.xpMax, "number", 'min="1"'))
      + field(T("كولداون (ثانية)", "Cooldown (sec)"), T("بين كل رسالة تحسب", "between counted messages"), input("f-cooldownSec", f.cooldownSec, "number", 'min="0"'))
      + field(T("XP الصوت", "Voice XP"), T("لكل دقيقة صوت", "per voice minute"), input("f-voiceXp", f.voiceXp, "number", 'min="0"'))
      + field(T("أقل عدد أعضاء بالروم", "Min members in voice"), T("عشان تحسب خبرة الصوت", "for voice XP to count"), input("f-voiceMinMembers", f.voiceMinMembers, "number", 'min="1"'))
      + "</div></section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + toggle("f-announce", f.announce, T("إعلان الترقية", "Level-up announcement"))
      + field(T("قناة الإعلان", "Announcement channel"), T("آي دي القناة", "Channel ID"), input("f-announceChannel", f.announceChannel, "text", 'inputmode="numeric"'))
      + field(T("نص الإعلان", "Announcement text"), T("{user} · {level} · {server}", "{user} · {level} · {server}"),
        '<textarea data-act="f-announceText" rows="2" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px">' + esc(f.announceText) + "</textarea>")
      + "</section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:8px"><b style="font-size:13.5px">' + esc(T("رتب المكافأة", "Reward roles")) + '</b><span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted,#9aa4b2)"><bdi dir="ltr">' + (f.rewards || []).length + " / 25</bdi></span></div>"
      + '<div style="font-size:11px;color:var(--muted,#9aa4b2);margin-top:2px">' + esc(T("لكل مستوى: رتبة تُمنح تلقائيًا.", "One role per level, granted automatically.")) + "</div>"
      + rewards
      + '<button type="button" data-act="rw-add" style="margin-top:8px;padding:7px 12px;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#e7edf3;font-size:12px;cursor:pointer">+ ' + esc(T("أضف رتبة", "Add role")) + "</button>"
      + toggle("f-stackRoles", f.stackRoles, T("خلّي الرتب تتراكم", "Keep roles stacked"))
      + "</section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + field(T("قنوات مستثناة", "Excluded channels"), T("آي دي القنوات مفصولة بفاصلة", "Channel IDs, comma separated"), input("f-excludedChannels", csv(f.excludedChannels)))
      + field(T("رتب مستثناة", "Excluded roles"), T("آي دي الرتب مفصولة بفاصلة", "Role IDs, comma separated"), input("f-excludedRoles", csv(f.excludedRoles)))
      + "</section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + field(T("المضاعف العام", "Global multiplier"), T("مثال 1.5", "e.g. 1.5"), input("f-multGlobal", f.multGlobal, "number", 'step="0.1" min="0"'))
      + field(T("طريقة الدمج", "Boost mode"), T("combined أو highest", "combined or highest"),
        '<select data-act="f-boostMode" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:#101820;color:#e7edf3;font-size:13px">'
        + ["combined", "highest"].map(function (m) { return '<option value="' + m + '"' + (f.boostMode === m ? " selected" : "") + ">" + esc(m) + "</option>"; }).join("") + "</select>")
      + field(T("مضاعفات القنوات", "Channel multipliers"), T("كل سطر: آي_دي=مضاعف", "one per line: id=multiplier"),
        '<textarea data-act="f-multChannels" rows="2" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px">' + esc(multLines(f.multChannels)) + "</textarea>")
      + field(T("مضاعفات الرتب", "Role multipliers"), T("كل سطر: آي_دي=مضاعف", "one per line: id=multiplier"),
        '<textarea data-act="f-multRoles" rows="2" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px">' + esc(multLines(f.multRoles)) + "</textarea>")
      + "</section>";

    root.innerHTML = head + body
      + (S.err ? '<div style="margin-top:10px;font-size:12px;color:#ff8080">' + esc(S.err) + "</div>" : "")
      + (S.ok ? '<div style="margin-top:10px;font-size:12px;color:#7ee787">' + esc(S.ok) + "</div>" : "")
      + '<div id="pbActBar" style="display:' + (S.dirty ? "flex" : "none") + ';position:fixed;inset-inline:0;bottom:0;z-index:60;gap:10px;align-items:center;padding:12px 16px;background:#101820;border-top:1px solid rgba(255,255,255,.12)">'
      + '<span style="font-size:12.5px">' + esc(T("فيه تغييرات ما انحفظت.", "You have unsaved changes.")) + "</span>"
      + '<button type="button" data-act="save" id="pbActSave" style="margin-inline-start:auto;padding:9px 18px;border-radius:10px;border:0;background:var(--neon,#00E356);color:#04140a;font-weight:700;font-size:12.5px;cursor:pointer">' + esc(S.busy ? T("جاري الحفظ…", "Saving…") : T("حفظ", "Save")) + "</button>"
      + '<button type="button" data-act="revert" style="padding:9px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#e7edf3;font-size:12.5px;cursor:pointer">' + esc(T("تراجع", "Discard")) + "</button></div>";
  }

  function load() {
    var gid = gidFromHash();
    if (!gid) return;
    S.gid = gid;
    call("/api/activity/settings?guild_id=" + encodeURIComponent(gid)).then(function (res) {
      var d = (res && res.data) || {};
      if (!d || !d.settings) { S.err = (d && d.error) || ""; paint(); return; }
      S.data = d;
      S.form = fromServer(d);
      paint();
    }).catch(function () {});
  }

  function dirty() { S.dirty = true; S.ok = ""; paint(); }

  function save() {
    if (S.busy) return;
    S.busy = true; S.err = ""; S.ok = ""; paint();
    call("/api/activity/settings?guild_id=" + encodeURIComponent(S.gid), { method: "POST", body: JSON.stringify(payload()) }).then(function (res) {
      S.busy = false;
      var d = (res && res.data) || {};
      if (!res || !res.ok || d.error) { S.err = (d && d.error) || T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); return; }
      S.dirty = false; S.ok = T("انحفظ ✓", "Saved ✓");
      if (d.settings) S.form = fromServer(d);
      paint();
    }).catch(function () { S.busy = false; S.err = T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); });
  }

  function setVal(act, val) {
    var f = S.form;
    if (act === "f-on") f.on = !f.on;
    else if (act === "f-announce") f.announce = !f.announce;
    else if (act === "f-stackRoles") f.stackRoles = !f.stackRoles;
    else if (act === "f-mode") f.mode = val;
    else if (act === "f-boostMode") f.boostMode = val;
    else if (act === "f-xpMin") f.xpMin = num(val, f.xpMin);
    else if (act === "f-xpMax") f.xpMax = num(val, f.xpMax);
    else if (act === "f-cooldownSec") f.cooldownSec = num(val, f.cooldownSec);
    else if (act === "f-voiceXp") f.voiceXp = num(val, f.voiceXp);
    else if (act === "f-voiceMinMembers") f.voiceMinMembers = num(val, f.voiceMinMembers);
    else if (act === "f-announceChannel") f.announceChannel = val;
    else if (act === "f-announceText") f.announceText = val;
    else if (act === "f-excludedChannels") f.excludedChannels = parseCsv(val);
    else if (act === "f-excludedRoles") f.excludedRoles = parseCsv(val);
    else if (act === "f-multGlobal") f.multGlobal = num(val, f.multGlobal);
    else if (act === "f-multChannels") f.multChannels = parseMult(val);
    else if (act === "f-multRoles") f.multRoles = parseMult(val);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!el || !el.closest("#pbActPage")) return;
    var act = el.getAttribute("data-act");
    if (act === "open") { S.open = true; paint(); return; }
    if (act === "save") { save(); return; }
    if (act === "revert") { S.dirty = false; S.err = ""; S.ok = ""; load(); return; }
    if (act === "rw-add") { S.form.rewards = (S.form.rewards || []).concat([{ level: (S.form.rewards || []).length + 1, roleId: "" }]); dirty(); return; }
    if (act === "rw-del") { var i = Number(el.getAttribute("data-i")); S.form.rewards.splice(i, 1); dirty(); return; }
    if (/^f-/.test(act)) { setVal(act, ""); dirty(); }
  });

  document.addEventListener("change", function (e) {
    var el = e.target;
    if (!el || !el.closest || !el.closest("#pbActPage")) return;
    var act = el.getAttribute("data-act");
    if (!act) return;
    if (act === "f-mode" || act === "f-boostMode") { setVal(act, el.value); dirty(); }
  });

  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || !el.closest || !el.closest("#pbActPage")) return;
    var act = el.getAttribute("data-act");
    if (!act) return;
    if (act === "rw-level" || act === "rw-role") {
      var i = Number(el.getAttribute("data-i"));
      if (act === "rw-level") S.form.rewards[i].level = num(el.value, 1);
      else S.form.rewards[i].roleId = el.value;
      S.dirty = true;
      var bar = document.getElementById("pbActBar"); if (bar) bar.style.display = "flex";
      return;
    }
    if (/^f-/.test(act) && act !== "f-mode" && act !== "f-boostMode") {
      setVal(act, el.value);
      S.dirty = true;
      var b2 = document.getElementById("pbActBar"); if (b2) b2.style.display = "flex";
    }
  });

  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(function () { if (!S.dirty) { S.open = S.open; load(); } else paint(); }, 300); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon); else soon();
  window.addEventListener("hashchange", function () { S.open = false; S.dirty = false; S.form = null; var old = document.getElementById("pbActPage"); if (old) old.remove(); soon(); });
  /* __pbActKeep: keep the activity panel mounted when the app re-renders the view */
  setInterval(function () { try { if (gidFromHash() && S.form && !document.getElementById("pbActPage")) paint(); } catch (e) {} }, 700);
})();

/* ---- tksep1.js ---- */
/* PromoBot — فصل إدارة تذاكر السيرفر عن قائمة الأدمن.
   - صفحة الأدمن (#/admin): نشيل رابط «التذاكر» اللي يخص سيرفر واحد.
   - صفحة السيرفر (#/server/<id>): نضيف رابط «إدارة تذاكر هذا السيرفر» لأدمن ذلك السيرفر فقط.
   - ما نحذف أي صفحة أو مسار: #/admin/tickets يبقى شغّال مثل ما هو. */
(function () {
  if (window.__pbTkSep) return;
  window.__pbTkSep = 1;
  var GUILD_KEY = "promobot_guild";

  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }
  function hash() { return String(location.hash || ""); }
  function onAdmin() { var h = hash(); return h.indexOf("#/admin") === 0 && h.indexOf("#/admin/tickets") !== 0; }
  function serverId() { var m = hash().match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }

  /* 1) قائمة الأدمن: ما يبقى فيها أي رابط يخص تذاكر سيرفر واحد */
  function cleanAdmin() {
    /* عنصر قائمة الأدمن في الدرج (navTicketsAdmin) يبقى مخفي وما يوصل لأي مكان */
    var nav = document.getElementById("navTicketsAdmin");
    if (nav) {
      try { nav.classList.add("hidden"); } catch (e) {}
      nav.style.display = "none";
      if (nav.getAttribute("href") !== "#") nav.setAttribute("href", "#");
    }
    /* أي رابط تذاكر سيرفر داخل شريط الأدوات بصفحة الأدمن فقط (مو رابط صفحة السيرفر) */
    if (!onAdmin()) return;
    var links = document.querySelectorAll('#view .tk-actions a[href="#/admin/tickets"]');
    for (var i = 0; i < links.length; i++) {
      try { links[i].remove(); } catch (e) { if (links[i].parentNode) links[i].parentNode.removeChild(links[i]); }
    }
  }

  /* 2) صفحة السيرفر: إدارة التذاكر تفتح من هنا، وبس لأدمن السيرفر */
  function addServerLink() {
    var gid = serverId();
    if (!gid) return;
    var view = document.getElementById("view");
    if (!view) return;
    if (!view.querySelector(".tag.admin")) return;
    if (document.getElementById("pbTkMgr")) return;
    var box = document.createElement("div");
    box.id = "pbTkMgr";
    box.style.cssText = "margin:12px 0 0";
    var a = document.createElement("a");
    a.id = "pbTkMgrA";
    a.className = "btn btn-ghost sm";
    a.setAttribute("href", "#/admin/tickets");
    a.style.textDecoration = "none";
    a.textContent = T("إدارة تذاكر هذا السيرفر", "Manage this server's tickets");
    a.addEventListener("click", function () {
      try { localStorage.setItem(GUILD_KEY, gid); } catch (e) {}
      setTimeout(function () { try { location.reload(); } catch (e) {} }, 30);
    });
    box.appendChild(a);
    var head = view.querySelector(".head");
    if (head && head.parentElement) head.parentElement.insertBefore(box, head.nextSibling);
    else view.insertBefore(box, view.firstChild);
  }

  function run() { try { cleanAdmin(); } catch (e) {} try { addServerLink(); } catch (e) {} }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  window.addEventListener("hashchange", function () { setTimeout(run, 60); });
  try {
    var vw = document.getElementById("view") || document.body;
    new MutationObserver(function () { run(); }).observe(vw, { childList: true, subtree: true });
  } catch (e) {}
  setInterval(run, 700);
})();

/* ---- tksep2.js ---- */
(function () {
if (window.__pbTkSep) return;
window.__pbTkSep = 1;
var GUILD_KEY = "promobot_guild";
function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
function T(a, b) { return AR() ? a : b; }
function hash() { return String(location.hash || ""); }
function onAdmin() { var h = hash(); return h.indexOf("#/admin") === 0 && h.indexOf("#/admin/tickets") !== 0; }
function serverId() { var m = hash().match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }
function onTickets() { return hash().indexOf("#/tickets") === 0; }
function cleanAdmin() {
var nav = document.getElementById("navTicketsAdmin");
if (nav) {
try { nav.classList.add("hidden"); } catch (e) {}
nav.style.display = "none";
if (nav.getAttribute("href") !== "#") nav.setAttribute("href", "#");
}
if (!onAdmin()) return;
var links = document.querySelectorAll('#view .tk-actions a[href="#/admin/tickets"]');
for (var i = 0; i < links.length; i++) {
try { links[i].remove(); } catch (e) { if (links[i].parentNode) links[i].parentNode.removeChild(links[i]); }
}
}
function addServerLink() {
var gid = serverId();
if (!gid) return;
var view = document.getElementById("view");
if (!view) return;
if (!view.querySelector(".tag.admin")) return;
if (document.getElementById("pbTkMgr")) return;
var box = document.createElement("div");
box.id = "pbTkMgr";
box.style.cssText = "margin:12px 0 0";
var a = document.createElement("a");
a.id = "pbTkMgrA";
a.className = "btn btn-ghost sm";
a.setAttribute("href", "#/tickets");
a.style.textDecoration = "none";
a.textContent = T("إدارة تذاكر هذا السيرفر", "Manage this server's tickets");
a.addEventListener("click", function () {
try { localStorage.setItem(GUILD_KEY, gid); } catch (e) {}
setTimeout(function () { try { location.reload(); } catch (e) {} }, 30);
});
box.appendChild(a);
var head = view.querySelector(".head");
if (head && head.parentElement) head.parentElement.insertBefore(box, head.nextSibling);
else view.insertBefore(box, view.firstChild);
}
function tabsBar(active) {
var mk = function (id, label, on) {
return '<button class="btn ' + (on ? "btn-primary" : "btn-ghost") + ' sm" data-pbtk="' + id + '">' + label + "</button>";
};
return '<div id="pbTkTabs" style="display:flex;gap:8px;margin:0 0 12px">' +
mk("mine", T("تذاكري", "My tickets"), active === "mine") +
mk("setup", T("إعداد التذاكر", "Ticket setup"), active === "setup") +
"</div>";
}
function renderMine() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("mine") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
try { if (typeof render === "function") { render(); return; } } catch (e) {}
}
function setupView() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("setup") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
var paint = function () {
try {
v.innerHTML = tabsBar("setup") + (typeof viewAdminTickets === "function" ? viewAdminTickets() : '<div class="card empty">—</div>');
if (typeof bindAdminTickets === "function") bindAdminTickets();
} catch (e) {}
};
var chain = [];
try { if (typeof loadAdminTickets === "function") chain.push(Promise.resolve(loadAdminTickets())); } catch (e) {}
try { if (typeof loadAdminTicketConfig === "function") chain.push(Promise.resolve(loadAdminTicketConfig())); } catch (e) {}
Promise.all(chain).then(paint).catch(paint);
}
function addTabs() {
if (!onTickets()) return;
var v = document.getElementById("view");
if (!v) return;
if (document.getElementById("pbTkTabs")) return;
if (!v.firstChild) return;
v.insertAdjacentHTML("afterbegin", tabsBar("mine"));
}
document.addEventListener("click", function (e) {
var b = e.target && e.target.closest ? e.target.closest("[data-pbtk]") : null;
if (!b) return;
var which = b.getAttribute("data-pbtk");
if (which === "setup") { e.preventDefault(); setupView(); }
else { e.preventDefault(); location.hash = "#/tickets"; try { location.reload(); } catch (err) {} }
});
function run() { try { cleanAdmin(); } catch (e) {} try { addServerLink(); } catch (e) {} try { addTabs(); } catch (e) {} }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
else run();
window.addEventListener("hashchange", function () { setTimeout(run, 60); });
try {
var vw = document.getElementById("view") || document.body;
new MutationObserver(function () { run(); }).observe(vw, { childList: true, subtree: true });
} catch (e) {}
setInterval(run, 700);
})();

/* ---- tksep3.js ---- */
(function () {
if (window.__pbTkSep3) return;
window.__pbTkSep3 = 1;
var GUILD_KEY = "promobot_guild";
function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
function T(a, b) { return AR() ? a : b; }
function hash() { return String(location.hash || ""); }
function onAdmin() { var h = hash(); return h.indexOf("#/admin") === 0 && h.indexOf("#/admin/tickets") !== 0; }
function serverId() { var m = hash().match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }
function onTickets() { return hash().indexOf("#/tickets") === 0; }
function cleanAdmin() {
var nav = document.getElementById("navTicketsAdmin");
if (nav) {
try { nav.classList.add("hidden"); } catch (e) {}
nav.style.display = "none";
if (nav.getAttribute("href") !== "#") nav.setAttribute("href", "#");
}
if (!onAdmin()) return;
var links = document.querySelectorAll('#view .tk-actions a[href="#/admin/tickets"]');
for (var i = 0; i < links.length; i++) {
try { links[i].remove(); } catch (e) { if (links[i].parentNode) links[i].parentNode.removeChild(links[i]); }
}
}
function addServerLink() {
var gid = serverId();
if (!gid) return;
var view = document.getElementById("view");
if (!view) return;
if (!view.querySelector(".tag.admin")) return;
if (document.getElementById("pbTkMgr")) return;
var box = document.createElement("div");
box.id = "pbTkMgr";
box.style.cssText = "margin:12px 0 0";
var a = document.createElement("a");
a.id = "pbTkMgrA";
a.className = "btn btn-ghost sm";
a.setAttribute("href", "#/tickets");
a.style.textDecoration = "none";
a.textContent = T("إدارة تذاكر هذا السيرفر", "Manage this server's tickets");
a.addEventListener("click", function () {
try { localStorage.setItem(GUILD_KEY, gid); } catch (e) {}
setTimeout(function () { try { location.reload(); } catch (e) {} }, 30);
});
box.appendChild(a);
var head = view.querySelector(".head");
if (head && head.parentElement) head.parentElement.insertBefore(box, head.nextSibling);
else view.insertBefore(box, view.firstChild);
}
function tabsBar(active) {
var mk = function (id, label, on) {
return '<button class="btn ' + (on ? "btn-primary" : "btn-ghost") + ' sm" data-pbtk="' + id + '">' + label + "</button>";
};
return '<div id="pbTkTabs" style="display:flex;gap:8px;margin:0 0 12px">' +
mk("mine", T("تذاكري", "My tickets"), active === "mine") +
mk("setup", T("إعداد التذاكر", "Ticket setup"), active === "setup") +
"</div>";
}
function renderMine() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("mine") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
try { if (typeof render === "function") { render(); return; } } catch (e) {}
}
function setupView() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("setup") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
var paint = function () {
try {
v.innerHTML = tabsBar("setup") + (typeof viewAdminTickets === "function" ? viewAdminTickets() : '<div class="card empty">—</div>');
if (typeof bindAdminTickets === "function") bindAdminTickets();
} catch (e) {}
};
var chain = [];
try { if (typeof loadAdminTickets === "function") chain.push(Promise.resolve(loadAdminTickets())); } catch (e) {}
try { if (typeof loadAdminTicketConfig === "function") chain.push(Promise.resolve(loadAdminTicketConfig())); } catch (e) {}
Promise.all(chain).then(paint).catch(paint);
}
function addTabs() {
if (!onTickets()) return;
var v = document.getElementById("view");
if (!v) return;
if (document.getElementById("pbTkTabs")) return;
if (!v.firstChild) return;
v.insertAdjacentHTML("afterbegin", tabsBar("mine"));
}
document.addEventListener("click", function (e) {
var b = e.target && e.target.closest ? e.target.closest("[data-pbtk]") : null;
if (!b) return;
var which = b.getAttribute("data-pbtk");
if (which === "setup") { e.preventDefault(); setupView(); }
else { e.preventDefault(); location.hash = "#/tickets"; try { location.reload(); } catch (err) {} }
});
function run() { try { cleanAdmin(); } catch (e) {} try { addServerLink(); } catch (e) {} try { addTabs(); } catch (e) {} }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
else run();
window.addEventListener("hashchange", function () { setTimeout(run, 60); });
try {
var vw = document.getElementById("view") || document.body;
new MutationObserver(function () { run(); }).observe(vw, { childList: true, subtree: true });
} catch (e) {}
setInterval(run, 700);
})();

/* ---- tksep4.js ---- */
(function () {
if (window.__pbTkSep4) return;
window.__pbTkSep4 = 1;
var GUILD_KEY = "promobot_guild";
function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
function T(a, b) { return AR() ? a : b; }
function hash() { return String(location.hash || ""); }
function onAdmin() { var h = hash(); return h.indexOf("#/admin") === 0 && h.indexOf("#/admin/tickets") !== 0; }
function serverId() { var m = hash().match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }
function onTickets() { return hash().indexOf("#/tickets") === 0; }
function cleanAdmin() {
var nav = document.getElementById("navTicketsAdmin");
if (nav) {
try { nav.classList.add("hidden"); } catch (e) {}
nav.style.display = "none";
if (nav.getAttribute("href") !== "#") nav.setAttribute("href", "#");
}
if (!onAdmin()) return;
var links = document.querySelectorAll('#view .tk-actions a[href="#/admin/tickets"]');
for (var i = 0; i < links.length; i++) {
try { links[i].remove(); } catch (e) { if (links[i].parentNode) links[i].parentNode.removeChild(links[i]); }
}
}
function addServerLink() {
var gid = serverId();
if (!gid) return;
var view = document.getElementById("view");
if (!view) return;
if (!view.querySelector(".tag.admin")) return;
if (document.getElementById("pbTkMgr")) return;
var box = document.createElement("div");
box.id = "pbTkMgr";
box.style.cssText = "margin:12px 0 0";
var a = document.createElement("a");
a.id = "pbTkMgrA";
a.className = "btn btn-ghost sm";
a.setAttribute("href", "#/tickets");
a.style.textDecoration = "none";
a.textContent = T("إدارة تذاكر هذا السيرفر", "Manage this server's tickets");
a.addEventListener("click", function () {
try { localStorage.setItem(GUILD_KEY, gid); } catch (e) {}
setTimeout(function () { try { location.reload(); } catch (e) {} }, 30);
});
box.appendChild(a);
var head = view.querySelector(".head");
if (head && head.parentElement) head.parentElement.insertBefore(box, head.nextSibling);
else view.insertBefore(box, view.firstChild);
}
function tabsBar(active) {
var mk = function (id, label, on) {
return '<button class="btn ' + (on ? "btn-primary" : "btn-ghost") + ' sm" data-pbtk="' + id + '">' + label + "</button>";
};
return '<div id="pbTkTabs" style="display:flex;gap:8px;margin:0 0 12px">' +
mk("mine", T("تذاكري", "My tickets"), active === "mine") +
mk("setup", T("إعداد التذاكر", "Ticket setup"), active === "setup") +
"</div>";
}
function renderMine() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("mine") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
try { if (typeof render === "function") { render(); return; } } catch (e) {}
}
function setupView() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("setup") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
var paint = function () {
try {
v.innerHTML = tabsBar("setup") + (typeof viewAdminTickets === "function" ? viewAdminTickets() : '<div class="card empty">—</div>');
if (typeof bindAdminTickets === "function") bindAdminTickets();
} catch (e) {}
};
var chain = [];
try { if (typeof loadAdminTickets === "function") chain.push(Promise.resolve(loadAdminTickets())); } catch (e) {}
try { if (typeof loadAdminTicketConfig === "function") chain.push(Promise.resolve(loadAdminTicketConfig())); } catch (e) {}
Promise.all(chain).then(paint).catch(paint);
}
function addTabs() {
if (!onTickets()) return;
var v = document.getElementById("view");
if (!v) return;
if (document.getElementById("pbTkTabs")) return;
if (!v.firstChild) return;
v.insertAdjacentHTML("afterbegin", tabsBar("mine"));
}
document.addEventListener("click", function (e) {
var b = e.target && e.target.closest ? e.target.closest("[data-pbtk]") : null;
if (!b) return;
var which = b.getAttribute("data-pbtk");
if (which === "setup") { e.preventDefault(); setupView(); }
else { e.preventDefault(); location.hash = "#/tickets"; try { location.reload(); } catch (err) {} }
});
function fixOld() { var a = document.getElementById("pbTkMgrA"); if (a && a.getAttribute("href") !== "#/tickets") a.setAttribute("href", "#/tickets"); }
function run() { try { fixOld(); } catch (e) {} try { cleanAdmin(); } catch (e) {} try { addServerLink(); } catch (e) {} try { addTabs(); } catch (e) {} }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
else run();
window.addEventListener("hashchange", function () { setTimeout(run, 60); });
try {
var vw = document.getElementById("view") || document.body;
new MutationObserver(function () { run(); }).observe(vw, { childList: true, subtree: true });
} catch (e) {}
setInterval(run, 700);
})();

/* ---- tksep5.js ---- */
(function () {
if (window.__pbTkSep5) return;
window.__pbTkSep5 = 1;
var GUILD_KEY = "promobot_guild";
function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
function T(a, b) { return AR() ? a : b; }
function hash() { return String(location.hash || ""); }
function onAdmin() { var h = hash(); return h.indexOf("#/admin") === 0 && h.indexOf("#/admin/tickets") !== 0; }
function serverId() { var m = hash().match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }
function onTickets() { return hash().indexOf("#/tickets") === 0; }
function cleanAdmin() {
var nav = document.getElementById("navTicketsAdmin");
if (nav) {
try { nav.classList.add("hidden"); } catch (e) {}
nav.style.display = "none";
if (nav.getAttribute("href") !== "#") nav.setAttribute("href", "#");
}
if (!onAdmin()) return;
var links = document.querySelectorAll('#view .tk-actions a[href="#/admin/tickets"]');
for (var i = 0; i < links.length; i++) {
try { links[i].remove(); } catch (e) { if (links[i].parentNode) links[i].parentNode.removeChild(links[i]); }
}
}
function addServerLink() {
var gid = serverId();
if (!gid) return;
var view = document.getElementById("view");
if (!view) return;
if (!view.querySelector(".tag.admin")) return;
if (document.getElementById("pbTkMgr")) return;
var box = document.createElement("div");
box.id = "pbTkMgr";
box.style.cssText = "margin:12px 0 0";
var a = document.createElement("a");
a.id = "pbTkMgrA";
a.className = "btn btn-ghost sm";
a.setAttribute("href", "#/tickets");
a.style.textDecoration = "none";
a.textContent = T("إدارة تذاكر هذا السيرفر", "Manage this server's tickets");
a.addEventListener("click", function () {
try { localStorage.setItem(GUILD_KEY, gid); } catch (e) {}
setTimeout(function () { try { location.reload(); } catch (e) {} }, 30);
});
box.appendChild(a);
var head = view.querySelector(".head");
if (head && head.parentElement) head.parentElement.insertBefore(box, head.nextSibling);
else view.insertBefore(box, view.firstChild);
}
function tabsBar(active) {
var mk = function (id, label, on) {
return '<button class="btn ' + (on ? "btn-primary" : "btn-ghost") + ' sm" data-pbtk="' + id + '">' + label + "</button>";
};
return '<div id="pbTkTabs" style="display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px;padding-top:2px;position:relative;z-index:3">' +
mk("mine", T("تذاكري", "My tickets"), active === "mine") +
mk("setup", T("إعداد التذاكر", "Ticket setup"), active === "setup") +
"</div>";
}
function renderMine() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("mine") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
try { if (typeof render === "function") { render(); return; } } catch (e) {}
}
function setupView() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("setup") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
var paint = function () {
try {
v.innerHTML = tabsBar("setup") + (typeof viewAdminTickets === "function" ? viewAdminTickets() : '<div class="card empty">—</div>');
if (typeof bindAdminTickets === "function") bindAdminTickets();
} catch (e) {}
};
var chain = [];
try { if (typeof loadAdminTickets === "function") chain.push(Promise.resolve(loadAdminTickets())); } catch (e) {}
try { if (typeof loadAdminTicketConfig === "function") chain.push(Promise.resolve(loadAdminTicketConfig())); } catch (e) {}
Promise.all(chain).then(paint).catch(paint);
}
function addTabs() {
if (!onTickets()) return;
var v = document.getElementById("view");
if (!v) return;
if (document.getElementById("pbTkTabs")) return;
if (!v.firstChild) return;
v.insertAdjacentHTML("afterbegin", tabsBar("mine"));
try { var hd = v.querySelector('.head'); if (hd) { hd.style.marginTop = '8px'; } } catch (e) {}
}
document.addEventListener("click", function (e) {
var b = e.target && e.target.closest ? e.target.closest("[data-pbtk]") : null;
if (!b) return;
var which = b.getAttribute("data-pbtk");
if (which === "setup") { e.preventDefault(); setupView(); }
else { e.preventDefault(); location.hash = "#/tickets"; try { location.reload(); } catch (err) {} }
});
function run() { try { cleanAdmin(); } catch (e) {} try { addServerLink(); } catch (e) {} try { addTabs(); } catch (e) {} }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
else run();
window.addEventListener("hashchange", function () { setTimeout(run, 60); });
try {
var vw = document.getElementById("view") || document.body;
new MutationObserver(function () { run(); }).observe(vw, { childList: true, subtree: true });
} catch (e) {}
setInterval(run, 700);
})();

/* ---- tksep6.js ---- */
/* PromoBot — تصحيح مسافة تبويبات التذاكر: ما تتداخل مع عنوان الصفحة، وتلتف على الموبايل. */
(function () {
  if (window.__pbTkSep6) return;
  window.__pbTkSep6 = 1;
  var BAR = "display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px;padding-top:2px;position:relative;z-index:3";
  function fix() {
    if (String(location.hash || "").indexOf("#/tickets") !== 0) return;
    var v = document.getElementById("view");
    if (!v) return;
    var t = document.getElementById("pbTkTabs");
    if (t && t.getAttribute("style") !== BAR) t.setAttribute("style", BAR);
    var h = v.querySelector(".head");
    if (h && h.style.marginTop !== "10px") h.style.marginTop = "10px";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix);
  else fix();
  window.addEventListener("hashchange", function () { setTimeout(fix, 80); });
  setInterval(fix, 600);
})();

/* ---- tkq1.js ---- */
(function(){if(window.__pbTkQ)return;window.__pbTkQ=1;
var API="https://promobot.mohammed3032011q.workers.dev";
function t(k){try{return localStorage.getItem(k)||""}catch(e){return""}}
function api(p,o){var h={"content-type":"application/json"},a=t("promobot_token");if(a)h.authorization="Bearer "+a;
return fetch(API+p,{method:(o&&o.method)||"GET",headers:h,body:o&&o.body,credentials:"include",cache:"no-store"}).then(function(r){return r.json().then(function(j){return{ok:r.ok,status:r.status,data:j}})})}
function card(cfg){var g=t("promobot_guild"),ts=(cfg&&cfg.types)||[];if(!ts.length)return"";
var rows=ts.map(function(x,i){var qs=(x.questions||[]).map(function(q){return typeof q==="string"?q:(q.q||"")}).filter(Boolean);var off=!qs.length;
return '<div class="card pad" style="margin-bottom:10px" data-pbq-type="'+i+'"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-size:13.5px">'+(x.name||x.id)+'</b><label style="margin-inline-start:auto;display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-pbq-on '+(off?"":"checked")+'/> أسئلة مفتوحة</label></div><div data-pbq-wrap style="margin-top:8px'+(off?";display:none":"")+'"><textarea data-pbq-qs rows="3" style="width:100%;background:#0b1310;color:inherit;border:1px solid var(--line);border-radius:10px;padding:8px;font-size:12.5px" placeholder="سؤال في كل سطر">'+qs.join("\n")+'</textarea><div style="font-size:11px;color:var(--muted);margin-top:6px">كل سطر = سؤال، وينزل للبوت مع الحفظ.</div></div></div>'}).join("");
return '<section class="card pad" id="pbQCard" style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><b style="font-size:14px">أسئلة التذاكر لكل نوع</b><span style="font-size:11px;color:var(--muted)">أطفئ المفتاح عشان تفتح التذكرة بدون أسئلة</span></div>'+rows+'<div style="display:flex;gap:8px;align-items:center;margin-top:6px"><button class="btn btn-primary sm" data-pbq-save>حفظ الأسئلة</button><span data-pbq-msg style="font-size:12px;color:var(--muted)"></span></div></section>'}
function mount(){if(String(location.hash||"").indexOf("#/tickets")!==0)return;var v=document.getElementById("view");
if(!v||document.getElementById("pbQCard")||!document.getElementById("pbTkTabs"))return;
api("/api/admin/ticket-config?guild="+encodeURIComponent(t("promobot_guild"))).then(function(r){if(!r.ok||!r.data||!r.data.config)return;
var h=card(r.data.config);if(!h)return;var w=document.createElement("div");w.innerHTML=h;
var f=v.querySelector(".grid")||v.querySelector(".head");if(f&&f.parentNode)f.parentNode.insertBefore(w.firstChild,f.nextSibling);bind(r.data.config)}).catch(function(){})}
function bind(cfg){var c=document.getElementById("pbQCard");if(!c)return;
c.addEventListener("change",function(e){var o=e.target.closest("[data-pbq-on]");if(!o)return;var b=o.closest("[data-pbq-type]"),w=b.querySelector("[data-pbq-wrap]");if(w)w.style.display=o.checked?"":"none"});
var s=c.querySelector("[data-pbq-save]");if(s)s.addEventListener("click",function(){save(cfg,c)})}
function save(cfg,c){var g=t("promobot_guild"),m=c.querySelector("[data-pbq-msg]"),ts=JSON.parse(JSON.stringify(cfg.types||[])),bs=c.querySelectorAll("[data-pbq-type]");
for(var i=0;i<bs.length;i++){var b=bs[i],k=Number(b.getAttribute("data-pbq-type")),on=b.querySelector("[data-pbq-on]").checked,tx=(b.querySelector("[data-pbq-qs]")||{}).value||"";
var ls=tx.split("\n").map(function(x){return x.trim()}).filter(Boolean).slice(0,10);if(!ts[k])continue;
if(!on){try{localStorage.setItem("pbq:"+g+":"+ts[k].id,JSON.stringify(ts[k].questions||[]))}catch(e){}ts[k].questions=[]}
else{if(!ls.length){try{var bk=JSON.parse(localStorage.getItem("pbq:"+g+":"+ts[k].id)||"[]");if(bk&&bk.length)ls=bk}catch(e){}}
ts[k].questions=ls.map(function(q){return{q:q,kind:"text",required:true}})}} 
if(m)m.textContent="جاري الحفظ…";
api("/api/admin/ticket-config",{method:"POST",body:JSON.stringify({guild:g,patch:{types:ts}})}).then(function(r){if(m)m.textContent=r.ok?"تم الحفظ، وانرسل للبوت.":("فشل الحفظ: "+((r.data&&(r.data.error||r.data.reason))||r.status))}).catch(function(){if(m)m.textContent="تعذّر الاتصال."})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
window.addEventListener("hashchange",function(){setTimeout(mount,300)});setInterval(mount,1200)})();

/* ---- tkqsave.js ---- */
(function(){if(window.__pbTkQSave)return;window.__pbTkQSave=1;
var API="https://promobot.mohammed3032011q.workers.dev";
function g(k){try{return localStorage.getItem(k)||""}catch(e){return""}}
function api(p,o){if(typeof window.api==="function"){return window.api(p,o).then(function(r){return{ok:r.ok!==false,status:r.status||200,data:r.data||r}})}
return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open((o&&o.method)||"GET",API+p,true);x.setRequestHeader("content-type","application/json");var a=g("promobot_token");if(a)x.setRequestHeader("authorization","Bearer "+a);x.withCredentials=true;x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}res({ok:x.status>=200&&x.status<300,status:x.status,data:j})};x.onerror=function(){rej(new Error("net"))};x.send((o&&o.body)||null)})}
document.addEventListener("click",function(e){
var b=e.target&&e.target.closest?e.target.closest("[data-pbq-save]"):null;if(!b)return;e.preventDefault();
var c=document.getElementById("pbQCard");if(!c)return;var m=c.querySelector("[data-pbq-msg]");
if(m)m.textContent="جاري الحفظ…";
api("/api/admin/ticket-config?guild="+encodeURIComponent(g("promobot_guild"))).then(function(r){
if(!r.ok||!r.data||!r.data.config){if(m)m.textContent="تعذّر تحميل الإعدادات";return null}
var ts=JSON.parse(JSON.stringify(r.data.config.types||[]));
var bs=c.querySelectorAll("[data-pbq-type]");
for(var i=0;i<bs.length;i++){var k=Number(bs[i].getAttribute("data-pbq-type")),on=bs[i].querySelector("[data-pbq-on]").checked;
var tx=(bs[i].querySelector("[data-pbq-qs]")||{}).value||"";
var ls=tx.split("\n").map(function(x){return x.trim()}).filter(Boolean).slice(0,10);
if(!ts[k])continue;
if(!on)ts[k].questions=[];else ts[k].questions=ls.map(function(q){return{q:q,kind:"text",required:true}})}
return api("/api/admin/ticket-config",{method:"POST",body:JSON.stringify({guild:g("promobot_guild"),patch:{types:ts}})});
}).then(function(r){if(!r)return;if(m)m.textContent=r.ok?"تم الحفظ، وانرسل للبوت.":("فشل: "+((r.data&&(r.data.error||r.data.reason))||r.status))}).catch(function(){if(m)m.textContent="تعذّر الاتصال."})},true)})();

/* ---- tkq2.js ---- */
(function(){if(window.__pbTkQ2)return;window.__pbTkQ2=1;
var API="https://promobot.mohammed3032011q.workers.dev";
function t(k){try{return localStorage.getItem(k)||""}catch(e){return""}}
function api(p,o){if(typeof window.api==="function"){return window.api(p,o).then(function(r){return{ok:r.ok!==false,status:r.status||200,data:r.data||r}})}
return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open((o&&o.method)||"GET",API+p,true);x.setRequestHeader("content-type","application/json");var a=t("promobot_token");if(a)x.setRequestHeader("authorization","Bearer "+a);x.withCredentials=true;x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}res({ok:x.status>=200&&x.status<300,status:x.status,data:j})};x.onerror=function(){rej(new Error("net"))};x.send((o&&o.body)||null)})}
function card(cfg){var g=t("promobot_guild"),ts=(cfg&&cfg.types)||[];if(!ts.length)return"";
var rows=ts.map(function(x,i){var qs=(x.questions||[]).map(function(q){return typeof q==="string"?q:(q.q||"")}).filter(Boolean);var off=!qs.length;
return '<div class="card pad" style="margin-bottom:10px" data-pbq-type="'+i+'"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-size:13.5px">'+(x.name||x.id)+'</b><label style="margin-inline-start:auto;display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-pbq-on '+(off?"":"checked")+'/> أسئلة مفتوحة</label></div><div data-pbq-wrap style="margin-top:8px'+(off?";display:none":"")+'"><textarea data-pbq-qs rows="3" style="width:100%;background:#0b1310;color:inherit;border:1px solid var(--line);border-radius:10px;padding:8px;font-size:12.5px" placeholder="سؤال في كل سطر">'+qs.join("\n")+'</textarea><div style="font-size:11px;color:var(--muted);margin-top:6px">كل سطر = سؤال، وينزل للبوت مع الحفظ.</div></div></div>'}).join("");
return '<section class="card pad" id="pbQCard" style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><b style="font-size:14px">أسئلة التذاكر لكل نوع</b><span style="font-size:11px;color:var(--muted)">أطفئ المفتاح عشان تفتح التذكرة بدون أسئلة</span></div>'+rows+'<div style="display:flex;gap:8px;align-items:center;margin-top:6px"><button class="btn btn-primary sm" data-pbq-save>حفظ الأسئلة</button><span data-pbq-msg style="font-size:12px;color:var(--muted)"></span></div></section>'}
function mount(){if(String(location.hash||"").indexOf("#/tickets")!==0)return;var v=document.getElementById("view");
if(!v||document.getElementById("pbQCard")||!document.getElementById("pbTkTabs"))return;
api("/api/admin/ticket-config?guild="+encodeURIComponent(t("promobot_guild"))).then(function(r){if(!r.ok||!r.data||!r.data.config)return;
var h=card(r.data.config);if(!h)return;var w=document.createElement("div");w.innerHTML=h;
var f=v.querySelector(".grid")||v.querySelector(".head");if(f&&f.parentNode)f.parentNode.insertBefore(w.firstChild,f.nextSibling);bind(r.data.config)}).catch(function(){})}
function bind(cfg){var c=document.getElementById("pbQCard");if(!c)return;
c.addEventListener("change",function(e){var o=e.target.closest("[data-pbq-on]");if(!o)return;var b=o.closest("[data-pbq-type]"),w=b.querySelector("[data-pbq-wrap]");if(w)w.style.display=o.checked?"":"none"});
var s=c.querySelector("[data-pbq-save]");if(s)s.addEventListener("click",function(){save(cfg,c)})}
function save(cfg,c){var g=t("promobot_guild"),m=c.querySelector("[data-pbq-msg]"),ts=JSON.parse(JSON.stringify(cfg.types||[])),bs=c.querySelectorAll("[data-pbq-type]");
for(var i=0;i<bs.length;i++){var b=bs[i],k=Number(b.getAttribute("data-pbq-type")),on=b.querySelector("[data-pbq-on]").checked,tx=(b.querySelector("[data-pbq-qs]")||{}).value||"";
var ls=tx.split("\n").map(function(x){return x.trim()}).filter(Boolean).slice(0,10);if(!ts[k])continue;
if(!on){try{localStorage.setItem("pbq:"+g+":"+ts[k].id,JSON.stringify(ts[k].questions||[]))}catch(e){}ts[k].questions=[]}
else{if(!ls.length){try{var bk=JSON.parse(localStorage.getItem("pbq:"+g+":"+ts[k].id)||"[]");if(bk&&bk.length)ls=bk}catch(e){}}
ts[k].questions=ls.map(function(q){return{q:q,kind:"text",required:true}})}} 
if(m)m.textContent="جاري الحفظ…";
api("/api/admin/ticket-config",{method:"POST",body:JSON.stringify({guild:g,patch:{types:ts}})}).then(function(r){if(m)m.textContent=r.ok?"تم الحفظ، وانرسل للبوت.":("فشل الحفظ: "+((r.data&&(r.data.error||r.data.reason))||r.status))}).catch(function(){if(m)m.textContent="تعذّر الاتصال."})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
window.addEventListener("hashchange",function(){setTimeout(mount,300)});setInterval(mount,1200)})();

/* ---- landing16.js ---- */
/* PromoBot — واجهة الزائر غير المسجّل (landing). أيقونات SVG فقط، بلا إيموجي. */
(function () {
  if (window.__pbLd2) return;
  window.__pbLd2 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914406999";
  var GAMES_DATA = {};
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function toLatin(s) { return String(s || "").replace(/[٠-٩]/g, function (d) { return String(ARD.indexOf(d)); }).replace(/[^0-9]/g, ""); }
  function fmt(n) { n = String(n == null ? "" : n).replace(/[^0-9]/g, ""); if (!n) return "—"; var x = Number(n); if (!isFinite(x)) return n; return x.toLocaleString("en-US"); }
  var SKIP = { CODE: 1, PRE: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1 };
  function latinize(root, force) {
    try {
      if (!root) return;
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var n, list = [];
      while ((n = walker.nextNode())) {
        if (n.nodeValue && /[٠-٩]/.test(n.nodeValue)) {
          var p = n.parentNode;
          if (p && SKIP[p.tagName]) continue;
          if (!force && p && p.closest && p.closest('[dir="ltr"], .mono, bdi')) continue;
          list.push(n);
        }
      }
      for (var i = 0; i < list.length; i++) list[i].nodeValue = list[i].nodeValue.replace(/[٠-٩]/g, function (d) { return String(ARD.indexOf(d)); }).replace(/٬/g, ",");
    } catch (e) {}
  }
  function grabStats() {
    var out = { guilds: null, members: null };
    try {
      var v = document.getElementById("view");
      var t = v ? (v.innerText || "") : "";
      var g = t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*سيرفر/) || t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*servers/i);
      var m = t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*عضو/) || t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*members/i);
      if (g) out.guilds = toLatin(g[1]);
      if (m) out.members = toLatin(m[1]);
    } catch (e) {}
    return out;
  }
  function isGuest() { try { return !localStorage.getItem("promobot_token"); } catch (e) { return true; } }
  function isHome() { var h = String(location.hash || "").replace(/^#/, "").split("?")[0]; return h === "" || h === "/"; }

  var IC = {
    ticket: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M12 6v12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    form: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    store: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 8h16l-1 12H5L4 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    gem: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3h12l3 6-9 12L3 9l3-6z"/><path d="M3 9h18M9 3l3 6 3-6M12 9v12"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    tpl: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/></svg>',
    build: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>'
  };
  var state = { feats: null, stats: null, loaded: false };
  var TICKN = 0;

  function style() {
    try {
      var olds = document.querySelectorAll("style");
      for (var q = 0; q < olds.length; q++) {
        var tx = olds[q].textContent || "";
        if (tx.indexOf(".ld2-hero") >= 0 || tx.indexOf(".ld2-sec") >= 0) { if (olds[q].parentNode) olds[q].parentNode.removeChild(olds[q]); }
      }
    } catch (e) {}
    var st = document.createElement("style");
    st.id = "pbLd2CSS";
    st.textContent =
      ".ld2{max-width:1120px;margin:0 auto;padding:6px 14px 118px;font-family:inherit}" +
      "#pbLd2Hero,#pbLd2Hero *{font-family:inherit!important}" +
      "#ld2Sticky{font-family:inherit!important}" +
      ".ld2-tab{font-family:inherit!important}" +
      ".ld2-hero{position:relative;overflow:hidden;border:1px solid rgba(0,255,94,.14);border-radius:26px;padding:44px 30px 34px;background:radial-gradient(90% 130% at 85% -10%,rgba(0,255,94,.16),rgba(0,255,94,0) 60%),linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,0))}" +
      "@media(max-width:760px){.ld2-hero{padding:30px 18px 24px;border-radius:20px}}" +
      ".ld2-eyebrow{display:inline-flex!important;align-items:center;gap:8px!important;font-size:12px;font-weight:800;color:#bfffdb;border:1px solid rgba(0,255,94,.3);background:rgba(0,255,94,.08);border-radius:999px;padding:6px 12px}" +
      ".ld2-dot{width:7px;height:7px;border-radius:50%;background:#00ff5e;box-shadow:0 0 0 4px rgba(0,255,94,.15)}" +
      ".ld2 h1{font-size:46px;line-height:1.18;margin:18px 0 12px;font-weight:900;letter-spacing:-.5px}" +
      ".ld2 h1 em{font-style:normal;color:#00ff5e}" +
      "@media(max-width:760px){.ld2 h1{font-size:30px}}" +
      ".ld2-sub{color:#c6ccd6;font-size:15px;line-height:2;max-width:640px;margin:0 0 22px}" +
      "@media(max-width:760px){.ld2-sub{font-size:13.5px}}" +
      ".ld2-cta{display:flex!important;gap:10px!important;flex-wrap:wrap;align-items:center}" +
      ".ld2-btn{display:inline-flex!important;align-items:center;gap:8px!important;border-radius:14px;padding:13px 22px;font-size:14px;font-weight:900;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b;box-shadow:0 10px 30px rgba(0,255,94,.22)}" +
      ".ld2-btn.ghost{background:transparent;color:#e9eef5;border:1px solid rgba(255,255,255,.16);box-shadow:none}" +
      ".ld2-trust{display:flex!important;gap:14px!important;flex-wrap:wrap;margin-top:18px;color:#8f97a5;font-size:12px}" +
      ".ld2-trust span{display:inline-flex!important;align-items:center;gap:6px!important}" +
      ".ld2-trust svg{width:14px;height:14px;color:#00ff5e}" +
      ".ld2-stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important;margin-top:26px}" +
      "@media(max-width:760px){.ld2-stats{gap:8px!important}}" +
      ".ld2-stat{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 14px;background:rgba(255,255,255,.02);text-align:center}" +
      ".ld2-stat b{display:block!important;font-size:26px;font-weight:900;color:#fff}" +
      "@media(max-width:760px){.ld2-stat b{font-size:19px}}" +
      ".ld2-stat i{font-style:normal;font-size:11.5px;color:#8f97a5}" +
      ".ld2-sec{margin-top:46px}" +
      ".ld2-h2{font-size:24px;font-weight:900;margin:0 0 6px}" +
      "@media(max-width:760px){.ld2-h2{font-size:19px}}" +
      ".ld2-p{color:#8f97a5;font-size:13px;margin:0 0 18px;line-height:1.9}" +
      ".ld2-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}" +
      "@media(max-width:900px){.ld2-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}" +
      "@media(max-width:560px){.ld2-grid{grid-template-columns:1fr!important}}" +
      ".ld2-card{border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px;background:rgba(255,255,255,.02);transition:.18s}" +
      ".ld2-card:hover{border-color:rgba(0,255,94,.35);transform:translateY(-2px)}" +
      ".ld2-ic{width:38px;height:38px;border-radius:12px;display:flex!important;align-items:center;justify-content:center;color:#00ff5e;border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.07);margin-bottom:12px!important}" +
      ".ld2-t{font-size:14.5px;font-weight:900;margin-bottom:6px!important}" +
      ".ld2-d{font-size:12.5px;color:#a9b1bf;line-height:1.95}" +
      ".ld2-tpl{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px!important}" +
      "@media(max-width:760px){.ld2-tpl{grid-template-columns:repeat(2,minmax(0,1fr))!important}}" +
      ".ld2-tplc{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 14px;background:rgba(255,255,255,.02);display:flex!important;align-items:center;gap:10px!important;text-decoration:none;color:inherit}" +
      ".ld2-tplc:hover{border-color:rgba(0,255,94,.35)}" +
      ".ld2-cta2{margin-top:44px;border:1px solid rgba(0,255,94,.18);border-radius:22px;padding:30px 24px;text-align:center;background:radial-gradient(80% 120% at 50% 0%,rgba(0,255,94,.12),rgba(0,0,0,0))}" +
      ".ld2-glow{position:absolute;inset:auto -10% -40% -10%;height:320px;background:radial-gradient(60% 100% at 50% 0%,rgba(0,255,94,.20),rgba(0,255,94,0));filter:blur(30px);pointer-events:none}" +
      ".ld2-rev{opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s ease}" +
      ".ld2-rev.on{opacity:1;transform:none}" +
      "@media(prefers-reduced-motion:reduce){.ld2-rev{opacity:1;transform:none;transition:none}.ld2-tabdot,.ld2-typing span{animation:none!important}}" +
      ".ld2-steps3{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}" +
      "@media(max-width:760px){.ld2-steps3{grid-template-columns:1fr!important}}" +
      ".ld2-step3{border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px;background:rgba(255,255,255,.02);position:relative}" +
      ".ld2-num{width:30px;height:30px;border-radius:50%;display:flex!important;align-items:center;justify-content:center;font-weight:900;font-size:13px;color:#04170b;background:#00ff5e;margin-bottom:10px!important}" +
      ".ld2-tk{border:1px solid rgba(255,255,255,.08);border-radius:18px;overflow:hidden;background:#0d1117}" +
      ".ld2-tkbar{display:flex!important;align-items:center;gap:8px!important;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.07);font-size:12px;color:#9aa3b2}" +
      ".ld2-tkbar i{width:8px;height:8px;border-radius:50%;background:#2f3542;display:inline-block!important;font-style:normal}" +
      ".ld2-tabs{display:flex!important;gap:6px!important;padding:10px 14px 0;flex-wrap:wrap}" +
      ".ld2-tab{font-size:11.5px;font-weight:800;border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:6px 12px;color:#9aa3b2;background:transparent;cursor:pointer}" +
      ".ld2-tab.act{color:#04170b;background:#00ff5e;border-color:#00ff5e}" +
      ".ld2-tkbody{padding:14px}" +
      ".ld2-msg{display:flex!important;gap:10px!important;margin-bottom:12px!important}" +
      ".ld2-av{width:32px;height:32px;border-radius:50%;background:rgba(0,255,94,.15);border:1px solid rgba(0,255,94,.35);display:flex!important;align-items:center;justify-content:center;color:#00ff5e;font-weight:900;font-size:12px;flex:0 0 auto}" +
      ".ld2-mn{font-size:12.5px;font-weight:800;color:#fff;margin-bottom:2px!important}" +
      ".ld2-mn span{font-size:10px;color:#00ff5e;background:rgba(0,255,94,.12);border-radius:5px;padding:1px 5px;margin-inline-start:6px}" +
      ".ld2-mt{font-size:12.5px;color:#c9d0da;line-height:1.9}" +
      ".ld2-embed{border-inline-start:3px solid #00ff5e;background:rgba(255,255,255,.03);border-radius:8px;padding:10px 12px;margin-top:4px}" +
      ".ld2-embed b{display:block!important;font-size:12.5px;color:#fff;margin-bottom:4px!important}" +
      ".ld2-typing{display:inline-flex!important;gap:3px!important;align-items:center}" +
      ".ld2-typing span{width:5px;height:5px;border-radius:50%;background:#00ff5e;opacity:.4;animation:ld2ty 1.1s infinite}" +
      ".ld2-typing span:nth-child(2){animation-delay:.18s}.ld2-typing span:nth-child(3){animation-delay:.36s}" +
      "@keyframes ld2ty{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-2px)}}" +
      ".ld2-why{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}" +
      "@media(max-width:760px){.ld2-why{grid-template-columns:1fr!important}}" +
      ".ld2-whyc{display:flex!important;gap:10px!important;align-items:flex-start;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:14px;background:rgba(255,255,255,.02)}" +
      ".ld2-whyc b{font-size:13px;display:block!important;margin-bottom:3px!important}" +
      ".ld2-whyc span{font-size:12px;color:#a9b1bf;line-height:1.85}" +
      ".ld2-sticky{position:fixed;inset-inline-start:50%;transform:translateX(-50%) translateY(90px);bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:60;display:inline-flex!important;align-items:center;gap:8px!important;border-radius:14px;padding:10px 18px;font-size:13px;font-weight:900;background:#00ff5e;color:#04170b;text-decoration:none;box-shadow:0 14px 40px rgba(0,255,94,.3);opacity:0;transition:.25s}" +
      ".ld2-sticky.on{opacity:1;transform:translateX(-50%) translateY(0)}" +
      "@media(max-width:460px){.ld2-sticky{padding:7px 13px!important;font-size:11.5px!important;border-radius:11px!important;bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;box-shadow:0 10px 26px rgba(0,255,94,.26)!important}}" +
      "@media(prefers-reduced-motion:reduce){.ld2-sticky{transition:none}}" +
      ".ld2-grp{margin-bottom:22px!important}" +
      ".ld2-grph{display:flex!important;align-items:center;gap:10px!important;margin:0 0 10px}" +
      ".ld2-gico{width:30px;height:30px;border-radius:9px;display:flex!important;align-items:center;justify-content:center;color:#00ff5e;border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.07)}" +
      ".ld2-gico svg{width:18px;height:18px}" +
      ".ld2-grpt{font-size:14.5px;font-weight:900}" +
      ".ld2-morebtn{margin-top:8px;font-size:12px;font-weight:800;color:#00ff5e;background:transparent;border:1px solid rgba(0,255,94,.28);border-radius:999px;padding:6px 12px;cursor:pointer}" +
      ".ld2-rest{margin-top:10px;font-size:11.5px;color:#8f97a5;line-height:1.9}" +
      ".ld2-gv{display:grid!important;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)!important;gap:16px!important;align-items:start!important}" +
      "@media(max-width:820px){.ld2-gv{grid-template-columns:1fr!important}}" +
      ".ld2-gvimg{border:1px solid rgba(255,255,255,.09);border-radius:18px;overflow:hidden;background:#0a0e12;display:flex!important;align-items:center!important;justify-content:center!important;min-height:260px}" +
      ".ld2-gvimg img{width:100%;max-width:100%;max-height:460px;height:auto;object-fit:contain;display:block}" +
      ".ld2-gvside{display:flex!important;flex-direction:column!important;gap:12px;align-items:flex-start!important}" +
      ".ld2-gvtabs{display:flex!important;flex-wrap:wrap!important;gap:6px}" +
      ".ld2-gvdesc{margin:0;font-size:13px;color:#a9b1bf;line-height:1.95;border-inline-start:3px solid rgba(0,255,94,.45);padding-inline-start:10px;min-height:52px}" +
      ".ld2-fxtabs{display:flex!important;flex-wrap:wrap!important;gap:6px}" +
      ".ld2-gmore{margin-top:16px}" +
      ".ld2-chip{display:inline-block!important;font-size:11px;font-weight:800;color:#c9d0da;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);border-radius:999px;padding:2px 9px;margin-inline-start:6px;margin-top:4px}" +
      "@media(max-width:760px){.ld2-grp{margin-bottom:26px!important;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,.06)}.ld2-grp:last-child{border-bottom:0}}" +
      ".ld2-cta2 h3{font-size:22px;margin:0 0 8px;font-weight:900}" +
      ".ld2-cta2 p{color:#a9b1bf;font-size:13px;margin:0 0 18px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function tkRow(o) {
    var bd = o.badge ? '<span style="font-size:9.5px;font-weight:900;color:#04170b;background:' + (o.badgeBg || "#00ff5e") + ';border-radius:4px;padding:1px 5px">' + esc(o.badge) + "</span>" : "";
    return '<div style="display:flex;gap:11px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.055)">'
      + '<div style="flex:0 0 38px;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;color:#fff;background:' + o.bg + '">' + esc(o.init) + "</div>"
      + '<div style="min-width:0;flex:1">'
      + '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">'
      + '<b style="font-size:13.5px;font-weight:800;color:' + (o.nameColor || "#f2f3f5") + '">' + esc(o.name) + "</b>" + bd
      + '<span style="font-size:10.5px;color:#949ba4">' + o.time + "</span></div>"
      + '<div style="font-size:12.5px;line-height:1.9;color:#dbdee1;margin-top:4px">' + o.text + "</div>"
      + (o.embed || "") + "</div></div>";
  }
  function tkEmbed(title, line, stars) {
    return '<div style="margin-top:9px;border-inline-start:3px solid #00ff5e;background:rgba(255,255,255,.035);border-radius:8px;padding:10px 12px">'
      + '<b style="display:block;font-size:12.5px;color:#fff;margin-bottom:4px">' + title + "</b>"
      + '<div style="font-size:11.5px;color:#b5bac1;line-height:1.85">' + line + "</div>" + (stars || "") + "</div>";
  }
  function tkNum(m) { return '<span dir="ltr" data-h1keep="1" style="font-variant-numeric:tabular-nums">' + m + "</span>"; }
  function tkHtml(i) {
    var st = '<svg viewBox="0 0 24 24" width="13" height="13" fill="#00ff5e" stroke="none"><path d="M12 2l3 6.5 7 .9-5 4.8 1.2 7L12 17.8 5.8 21.2 7 14.2 2 9.4l7-.9L12 2z"/></svg>';
    var stars = '<div style="display:flex;gap:3px;margin-top:6px">' + st + st + st + st + st + "</div>";
    var MEM = { init: T("م", "M"), name: T("عضو", "Member"), bg: "#5865f2", time: tkNum("12:04") };
    var BOT = { init: "P", name: "PromoBot", badge: "BOT", bg: "#00a838", nameColor: "#00ff5e" };
    var STAFF = { init: T("س", "S"), name: T("سارة", "Sara"), badge: "STAFF", badgeBg: "#f0b232", bg: "#f0b232", nameColor: "#f0b232" };
    function mk(base, extra) { var o = {}; for (var k in base) o[k] = base[k]; for (var k2 in extra) o[k2] = extra[k2]; return o; }
    if (i === 1) {
      return tkRow(mk(BOT, { time: tkNum("12:06"), text: esc(T("تم استلام التذكرة بواسطة سارة.", "Ticket claimed by Sara.")) }))
        + tkRow(mk(STAFF, { time: tkNum("12:07"), text: esc(T("استلمت التذكرة، أطّلع على الطلب الحين وأرد عليك.", "Claimed this ticket, checking your order now and I'll get back to you.")) }));
    }
    if (i === 2) {
      return tkRow(mk(STAFF, { time: tkNum("12:11"), text: esc(T("انحلت المشكلة، أقفل التذكرة.", "All sorted, closing the ticket.")) }))
        + tkRow(mk(BOT, { time: tkNum("12:12"), text: esc(T("أُغلقت التذكرة. قيّم الخدمة من الخاص.", "Ticket closed. Rate the service in DM.")), embed: tkEmbed(esc(T("تقييم 5/5", "Rated 5/5")), esc(T("شكرًا لك، تقييمك يوصل للإدارة.", "Thanks, your rating goes to the team.")), stars) }));
    }
    return tkRow(mk(MEM, { time: tkNum("12:04"), text: esc(T("أبغى مساعدة بخصوص الشراء.", "I need help with a purchase.")) }))
      + tkRow(mk(BOT, { time: tkNum("12:04"), text: esc(T("فتحت لك قناة خاصة. اكتب مشكلتك وفريق الدعم يوصلك.", "Opened a private channel for you. Describe the issue and support will reach you.")), embed: tkEmbed(esc(T("تذكرة", "Ticket")) + " #" + tkNum("0142"), esc(T("النوع: شراء · الأولوية: عادية · الحالة: مفتوحة", "Type: purchase · Priority: normal · Status: open"))) }));
  }

  function bind(root) {
    try {
      var reduce = false;
      try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      var els = root.querySelectorAll(".ld2-rev");
      if (reduce || !("IntersectionObserver" in window)) {
        for (var i = 0; i < els.length; i++) els[i].classList.add("on");
      } else {
        var io = new IntersectionObserver(function (entries) {
          for (var k = 0; k < entries.length; k++) {
            if (entries[k].isIntersecting) {
              (function (el, idx) { setTimeout(function () { el.classList.add("on"); }, (idx % 3) * 90); })(entries[k].target, k);
              io.unobserve(entries[k].target);
            }
          }
        }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
        for (var j = 0; j < els.length; j++) io.observe(els[j]);
      }
      var moreBtns = root.querySelectorAll(".ld2-morebtn");
      for (var b = 0; b < moreBtns.length; b++) {
        moreBtns[b].addEventListener("click", function () {
          try {
            var g = this.getAttribute("data-more");
            var cards = root.querySelectorAll('.ld2-more[data-grp="' + g + '"]');
            for (var c = 0; c < cards.length; c++) cards[c].style.display = "";
            this.style.display = "none";
          } catch (e) {}
        });
      }
      try {
        var fxr = root.querySelector("#ld2Fx");
        if (fxr) {
          fxPaint();
          fxr.addEventListener("click", function (ev) {
            var t2 = ev.target;
            while (t2 && t2 !== fxr && !t2.getAttribute) t2 = t2.parentNode;
            if (!t2 || !t2.getAttribute) return;
            var f = t2.getAttribute("data-fx");
            if (f !== null && f !== undefined && f !== "" && t2.className && String(t2.className).indexOf("ld2-fxtab") >= 0) { FXS.cur = Number(f); fxPaint(); return; }
            var a = t2.getAttribute("data-fx");
            if (a) fxAct(a, t2);
          });
          var prot = fxr.querySelectorAll("[data-p]");
          for (var pp = 0; pp < prot.length; pp++) prot[pp].addEventListener("click", function () { fxAct("prot", this); });
        }
      } catch (e) {}
      var gs = root.querySelector("#ld2Games");
      if (gs) {
        ensureGames();
        try {
          if ("IntersectionObserver" in window) {
            var gio = new IntersectionObserver(function (en) {
              for (var q = 0; q < en.length; q++) if (en[q].isIntersecting) { ensureGames(); gio.unobserve(en[q].target); }
            }, { rootMargin: "300px" });
            gio.observe(gs);
          }
        } catch (e) {}
        var gtabs = root.querySelectorAll(".ld2-gtab");
        for (var gt = 0; gt < gtabs.length; gt++) {
          (function (n) { gtabs[n].addEventListener("click", function () { ensureGames(); paintStage(n); }); })(gt);
        }
        paintStage(0);
        setTimeout(function () { try { paintStage(curStage); } catch (e) {} }, 1500);
      }
      var body = root.querySelector("#ld2TkBody");
      var tabs = root.querySelectorAll(".ld2-tab");
      var idx = 0;
      function show(n) {
        idx = n;
        if (body) body.innerHTML = tkHtml(n);
        for (var t = 0; t < tabs.length; t++) {
          var on = t === n;
          tabs[t].classList.toggle("act", on);
          tabs[t].style.background = on ? "#00ff5e" : "transparent";
          tabs[t].style.borderColor = on ? "#00ff5e" : "rgba(255,255,255,.1)";
          tabs[t].style.color = on ? "#04170b" : "#b5bac1";
        }
      }
      for (var t2 = 0; t2 < tabs.length; t2++) {
        (function (n) { tabs[n].addEventListener("click", function () { try { clearInterval(window.__ld2Tk); } catch (e) {} show(n); }); })(t2);
      }
      if (body) {
        show(0);
        try { clearInterval(window.__ld2Tk); } catch (e) {}
        window.__ld2Tk = setInterval(function () { try { show((idx + 1) % 3); } catch (e) {} }, 4200);
      }
    } catch (e) {}
  }

  function sticky() {
    try {
      if (document.getElementById("ld2Sticky")) return;
      var a = document.createElement("a");
      a.id = "ld2Sticky";
      a.className = "ld2-sticky";
      a.style.fontFamily = "inherit";
      a.href = INVITE;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = T("أضف البوت", "Add the bot");
      document.body.appendChild(a);
      window.__stk = (window.__stk || 0) + 1;
      function coversText() {
        var bad = false;
        try {
          var w = a.offsetWidth, h = a.offsetHeight;
          if (!w || !h) return false;
          var left = (window.innerWidth - w) / 2;
          var bottom = window.innerHeight - 20;
          var top = bottom - h;
          var pts = [[left + 6, top + 6], [left + w - 6, top + 6], [left + 6, bottom - 6], [left + w - 6, bottom - 6], [left + w / 2, top + h / 2], [left + w / 2, top + 5], [left + w / 2, bottom - 5]];
          a.style.visibility = "hidden";
          for (var i = 0; i < pts.length; i++) {
            var cr = document.caretRangeFromPoint ? document.caretRangeFromPoint(pts[i][0], pts[i][1]) : null;
            var node = cr && cr.startContainer;
            if (!node || node.nodeType !== 3 || !node.nodeValue || !node.nodeValue.replace(/\s+/g, "").length) continue;
            var el = node.parentElement;
            if (!el || el.closest("#ld2Sticky")) continue;
            var cs = getComputedStyle(el);
            if (cs.visibility === "hidden" || cs.display === "none" || parseFloat(cs.opacity) === 0) continue;
            bad = true; break;
          }
        } catch (e) { bad = false; }
        a.style.visibility = "";
        return bad;
      }
      var queued = 0;
      function overTicket() {
        try {
          var r = a.getBoundingClientRect();
          if (!r.width) return false;
          var box = document.querySelector("#pbShow .ld2-sec, #ld2TkBody");
          if (!box) return false;
          var b = box.getBoundingClientRect();
          return !(b.bottom < r.top - 8 || b.top > r.bottom + 8 || b.right < r.left - 8 || b.left > r.right + 8);
        } catch (e) { return false; }
      }
      function upd() {
        queued = 0;
        window.__stkUpd = (window.__stkUpd || 0) + 1;
        try {
          var docH = document.documentElement.scrollHeight;
          var nearEnd = (window.scrollY + window.innerHeight) > (docH - 320);
          var show = window.scrollY > 620 && !nearEnd && isGuest() && isHome() && dirUp;
          if (show && cardHit) { show = false; a.setAttribute("data-hc", "card"); }
          else if (show && overTicket()) { show = false; a.setAttribute("data-hc", "ticket"); }
          else a.setAttribute("data-hc", show ? "shown" : "off");
          a.classList.toggle("on", show);
        } catch (e) {}
      }
      var cardHit = false;
      var visMap = null;
      var io = null;
      function observeCards() {
        try {
          if (!("IntersectionObserver" in window)) return;
          if (io) { try { io.disconnect(); } catch (e) {} }
          visMap = new Map();
          var bh = (a.offsetHeight || 46) + 34;
          var topM = Math.max(0, Math.round(window.innerHeight - bh));
          io = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) visMap.set(entries[i].target, entries[i].isIntersecting);
            var any = false;
            visMap.forEach(function (v) { if (v) any = true; });
            cardHit = any;
            onScroll();
          }, { root: null, rootMargin: "-" + topM + "px 0px 0px 0px", threshold: 0 });
          var cards = document.querySelectorAll("#ld2Games .gg, #ld2Games .gm-wrap, #ld2Fx2 .fxc-card, #ld2Fx2 .fxc-cats, .ld2-step3, .ld2-whyc");
          for (var c = 0; c < cards.length; c++) io.observe(cards[c]);
        } catch (e) {}
      }
      var lastY = 0, dirUp = true;
      function onScroll() {
        try {
          var y = window.scrollY || window.pageYOffset || 0;
          if (y > lastY + 6) dirUp = false;
          else if (y < lastY - 6) dirUp = true;
          lastY = y;
        } catch (e) {}
        if (queued) return;
        queued = 1;
        if (window.requestAnimationFrame) requestAnimationFrame(upd); else setTimeout(upd, 80);
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", function () { onScroll(); observeCards(); }, { passive: true });
      setTimeout(function () { observeCards(); upd(); }, 600);
      setTimeout(function () { observeCards(); upd(); }, 2200);
    } catch (e) {}
  }

  var GROUPS = [
    { k: "support", ar: "التذاكر والدعم", en: "Tickets and support", ic: "ticket", keys: ["tickets", "applications", "reports", "reminders"] },
    { k: "admin", ar: "الحماية والإدارة", en: "Protection and admin", ic: "shield", keys: ["protection", "joinGate", "invites", "afk"] },
    { k: "community", ar: "المجتمع والتفاعل", en: "Community and engagement", ic: "users", keys: ["welcome", "reactionRoles", "starboard", "giveaways", "levels", "birthdays", "achievements", "suggestions", "games"] },
    { k: "economy", ar: "الاقتصاد والمتجر", en: "Economy and store", ic: "store", keys: ["store", "streak"] },
    { k: "site", ar: "الإحصاء واللوحة", en: "Stats and dashboard", ic: "chart", keys: ["statsChannels", "counter", "voicePanel", "tempVoice", "autorespond", "scheduled", "boosts", "aiAssistant"] }
  ];
  var ICONS2 = { users: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M21 20c0-2.5-1.7-4.6-4-5.2"/></svg>' };

  function shortLine(txt) {
    var t = String(txt || "").replace(/\s+/g, " ").trim();
    var cut = t.split(/[\u2014\u0614]/)[0];
    if (cut.length > 78) cut = cut.slice(0, 76).replace(/\s+\S*$/, "") + "\u2026";
    return cut || t.slice(0, 78);
  }

  function featGroups() {
    var f = state.feats || [];
    if (!f.length) return '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("وش يسوي لك", "What it does for you")) + '</h2><p class="ld2-p">' + esc(T("جارٍ التحميل…", "Loading…")) + "</p></section>";
    var byKey = {};
    for (var i = 0; i < f.length; i++) byKey[f[i].key] = f[i];
    var html = '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("وش يسوي لك", "What it does for you")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("مجمّعة حسب الاستخدام — من سجل ميزات البوت نفسه.", "Grouped by what you need — straight from the bot's own feature registry.")) + "</p>";
    for (var g = 0; g < GROUPS.length; g++) {
      var grp = GROUPS[g];
      var items = [];
      for (var k = 0; k < grp.keys.length; k++) if (byKey[grp.keys[k]]) items.push(byKey[grp.keys[k]]);
      if (!items.length) continue;
      var icon = ICONS2[grp.ic] || IC[grp.ic] || IC.bolt;
      html += '<div class="ld2-grp"><div class="ld2-grph"><div class="ld2-gico">' + icon + "</div><div class=\"ld2-grpt\">" + esc(T(grp.ar, grp.en)) + "</div></div><div class=\"ld2-grid\">";
      var rest = [];
      for (var m = 0; m < items.length; m++) {
        if (m < 3) {
          html += '<div class="ld2-card ld2-rev"><div class="ld2-t">' + esc(items[m].title_ar || items[m].key) + '</div><div class="ld2-d">' + esc(shortLine(items[m].what_it_does)) + "</div></div>";
        } else { rest.push(items[m]); }
      }
      html += "</div>";
      if (rest.length) {
        html += '<div class="ld2-rest">' + esc(T("أيضًا", "Also")) + ": ";
        for (var r = 0; r < rest.length; r++) html += '<span class="ld2-chip">' + esc(rest[r].title_ar || rest[r].key) + "</span>";
        html += "</div>";
      }
      html += "</div>";
    }
    return html + "</section>";
  }

  var GM_PHASES = [
    { ar: "اللوبي", en: "Lobby" },
    { ar: "الليل", en: "Night" },
    { ar: "النهار", en: "Day" },
    { ar: "التصويت", en: "Vote" },
    { ar: "النتيجة", en: "Result" }
  ];
  var GM_NAMES = [["محمد", "Mohammed"], ["سالم", "Salem"], ["نورة", "Noura"], ["يوسف", "Yousef"], ["مريم", "Mariam"], ["خالد", "Khalid"]];
  var GM_ROLES = [["مافيا", "Mafia"], ["مواطن", "Citizen"], ["مواطن", "Citizen"], ["محقق", "Detective"], ["مواطن", "Citizen"], ["مواطن", "Citizen"]];
  var GM_VOTES = [3, 1, 2, 0, 4, 0];
  var GM = { ph: 0, left: 8, target: 2, t: null };

  function gmLine() {
    var L = [
      ["ستة لاعبين على الطاولة — اكتب .join في الروم والبوت يوزّع الأدوار.", "Six players at the table — type .join and the bot deals the roles."],
      ["المافيا اختارت ضحيتها بالسر… والمدينة نايمة.", "The mafia picked its target in secret… the town sleeps."],
      ["المدينة صحيت — ناقشوا وحدّدوا المشتبه فيهم.", "The town wakes — debate and name your suspects."],
      ["تصويت سري جارٍ — العدّ ظاهر بدون أسماء.", "A secret ballot runs — the tally shows without names."],
      ["المدينة فازت — وكل الأدوار انكشفت على الطاولة.", "The town wins — every role is revealed at the table."]
    ];
    return T(L[GM.ph][0], L[GM.ph][1]);
  }
  function gmMaxV() { var m = 1; for (var i = 0; i < GM.votes.length; i++) if (GM.votes[i] > m) m = GM.votes[i]; return m; }
  function gmPaint(host) {
    try {
      var chip = host.querySelector("#gmChip");
      if (chip) chip.textContent = T(GM_PHASES[GM.ph].ar, GM_PHASES[GM.ph].en);
      var wr = host.querySelector("#gmWrap");
      if (wr) wr.className = "gm-wrap" + (GM.ph === 1 ? " gm-night" : GM.ph === 2 ? " gm-day" : GM.ph === 3 ? " gm-vote" : GM.ph === 4 ? " gm-result" : "");
      var tm = host.querySelector("#gmTimer");
      if (tm) tm.textContent = "0" + GM.left;
      var pl = host.querySelector("#gmPlayers");
      if (pl) {
        pl.style.setProperty("display", "grid", "important");
        pl.style.setProperty("grid-template-columns", window.innerWidth < 430 ? "repeat(2,1fr)" : "repeat(3,1fr)", "important");
        pl.style.setProperty("gap", "8px", "important");
        var mx = gmMaxV(), html = "";
        for (var i = 0; i < GM_NAMES.length; i++) {
          var dead = GM.ph >= 3 && i === GM.target;
          var tgt = GM.ph === 1 && i === GM.target;
          var revealed = GM.ph === 4;
          var votes = GM.ph >= 3 ? GM.votes[i] : 0;
          var ini = T(GM_NAMES[i][0], GM_NAMES[i][1]).slice(0, 1);
          var stTxt = dead ? T("خارج", "Out") : (tgt ? T("مستهدف", "Target") : (votes ? T("أصوات " + votes, votes + " votes") : T("حي", "Alive")));
          var votable = GM.ph === 3 && !dead;
          var tag = votable ? "button" : "div";
          html += "<" + tag + ' class="gm-p' + (dead ? " dead" : "") + (tgt ? " target" : "") + (votable ? " votable" : "") + '"'
            + (votable ? ' type="button" data-gmp="' + i + '" aria-label="' + esc(T("صوّت لـ ", "Vote for ") + T(GM_NAMES[i][0], GM_NAMES[i][1])) + '"' : "")
            + ">"
            + '<div class="gm-av">' + esc(ini) + "</div>"
            + '<div style="flex:1;min-width:0">'
            + '<div class="gm-nm">' + esc(T(GM_NAMES[i][0], GM_NAMES[i][1])) + "</div>"
            + '<div class="gm-role' + (revealed ? " rev" : "") + '"' + (revealed ? ' style="animation-delay:' + (i * 110) + 'ms"' : "") + ">" + esc(revealed ? T(GM_ROLES[i][0], GM_ROLES[i][1]) : T("لاعب", "Player")) + "</div>"
            + (votes ? '<div class="gm-bar"><i style="width:' + Math.round((votes / mx) * 100) + '%"></i></div>' : "")
            + (GM.ph === 3 && votes ? '<i class="gm-vb" style="animation-delay:' + (i * 40) + 'ms">' + votes + "</i>" : "")
            + "</div>"
            + '<span class="gm-st' + (tgt ? " tgt" : "") + (dead ? " out" : "") + '">' + esc(stTxt) + "</span>"
            + "</" + tag + ">";
        }
        pl.innerHTML = html;
        if (GM.ph !== 4) {
          var rr = pl.querySelectorAll(".gm-role");
          for (var q = 0; q < rr.length; q++) { rr[q].textContent = T("لاعب", "Player"); rr[q].className = "gm-role"; rr[q].removeAttribute("style"); }
        }
      }
      var lg = host.querySelector("#gmLog");
      if (lg) {
        var lines = GM.log.length ? GM.log.slice(-3) : [gmLine()];
        var lh = "";
        for (var q = 0; q < lines.length; q++) lh += '<div class="gm-l2" style="animation-delay:' + (q * 70) + 'ms">' + esc(lines[q]) + "</div>";
        lg.innerHTML = lh;
      }
      var bs = host.querySelectorAll(".gm-b");
      for (var k = 0; k < bs.length; k++) bs[k].className = "gm-b" + (Number(bs[k].getAttribute("data-gm")) === GM.ph ? " on" : "");
    } catch (e) {}
  }
  function gmStep(host) {
    GM.left--;
    if (GM.left <= 0) {
      GM.ph = (GM.ph + 1) % GM_PHASES.length;
      GM.left = 8;
      if (GM.ph === 3) GM.votes = GM_VOTES.slice(0);
      GM.log.push(gmLine());
      if (GM.log.length > 8) GM.log.shift();
    }
    gmPaint(host);
  }
  function gmInit(host) {
    try {
      if (!host) return;
      var wrap = host.querySelector("#gmWrap");
      if (!wrap) return;
      if (GM.t) { clearInterval(GM.t); GM.t = null; }
      GM.ph = 0; GM.left = 8;
      GM.votes = GM_VOTES.slice(0);
      GM.log = [gmLine()];
      gmPaint(host);
      wrap.addEventListener("click", function (e) {
        var t = e.target && e.target.closest ? e.target.closest(".gm-b, [data-gmp]") : null;
        if (!t) return;
        var b = t.getAttribute("data-gm");
        if (b !== null && b !== undefined) {
          GM.ph = Number(b) || 0;
          GM.left = 8;
          if (GM.ph === 3) GM.votes = GM_VOTES.slice(0);
          GM.log.push(gmLine());
          if (GM.log.length > 8) GM.log.shift();
          gmPaint(host);
          return;
        }
        var pi = t.getAttribute("data-gmp");
        if (pi !== null && pi !== undefined && GM.ph === 3) {
          var i = Number(pi);
          if (i === GM.target) return;
          GM.votes[i] = Math.min(9, (GM.votes[i] || 0) + 1);
          GM.log.push(T("صوت لـ ", "Vote for ") + T(GM_NAMES[i][0], GM_NAMES[i][1]) + " — " + GM.votes[i]);
          if (GM.log.length > 8) GM.log.shift();
          gmPaint(host);
        }
      });
      GM.t = setInterval(function () { gmStep(host); }, 1000);
      window.addEventListener("resize", function () { try { gmPaint(host); } catch (e) {} }, { passive: true });
    } catch (e) {}
  }

  var GG = [
    { k: "press", ar: "الضغط", en: "Press", cmd: "/press", line: ["رد فعلك السريع — خمس جولات.", "Your fastest reaction — five rounds."] },
    { k: "speed", ar: "السرعة", en: "Speed", cmd: "/speed", line: ["أول من يكتب الكلمة يفوز بالجولة.", "First to type the word wins the round."] },
    { k: "xo", ar: "إكس أو", en: "Tic-tac-toe", cmd: "/xo", line: ["طاولة بأزرار، بدون أي رسوم.", "A button board, no fees."] },
    { k: "connect4", ar: "كونكت 4", en: "Connect 4", cmd: "/connect4", line: ["أربعة على التوالي — ضد لاعب أو البوت.", "Four in a row — against a player or the bot."] },
    { k: "roulette", ar: "روليت", en: "Roulette", cmd: "/roulette", line: ["دوران على الحظ بلا أي رهان.", "A spin of luck, no betting."] },
    { k: "dice", ar: "نرد", en: "Dice", cmd: "/dice", line: ["كل لاعب يرمي بنفسه، بلا رهان.", "Everyone rolls their own, no bets."] }
  ];
  var GGS = {
    press: { st: 0, t0: 0, best: 0, n: 0, tm: null },
    speed: { on: false, t0: 0, w: "", n: 0 },
    xo: { b: ["", "", "", "", "", "", "", "", ""], busy: false },
    c4: { b: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""], busy: false },
    rl: { deg: 0, val: "", spin: false },
    dice: { v: [5, 2, 6], rolling: false }
  };
  var GG_WORDS = [["سريع", "fast"], ["قناة", "channel"], ["رتبة", "role"], ["سيرفر", "server"], ["تذكرة", "ticket"], ["نقاط", "points"]];
  var GG_FACES = { 1: "28% 28%,28% 72%", 2: "", 3: "" };
  function ggNum(v) { return '<bdi dir="ltr" data-h1keep="1">' + esc(String(v)) + "</bdi>"; }
  function ggW(k) {
    if (k === "press") {
      return '<div class="gg-body gg-b2"><button class="gg-pbtn" type="button" data-gg="press" aria-label="' + esc(T("اضغط للبدء", "Tap to start")) + '">'
        + '<span class="gg-ring"></span><b class="gg-pv" id="ggPTxt" data-h1keep="1" dir="ltr">' + esc(T("ابدأ", "Start")) + "</b></button>"
        + '<div class="gg-dots" id="ggPDots"><i></i><i></i><i></i><i></i><i></i></div>'
        + '<div class="gg-who" id="ggPRes" aria-live="polite">' + esc(T("خمس جولات", "Five rounds")) + "</div></div>";
    }
    if (k === "speed") {
      return '<div class="gg-body gg-b2 gg-sp"><div class="gg-sw" id="ggSW">' + esc(T("—", "—")) + '</div>'
        + '<input class="gg-in" id="ggSI" type="text" autocomplete="off" spellcheck="false" placeholder="' + esc(T("اكتب الكلمة", "Type the word")) + '" />'
        + '<div class="gg-who" id="ggSH" aria-live="polite">' + esc(T("اضغط ابدأ", "Tap start")) + "</div>"
        + '<button class="gg-mini" type="button" data-gg="speed">' + esc(T("ابدأ", "Start")) + "</button></div>";
    }
    if (k === "xo") {
      var cs = "";
      for (var i = 0; i < 9; i++) cs += '<button class="c" type="button" data-cell="' + i + '"></button>';
      return '<div class="gg-body gg-b2"><div class="gg-xo2" data-gg="xo">' + cs + "</div>"
        + '<div class="gg-who" id="ggXSt" aria-live="polite">' + esc(T("دورك — أنت X", "Your turn — you are X")) + "</div>"
        + '<button class="gg-mini" type="button" data-gg="xors">' + esc(T("جولة جديدة", "New round")) + "</button></div>";
    }
    if (k === "connect4") {
      var c4 = "";
      for (var j = 0; j < 42; j++) c4 += '<button class="c" type="button" data-cell="' + j + '"></button>';
      return '<div class="gg-body gg-b2"><div class="gg-c42" data-gg="c4">' + c4 + "</div>"
        + '<div class="gg-who" id="ggC4St" aria-live="polite">' + esc(T("دورك — أحمر", "Your turn — red")) + "</div>"
        + '<button class="gg-mini" type="button" data-gg="c4rs">' + esc(T("جولة جديدة", "New round")) + "</button></div>";
    }
    if (k === "roulette") {
      return '<div class="gg-body gg-b2"><div class="gg-w2"><div class="gg-wheel2" id="ggW2"><span></span></div><b class="gg-rv" id="ggRRes" data-h1keep="1" dir="ltr">—</b></div>'
        + '<button class="gg-mini" type="button" data-gg="roulette">' + esc(T("دور", "Spin")) + "</button></div>";
    }
    return '<div class="gg-body gg-b2"><div class="gg-dice2" id="ggD2"><i class="f5"></i><i class="f2"></i><i class="f6"></i></div>'
      + '<button class="gg-mini" type="button" data-gg="dice">' + esc(T("ارمِ", "Roll")) + "</button>"
      + '<div class="gg-who" id="ggDRes" aria-live="polite">5 · 2 · 6</div></div>';
  }
  function ggXoWin(b) {
    var L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (var i = 0; i < L.length; i++) { var a = L[i]; if (b[a[0]] && b[a[0]] === b[a[1]] && b[a[1]] === b[a[2]]) return b[a[0]]; }
    return b.indexOf("") < 0 ? "d" : "";
  }
  function ggXoBot(b) {
    var L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    function tryWin(p) {
      for (var i = 0; i < L.length; i++) {
        var a = L[i], m = [], e = -1;
        for (var j = 0; j < 3; j++) { if (b[a[j]] === p) m.push(a[j]); else if (b[a[j]] === "") e = a[j]; }
        if (m.length === 2 && e >= 0) return e;
      }
      return -1;
    }
    var w = tryWin("O"); if (w >= 0) return w;
    var bl = tryWin("X"); if (bl >= 0) return bl;
    if (b[4] === "") return 4;
    var cor = [0, 2, 6, 8], free = [];
    for (var c = 0; c < 4; c++) if (b[cor[c]] === "") free.push(cor[c]);
    if (free.length) return free[Math.floor(Math.random() * free.length)];
    var any = [];
    for (var q = 0; q < 9; q++) if (b[q] === "") any.push(q);
    return any.length ? any[Math.floor(Math.random() * any.length)] : -1;
  }
  function ggC4Win(b, p) {
    for (var r = 0; r < 6; r++) for (var c = 0; c < 7; c++) {
      var i = r * 7 + c;
      if (b[i] !== p) continue;
      if (c <= 3 && b[i + 1] === p && b[i + 2] === p && b[i + 3] === p) return true;
      if (r <= 2 && b[i + 7] === p && b[i + 14] === p && b[i + 21] === p) return true;
      if (r <= 2 && c <= 3 && b[i + 8] === p && b[i + 16] === p && b[i + 24] === p) return true;
      if (r <= 2 && c >= 3 && b[i + 6] === p && b[i + 12] === p && b[i + 18] === p) return true;
    }
    return false;
  }
  function ggC4Drop(b, col) {
    for (var r = 5; r >= 0; r--) { var i = r * 7 + col; if (b[i] === "") return i; }
    return -1;
  }
  function ggC4Bot(b) {
    for (var c = 0; c < 7; c++) { var i = ggC4Drop(b, c); if (i >= 0) { b[i] = "y"; if (ggC4Win(b, "y")) { b[i] = ""; return c; } b[i] = ""; } }
    for (var c2 = 0; c2 < 7; c2++) { var i2 = ggC4Drop(b, c2); if (i2 >= 0) { b[i2] = "r"; var w = ggC4Win(b, "r"); b[i2] = ""; if (w) return c2; } }
    var order = [3, 2, 4, 1, 5, 0, 6];
    for (var k = 0; k < order.length; k++) if (ggC4Drop(b, order[k]) >= 0) return order[k];
    return -1;
  }
  function ggPaintXo(grid) {
    var st = GGS.xo, btns = grid.querySelectorAll(".c");
    for (var i = 0; i < btns.length; i++) {
      var v = st.b[i];
      btns[i].textContent = v;
      btns[i].className = "c" + (v === "X" ? " x" : v === "O" ? " o" : "");
      btns[i].setAttribute("aria-label", v || T("فارغ", "empty"));
    }
    var el = document.getElementById("ggXSt");
    if (el) {
      var w = ggXoWin(st.b);
      el.textContent = w === "X" ? T("فزت — ثلاث على التوالي", "You won — three in a row") : w === "O" ? T("البوت فاز — جرّب مرة ثانية", "Bot won — try again") : w === "d" ? T("تعادل", "Draw") : T("دورك — أنت X", "Your turn — you are X");
    }
  }
  function ggPaintC4(grid) {
    var st = GGS.c4, btns = grid.querySelectorAll(".c");
    for (var i = 0; i < btns.length; i++) {
      var v = st.b[i];
      btns[i].className = "c" + (v === "r" ? " r" : v === "y" ? " y" : "");
    }
    var el = document.getElementById("ggC4St");
    if (el) {
      if (ggC4Win(st.b, "r")) el.textContent = T("فزت — أربعة على التوالي", "You won — four in a row");
      else if (ggC4Win(st.b, "y")) el.textContent = T("البوت فاز — جرّب مرة ثانية", "Bot won — try again");
      else if (st.b.indexOf("") < 0) el.textContent = T("تعادل — الطاولة امتلت", "Draw — board is full");
      else el.textContent = T("دورك — أحمر", "Your turn — red");
    }
  }
  function ggInit(host) {
    try {
      if (window.__ggDoc) return;
      window.__ggDoc = 1;
      var RM = false;
      try { RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      function pressStep(btn) {
        var st = GGS.press, txt = btn.querySelector(".gg-pv"), res = document.getElementById("ggPRes");
        if (st.st === 0) {
          st.st = 1; st.n = st.n >= 5 ? 1 : st.n + 1;
          btn.className = "gg-pbtn wait";
          if (txt) txt.textContent = T("انتظر…", "Wait…");
          var dots = document.querySelectorAll("#ggPDots i");
          for (var d = 0; d < dots.length; d++) dots[d].className = d < st.n - 1 ? "on" : "";
          if (res) res.textContent = T("جولة " + st.n + " من 5", "Round " + st.n + " of 5");
          var delay = RM ? 900 : 700 + Math.random() * 1600;
          st.tm = setTimeout(function () {
            st.st = 2; st.t0 = (window.performance && performance.now ? performance.now() : Date.now());
            btn.className = "gg-pbtn go";
            if (txt) txt.textContent = T("اضغط!", "Tap!");
          }, delay);
          return;
        }
        if (st.st === 2) {
          var now = (window.performance && performance.now ? performance.now() : Date.now());
          var ms = Math.max(80, Math.round(now - st.t0));
          st.st = 0;
          btn.className = "gg-pbtn";
          if (txt) txt.textContent = (ms / 1000).toFixed(2);
          var dots2 = document.querySelectorAll("#ggPDots i");
          for (var d2 = 0; d2 < dots2.length; d2++) dots2[d2].className = d2 < st.n ? "on" : "";
          if (!st.best || ms < st.best) st.best = ms;
          if (res) res.textContent = T("أفضل نتيجة: ", "Best: ") + (st.best / 1000).toFixed(2) + T(" ث", "s");
        }
      }
      function speedStart(inp, btn) {
        var st = GGS.speed, w = GG_WORDS[Math.floor(Math.random() * GG_WORDS.length)];
        st.on = true; st.w = T(w[0], w[1]); st.t0 = (window.performance && performance.now ? performance.now() : Date.now());
        var wEl = document.getElementById("ggSW"); if (wEl) wEl.textContent = st.w;
        if (inp) { inp.value = ""; inp.disabled = false; inp.focus(); }
        var h = document.getElementById("ggSH"); if (h) h.textContent = T("اكتبها الآن", "Type it now");
        if (btn) btn.textContent = T("من جديد", "Again");
      }
      function speedInput(inp) {
        var st = GGS.speed; if (!st.on) return;
        var val = String(inp.value || "").trim();
        if (!val || val !== st.w) return;
        var now = (window.performance && performance.now ? performance.now() : Date.now());
        var ms = Math.max(120, Math.round(now - st.t0));
        st.on = false; st.n++;
        inp.disabled = true;
        var h = document.getElementById("ggSH");
        if (h) h.textContent = T("صحيح في ", "Correct in ") + (ms / 1000).toFixed(2) + T(" ث · جولات: ", "s · rounds: ") + st.n;
      }
      document.addEventListener("click", function (e) {
        try {
          var t = e.target && e.target.closest ? e.target.closest("[data-gg], [data-cell]") : null;
          if (!t || !t.closest || !t.closest(".gg-grid")) return;
          var cell = t.getAttribute("data-cell");
          if (cell !== null && cell !== undefined) {
            var par = t.parentNode, kind = par.getAttribute("data-gg");
            if (kind === "xo") {
              var i = Number(cell), st = GGS.xo;
              if (st.busy || st.b[i] || ggXoWin(st.b)) return;
              st.b[i] = "X"; ggPaintXo(par);
              if (ggXoWin(st.b)) return;
              st.busy = true;
              setTimeout(function () { var m = ggXoBot(st.b); if (m >= 0) st.b[m] = "O"; st.busy = false; ggPaintXo(par); }, RM ? 120 : 320);
            } else if (kind === "c4") {
              var idx = Number(cell), col = idx % 7, s2 = GGS.c4;
              if (s2.busy || ggC4Win(s2.b, "r") || ggC4Win(s2.b, "y")) return;
              var slot = ggC4Drop(s2.b, col); if (slot < 0) return;
              s2.b[slot] = "r"; ggPaintC4(par);
              if (ggC4Win(s2.b, "r")) return;
              s2.busy = true;
              setTimeout(function () { var bc = ggC4Bot(s2.b); if (bc >= 0) { var s3 = ggC4Drop(s2.b, bc); if (s3 >= 0) s2.b[s3] = "y"; } s2.busy = false; ggPaintC4(par); }, RM ? 150 : 380);
            }
            return;
          }
          var g = t.getAttribute("data-gg");
          if (g === "press") { pressStep(t); return; }
          if (g === "speed") { speedStart(document.getElementById("ggSI"), t); return; }
          if (g === "xors") { GGS.xo.b = ["", "", "", "", "", "", "", "", ""]; GGS.xo.busy = false; ggPaintXo(document.querySelector(".gg-xo2")); return; }
          if (g === "c4rs") { GGS.c4.b = []; for (var q = 0; q < 42; q++) GGS.c4.b.push(""); GGS.c4.busy = false; ggPaintC4(document.querySelector(".gg-c42")); return; }
          if (g === "roulette") {
            var st4 = GGS.rl, wheel = document.getElementById("ggW2"), rv = document.getElementById("ggRRes");
            if (st4.spin) return;
            st4.spin = true;
            st4.deg += 900 + Math.floor(Math.random() * 1440);
            if (wheel) { wheel.style.transition = RM ? "none" : "transform 2.4s cubic-bezier(.12,.72,.06,1)"; wheel.style.transform = "rotate(" + st4.deg + "deg)"; }
            if (rv) rv.textContent = "…";
            setTimeout(function () { st4.spin = false; var v = Math.floor(Math.random() * 37); st4.val = v; if (rv) rv.textContent = String(v); }, RM ? 200 : 2500);
            return;
          }
          if (g === "dice") {
            var st5 = GGS.dice, box = document.getElementById("ggD2"), res = document.getElementById("ggDRes");
            if (st5.rolling) return;
            st5.rolling = true;
            var ticks = RM ? 1 : 10, k = 0;
            var ds = box ? box.querySelectorAll("i") : [];
            var iv = setInterval(function () {
              k++;
              for (var z = 0; z < ds.length; z++) { var f = 1 + Math.floor(Math.random() * 6); ds[z].className = "f" + f; }
              if (k >= ticks) {
                clearInterval(iv);
                st5.v = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
                for (var z2 = 0; z2 < ds.length; z2++) ds[z2].className = "f" + st5.v[z2];
                st5.rolling = false;
                if (res) res.textContent = st5.v.join(" · ") + "  =  " + (st5.v[0] + st5.v[1] + st5.v[2]);
              }
            }, 70);
            return;
          }
        } catch (err) {}
      });
      document.addEventListener("click", function (e) {
        try {
          var b = e.target && e.target.closest ? e.target.closest("[data-play]") : null;
          if (b) { e.preventDefault(); hallOpen(b.getAttribute("data-play")); return; }
          var c = e.target && e.target.closest ? e.target.closest(".gg") : null;
          if (c && e.target.closest(".gg-body") === null) { hallOpen(c.getAttribute("data-game")); }
        } catch (err) {}
      });
      document.addEventListener("input", function (e) { if (e.target && e.target.id === "ggSI") speedInput(e.target); });
      document.addEventListener("keydown", function (e) { if (e.target && e.target.id === "ggSI" && e.key === "Enter") { e.preventDefault(); speedInput(e.target); } });
    } catch (e) {}
  }
  /* ===== قاعة الألعاب: نافذة ملء الشاشة + محرّك لعب حقيقي ===== */
  var HALL = { k: null, open: false, muted: true, actx: null, st: null };
  function hSound(kind) {
    try {
      if (HALL.muted) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!HALL.actx) HALL.actx = new AC();
      var ctx = HALL.actx;
      if (ctx.state === "suspended") ctx.resume();
      var t = ctx.currentTime;
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      var f = kind === "win" ? 660 : kind === "lose" ? 180 : kind === "tick" ? 440 : 320;
      o.type = kind === "win" ? "triangle" : "sine";
      o.frequency.setValueAtTime(f, t);
      if (kind === "win") o.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.18);
      if (kind === "lose") o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.22);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
      o.start(t); o.stop(t + 0.3);
    } catch (e) {}
  }
  function hBest(k) { try { return Number(localStorage.getItem("pbBest_" + k) || 0) || 0; } catch (e) { return 0; } }
  function hSetBest(k, v) { try { if (!hBest(k) || v > hBest(k)) localStorage.setItem("pbBest_" + k, String(v)); } catch (e) {} }
  var HALL_NAMES = [["محمد", "Mohammed"], ["نورة", "Noura"], ["سالم", "Salem"], ["مريم", "Mariam"], ["خالد", "Khalid"], ["يوسف", "Yousef"], ["ليان", "Layan"], ["فهد", "Fahd"], ["سارة", "Sara"], ["عبدالله", "Abdullah"]];
  function hallCss() {
    var R = [
      ".ph-bg{position:fixed;inset:0;z-index:90;background:radial-gradient(120% 90% at 50% 0%,rgba(0,255,94,.13),rgba(4,10,8,.98) 60%),#050a08;display:flex;flex-direction:column;opacity:0;pointer-events:none;transition:opacity .3s;overflow:hidden}",
      ".ph-bg.on{opacity:1;pointer-events:auto}",
      ".ph-bg:before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(0,255,94,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,94,.07) 1px,transparent 1px);background-size:46px 46px;mask-image:radial-gradient(80% 60% at 50% 100%,#000,transparent 78%);-webkit-mask-image:radial-gradient(80% 60% at 50% 100%,#000,transparent 78%);pointer-events:none;animation:phGrid 11s ease-in-out infinite}",
      ".ph-bg:after{content:'';position:absolute;inset:auto 0 -30% 0;height:60%;background:radial-gradient(closest-side,rgba(0,255,94,.18),transparent);pointer-events:none;animation:phBreathe 8s ease-in-out infinite}",
      "@keyframes phGrid{0%,100%{opacity:.5;background-position:0 0,0 0}50%{opacity:1;background-position:0 -9px,9px 0}}",
      "@keyframes phBreathe{0%,100%{opacity:.55;transform:scale(.95)}50%{opacity:1;transform:scale(1.07)}}",
      ".ph-halos{position:absolute;inset:0;overflow:hidden;pointer-events:none}",
      ".ph-halos i{position:absolute;display:block;border-radius:50%;background:radial-gradient(closest-side,rgba(0,255,94,.2),transparent 72%);animation:phDrift 26s ease-in-out infinite}",
      ".ph-halos i:nth-child(1){width:52vw;height:52vw;top:-16%;left:-10%}",
      ".ph-halos i:nth-child(2){width:44vw;height:44vw;bottom:-18%;right:-8%;background:radial-gradient(closest-side,rgba(0,194,255,.15),transparent 72%);animation-duration:36s;animation-delay:-9s}",
      ".ph-halos i:nth-child(3){width:34vw;height:34vw;top:36%;left:44%;animation-duration:46s;animation-delay:-18s;opacity:.85}",
      "@keyframes phDrift{0%{transform:translate3d(0,0,0) scale(1)}33%{transform:translate3d(4vw,-3vh,0) scale(1.14)}66%{transform:translate3d(-3vw,3vh,0) scale(.92)}100%{transform:translate3d(0,0,0) scale(1)}}",
      ".ph-dust{position:absolute;inset:0;overflow:hidden;pointer-events:none}",
      ".ph-dust i{position:absolute;bottom:-12px;width:3px;height:3px;border-radius:50%;background:rgba(0,255,94,.6);box-shadow:0 0 8px rgba(0,255,94,.7);animation:phRise linear infinite}",
      "@keyframes phRise{0%{transform:translateY(0) scale(.7);opacity:0}10%{opacity:.85}70%{opacity:.45}100%{transform:translateY(-96vh) scale(1.15);opacity:0}}",
      ".ph-top{position:relative;z-index:2;display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.08);background:rgba(6,12,10,.72);backdrop-filter:blur(8px)}",
      ".ph-t{font-size:16px;font-weight:900;color:#eef3f8}",
      ".ph-cmd{font-size:11px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.12);border:1px solid rgba(0,255,94,.25);border-radius:6px;padding:2px 7px}",
      ".ph-x,.ph-snd{margin-inline-start:auto;font-family:inherit;font-size:12.5px;font-weight:800;color:#c9d0da;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:8px 12px;cursor:pointer}",
      ".ph-snd{margin-inline-start:0}",
      ".ph-x:hover,.ph-snd:hover{border-color:rgba(0,255,94,.5);color:#fff}",
      ".ph-x:focus-visible,.ph-snd:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}",
      ".ph-body{position:relative;z-index:1;flex:1;display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:26px;padding:22px 28px 30px;overflow:auto;align-items:center}",
      ".ph-main{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;min-width:0}",
      ".ph-side{align-self:center;display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:18px;background:linear-gradient(180deg,rgba(0,255,94,.08),rgba(255,255,255,.02));border:1px solid rgba(0,255,94,.16);box-shadow:0 22px 55px rgba(0,0,0,.4)}",
      ".ph-pname{font-size:19px;font-weight:900;color:#eef3f8}",
      ".ph-pcmd{align-self:flex-start;font-size:11px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.12);border:1px solid rgba(0,255,94,.25);border-radius:6px;padding:2px 7px}",
      ".ph-pdesc{margin:0;font-size:12.5px;line-height:1.8;color:#9aa4b2}",
      ".ph-pbest{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.08);font-size:12px;font-weight:800;color:#9aa4b2}",
      ".ph-pbest b{font-size:19px;color:#00ff5e;font-variant-numeric:tabular-nums}",
      ".ph-plog{border-top:1px solid rgba(255,255,255,.08);padding-top:10px}",
      ".ph-plh{font-size:11px;font-weight:800;color:#6f7a88;margin-bottom:7px}",
      ".ph-plog ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}",
      ".ph-li{display:flex;align-items:center;gap:9px;font-size:12.5px;font-weight:800;color:#c9d0da}",
      ".ph-ln{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font-size:10px;color:#04170b;background:rgba(0,255,94,.75);flex:0 0 auto}",
      ".ph-lempty{color:#5d6675;font-weight:700}",
      ".ph-score{display:flex;gap:9px;flex-wrap:wrap;justify-content:center}",
      ".ph-s{font-size:13px;font-weight:800;color:#9aa4b2;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:7px 13px}",
      ".ph-s b{font-size:15.5px;color:#00ff5e;font-variant-numeric:tabular-nums;margin-inline-start:6px}",
      ".ph-stage{width:100%;max-width:min(100%,62vw);display:flex;flex-direction:column;align-items:center;gap:16px}",
      ".ph-msg{font-size:13.5px;font-weight:800;color:#c9d0da;min-height:22px;text-align:center}"

      ,".ph-btn{font-family:inherit;font-size:16px;font-weight:900;color:#04170b;background:#00ff5e;border:0;border-radius:12px;padding:14px 30px;cursor:pointer;transition:transform .15s,box-shadow .25s}",
      ".ph-btn:hover{box-shadow:0 10px 28px rgba(0,255,94,.35)}",
      ".ph-btn:active{transform:scale(.97)}",
      ".ph-btn:focus-visible{outline:2px solid #00ff5e;outline-offset:3px}",
      ".ph-big{width:200px;height:200px;border-radius:50%;border:3px solid rgba(0,255,94,.5);background:radial-gradient(circle at 50% 40%,rgba(0,255,94,.18),rgba(0,255,94,.03));display:grid;place-items:center;cursor:pointer;font-family:inherit;font-size:28px;font-weight:900;color:#00ff5e;transition:transform .12s,border-color .25s,box-shadow .25s}",
      ".ph-big.go{border-color:#00ff5e;box-shadow:0 0 52px rgba(0,255,94,.55);background:radial-gradient(circle at 50% 40%,rgba(0,255,94,.42),rgba(0,255,94,.08))}",
      ".ph-big:active{transform:scale(.96)}",
      ".ph-in{width:100%;max-width:360px;font-family:inherit;font-size:19px;font-weight:800;text-align:center;color:#eef3f8;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:13px;outline:none}",
      ".ph-in:focus{border-color:rgba(0,255,94,.6);box-shadow:0 0 0 4px rgba(0,255,94,.12)}",
      ".ph-word{font-size:clamp(26px,3vw,38px);font-weight:900;color:#fff;letter-spacing:.5px}",
      ".ph-xo{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important;width:min(100%,560px,62vh)!important}",
      ".ph-xo button{width:100%;aspect-ratio:1;border-radius:16px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);font-family:inherit;font-size:clamp(30px,4vw,54px);font-weight:900;color:#7d8794;cursor:pointer;display:grid;place-items:center;transition:background .2s,color .2s,transform .12s}",
      ".ph-xo button:hover{background:rgba(255,255,255,.08)}",
      ".ph-xo button.x{color:#00ff5e;background:rgba(0,255,94,.14);border-color:rgba(0,255,94,.4);text-shadow:0 0 22px rgba(0,255,94,.6)}",
      ".ph-xo button.o{color:#00c2ff;background:rgba(0,194,255,.14);border-color:rgba(0,194,255,.4);text-shadow:0 0 22px rgba(0,194,255,.6)}",
      ".ph-xo button:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}",
      ".ph-c4{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:6px!important;width:min(100%,700px,66vh)!important;padding:12px;border-radius:18px;background:rgba(0,194,255,.06);border:1px solid rgba(0,194,255,.18)}",
      ".ph-c4 button{width:100%;aspect-ratio:1;border-radius:50%;border:0;padding:0;cursor:pointer;background:rgba(255,255,255,.08);transition:background .2s,transform .2s,box-shadow .3s}",
      ".ph-c4 button.r{background:#ff5a5a;box-shadow:0 0 16px rgba(255,90,90,.6);animation:phDrop .3s ease-out}",
      ".ph-c4 button.y{background:#ffd166;box-shadow:0 0 16px rgba(255,209,102,.55);animation:phDrop .3s ease-out}",
      "@keyframes phDrop{from{transform:translateY(-18px);opacity:.4}to{transform:none;opacity:1}}",
      ".ph-wheel{width:clamp(260px,26vw,420px);height:clamp(260px,26vw,420px);border-radius:50%;background:repeating-conic-gradient(from 0deg,#00ff5e 0 9deg,#16202a 9deg 18deg);position:relative;box-shadow:inset 0 0 0 5px rgba(0,0,0,.4),0 24px 60px rgba(0,0,0,.5)}",
      ".ph-wheel:after{content:'';position:absolute;top:-11px;left:50%;transform:translateX(-50%);border-left:11px solid transparent;border-right:11px solid transparent;border-top:16px solid #00ff5e;filter:drop-shadow(0 0 7px rgba(0,255,94,.9))}",
      ".ph-wheel span{position:absolute;inset:32%;border-radius:50%;background:#070d0a;display:grid;place-items:center;font-size:clamp(30px,4vw,46px);font-weight:900;color:#eef3f8;box-shadow:0 0 0 2px rgba(255,255,255,.12)}",
      ".ph-dice{display:flex;gap:20px}",
      ".ph-dice i{width:clamp(90px,9vw,150px);height:clamp(90px,9vw,150px);border-radius:16px;background:#e7ecf3;position:relative;display:block;box-shadow:0 14px 30px rgba(0,0,0,.45)}",
      ".ph-dice i:after{content:'';position:absolute;inset:0;border-radius:16px;background-repeat:no-repeat;background-position:center;background-size:74% 74%}"

      ,".ph-dice i.f1:after{background-image:radial-gradient(circle at 50% 50%,#04170b 13%,transparent 13.6%)}",
      ".ph-dice i.f2:after{background-image:radial-gradient(circle at 30% 30%,#04170b 12.5%,transparent 13.1%),radial-gradient(circle at 70% 70%,#04170b 12.5%,transparent 13.1%)}",
      ".ph-dice i.f3:after{background-image:radial-gradient(circle at 28% 28%,#04170b 12%,transparent 12.6%),radial-gradient(circle at 50% 50%,#04170b 12%,transparent 12.6%),radial-gradient(circle at 72% 72%,#04170b 12%,transparent 12.6%)}",
      ".ph-dice i.f4:after{background-image:radial-gradient(circle at 28% 28%,#04170b 11.5%,transparent 12.1%),radial-gradient(circle at 72% 28%,#04170b 11.5%,transparent 12.1%),radial-gradient(circle at 28% 72%,#04170b 11.5%,transparent 12.1%),radial-gradient(circle at 72% 72%,#04170b 11.5%,transparent 12.1%)}",
      ".ph-dice i.f5:after{background-image:radial-gradient(circle at 26% 26%,#04170b 11%,transparent 11.6%),radial-gradient(circle at 74% 26%,#04170b 11%,transparent 11.6%),radial-gradient(circle at 50% 50%,#04170b 11%,transparent 11.6%),radial-gradient(circle at 26% 74%,#04170b 11%,transparent 11.6%),radial-gradient(circle at 74% 74%,#04170b 11%,transparent 11.6%)}",
      ".ph-dice i.f6:after{background-image:radial-gradient(circle at 28% 26%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 28% 50%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 28% 74%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 72% 26%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 72% 50%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 72% 74%,#04170b 10.5%,transparent 11.1%)}",
      ".ph-flash{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:3}",
      ".ph-flash.win{animation:phWin .8s ease-out}",
      ".ph-flash.lose{animation:phLose .8s ease-out}",
      "@keyframes phWin{0%{opacity:1;background:radial-gradient(circle at 50% 45%,rgba(0,255,94,.42),transparent 62%)}100%{opacity:0}}",
      "@keyframes phLose{0%{opacity:1;background:radial-gradient(circle at 50% 45%,rgba(255,80,80,.38),transparent 62%)}100%{opacity:0}}",
      ".ph-stage.shake{animation:phShake .42s cubic-bezier(.36,.07,.19,.97)}",
      "@keyframes phShake{10%,90%{transform:translateX(-3px)}20%,80%{transform:translateX(5px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}",
      ".ph-fin{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}",
      ".ph-fint{font-size:clamp(26px,3.6vw,42px);font-weight:900;color:#00ff5e;text-shadow:0 0 34px rgba(0,255,94,.5);line-height:1.2}",
      ".ph-finv{font-size:clamp(15px,1.6vw,21px);font-weight:900;color:#eef3f8}",
      ".ph-finb{font-size:12.5px;font-weight:800;color:#9aa4b2;margin-bottom:10px}",
      "@media(max-width:880px){.ph-body{grid-template-columns:1fr;gap:16px;padding:16px 14px 26px;align-items:start}.ph-main{order:1}.ph-side{order:2;width:100%}.ph-stage{max-width:100%}.ph-halos i:nth-child(1){width:95vw;height:95vw}}",
      "@media(max-width:430px){.ph-xo{gap:7px!important}.ph-c4{gap:4px!important;padding:8px!important}.ph-dice{gap:12px}.ph-big{width:150px;height:150px;font-size:23px}.ph-t{font-size:14px}}",
      "@media(prefers-reduced-motion:reduce){.ph-halos i,.ph-dust i,.ph-bg:before,.ph-bg:after{animation:none!important}.ph-bg,.ph-c4 button.r,.ph-c4 button.y,.ph-flash.win,.ph-flash.lose,.ph-stage.shake{transition:none;animation:none}}"
    ];
    return "<style>" + R.join("") + "</style>";
  }
  function hallHtml() {
    var dust = "";
    for (var i = 0; i < 16; i++) {
      dust += '<i style="left:' + (2 + Math.round(Math.random() * 96)) + '%;animation-duration:' + (9 + Math.round(Math.random() * 9)) + 's;animation-delay:-' + Math.round(Math.random() * 12) + 's"></i>';
    }
    return hallCss()
      + '<div class="ph-bg" id="phBg" role="dialog" aria-modal="true" aria-label="' + esc(T("قاعة الألعاب", "Game hall")) + '">'
      + '<div class="ph-halos" aria-hidden="true"><i></i><i></i><i></i></div>'
      + '<div class="ph-dust" aria-hidden="true">' + dust + "</div>"
      + '<div class="ph-flash" id="phFlash"></div>'
      + '<div class="ph-top"><span class="ph-t" id="phTitle">' + esc(T("لعبة", "Game")) + '</span><span class="ph-cmd" id="phCmd">/press</span>'
      + '<button class="ph-snd" id="phSnd" type="button" aria-pressed="false">' + esc(T("الصوت: مكتوم", "Sound: off")) + "</button>"
      + '<button class="ph-x" id="phX" type="button">' + esc(T("إغلاق", "Close")) + "</button></div>"
      + '<div class="ph-body"><div class="ph-main"><div class="ph-score" id="phScore"></div><div class="ph-stage" id="phStage"></div><div class="ph-msg" id="phMsg" aria-live="polite"></div></div><aside class="ph-side" id="phSide"></aside></div></div>';
  }
  function hallMount(host) {
    try {
      if (document.getElementById("phBg")) return;
      var d = document.createElement("div");
      d.innerHTML = hallHtml();
      while (d.firstChild) document.body.appendChild(d.firstChild);
      var bg = document.getElementById("phBg");
      bg.addEventListener("click", function (e) {
        if (e.target === bg) hallClose();
        var x = e.target.closest ? e.target.closest("#phX") : null;
        if (x) hallClose();
        var s = e.target.closest ? e.target.closest("#phSnd") : null;
        if (s) {
          HALL.muted = !HALL.muted;
          s.textContent = HALL.muted ? T("الصوت: مكتوم", "Sound: off") : T("الصوت: مفعّل", "Sound: on");
          s.setAttribute("aria-pressed", HALL.muted ? "false" : "true");
          if (!HALL.muted) hSound("tick");
        }
        var ag = e.target.closest ? e.target.closest('[data-ph="again"]') : null;
        if (ag) hallOpen(HALL.k);
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && HALL.open) hallClose(); });
    } catch (e) {}
  }
  function hallClose() {
    try {
      HALL.open = false;
      var bg = document.getElementById("phBg");
      if (bg) bg.className = "ph-bg";
      document.documentElement.style.overflow = "";
    } catch (e) {}
  }
  function hallScore(parts) {
    var el = document.getElementById("phScore");
    if (!el) return;
    var h = "";
    for (var i = 0; i < parts.length; i++) h += '<span class="ph-s">' + esc(parts[i][0]) + "<b>" + esc(parts[i][1]) + "</b></span>";
    el.innerHTML = h;
  }
  function hallPanel() {
    var el = document.getElementById("phSide");
    if (!el) return;
    var m = HALL_META[HALL.k];
    if (!m) return;
    var st = HALL.st || { best: 0, log: [] };
    var log = st.log || [], rows = "";
    for (var i = 0; i < log.length; i++) rows += '<li class="ph-li"><span class="ph-ln">' + (i + 1) + '</span><span>' + esc(log[i]) + "</span></li>";
    if (!rows) rows = '<li class="ph-li ph-lempty">' + esc(T("ما فيه نتائج بعد", "No results yet")) + "</li>";
    el.innerHTML = '<div class="ph-pname">' + esc(T(m.ar, m.en)) + "</div>"
      + '<div class="ph-pcmd">' + esc(m.cmd) + "</div>"
      + '<p class="ph-pdesc">' + esc(T(m.d[0], m.d[1])) + "</p>"
      + '<div class="ph-pbest"><span>' + esc(T("أفضل نتيجة", "Best score")) + "</span><b>" + esc(String(st.best || 0)) + "</b></div>"
      + '<div class="ph-plog"><div class="ph-plh">' + esc(T("آخر الجولات", "Last rounds")) + "</div><ul>" + rows + "</ul></div>";
  }
  function hallLog(t) {
    try {
      var st = HALL.st;
      if (!st) return;
      st.log = st.log || [];
      st.log.unshift(t);
      if (st.log.length > 3) st.log.length = 3;
      hallPanel();
    } catch (e) {}
  }
  function hallMsg(t) { var m = document.getElementById("phMsg"); if (m) m.textContent = t; }
  function hallStage(html) { var s = document.getElementById("phStage"); if (s) s.innerHTML = html; }
  function hallFlash(kind) {
    try {
      var f = document.getElementById("phFlash");
      if (f) { f.className = "ph-flash " + kind; setTimeout(function () { f.className = "ph-flash"; }, 820); }
      var s = document.getElementById("phStage");
      if (s) {
        s.classList.remove("shake");
        void s.offsetWidth;
        s.classList.add("shake");
        setTimeout(function () { s.classList.remove("shake"); }, 470);
      }
    } catch (e) {}
  }

  try { window.__hallMount = hallMount; window.__hallOpen = hallOpen; } catch (e) {}
  var HALL_META = {
    press: { ar: "الضغط", en: "Press", cmd: "/press", rounds: 5, d: ["اضغط أول ما يتحول الزر للأخضر، ونقاطك على سرعة ردك.", "Tap the moment it turns green. Your score is your reaction speed."] },
    speed: { ar: "السرعة", en: "Speed", cmd: "/speed", rounds: 5, d: ["تطلع كلمة وتكتبها بأسرع ما تقدر، والمتوسط يحدد نتيجتك.", "A word appears. Type it fast; your average sets the score."] },
    xo: { ar: "إكس أو", en: "Tic-tac-toe", cmd: "/xo", rounds: 3, d: ["ثلاث جولات ضد بوت يفوز إن قدر ويسد عليك.", "Three rounds against a bot that wins when it can and blocks you."] },
    connect4: { ar: "كونكت 4", en: "Connect 4", cmd: "/connect4", rounds: 3, d: ["أربع حبات على خط واحد تفوز. ترص أحمر والبوت أصفر.", "Four in a row wins. You drop red, the bot drops yellow."] },
    roulette: { ar: "روليت", en: "Roulette", cmd: "/roulette", rounds: 5, d: ["خمس لفات، ومجموع الأرقام اللي تطلع هو نقاطك.", "Five spins. The numbers you land on add up to your score."] },
    dice: { ar: "نرد", en: "Dice", cmd: "/dice", rounds: 5, d: ["خمس رميات بثلاث حجارة، ومجموع العيون هو نقاطك.", "Five rolls of three dice. The pips add up to your score."] }
  };
  function hallOpen(k) {
    try {
      if (!HALL_META[k]) return;
      hallMount();
      HALL.k = k; HALL.open = true;
      var bg = document.getElementById("phBg");
      if (!bg) return;
      bg.className = "ph-bg on";
      try { document.documentElement.style.overflow = "hidden"; } catch (e) {}
      var m = HALL_META[k];
      var t = document.getElementById("phTitle"); if (t) t.textContent = T(m.ar, m.en);
      var c = document.getElementById("phCmd"); if (c) c.textContent = m.cmd;
      HALL.st = { round: 1, rounds: m.rounds, score: 0, best: hBest(k), acc: 0, t0: 0, phase: 0, board: null, busy: false, log: [] };
      hallScore([[T("الجولة", "Round"), "1/" + m.rounds], [T("النقاط", "Score"), "0"], [T("أفضل", "Best"), String(HALL.st.best)]]);
      hallMsg("");
      hallPanel();
      if (k === "press") hallPress();
      else if (k === "speed") hallSpeed();
      else if (k === "xo") hallXo();
      else if (k === "connect4") hallC4();
      else if (k === "roulette") hallRoulette();
      else hallDice();
    } catch (e) {}
  }
  function hallTick() {
    var m = HALL_META[HALL.k], st = HALL.st;
    hallScore([[T("الجولة", "Round"), Math.min(st.round, st.rounds) + "/" + m.rounds], [T("النقاط", "Score"), String(st.score)], [T("أفضل", "Best"), String(st.best)]]);
  }
  function hallDone(label, val) {
    var st = HALL.st;
    if (st.score > st.best) { st.best = st.score; hSetBest(HALL.k, st.score); }
    hallTick();
    hallPanel();
    hallStage('<div class="ph-fin"><div class="ph-fint">' + esc(label) + "</div>"
      + '<div class="ph-finv">' + esc(val) + "</div>"
      + '<div class="ph-finb">' + esc(T("أفضل نتيجة", "Best score")) + ": " + esc(String(st.best)) + "</div>"
      + '<button class="ph-btn" data-ph="again" type="button">' + esc(T("العب مرة ثانية", "Play again")) + "</button></div>");
  }
  /* ---- الضغط ---- */
  function hallPress() {
    var st = HALL.st;
    hallStage('<button class="ph-big" id="phPress" type="button">' + esc(T("ابدأ", "Start")) + "</button>");
    var b = document.getElementById("phPress");
    if (!b) return;
    st.phase = 0;
    b.addEventListener("click", function () {
      if (st.phase === 0) {
        st.phase = 1;
        b.className = "ph-big";
        b.textContent = T("انتظر…", "Wait…");
        hallMsg(T("لا تضغط قبل الأخضر", "Don't tap before green"));
        var delay = 700 + Math.random() * 1900;
        setTimeout(function () {
          if (!HALL.open) return;
          st.phase = 2;
          st.t0 = (window.performance && performance.now ? performance.now() : Date.now());
          b.className = "ph-big go";
          b.textContent = T("اضغط!", "Tap!");
          hallMsg(T("الآن!", "Now!"));
          hSound("tick");
        }, delay);
        return;
      }
      if (st.phase === 1) { hallMsg(T("بدري! انتظر الأخضر", "Too early! wait for green")); hSound("lose"); return; }
      if (st.phase === 2) {
        var ms = Math.max(80, Math.round((window.performance && performance.now ? performance.now() : Date.now()) - st.t0));
        var pts = Math.max(1, Math.round((2000 - ms) / 100));
        st.score += pts;
        st.round++;
        hSound("win");
        if (st.round > st.rounds) { hallDone(T("خلصت الجولات", "Rounds done"), T("نقاطك: ", "Your score: ") + st.score); return; }
        hallTick();
        hallLog((ms / 1000).toFixed(2) + T(" ث", "s"));
        hallMsg((ms / 1000).toFixed(2) + T(" ث", "s") + " · " + T("الجولة ", "Round ") + st.round);
        st.phase = 0;
        b.className = "ph-big";
        b.textContent = (ms / 1000).toFixed(2);
      }
    });
  }
  /* ---- السرعة ---- */
  function hallSpeed() {
    var st = HALL.st;
    hallStage('<div class="ph-word" id="phWord">—</div><input class="ph-in" id="phIn" type="text" autocomplete="off" spellcheck="false" placeholder="' + esc(T("اكتب الكلمة", "Type the word")) + '" /><button class="ph-btn" id="phStart" type="button">' + esc(T("ابدأ", "Start")) + "</button>");
    var inp = document.getElementById("phIn"), word = document.getElementById("phWord"), btn = document.getElementById("phStart");
    st.acc = 0;
    function start() {
      var w = GG_WORDS[Math.floor(Math.random() * GG_WORDS.length)];
      st.w = T(w[0], w[1]);
      st.t0 = (window.performance && performance.now ? performance.now() : Date.now());
      st.phase = 1;
      if (word) word.textContent = st.w;
      if (inp) { inp.value = ""; inp.disabled = false; inp.focus(); }
      hallMsg(T("اكتبها بأسرع ما تقدر", "Type it fast"));
    }
    if (btn) btn.addEventListener("click", start);
    if (inp) inp.addEventListener("input", function () {
      if (st.phase !== 1) return;
      if (String(inp.value || "").trim() !== st.w) return;
      var ms = Math.max(120, Math.round((window.performance && performance.now ? performance.now() : Date.now()) - st.t0));
      st.acc += ms;
      st.score = Math.max(0, Math.round(100000 / Math.max(400, st.acc)));
      st.round++;
      st.phase = 0;
      inp.disabled = true;
      hSound("win");
      hallTick();
      if (st.round > st.rounds) { hallDone(T("خلصت الكلمات", "Words done"), T("متوسط ", "Average ") + (st.acc / st.rounds / 1000).toFixed(2) + T(" ث للكلمة", "s per word")); return; }
      hallLog((ms / 1000).toFixed(2) + T(" ث", "s"));
      hallMsg((ms / 1000).toFixed(2) + T(" ث · الجولة ", "s · round ") + st.round);
      start();
    });
  }
  /* ---- إكس أو ---- */
  function hallXo() {
    var st = HALL.st;
    st.board = ["", "", "", "", "", "", "", "", ""];
    st.busy = false;
    var cs = "";
    for (var i = 0; i < 9; i++) cs += '<button type="button" data-xc="' + i + '"></button>';
    hallStage('<div class="ph-xo" id="phXo">' + cs + "</div>");
    paintXo();
    var box = document.getElementById("phXo");
    if (box) box.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-xc]") : null;
      if (!b || st.busy) return;
      var i2 = Number(b.getAttribute("data-xc"));
      if (st.board[i2] || ggXoWin(st.board)) return;
      st.board[i2] = "X"; paintXo(); hSound("tick");
      if (ggXoWin(st.board)) return finishXo();
      st.busy = true;
      setTimeout(function () {
        if (!HALL.open) return;
        var mv = ggXoBot(st.board); if (mv >= 0) st.board[mv] = "O";
        st.busy = false; paintXo();
        if (ggXoWin(st.board)) finishXo();
      }, 340);
    });
  }
  function paintXo() {
    var st = HALL.st, box = document.getElementById("phXo");
    if (!box) return;
    var bs = box.querySelectorAll("[data-xc]");
    for (var i = 0; i < bs.length; i++) { var v = st.board[i]; bs[i].textContent = v; bs[i].className = v === "X" ? "x" : v === "O" ? "o" : ""; }
    var w = ggXoWin(st.board);
    if (w === "X") hallMsg(T("فزت الجولة", "You won the round"));
    else if (w === "O") hallMsg(T("البوت فاز الجولة", "Bot won the round"));
    else if (w === "d") hallMsg(T("تعادل", "Draw"));
    else hallMsg(T("دورك — أنت X", "Your turn — you are X"));
  }
  function finishXo() {
    var st = HALL.st, w = ggXoWin(st.board);
    if (w === "X") { st.score += 3; hSound("win"); hallFlash("win"); }
    else if (w === "O") { hSound("lose"); hallFlash("lose"); }
    hallLog(w === "X" ? T("فوز", "Win") : w === "O" ? T("خسارة", "Loss") : T("تعادل", "Draw"));
    st.round++; hallTick();
    if (st.round > st.rounds) { hallDone(T("خلصت الجولات", "Rounds done"), T("نقاطك: ", "Your score: ") + st.score); return; }
    setTimeout(function () { if (HALL.open && HALL.k === "xo") hallXo(); }, 900);
  }
  /* ---- كونكت 4 ---- */
  function hallC4() {
    var st = HALL.st;
    st.board = []; for (var i = 0; i < 42; i++) st.board.push("");
    st.busy = false;
    var cs = "";
    for (var j = 0; j < 42; j++) cs += '<button type="button" data-cc="' + j + '"></button>';
    hallStage('<div class="ph-c4" id="phC4">' + cs + "</div>");
    paintC4();
    var box = document.getElementById("phC4");
    if (box) box.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-cc]") : null;
      if (!b || st.busy) return;
      if (ggC4Win(st.board, "r") || ggC4Win(st.board, "y")) return;
      var col = Number(b.getAttribute("data-cc")) % 7;
      var slot = ggC4Drop(st.board, col); if (slot < 0) return;
      st.board[slot] = "r"; paintC4(); hSound("tick");
      if (ggC4Win(st.board, "r")) return finishC4();
      st.busy = true;
      setTimeout(function () {
        if (!HALL.open) return;
        var bc = ggC4Bot(st.board);
        if (bc >= 0) { var s2 = ggC4Drop(st.board, bc); if (s2 >= 0) st.board[s2] = "y"; }
        st.busy = false; paintC4();
        if (ggC4Win(st.board, "y")) finishC4();
      }, 420);
    });
  }
  function paintC4() {
    var st = HALL.st, box = document.getElementById("phC4");
    if (!box) return;
    var bs = box.querySelectorAll("[data-cc]");
    for (var i = 0; i < bs.length; i++) { var v = st.board[i]; bs[i].className = v === "r" ? "r" : v === "y" ? "y" : ""; }
    if (ggC4Win(st.board, "r")) hallMsg(T("فزت!", "You won!"));
    else if (ggC4Win(st.board, "y")) hallMsg(T("البوت فاز", "Bot won"));
    else hallMsg(T("دورك — أحمر", "Your turn — red"));
  }
  function finishC4() {
    var st = HALL.st;
    if (ggC4Win(st.board, "r")) { st.score += 5; hSound("win"); hallFlash("win"); }
    else { hSound("lose"); hallFlash("lose"); }
    hallLog(ggC4Win(st.board, "r") ? T("فوز", "Win") : T("خسارة", "Loss"));
    st.round++; hallTick();
    if (st.round > st.rounds) { hallDone(T("خلصت الجولات", "Rounds done"), T("نقاطك: ", "Your score: ") + st.score); return; }
    setTimeout(function () { if (HALL.open && HALL.k === "connect4") hallC4(); }, 1100);
  }
  /* ---- روليت ---- */
  function hallRoulette() {
    var st = HALL.st;
    hallStage('<div class="ph-wheel" id="phW"><span id="phWN">—</span></div><button class="ph-btn" id="phSpin" type="button">' + esc(T("دور", "Spin")) + "</button>");
    var w = document.getElementById("phW"), n = document.getElementById("phWN"), b = document.getElementById("phSpin");
    if (b) b.addEventListener("click", function () {
      if (st.busy) return;
      st.busy = true;
      var deg = 900 + Math.floor(Math.random() * 1600);
      if (w) { w.style.transition = "transform 2.6s cubic-bezier(.12,.72,.06,1)"; w.style.transform = "rotate(" + deg + "deg)"; }
      if (n) n.textContent = "…";
      hallMsg(T("تدور…", "Spinning…"));
      setTimeout(function () {
        if (!HALL.open) return;
        var v = Math.floor(Math.random() * 37);
        st.busy = false;
        if (n) n.textContent = String(v);
        st.score += v; st.round++;
        hSound(v % 2 === 0 ? "win" : "tick");
        hallTick();
        if (st.round > st.rounds) { hallDone(T("خلصت اللفات", "Spins done"), T("مجموع الأرقام: ", "Numbers total: ") + st.score); return; }
        hallLog(String(v));
        hallMsg(T("طلع ", "Landed ") + v);
      }, 2700);
    });
  }
  /* ---- نرد ---- */
  function hallDice() {
    var st = HALL.st;
    hallStage('<div class="ph-dice" id="phD"><i class="f5"></i><i class="f2"></i><i class="f6"></i></div><button class="ph-btn" id="phRoll" type="button">' + esc(T("ارمِ", "Roll")) + "</button>");
    var box = document.getElementById("phD"), b = document.getElementById("phRoll");
    if (b) b.addEventListener("click", function () {
      if (st.busy) return;
      st.busy = true;
      var ds = box ? box.querySelectorAll("i") : [], k = 0;
      var iv = setInterval(function () {
        k++;
        for (var z = 0; z < ds.length; z++) ds[z].className = "f" + (1 + Math.floor(Math.random() * 6));
        if (k >= 10) {
          clearInterval(iv);
          var v = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
          for (var z2 = 0; z2 < ds.length; z2++) ds[z2].className = "f" + v[z2];
          var sum = v[0] + v[1] + v[2];
          st.score += sum; st.round++; st.busy = false;
          hSound(sum >= 11 ? "win" : "tick");
          hallTick();
          if (st.round > st.rounds) { hallDone(T("خلصت الرميات", "Rolls done"), T("مجموع النقاط: ", "Total: ") + st.score); return; }
          hallLog(String(sum));
          hallMsg(v.join(" · ") + "  =  " + sum);
        }
      }, 65);
    });
  }

  function ggCards() {
    var out = "";
    for (var i = 0; i < GG.length; i++) {
      out += '<article class="gg" data-game="' + esc(GG[i].k) + '">'
        + '<div class="gg-h"><b>' + esc(T(GG[i].ar, GG[i].en)) + "</b>"
        + '<button class="gg-play" type="button" data-play="' + esc(GG[i].k) + '">' + esc(T("العب", "Play")) + "</button>"
        + '<code>' + esc(GG[i].cmd) + "</code></div>"
        + '<p class="gg-p">' + esc(T(GG[i].line[0], GG[i].line[1])) + "</p>"
        + ggW(GG[i].k)
        + "</article>";
    }
    return out;
  }
  var GG_CSS = "<style>"
    + ".gg-grid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:12px!important;margin-top:14px!important}"
    + "@media(max-width:820px){.gg-grid{grid-template-columns:repeat(2,1fr)!important}}"
    + "@media(max-width:460px){.gg-grid{grid-template-columns:1fr!important}}"
    + ".gg{border:1px solid rgba(255,255,255,.07);border-radius:16px;background:linear-gradient(180deg,#141a21,#0b1014);padding:13px;transition:transform .35s,border-color .35s,box-shadow .35s;position:relative;overflow:hidden}"
    + ".gg:hover{transform:translateY(-3px);border-color:rgba(0,255,94,.35);box-shadow:0 14px 34px rgba(0,0,0,.35)}"
    + ".gg-h{display:flex;align-items:center;gap:8px}"
    + ".gg-h b{font-size:13px;font-weight:900;color:#eef3f8}"
    + ".gg-h code{margin-inline-start:auto;font-family:inherit;font-size:10px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.1);border:1px solid rgba(0,255,94,.22);border-radius:6px;padding:1px 6px}"
    + ".gg-p{font-size:11px;color:#8f99a7;line-height:1.7;margin:6px 0 10px}"
    + ".gg-body{height:96px;border-radius:12px;background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.05);display:grid;place-items:center;position:relative;overflow:hidden}"
    + ".gg-press{position:relative;width:56px;height:56px;display:grid;place-items:center}"
    + ".gg-press span{position:absolute;inset:0;border-radius:50%;border:2px solid rgba(0,255,94,.55);animation:ggRing 1.8s ease-out infinite}"
    + "@keyframes ggRing{0%{transform:scale(.75);opacity:.9}100%{transform:scale(1.25);opacity:0}}"
    + ".gg-press b{font-size:12px;font-weight:900;color:#00ff5e;font-variant-numeric:tabular-nums}"
    + ".gg-dots{position:absolute;bottom:8px;display:flex;gap:4px}"
    + ".gg-dots i{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.15)}"
    + ".gg-dots i.on{background:#00ff5e;box-shadow:0 0 8px rgba(0,255,94,.7)}"
    + ".gg-word{font-size:13px;font-weight:900;color:#eef3f8;margin-bottom:8px}"
    + ".gg-track{width:78%;display:flex;gap:6px;align-items:center}"
    + ".gg-track i{height:6px;border-radius:4px;background:linear-gradient(90deg,#00ff5e,#00c2ff);display:block}"
    + ".gg-track i.a{width:62%;animation:ggGrow 1.6s ease-in-out infinite alternate}"
    + ".gg-track i.b{width:34%;background:rgba(255,255,255,.12)}"
    + "@keyframes ggGrow{from{width:38%}to{width:74%}}"
    + ".gg-who{font-size:10px;color:#8f99a7;margin-top:8px}"
    + ".gg-xo{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:4px!important}"
    + ".gg-xo i{width:24px;height:24px;display:grid;place-items:center;border-radius:6px;background:rgba(255,255,255,.04);font-size:12px;font-weight:900;font-style:normal;color:#7d8794}"
    + ".gg-xo i.x{color:#00ff5e;background:rgba(0,255,94,.12)}"
    + ".gg-xo i.o{color:#00c2ff;background:rgba(0,194,255,.12)}"
    + ".gg-c4{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:3px!important}"
    + ".gg-c4 i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.07);display:block}"
    + ".gg-c4 i.r{background:#ff5a5a;box-shadow:0 0 8px rgba(255,90,90,.5)}"
    + ".gg-c4 i.y{background:#ffd166}"
    + ".gg-wheel{width:52px;height:52px;border-radius:50%;background:conic-gradient(#00ff5e 0 45deg,rgba(255,255,255,.08) 45deg 90deg,#00ff5e 90deg 135deg,rgba(255,255,255,.08) 135deg 180deg,#00ff5e 180deg 225deg,rgba(255,255,255,.08) 225deg 270deg,#00ff5e 270deg 315deg,rgba(255,255,255,.08) 315deg 360deg);animation:ggSpin 6s linear infinite;position:relative}"
    + ".gg-wheel span{position:absolute;inset:16px;border-radius:50%;background:#0b1014}"
    + "@keyframes ggSpin{to{transform:rotate(360deg)}}"
    + ".gg-res{position:absolute;font-size:12px;font-weight:900;color:#eef3f8}"
    + ".gg-dice{display:flex;gap:8px}"
    + ".gg-dice i{width:26px;height:26px;border-radius:7px;background:#e7ecf3;display:block;position:relative;animation:ggTumble 2.4s ease-in-out infinite}"
    + ".gg-dice i:nth-child(2){animation-delay:.3s}.gg-dice i:nth-child(3){animation-delay:.6s}"
    + "@keyframes ggTumble{0%,70%,100%{transform:rotate(0)}80%{transform:rotate(18deg)}90%{transform:rotate(-12deg)}}"
    + ".gg-dice i:after{content:\"\";position:absolute;inset:0;border-radius:7px;background-repeat:no-repeat;background-position:center;background-size:70% 70%}"
    + ".gg-dice i.d5:after{background-image:radial-gradient(circle at 26% 26%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 74% 26%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 50% 50%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 26% 74%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 74% 74%,#04170b 2.4px,transparent 2.6px)}"
    + ".gg-dice i.d2:after{background-image:radial-gradient(circle at 30% 30%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 70% 70%,#04170b 2.4px,transparent 2.6px)}"
    + ".gg-dice i.d6:after{background-image:radial-gradient(circle at 28% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 28% 50%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 28% 74%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 50%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 74%,#04170b 2.2px,transparent 2.4px)}"
    + ".gg-body.gg-b2{height:auto;min-height:122px;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px}"
    + ".gg-pbtn{position:relative;width:58px;height:58px;border-radius:50%;border:2px solid rgba(0,255,94,.5);background:rgba(0,255,94,.07);cursor:pointer;display:grid;place-items:center;transition:transform .15s,border-color .25s,background .25s;font-family:inherit;padding:0}"
    + ".gg-pbtn:active{transform:scale(.94)}"
    + ".gg-pbtn.wait{border-color:rgba(255,209,102,.6);background:rgba(255,209,102,.08)}"
    + ".gg-pbtn.go{border-color:#00ff5e;background:rgba(0,255,94,.22);box-shadow:0 0 22px rgba(0,255,94,.45)}"
    + ".gg-ring{position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(0,255,94,.35);opacity:0}"
    + ".gg-pbtn.go .gg-ring{animation:ggRing2 .9s ease-out infinite;opacity:1}"
    + "@keyframes ggRing2{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.45);opacity:0}}"
    + ".gg-pv{font-size:12px;font-weight:900;color:#00ff5e;font-variant-numeric:tabular-nums}"
    + ".gg-sw{font-size:13px;font-weight:900;color:#eef3f8;letter-spacing:.2px}"
    + ".gg-in{width:100%;max-width:190px;font-family:inherit;font-size:12px;font-weight:700;text-align:center;color:#eef3f8;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:9px;padding:6px 9px;outline:none}"
    + ".gg-in:focus{border-color:rgba(0,255,94,.6);box-shadow:0 0 0 3px rgba(0,255,94,.12)}"
    + ".gg-mini{font-family:inherit;font-size:11px;font-weight:900;color:#04170b;background:#00ff5e;border:0;border-radius:8px;padding:5px 12px;cursor:pointer;transition:transform .15s,box-shadow .25s}"
    + ".gg-mini:hover{box-shadow:0 6px 18px rgba(0,255,94,.3)}"
    + ".gg-mini:active{transform:scale(.96)}"
    + ".gg-xo2{display:grid!important;grid-template-columns:repeat(3,26px)!important;gap:4px!important}"
    + ".gg-xo2 .c{width:26px;height:26px;border-radius:7px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.04);color:#7d8794;font-family:inherit;font-size:12px;font-weight:900;cursor:pointer;display:grid;place-items:center;padding:0;transition:background .2s,color .2s,transform .12s}"
    + ".gg-xo2 .c:hover{background:rgba(255,255,255,.09)}"
    + ".gg-xo2 .c.x{color:#00ff5e;background:rgba(0,255,94,.14);border-color:rgba(0,255,94,.35)}"
    + ".gg-xo2 .c.o{color:#00c2ff;background:rgba(0,194,255,.14);border-color:rgba(0,194,255,.35)}"
    + ".gg-c42{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:3px!important}"
    + ".gg-c42 .c{width:10px;height:10px;border-radius:50%;border:0;padding:0;cursor:pointer;background:rgba(255,255,255,.08);transition:background .2s,transform .2s,box-shadow .3s}"
    + ".gg-c42 .c:hover{background:rgba(255,255,255,.2)}"
    + ".gg-c42 .c.r{background:#ff5a5a;box-shadow:0 0 9px rgba(255,90,90,.5);animation:ggDrop .28s ease-out}"
    + ".gg-c42 .c.y{background:#ffd166;box-shadow:0 0 9px rgba(255,209,102,.45);animation:ggDrop .28s ease-out}"
    + "@keyframes ggDrop{from{transform:translateY(-9px);opacity:.35}to{transform:none;opacity:1}}"
    + ".gg-w2{display:flex;align-items:center;gap:12px}"
    + ".gg-wheel2{width:54px;height:54px;border-radius:50%;background:repeating-conic-gradient(from 0deg,#00ff5e 0 9deg,#16202a 9deg 18deg);position:relative;will-change:transform;box-shadow:inset 0 0 0 2px rgba(0,0,0,.35),0 6px 18px rgba(0,0,0,.35)}"
    + ".gg-wheel2:after{content:\"\";position:absolute;top:-5px;left:50%;transform:translateX(-50%);border-left:5px solid transparent;border-right:5px solid transparent;border-top:7px solid #00ff5e;filter:drop-shadow(0 0 4px rgba(0,255,94,.8))}"
    + ".gg-wheel2 span{position:absolute;inset:17px;border-radius:50%;background:#0b1014;box-shadow:0 0 0 1px rgba(255,255,255,.1)}"
    + ".gg-rv{font-size:15px;font-weight:900;color:#eef3f8;font-variant-numeric:tabular-nums;min-width:26px;text-align:center}"
    + ".gg-rv{font-size:15px;font-weight:900;color:#eef3f8;font-variant-numeric:tabular-nums}"
    + ".gg-dice2{display:flex;gap:8px}"
    + ".gg-dice2 i{width:24px;height:24px;border-radius:6px;background:#e7ecf3;display:block;position:relative}"
    + ".gg-dice2 i:after{content:\"\";position:absolute;inset:0;border-radius:6px;background-repeat:no-repeat;background-position:center;background-size:72% 72%}"
    + ".gg-dice2 i.f1:after{background-image:radial-gradient(circle at 50% 50%,#04170b 2.6px,transparent 2.8px)}"
    + ".gg-dice2 i.f2:after{background-image:radial-gradient(circle at 30% 30%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 70% 70%,#04170b 2.4px,transparent 2.6px)}"
    + ".gg-dice2 i.f3:after{background-image:radial-gradient(circle at 28% 28%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 50% 50%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 72% 72%,#04170b 2.3px,transparent 2.5px)}"
    + ".gg-dice2 i.f4:after{background-image:radial-gradient(circle at 28% 28%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 72% 28%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 28% 72%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 72% 72%,#04170b 2.3px,transparent 2.5px)}"
    + ".gg-dice2 i.f5:after{background-image:radial-gradient(circle at 26% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 74% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 50% 50%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 26% 74%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 74% 74%,#04170b 2.2px,transparent 2.4px)}"
    + ".gg-dice2 i.f6:after{background-image:radial-gradient(circle at 28% 26%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 28% 50%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 28% 74%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 72% 26%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 72% 50%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 72% 74%,#04170b 2.1px,transparent 2.3px)}"
    + ".gg :focus-visible,.gg-pbtn:focus-visible,.gg-mini:focus-visible,.gg-xo2 .c:focus-visible,.gg-c42 .c:focus-visible,.gg-in:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}"
    + "@media(prefers-reduced-motion:reduce){.gg-pbtn.go .gg-ring,.gg-c42 .c.r,.gg-c42 .c.y{animation:none}.gg-wheel2{transition:none!important}}"
    + ".gg-play{font-family:inherit;font-size:10px;font-weight:900;color:#04170b;background:#00ff5e;border:0;border-radius:999px;padding:3px 10px;cursor:pointer;margin-inline-start:auto;transition:transform .15s,box-shadow .25s}"
    + ".gg-play:hover{box-shadow:0 6px 18px rgba(0,255,94,.35)}"
    + ".gg-play:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}"
    + ".gg-h code{margin-inline-start:6px}"
    + "@media(prefers-reduced-motion:reduce){.gg-press span,.gg-wheel,.gg-dice i,.gg-track i.a{animation:none}}"
    + "</style>";

  var GM_CSS = "<style>"
    + ".gm-wrap{position:relative;border:1px solid rgba(255,255,255,.08);border-radius:18px;background:linear-gradient(180deg,#151b22,#0c1116);padding:16px;overflow:hidden}"
    + ".gm-wrap:before{content:\"\";position:absolute;inset:-40% 40% 60% -20%;background:radial-gradient(closest-side,rgba(0,255,94,.16),transparent);pointer-events:none}"
    + ".gm-head{display:flex;align-items:center;gap:9px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.06);position:relative}"
    + ".gm-dot{width:8px;height:8px;border-radius:50%;background:#00ff5e;box-shadow:0 0 12px #00ff5e;animation:gmPulse 1.6s infinite}"
    + "@keyframes gmPulse{0%,100%{opacity:1}50%{opacity:.35}}"
    + ".gm-chip{font-size:11px;font-weight:800;color:#04170b;background:#00ff5e;border-radius:999px;padding:3px 10px;transition:.3s}"
    + ".gm-timer{margin-inline-start:auto;font-variant-numeric:tabular-nums;font-weight:900;font-size:13px;color:#9aa4b2;background:rgba(255,255,255,.06);border-radius:8px;padding:3px 9px}"
    + ".gm-players{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;margin:14px 0!important}"
    + "@media(max-width:430px){.gm-players{grid-template-columns:repeat(2,1fr)!important}}"
    + ".gm-p{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);transition:opacity .5s,filter .5s,border-color .5s,box-shadow .5s,transform .5s}"
    + ".gm-p.dead{opacity:.32;filter:grayscale(1)}"
    + ".gm-p.target{border-color:#ff4d4d;background:rgba(255,60,60,.10);box-shadow:inset 0 0 0 1px #ff4d4d,0 0 22px rgba(255,60,60,.55);animation:gmGlow 1.4s ease-in-out infinite}"
    + "@keyframes gmGlow{0%,100%{box-shadow:inset 0 0 0 1px #ff4d4d,0 0 12px rgba(255,60,60,.4)}50%{box-shadow:inset 0 0 0 1px #ff4d4d,0 0 26px rgba(255,60,60,.75)}}"
    + ".gm-st{flex:0 0 auto;font-size:9.5px;font-weight:900;color:#8b95a3;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:2px 7px;white-space:nowrap}"
    + ".gm-st.tgt{color:#ffd7d7;background:rgba(255,60,60,.18);border-color:rgba(255,80,80,.55)}"
    + ".gm-st.out{color:#8b95a3;background:transparent}"
    + ".gm-av{width:30px;height:30px;flex:0 0 auto;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:900;color:#04170b;background:linear-gradient(135deg,#00ff5e,#00c2ff)}"
    + ".gm-nm{font-size:12px;font-weight:800;color:#e7ecf3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + ".gm-role{font-size:10px;color:#8b95a3}"
    + ".gm-bar{height:3px;border-radius:2px;background:rgba(255,255,255,.08);margin-top:4px;overflow:hidden}"
    + ".gm-bar i{display:block;height:100%;background:#00ff5e;transition:width .6s}"
    + ".gm-phases{display:flex;gap:6px;flex-wrap:wrap;position:relative}"
    + ".gm-b{font-family:inherit;font-size:11.5px;font-weight:800;border-radius:9px;padding:7px 12px;cursor:pointer;border:1px solid rgba(255,255,255,.12);background:transparent;color:#c9d0da;transition:.25s}"
    + ".gm-b:hover{border-color:rgba(0,255,94,.5);color:#fff}"
    + ".gm-b.on{background:#00ff5e;border-color:#00ff5e;color:#04170b;box-shadow:0 6px 20px rgba(0,255,94,.25)}"
    + ".gm-log{margin-top:12px;font-size:12.5px;color:#b9c2cf;min-height:38px;line-height:1.75;border-inline-start:2px solid rgba(0,255,94,.45);padding-inline-start:10px;transition:.3s}"
    + ".gm-wrap{transition:background .8s,box-shadow .8s}"
    + ".gm-wrap.gm-night{background:linear-gradient(180deg,#0a0f14,#060a0d);box-shadow:inset 0 0 90px rgba(0,40,90,.45)}"
    + ".gm-wrap.gm-night .gm-p{filter:brightness(.55) saturate(.6)}"
    + ".gm-wrap.gm-day{background:linear-gradient(180deg,#1a222a,#0d1319);box-shadow:inset 0 0 80px rgba(0,255,94,.10)}"
    + ".gm-wrap.gm-vote{box-shadow:inset 0 0 70px rgba(0,255,94,.12)}"
    + ".gm-wrap.gm-result{box-shadow:inset 0 0 80px rgba(0,194,255,.12)}"
    + ".gm-vb{position:absolute;top:-7px;inset-inline-end:8px;min-width:20px;height:20px;border-radius:999px;background:#00ff5e;color:#04170b;font-size:10.5px;font-weight:900;font-style:normal;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,255,94,.5);animation:gmVb .45s cubic-bezier(.2,.7,.2,1) both}"
    + "@keyframes gmVb{from{opacity:0;transform:translateY(6px) scale(.7)}to{opacity:1;transform:none}}"
    + ".gm-p{position:relative}"
    + ".gm-p.votable{cursor:pointer;font-family:inherit;text-align:start;width:100%;transition:border-color .25s,transform .18s,background .25s}"
    + ".gm-p.votable:hover{border-color:rgba(0,255,94,.5);transform:translateY(-2px);background:rgba(0,255,94,.06)}"
    + ".gm-p.votable:active{transform:scale(.985)}"
    + ".gm-p.votable:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}"
    + ".gm-role.rev{color:#00ff5e;font-weight:800;animation:gmRev .45s cubic-bezier(.2,.7,.2,1) both}"
    + "@keyframes gmRev{from{opacity:0;transform:translateY(6px) scale(.94)}to{opacity:1;transform:none}}"
    + ".gm-l2{animation:gmFade .4s ease both}"
    + "@keyframes gmFade{from{opacity:0;transform:translateX(6px)}to{opacity:1;transform:none}}"
    + "@media(prefers-reduced-motion:reduce){.gm-role.rev,.gm-l2{animation:none}.gm-p.target{animation:none}}"
    + "</style>";

  function gamesSection() {
    var btns = "";
    for (var i = 0; i < GM_PHASES.length; i++) btns += '<button class="gm-b" data-gm="' + i + '">' + esc(T(GM_PHASES[i].ar, GM_PHASES[i].en)) + "</button>";
    return GM_CSS + GG_CSS
      + '<section class="ld2-sec" id="ld2Games"><h2 class="ld2-h2">' + esc(T("الألعاب داخل البوت", "Games inside the bot")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("المافيا وغيرها — ألعاب جماعية تشتغل بالبوت نفسه، بدون أي إضافة أو بوت ثاني. جرّب الجولة من هنا.", "Mafia and more — group games that run on the bot itself, no extra app or second bot. Play a round from here.")) + "</p>"
      + '<div class="gm-wrap" id="gmWrap">'
      + '<div class="gm-head"><span class="gm-dot"></span><b style="font-size:13px">' + esc(T("مافيا", "Mafia")) + '</b><span class="gm-chip" id="gmChip"></span><span class="gm-timer" id="gmTimer">08</span></div>'
      + '<div class="gm-players" id="gmPlayers"></div>'
      + '<div class="gm-phases" id="gmPhases">' + btns + "</div>"
      + '<div class="gm-log" id="gmLog"></div>'
      + "</div>"
      + '<div class="gg-grid">' + ggCards() + "</div>"
      + "</section>";
  }


  var FX = [
    { k: "tickets", ar: "التذاكر", en: "Tickets", link: "#/tickets" },
    { k: "protect", ar: "الحماية", en: "Protection", link: "#/mod" },
    { k: "giveaway", ar: "الهدايا", en: "Giveaways", link: "#/cmds" },
    { k: "levels", ar: "المستويات", en: "Levels", link: "#/cmds" },
    { k: "roles", ar: "الأدوار التفاعلية", en: "Reaction roles", link: "#/cmds" },
    { k: "auto", ar: "الرسائل التلقائية", en: "Auto replies", link: "#/cmds" }
  ];
  var FXS = { cur: 0, gv: 0, gvDone: false, xp: 40, lvl: 1, roles: {}, prot: { spam: 1, links: 1, raid: 1 }, auto: -1, menu: false, tstage: 0 };
  var FONTI = "font-family:inherit";

  function fxBtn(label, act, on) {
    return '<button data-fx="' + act + '" style="' + FONTI + ';font-size:12px;font-weight:800;border-radius:8px;padding:7px 13px;cursor:pointer;border:1px solid ' + (on ? "#00ff5e" : "rgba(255,255,255,.12)") + ';background:' + (on ? "#00ff5e" : "transparent") + ';color:' + (on ? "#04170b" : "#c9d0da") + '">' + esc(label) + "</button>";
  }
  function fxRow(left, right) {
    return '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)">' + left + right + "</div>";
  }
  function fxPill(on) {
    return '<span style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;color:' + (on ? "#00ff5e" : "#8f97a5") + '"><span style="width:34px;height:18px;border-radius:999px;background:' + (on ? "rgba(0,255,94,.35)" : "rgba(255,255,255,.1)") + ';display:inline-flex;align-items:center;justify-content:' + (on ? "flex-end" : "flex-start") + ';padding:2px"><span style="width:14px;height:14px;border-radius:50%;background:' + (on ? "#00ff5e" : "#6b7280") + ';display:block"></span></span>' + (on ? esc(T("مفعّل", "On")) : esc(T("موقوف", "Off"))) + "</span>";
  }
  function fxBody(k) {
    if (k === "tickets") {
      var st = FXS.tstage;
      var line = st === 0 ? T("تذكرة مفتوحة — بانتظار الاستلام", "Ticket open — waiting to be claimed") : st === 1 ? T("استلمها سارة · قيد المعالجة", "Claimed by Sara · in progress") : T("مغلقة · التقييم أُرسل بالخاص", "Closed · rating sent in DM");
      var rows = '<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.055)"><div style="width:32px;height:32px;border-radius:50%;background:#5865f2;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px;color:#fff">' + esc(T("م", "M")) + '</div><div><b style="font-size:12.5px;color:#f2f3f5">' + esc(T("عضو", "Member")) + '</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(T("أبغى مساعدة بخصوص الشراء.", "I need help with a purchase.")) + "</div></div></div>"
        + '<div style="display:flex;gap:10px;padding:8px 0"><div style="width:32px;height:32px;border-radius:50%;background:#00a838;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px;color:#fff">P</div><div><b style="font-size:12.5px;color:#00ff5e">PromoBot</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(line) + "</div></div></div>";
      var menu = FXS.menu ? '<div style="margin-top:8px;border:1px solid rgba(255,255,255,.1);border-radius:10px;background:#2b2d31;padding:6px">'
        + [T("إغلاق التذكرة", "Close ticket"), T("إضافة عضو", "Add member"), T("تحويل للدعم الفني", "Transfer to tech support")].map(function (x) { return '<div style="font-size:12px;color:#c9d0da;padding:6px 8px;border-radius:6px">' + esc(x) + "</div>"; }).join("") + "</div>" : "";
      return rows + menu;
    }
    if (k === "protect") {
      var tg = function (pk) { return '<button data-fx="prot" data-p="' + pk + '" style="' + FONTI + ';background:transparent;border:0;cursor:pointer;padding:0">' + fxPill(FXS.prot[pk]) + "</button>"; };
      return fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("مكافحة السبام", "Anti-spam")) + "</span>", tg("spam"))
        + fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("منع الروابط", "Link filter")) + "</span>", tg("links"))
        + fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("حماية الغارات", "Raid shield")) + "</span>", tg("raid"))
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("آخر إجراء: حظر تلقائي لعضو أرسل 6 رسائل متكررة.", "Last action: auto-banned a member after 6 repeated messages.")) + "</div>";
    }
    if (k === "giveaway") {
      var win = FXS.gvDone ? '<div style="margin-top:10px;border:1px solid rgba(0,255,94,.35);background:rgba(0,255,94,.07);border-radius:10px;padding:10px 12px;font-size:12.5px;color:#bfffdb">' + esc(T("الفائز: محمد · نيترو شهر", "Winner: Mohammed · 1 month Nitro")) + "</div>" : "";
      return '<div style="font-size:13px;font-weight:900;color:#fff;margin-bottom:4px">' + esc(T("نيترو شهر", "1 month Nitro")) + "</div>"
        + '<div style="font-size:11.5px;color:#8f97a5">' + esc(T("ينتهي بعد 3 أيام · شرط: عضو في السيرفر", "Ends in 3 days · requirement: server member")) + "</div>"
        + '<div style="margin-top:10px;font-size:12.5px;color:#dbdee1">' + esc(T("المشاركون", "Entries")) + ": <b dir=\"ltr\" data-h1keep=\"1\">" + fmt(FXS.gv) + "</b></div>" + win;
    }
    if (k === "levels") {
      var pct = Math.min(100, FXS.xp);
      return '<div style="display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#dbdee1"><span>' + esc(T("المستوى", "Level")) + " <b dir=\"ltr\" data-h1keep=\"1\">" + fmt(FXS.lvl) + '</b></span><span dir="ltr" data-h1keep="1">' + fmt(FXS.xp) + " / 100 XP</span></div>"
        + '<div style="height:8px;border-radius:999px;background:rgba(255,255,255,.09);margin-top:8px;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:#00ff5e"></div></div>'
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("كل رسالة تزيد XP · الرتب تُمنح تلقائيًا.", "Every message adds XP · roles are granted automatically.")) + "</div>";
    }
    if (k === "roles") {
      var names = [[T("قيمنق", "Gaming"), 0], [T("مجتمع", "Community"), 1], [T("إشعارات", "Notifications"), 2]];
      var picked = 0; for (var rk in FXS.roles) if (FXS.roles[rk]) picked++;
      return '<div style="display:flex;gap:8px;flex-wrap:wrap">' + names.map(function (n) {
        var on = !!FXS.roles[n[1]];
        return '<button data-fx="role" data-r="' + n[1] + '" style="' + FONTI + ';font-size:12px;font-weight:800;border-radius:999px;padding:7px 13px;cursor:pointer;border:1px solid ' + (on ? "#00ff5e" : "rgba(255,255,255,.12)") + ';background:' + (on ? "rgba(0,255,94,.14)" : "transparent") + ';color:' + (on ? "#bfffdb" : "#c9d0da") + '">' + (on ? "✓ " : "") + esc(n[0]) + "</button>";
      }).join("") + "</div>"
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("مختار", "Selected")) + ': <b dir="ltr" data-h1keep="1">' + fmt(picked) + "</b></div>";
    }
    var Q = [[T("السلام عليكم", "hello"), T("وعليكم السلام، حيّاك 👋", "Hey, welcome aboard 👋")],
             [T("سعر البريميوم", "premium price"), T("البريميوم بالدايموند، بدون بطاقة.", "Premium runs on diamonds, no card.")],
             [T("أبغى دعم", "support"), T("افتح تذكرة من قناة الدعم وأوصلك.", "Open a ticket in the support channel and I'll be there.")]];
    var rep = FXS.auto >= 0 ? '<div style="margin-top:10px;background:rgba(0,255,94,.07);border:1px solid rgba(0,255,94,.3);border-radius:10px;padding:10px 12px"><b style="font-size:11.5px;color:#00ff5e">PromoBot</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(Q[FXS.auto][1]) + "</div></div>" : "";
    return '<div style="display:flex;gap:8px;flex-wrap:wrap">' + Q.map(function (q, i) { return '<button data-fx="auto" data-a="' + i + '" style="' + FONTI + ';font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 11px;cursor:pointer;border:1px solid rgba(255,255,255,.12);background:transparent;color:#c9d0da">' + esc(T("جرّب: ", "Try: ") + q[0]) + "</button>"; }).join("") + "</div>" + rep;
  }
  function fxFooter(k) {
    if (k === "tickets") return fxBtn(T("فتح", "Open"), "t0", FXS.tstage === 0) + fxBtn(T("استلام", "Claim"), "t1", FXS.tstage === 1) + fxBtn(T("إغلاق", "Close"), "t2", FXS.tstage === 2) + fxBtn(T("قائمة", "Menu"), "menu", FXS.menu);
    if (k === "giveaway") return fxBtn(T("شارك", "Join"), "gjoin", false) + fxBtn(T("اسحب الفائز", "Draw winner"), "gdraw", false);
    if (k === "levels") return fxBtn(T("أرسل رسالة", "Send a message"), "xp", false);
    return "";
  }
  function fxPaint() {
    try {
      var k = FX[FXS.cur].k;
      var b = document.getElementById("ld2FxBody"), f = document.getElementById("ld2FxFoot");
      if (b) b.innerHTML = fxBody(k);
      if (f) f.innerHTML = fxFooter(k);
      var tabs = document.querySelectorAll(".ld2-fxtab");
      for (var i = 0; i < tabs.length; i++) {
        var on = Number(tabs[i].getAttribute("data-fx")) === FXS.cur;
        tabs[i].style.background = on ? "#00ff5e" : "transparent";
        tabs[i].style.color = on ? "#04170b" : "#b5bac1";
        tabs[i].style.borderColor = on ? "#00ff5e" : "rgba(255,255,255,.1)";
      }
      var lnk = document.getElementById("ld2FxLink");
      if (lnk) lnk.setAttribute("href", FX[FXS.cur].link);
      latinize(document.getElementById("ld2Fx"), true);
    } catch (e) {}
  }
  function fxAct(a, el) {
    try {
      if (a === "t0") { FXS.tstage = 0; FXS.menu = false; }
      else if (a === "t1") { FXS.tstage = 1; FXS.menu = false; }
      else if (a === "t2") { FXS.tstage = 2; FXS.menu = false; }
      else if (a === "menu") { FXS.menu = !FXS.menu; }
      else if (a === "gjoin") { if (!FXS.gvDone) FXS.gv = Math.min(999, FXS.gv + 1); }
      else if (a === "gdraw") { FXS.gvDone = true; }
      else if (a === "xp") { FXS.xp += 15; if (FXS.xp >= 100) { FXS.xp = FXS.xp - 100; FXS.lvl += 1; } }
      else if (a === "role") { var r = el.getAttribute("data-r"); FXS.roles[r] = !FXS.roles[r]; }
      else if (a === "auto") { FXS.auto = Number(el.getAttribute("data-a")); }
      else if (a === "prot") { var pk = el.getAttribute("data-p"); FXS.prot[pk] = FXS.prot[pk] ? 0 : 1; }
      fxPaint();
    } catch (e) {}
  }
  var FXC = [
    { ar: "التذاكر", en: "Tickets", ic: "ticket",
      line: ["تذكرة تُفتح برسالة واحدة، وقناة خاصة تُنشأ وحدها.", "A ticket opens from one message and a private channel appears."],
      tags: ["#0142", "شراء", "مفتوحة"] },
    { ar: "الحماية", en: "Protection", ic: "shield",
      line: ["سبام وروابط ودعوات — البوت يحجب قبل ما يوصل.", "Spam, links and invites — blocked before they land."],
      tags: ["سبام", "روابط", "ريد"] },
    { ar: "الهدايا", en: "Giveaways", ic: "gift",
      line: ["سحب بضغطة، عدّاد يتحرك، وفائز يُعلن تلقائيًا.", "One-tap draws, a live counter and an automatic winner."],
      tags: ["سحب", "فائز"] },
    { ar: "المستويات", en: "Levels", ic: "chart",
      line: ["خبرة تزيد مع كل رسالة ورتبة تُمنح وحدها.", "XP grows with every message and roles unlock by themselves."],
      tags: ["XP", "رتبة"] },
    { ar: "الأدوار التفاعلية", en: "Reaction roles", ic: "users",
      line: ["العضو يختار أدواره بضغطة، بدون طلب من الإدارة.", "Members pick their roles with a tap, no admin needed."],
      tags: ["أدوار", "ضغطة"] },
    { ar: "الرسائل التلقائية", en: "Auto replies", ic: "bolt",
      line: ["ردود جاهزة على الكلمات المفتاحية — على مدار الساعة.", "Canned replies on keywords, around the clock."],
      tags: ["رد", "كلمة"] },
    { ar: "الاقتراحات", en: "Suggestions", ic: "chart",
      line: ["اقتراح يصوّت عليه الأعضاء، والقرار يظهر بلوحة.", "Members vote on suggestions, results on a board."],
      tags: ["تصويت", "قرار"] },
    { ar: "النماذج", en: "Forms", ic: "ticket",
      line: ["فورم تقديم بخطوات، والإدارة تراجع بضغطة.", "A step-by-step form the team reviews in one tap."],
      tags: ["تقديم", "مراجعة"] },
    { ar: "ستار بورد", en: "Starboard", ic: "star",
      line: ["نجوم على الرسائل المميزة، والمنشور يُثبَّت وحده.", "Stars on standout messages, pinned automatically."],
      tags: ["نجوم", "تثبيت"] },
    { ar: "لوق الأحداث", en: "Audit logs", ic: "logs",
      line: ["كل حدث يُسجَّل: تعديل، حذف، دخول وخروج.", "Every event logged: edits, deletes, joins and leaves."],
      tags: ["سجل", "حدث"] },
    { ar: "التحقق", en: "Verification", ic: "shield",
      line: ["بوابة تحقق قبل أي وصول — ضد الحسابات الوهمية.", "A gate before access — keeps throwaway accounts out."],
      tags: ["بوابة", "حماية"] },
    { ar: "الكوبونات", en: "Coupons", ic: "gift",
      line: ["كود خصم يُصدر ويُستهلك تلقائيًا — مرة لكل عضو.", "Discount codes issued and redeemed once per member."],
      tags: ["كود", "خصم"] },
    { ar: "المتجر", en: "Shop", ic: "store",
      line: ["سلع ورتب بسعر بالدايموند، والشراء بضغطة.", "Items and roles priced in diamonds, bought in one tap."],
      tags: ["سعر", "شراء"] }
  ];
  function fxcWidget(i) {
    if (i === 0) return '<div class="fxc-w"><div class="fxc-bub a">أبغى مساعدة بخصوص الشراء</div><div class="fxc-bub b"><b>PromoBot</b> فتحت لك قناة خاصة · <span class="fxc-pill">#0142</span></div><div class="fxc-row"><span class="fxc-chip on">فتح تذكرة</span><span class="fxc-chip">استلام</span><span class="fxc-chip">إغلاق</span></div></div>';
    if (i === 1) return '<div class="fxc-w"><div class="fxc-shield"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#00ff5e" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z"/></svg><i class="fxc-scan"></i></div><div class="fxc-row"><span class="fxc-chip on">سبام <b data-count="124">124</b></span><span class="fxc-chip on">روابط <b data-count="68">68</b></span><span class="fxc-chip on">ريد <b data-count="9">9</b></span></div></div>';
    if (i === 2) return '<div class="fxc-w"><div class="fxc-give"><b>هدية نيترو</b><span class="fxc-timer">04:12</span></div><div class="fxc-bar"><i style="--w:78%"></i></div><div class="fxc-row"><span class="fxc-chip on"><b data-count="128">128</b> مشارك</span><span class="fxc-chip">سحب</span></div></div>';
    if (i === 3) return '<div class="fxc-w"><div class="fxc-give"><b>المستوى 7</b><span class="fxc-timer">1,240 XP</span></div><div class="fxc-bar"><i style="--w:64%"></i></div><div class="fxc-row"><span class="fxc-chip on">+15 XP</span><span class="fxc-chip">رتبة جديدة</span></div></div>';
    if (i === 4) return '<div class="fxc-w"><div class="fxc-row"><span class="fxc-chip t1 on">لاعب</span><span class="fxc-chip t2">مصمم</span><span class="fxc-chip t3 on">تنبيهات</span></div><div class="fxc-bub b">اخترت أدوارك — تم.</div></div>';
    if (i === 5) return '<div class="fxc-w"><div class="fxc-bub a">متى البوت يفتح تذاكر؟</div><div class="fxc-bub b"><b>PromoBot</b> على مدار الساعة — اكتب <span class="fxc-pill">.ticket</span> في أي وقت.</div><div class="fxc-dots3"><i></i><i></i><i></i></div></div>';
    if (i === 6) return '<div class="fxc-w"><div class="fxc-give"><b>' + esc(T("اقتراح: قناة فعاليات", "Suggestion: events channel")) + '</b><span class="fxc-timer">+24</span></div><div class="fxc-bar"><i style="--w:72%"></i></div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("موافق", "Agree")) + '</span><span class="fxc-chip">' + esc(T("معارض", "Against")) + '</span></div></div>';
    if (i === 7) return '<div class="fxc-w"><div class="fxc-row"><span class="fxc-chip on">' + esc(T("الاسم", "Name")) + '</span><span class="fxc-chip on">' + esc(T("الخبرة", "Experience")) + '</span><span class="fxc-chip on">' + esc(T("السبب", "Reason")) + '</span></div><div class="fxc-bub b">' + esc(T("تم إرسال النموذج — رقم #318", "Form sent — case #318")) + '</div></div>';
    if (i === 8) return '<div class="fxc-w"><div class="fxc-bub a">' + esc(T("أفضل قناة للأسئلة؟", "Best channel for questions?")) + '</div><div class="fxc-row"><span class="fxc-chip on"><b data-count="42">42</b> نجمة</span><span class="fxc-chip">' + esc(T("مثبّت", "Pinned")) + '</span></div></div>';
    if (i === 9) return '<div class="fxc-w"><div class="fxc-logline"><b>' + esc(T("تعديل", "Edit")) + '</b><span>#general · 12:04</span></div><div class="fxc-logline"><b>' + esc(T("حذف", "Delete")) + '</b><span>#rules · 12:07</span></div><div class="fxc-logline"><b>' + esc(T("دخول", "Join")) + '</b><span>@noura · 12:09</span></div></div>';
    if (i === 10) return '<div class="fxc-w"><div class="fxc-bub b">' + esc(T("اضغط للتحقق من حسابك", "Tap to verify your account")) + '</div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("تم التحقق", "Verified")) + '</span><span class="fxc-chip">' + esc(T("رتبة العضو", "Member role")) + '</span></div></div>';
    if (i === 11) return '<div class="fxc-w"><div class="fxc-give"><b>' + esc(T("كود خصم", "Coupon code")) + '</b><span class="fxc-timer">-20%</span></div><div class="fxc-row"><span class="fxc-chip on"><b>PROMO20</b></span><span class="fxc-chip">' + esc(T("استُخدم", "Used")) + '</span></div></div>';
    return '<div class="fxc-w"><div class="fxc-logline"><b>' + esc(T("رتبة VIP", "VIP role")) + '</b><span>500</span></div><div class="fxc-logline"><b>' + esc(T("لون الاسم", "Name color")) + '</b><span>120</span></div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("شراء", "Buy")) + '</span></div></div>';
  }
  var FXC_CSS = "<style>"
    + ".fxc-track{display:flex!important;gap:14px!important;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;padding:8px 2px 14px;scrollbar-width:none;-webkit-overflow-scrolling:touch}"
    + ".fxc-track::-webkit-scrollbar{display:none}"
    + ".fxc-card{flex:0 0 min(88%,430px);scroll-snap-align:center;border:1px solid rgba(255,255,255,.08);border-radius:18px;background:linear-gradient(180deg,#151b22,#0b1015);padding:16px;transition:border-color .4s;position:relative;overflow:hidden}"
    + ".fxc-card:before{content:\"\";position:absolute;inset:-50% 55% 60% -20%;background:radial-gradient(closest-side,rgba(0,255,94,.14),transparent);pointer-events:none}"
    + ".fxc-card.in{animation:fxcIn .6s cubic-bezier(.2,.7,.2,1) both}"
    + "@keyframes fxcIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}"
    + ".fxc-card:hover{border-color:rgba(0,255,94,.35)}"
    + ".fxc-h{display:flex;align-items:center;gap:8px;position:relative}"
    + ".fxc-h b{font-size:14px;font-weight:900;color:#eef3f8}"
    + ".fxc-h span{margin-inline-start:auto;font-size:10.5px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.12);border:1px solid rgba(0,255,94,.25);border-radius:999px;padding:2px 8px}"
    + ".fxc-p{font-size:12px;color:#9aa4b2;margin:8px 0 12px;line-height:1.8;position:relative}"
    + ".fxc-w{border:1px solid rgba(255,255,255,.07);border-radius:14px;background:#11171d;padding:12px;position:relative}"
    + ".fxc-bub{font-size:11.5px;line-height:1.7;border-radius:12px;padding:8px 10px;margin-bottom:6px;max-width:92%}"
    + ".fxc-bub.a{background:rgba(255,255,255,.05);color:#c9d0da;border-start-start-radius:4px}"
    + ".fxc-bub.b{background:rgba(0,255,94,.10);color:#dff7e8;border:1px solid rgba(0,255,94,.18);margin-inline-start:auto;border-start-end-radius:4px}"
    + ".fxc-bub b{color:#00ff5e}"
    + ".fxc-pill{font-family:inherit;font-size:10.5px;font-weight:900;color:#04170b;background:#00ff5e;border-radius:6px;padding:1px 6px}"
    + ".fxc-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}"
    + ".fxc-chip{font-size:10.5px;font-weight:800;color:#c9d0da;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:4px 9px;transition:.3s}"
    + ".fxc-chip.on{color:#04170b;background:#00ff5e;border-color:#00ff5e}"
    + ".fxc-chip b{font-variant-numeric:tabular-nums}"
    + ".fxc-shield{position:relative;width:56px;height:56px;display:grid;place-items:center;margin:2px auto 8px;border-radius:16px;background:rgba(0,255,94,.08);border:1px solid rgba(0,255,94,.2);overflow:hidden}"
    + ".fxc-scan{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#00ff5e,transparent);animation:fxcScan 2.2s linear infinite}"
    + "@keyframes fxcScan{0%{top:-4px;opacity:0}20%{opacity:1}100%{top:100%;opacity:0}}"
    + ".fxc-give{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#e7ecf3;margin-bottom:8px}"
    + ".fxc-timer{font-variant-numeric:tabular-nums;font-size:11px;font-weight:900;color:#00ff5e;background:rgba(0,255,94,.1);border-radius:6px;padding:2px 7px}"
    + ".fxc-bar{height:6px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}"
    + ".fxc-bar i{display:block;height:100%;width:var(--w,60%);background:linear-gradient(90deg,#00ff5e,#00c2ff);transition:width 1.1s cubic-bezier(.2,.7,.2,1)}"
    
    + ".fxc-logline{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#b9c2cf;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.05)}"
    + ".fxc-logline b{font-weight:800;color:#e7ecf3}"
    + ".fxc-logline span{color:#8b95a3;font-variant-numeric:tabular-nums}"
    + ".fxc-dots3{display:flex;gap:4px;margin-top:6px}"
    + ".fxc-dots3 i{width:5px;height:5px;border-radius:50%;background:#00ff5e;animation:fxcBlink 1.2s infinite}"
    + ".fxc-dots3 i:nth-child(2){animation-delay:.2s}.fxc-dots3 i:nth-child(3){animation-delay:.4s}"
    + "@keyframes fxcBlink{0%,100%{opacity:.25}50%{opacity:1}}"
    + ".fxc-nav{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px}"
    + ".fxc-nav i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.18);transition:.3s}"
    + ".fxc-nav i.on{width:20px;border-radius:3px;background:#00ff5e;box-shadow:0 0 12px rgba(0,255,94,.6)}"
    + ".fxc-cats{display:flex!important;gap:7px!important;flex-wrap:wrap;margin:2px 0 12px;justify-content:center}"
    + ".fxc-cat{font-family:inherit;font-size:11.5px;font-weight:800;color:#c9d0da;background:transparent;border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:5px 13px;cursor:pointer;transition:background .25s,color .25s,border-color .25s,transform .18s}"
    + ".fxc-cat:hover{border-color:rgba(0,255,94,.45);color:#fff;transform:translateY(-1px)}"
    + ".fxc-cat.on{background:#00ff5e;border-color:#00ff5e;color:#04170b}"
    + ".fxc-ba{font-family:inherit;font-size:10px;font-weight:900;color:#c9d0da;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:3px 9px;cursor:pointer;transition:.25s}"
    + ".fxc-ba:hover{border-color:rgba(0,255,94,.5);color:#fff}"
    + ".fxc-ba.on{background:rgba(0,255,94,.16);border-color:rgba(0,255,94,.5);color:#00ff5e}"
    + ".fxc-bw{position:relative}"
    + ".fxc-before{display:none;border:1px dashed rgba(255,255,255,.16);border-radius:14px;background:rgba(255,255,255,.02);padding:12px;font-size:11.5px;line-height:1.8;color:#9aa4b2;min-height:84px}"
    + ".fxc-before b{display:block;color:#e7ecf3;font-size:11.5px;margin-bottom:5px}"
    + ".fxc-card.ba .fxc-w{display:none}"
    + ".fxc-card.ba .fxc-before{display:block;animation:fxcFade .35s ease both}"
    + "@keyframes fxcFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}"
    + ".fxc-track:focus-visible{outline:2px solid rgba(0,255,94,.6);outline-offset:4px;border-radius:14px}"
    + ".fxc-cat:focus-visible,.fxc-ba:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}"
    + "@media(prefers-reduced-motion:reduce){.fxc-card.in{animation:none}.fxc-scan,.fxc-dots3 i{animation:none}}"
    + "</style>";
  var FXC_CATS = [
    { k: "all", ar: "الكل", en: "All" },
    { k: "mod", ar: "إدارة", en: "Admin" },
    { k: "engage", ar: "تفاعل", en: "Engage" },
    { k: "eco", ar: "اقتصاد", en: "Economy" },
    { k: "sec", ar: "حماية", en: "Security" }
  ];
  var FXC_CAT = ["mod", "sec", "engage", "engage", "engage", "mod", "engage", "mod", "engage", "mod", "sec", "eco", "eco"];
  var FXB = [
    ["رسالة خاصة لكل طلب، وتذكرة تُنسى أيام.", "A DM per request, tickets forgotten for days."],
    ["السبام والروابط تنزل قبل ما تشوفها.", "Spam and links land before anyone sees them."],
    ["سحب يدوي بالرد على الرسائل، وفائز بالحظ.", "Manual draws by replying, winner by luck."],
    ["مستويات بملف إكسل وتحديث يدوي.", "Levels in a spreadsheet, updated by hand."],
    ["كل عضو يطلب دوره من الإدارة وينتظر.", "Every member asks an admin for a role."],
    ["ردود متكررة تكتبها كل مرة من جديد.", "The same replies typed again and again."],
    ["اقتراحات ضايعة بين الرسائل بدون تصويت.", "Suggestions lost between messages, no vote."],
    ["نماذج جوجل وروابط خارجية بلا متابعة.", "Google Forms and external links, untracked."],
    ["نجوم يدوية، والمنشور يضيع بعد ساعة.", "Manual stars, the post is gone in an hour."],
    ["ما تعرف مين حذف ولا مين عدّل.", "No idea who deleted or edited what."],
    ["حسابات وهمية تدخل وتخرب السيرفر.", "Throwaway accounts join and wreck the server."],
    ["أكواد خصم بالخاص وتكرار بلا حد.", "Coupon codes in DMs, reused without limit."],
    ["شراء بالرسائل وتحويل يدوي بلا سجل.", "Purchases by DM, manual transfer, no record."]
  ];
  
  function fxTr() { return document.getElementById("fxcTrack"); }
  function fxCards() { var t = fxTr(); return t ? t.querySelectorAll(".fxc-card") : []; }
  function fxVis() { var a = fxCards(), o = []; for (var i = 0; i < a.length; i++) if (a[i].style.display !== "none") o.push(a[i]); return o; }
  function fxPad() {
    try {
      var t = fxTr(); if (!t) return;
      var a = fxCards();
      var tw = t.clientWidth || 320;
      var cw = Math.min(Math.round(tw * 0.88), 430);
      for (var i = 0; i < a.length; i++) {
        a[i].style.setProperty("flex", "0 0 " + cw + "px", "important");
        a[i].style.setProperty("max-width", cw + "px", "important");
        a[i].style.setProperty("width", cw + "px", "important");
      }
      t.style.setProperty("padding-inline", Math.max(0, Math.round((tw - cw) / 2)) + "px", "important");
    } catch (e) {}
  }
  function fxPaintNav() {
    try {
      var nav = document.getElementById("fxcNav"); if (!nav) return;
      var v = fxVis(), t = fxTr(); if (!t || !v.length) return;
      var tr = t.getBoundingClientRect(), cx = tr.left + tr.width / 2, best = 0, bd = 1e9;
      for (var i = 0; i < v.length; i++) { var r = v[i].getBoundingClientRect(); var d = Math.abs((r.left + r.width / 2) - cx); if (d < bd) { bd = d; best = i; } }
      var dots = nav.querySelectorAll("i");
      for (var n = 0; n < dots.length; n++) dots[n].className = n === best ? "on" : "";
    } catch (e) {}
  }
  function fxDots() {
    try {
      var nav = document.getElementById("fxcNav"); if (!nav) return;
      var v = fxVis(), h = "";
      for (var i = 0; i < v.length; i++) h += "<i" + (i === 0 ? ' class="on"' : "") + "></i>";
      nav.innerHTML = h;
    } catch (e) {}
  }
  function fxGo(i) {
    try {
      var v = fxVis(); if (!v.length) return;
      if (i < 0) i = 0; if (i > v.length - 1) i = v.length - 1;
      var rm = false; try { rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      v[i].scrollIntoView({ behavior: rm ? "auto" : "smooth", inline: "center", block: "nearest" });
    } catch (e) {}
  }
  function fxCat(k) {
    try {
      var a = fxCards();
      for (var i = 0; i < a.length; i++) a[i].style.display = (k === "all" || a[i].getAttribute("data-cat") === k) ? "" : "none";
      var chips = document.querySelectorAll(".fxc-cat");
      for (var c = 0; c < chips.length; c++) {
        var on = chips[c].getAttribute("data-cat") === k;
        chips[c].className = "fxc-cat" + (on ? " on" : "");
        chips[c].setAttribute("aria-pressed", on ? "true" : "false");
      }
      fxPad(); fxDots(); fxGo(0); fxPaintNav();
    } catch (e) {}
  }
  function fxCarousel(host) {
    try {
      var track = fxTr();
      if (track && !track.__fxb) {
        track.__fxb = 1;
        track.addEventListener("scroll", function () { if (window.requestAnimationFrame) requestAnimationFrame(fxPaintNav); else fxPaintNav(); }, { passive: true });
        track.addEventListener("keydown", function (e) {
          var v = fxVis(); if (!v.length) return;
          var i = 0;
          for (var k = 0; k < v.length; k++) if (v[k].className.indexOf("cur") >= 0) i = k;
          if (e.key === "ArrowRight") { e.preventDefault(); fxGo(i + (isAR() ? -1 : 1)); }
          else if (e.key === "ArrowLeft") { e.preventDefault(); fxGo(i + (isAR() ? 1 : -1)); }
        });
        var down = false, sx = 0, sl = 0, moved = 0;
        track.addEventListener("pointerdown", function (e) {
          if (e.pointerType === "touch") return;
          down = true; sx = e.clientX; sl = track.scrollLeft; moved = 0;
          track.style.scrollSnapType = "none"; track.style.cursor = "grabbing";
        });
        window.addEventListener("pointermove", function (e) {
          if (!down) return;
          var dx = e.clientX - sx; moved = Math.abs(dx);
          track.scrollLeft = sl - dx;
        });
        window.addEventListener("pointerup", function () {
          if (!down) return;
          down = false; track.style.cursor = ""; track.style.scrollSnapType = "";
          if (moved > 8) fxPaintNav();
        });
      }
      if (!window.__fxDoc) {
        window.__fxDoc = 1;
        document.addEventListener("click", function (e) {
          try {
            var c = e.target && e.target.closest ? e.target.closest(".fxc-cat") : null;
            if (c && c.getAttribute("data-cat")) { fxCat(c.getAttribute("data-cat")); return; }
            var b = e.target && e.target.closest ? e.target.closest("[data-ba]") : null;
            if (b) {
              var card = b.closest(".fxc-card"); if (!card) return;
              var on = card.classList.toggle("ba");
              b.textContent = on ? T("بعد", "After") : T("قبل", "Before");
              b.setAttribute("aria-pressed", on ? "true" : "false");
              b.className = "fxc-ba" + (on ? " on" : "");
            }
          } catch (err) {}
        });
        window.addEventListener("resize", fxPad, { passive: true });
      }
      fxPad();
      fxPaintNav();
    } catch (e) {}
  }
  function heroHtml() {
    var f = state.feats || [];
    var s2 = state.stats || { guilds: null, members: null, cmds: null };
    if (s2.cmds == null && state.cmds != null) s2.cmds = state.cmds;
    var TPL = [["قيمنق", "Gaming"], ["مجتمع", "Community"], ["صانع محتوى", "Creator"], ["متجر", "Store"]];
    var tplHtml = "";
    for (var j = 0; j < TPL.length; j++) {
      tplHtml += '<a class="ld2-tplc" href="#/templates"><div class="ld2-ic" style="margin:0">' + IC.tpl + "</div><div><div class=\"ld2-t\">" + esc(T(TPL[j][0], TPL[j][1])) + "</div><div class=\"ld2-d\">" + esc(T("قالب جاهز", "Ready template")) + "</div></div></a>";
    }
    var featHtml = "";
    for (var i = 0; i < f.length && i < 6; i++) {
      var it = f[i];
      var icon = [IC.ticket, IC.shield, IC.form, IC.chart, IC.store, IC.bolt][i] || IC.bolt;
      featHtml += '<div class="ld2-card ld2-rev"><div class="ld2-ic">' + icon + "</div>"
        + '<div class="ld2-t">' + esc(it.title_ar || it.key) + "</div>"
        + '<div class="ld2-d">' + esc(String(it.what_it_does || "").slice(0, 130)) + "</div></div>";
    }
    var num = function (v) { return '<bdi dir="ltr" data-h1keep="1" style="font-variant-numeric:tabular-nums">' + fmt(v) + "</bdi>"; };
    return '<div class="ld2-hero"><div class="ld2-glow"></div>'
      + '<span class="ld2-eyebrow"><span class="ld2-dot"></span>' + esc(T("بوت ديسكورد عربي متكامل", "A complete Arabic-first Discord bot")) + "</span>"
      + "<h1>" + esc(T("أدر", "Run")) + " <span style=\"color:#00ff5e\">" + esc(T("سيرفرك", "your server")) + "</span> " + esc(T("كله من مكان واحد", "from one place")) + "</h1>"
      + '<p class="ld2-sub">' + esc(T("تذاكر، استمارات، حماية، متجر، تحليلات وقوالب جاهزة — عربي وإنجليزي، سريع وبلا تعقيد. تفتح البوت وتشتغل من الموقع على طول.", "Tickets, forms, protection, a store, analytics and ready templates — Arabic and English, fast and simple. Add the bot and run everything from the site.")) + "</p>"
      + '<div class="ld2-cta">'
      + '<a class="ld2-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="ld2-btn ghost" href="#/pricing">' + esc(T("الأسعار", "Pricing")) + "</a>"
      + '<a class="ld2-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="ld2-trust">'
      + "<span>" + IC.gem + esc(T("البريميوم بالدايموند", "Premium with diamonds")) + "</span>"
      + "<span>" + IC.globe + esc(T("عربي وإنجليزي", "Arabic and English")) + "</span>"
      + "<span>" + IC.shield + esc(T("بياناتك عندك", "Your data stays yours")) + "</span></div>"
      + '<div class="ld2-stats">'
      + '<div class="ld2-stat"><b>' + num(s2.guilds) + "</b><i>" + esc(T("سيرفر", "servers")) + "</i></div>"
      + '<div class="ld2-stat"><b>' + num(s2.members) + "</b><i>" + esc(T("عضو", "members")) + "</i></div>"
      + '<div class="ld2-stat"><b>' + num(s2.cmds) + "</b><i>" + esc(T("أمر", "commands")) + "</i></div>"
      + "</div></div>"
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("شوفه وهو يشتغل", "See it working")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("نافذة تذاكر مثل اللي يشوفها أعضاؤك داخل ديسكورد.", "A ticket view like the one your members see inside Discord.")) + "</p>"
      + '<div style="border:1px solid rgba(255,255,255,.1);border-radius:16px;overflow:hidden;background:#313338;box-shadow:0 22px 60px rgba(0,0,0,.45);text-align:start;max-width:760px;margin:0 auto">'
      + '<div style="display:flex;align-items:center;gap:8px;padding:0 14px;height:46px;background:#2b2d31;border-bottom:1px solid rgba(0,0,0,.35)">'
      + '<span style="display:inline-flex;color:#949ba4"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>'
      + '<b style="font-size:13.5px;font-weight:800;color:#f2f3f5">' + esc(T("تذكرة", "ticket")) + "-" + tkNum("0142") + '</b>'
      + '<span style="font-size:10.5px;color:#949ba4;border:1px solid rgba(255,255,255,.12);border-radius:6px;padding:1px 6px">' + esc(T("قناة خاصة", "private channel")) + '</span>'
      + '<span style="margin-inline-start:auto;font-size:11px;color:#949ba4">' + esc(T("عضوين", "2 members")) + '</span></div>'
      + '<div id="ld2TkBody" style="padding:12px 16px 4px"></div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;padding:10px 12px;background:#2b2d31;border-top:1px solid rgba(0,0,0,.35)">'
      + '<button class="ld2-tab" data-tk="0" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("فتح تذكرة", "Open a ticket")) + '</button>'
      + '<button class="ld2-tab" data-tk="1" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("استلام", "Claim")) + '</button>'
      + '<button class="ld2-tab" data-tk="2" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("إغلاق وتقييم", "Close and rate")) + '</button></div></div></section>'
      + gamesSection()
      
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("كيف يشتغل", "How it works")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("ثلاث خطوات وخلاص.", "Three steps and you are done.")) + "</p>"
      + '<div class="ld2-steps3">'
      + '<div class="ld2-step3"><div class="ld2-num">1</div><div class="ld2-t">' + esc(T("أضف البوت", "Add the bot")) + '</div><div class="ld2-d">' + esc(T("اختر سيرفرك ووافق على الصلاحيات.", "Pick your server and approve the permissions.")) + "</div></div>"
      + '<div class="ld2-step3"><div class="ld2-num">2</div><div class="ld2-t">' + esc(T("اختر سيرفرك", "Pick your server")) + '</div><div class="ld2-d">' + esc(T("سجّل دخول واختر السيرفر من قائمتك.", "Sign in and pick the server from your list.")) + "</div></div>"
      + '<div class="ld2-step3"><div class="ld2-num">3</div><div class="ld2-t">' + esc(T("اضبط كل شي من الموقع", "Set everything from the site")) + '</div><div class="ld2-d">' + esc(T("تذاكر، رتب، إمبدات، حماية — بدون حفظ أوامر.", "Tickets, roles, embeds, protection — no command memorising.")) + "</div></div>"
      + "</div></section>"
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("ليش PromoBot", "Why PromoBot")) + "</h2>"
      + '<div class="ld2-why">'
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.globe + "</div><div><b>" + esc(T("عربي أولًا", "Arabic first")) + "</b><span>" + esc(T("القوائم والرسائل عربية، والموقع عربي وإنجليزي.", "Menus and messages in Arabic, and the site in Arabic and English.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.gem + "</div><div><b>" + esc(T("بريميوم بالدايموند", "Premium with diamonds")) + "</b><span>" + esc(T("بدون بطاقة وبدون تجديد تلقائي.", "No card, no auto-renewal.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.tpl + "</div><div><b>" + esc(T("قوالب سيرفر", "Server templates")) + "</b><span>" + esc(T("قيمنق، مجتمع، صانع محتوى، متجر — بمعاينة قبل التطبيق.", "Gaming, community, creator, store — previewed before applying.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.bolt + "</div><div><b>" + esc(T("إعداد من الموقع", "Configured from the site")) + "</b><span>" + esc(T("كل شي بأزرار ولوحات، بدون حفظ أوامر.", "Everything in buttons and panels, no commands to memorise.")) + "</span></div></div>"
      + "</div></section>"
      + featGroups()
      + '<section class="ld2-sec"><h2 class="ld2-h2">' + esc(T("قوالب سيرفر جاهزة", "Ready-made server templates")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("اختر نوع سيرفرك والبوت يبني الأقسام والرومات والرتب — ومعاينة قبل أي تغيير.", "Pick your server type and the bot builds the sections, channels and roles — with a preview before anything changes.")) + "</p>"
      + '<div class="ld2-tpl">' + tplHtml + "</div></section>";
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    if (document.getElementById("pbLd2Hero")) return;
    if (!state.stats) { var gs = grabStats(); if (gs.guilds || gs.members) state.stats = { guilds: gs.guilds, members: gs.members, cmds: state.cmds }; }
    style();
    var h1 = view.querySelector("h1");
    var box = document.createElement("div");
    box.id = "pbLd2Hero";
    box.innerHTML = heroHtml();
    // hide the site's own guest home block so nothing stacks or leaks a half-clipped number
    try {
      var legacy = view.querySelectorAll(".lp,.lv7,.lwrap");
      for (var z = 0; z < legacy.length; z++) legacy[z].style.display = "none";
      if (h1) { var lpHost = h1.closest ? h1.closest(".lp") : null; if (lpHost) lpHost.style.display = "none"; }
    } catch (e) {}
    view.insertBefore(box, view.firstChild);
    box.setAttribute("data-pbld", "1");
    window.__pbR = (window.__pbR || 0) + 1;
    try { bind(box); } catch (e) { window.__pbE1 = String(e && (e.message || e)); }
    try { gmInit(box); } catch (e) { window.__pbE2 = String(e && (e.message || e)); }
    try { ggInit(box); } catch (e) { window.__pbE3 = String(e && (e.message || e)); }
    try { fxCarousel(box); } catch (e) { window.__pbE4 = String(e && (e.message || e)); }
    try { hallMount(box); } catch (e) {}
    sticky();
    latinize(view, true);
  }

  function readStats() {
    try {
      var v = document.getElementById("view");
      if (!v) return;
      var nums = (v.innerText || "").match(/[\d٠-٩,٬]{1,9}/g) || [];
      return nums;
    } catch (e) { return []; }
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/features", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.features)) state.feats = j.features;
    } catch (e) {}
    try {
      var r2 = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j2 = await r2.json();
      if (j2 && Array.isArray(j2.commands)) state.cmds = j2.commands.length;
    } catch (e) {}
    try {
      var r3 = await fetch(API + "/api/public", { cache: "no-store" });
      var j3 = await r3.json();
      if (j3 && j3.stats) { state.stats = { guilds: j3.stats.guilds, members: j3.stats.members, cmds: state.cmds }; }
    } catch (e) {}
    state.loaded = true;
    try { var h = document.getElementById("pbLd2Hero"); if (h) { h.innerHTML = heroHtml(); bind(h); } latinize(document.getElementById("view"), true); } catch (e) {}
    if (isGuest() && isHome()) render();
  }

  function hdrFix() {
    try {
      if (document.getElementById("pbLd2Hdr")) return;
      var st = document.createElement("style");
      st.id = "pbLd2Hdr";
      st.textContent = "@media(max-width:560px){#loginTop{width:auto!important;min-width:0!important;padding:0 10px!important;gap:0!important;border-radius:10px!important;display:inline-flex!important;align-items:center!important}"
        + "#loginTop span{display:inline!important;font-size:11.5px!important;font-weight:800!important;white-space:nowrap;color:#e7ecf3}"
        + "#loginTop svg{width:15px!important;height:15px!important;margin-inline-end:5px!important;flex:0 0 auto}"
        + ".lang-wrap{display:inline-flex!important;align-items:center!important;margin-inline-start:6px!important}"
        + "#langPill{display:inline-flex!important;min-width:42px!important;justify-content:center!important;font-weight:900!important;border:1px solid rgba(255,255,255,.14)!important}}";
      document.head.appendChild(st);
    } catch (e) {}
  }
  function fixLogin() {
    try {
      var lt = document.getElementById("loginTop");
      if (!lt) return;
      var short = T("دخول", "Sign in");
      var sp = lt.querySelector("span");
      if (sp && window.innerWidth < 560) { if (sp.textContent !== short) sp.textContent = short; sp.style.display = "inline"; }
      if (window.innerWidth >= 520) return;
      for (var i = 0; i < lt.childNodes.length; i++) {
        var nd = lt.childNodes[i];
        if (nd.nodeType === 3 && (nd.nodeValue || "").replace(/\s+/g, "").length > 0) {
          if ((nd.nodeValue || "").replace(/\s+/g, "") !== short) nd.nodeValue = " " + short;
          return;
        }
      }
    } catch (e) {}
  }
  function tick() {
    try {
      if (!isGuest() || !isHome()) return;
      hdrFix();
      fixLogin();
      if (!document.getElementById("pbLd2Hero")) render();
      else { TICKN++; if (TICKN % 2 === 0) latinize(document.getElementById("view"), true); }
    } catch (e) {}
  }
  function boot() {
    fixLogin();
    load();
    try { setInterval(tick, 1200); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* ---- feat-all.js ---- */
/* PromoBot - features section (after the hero). Green #00E356, SVG only, no emoji. */
(function () {
  if (window.__pbFeat1) return;
  window.__pbFeat1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var C = "#00E356";

  function ic(p) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="' + C + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>";
  }
  var IC = {
    ticket: ic('<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M12 6v12"/>'),
    shield: ic('<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    form: ic('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5"/>'),
    level: ic('<path d="M4 18h3v-4H4zM10.5 18h3V9h-3zM17 18h3V5h-3z"/>'),
    store: ic('<path d="M4 9h16l-1.5 10H5.5z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>'),
    chart: ic('<path d="M4 19h16"/><path d="M7 16V9M12 16V5M17 16v-4"/>')
  };

  var CARDS = [
    { i: "ticket", t: "\u0627\u0644\u062a\u0630\u0627\u0643\u0631", d: "\u062a\u0630\u0643\u0631\u0629 \u0628\u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062d\u062f\u0629\u060c \u0642\u0646\u0627\u0629 \u062e\u0627\u0635\u0629 \u062a\u0646\u0641\u062a\u062d \u0648\u062d\u062f\u0647\u0627\u060c \u0627\u0633\u062a\u0644\u0627\u0645 \u0648\u0625\u063a\u0644\u0627\u0642 \u0648\u062a\u0642\u064a\u064a\u0645.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>\u0627\u0644\u064a\u0648\u0645 \u0661\u0662:\u0664\u0660</span></div><div class="pbfm-e"><b>\u062a\u0630\u0643\u0631\u0629 #0142</b><p>\u0642\u0646\u0627\u0629 \u062e\u0627\u0635\u0629 \u0644\u0643 \u0648\u0644\u0644\u0641\u0631\u064a\u0642. \u0627\u0643\u062a\u0628 \u0633\u0624\u0627\u0644\u0643 \u0648\u0628\u064a\u0648\u0635\u0644\u0643 \u0631\u062f.</p><div class="pbfm-b"><span>\u0627\u0633\u062a\u0644\u0627\u0645</span><span>\u0625\u063a\u0644\u0627\u0642</span></div></div>' },
    { i: "shield", t: "\u0627\u0644\u062d\u0645\u0627\u064a\u0629", d: "\u0633\u0628\u0627\u0645 \u0648\u0631\u0648\u0627\u0628\u0637 \u0648\u062f\u0639\u0648\u0627\u062a \u062a\u0646\u062d\u062c\u0628 \u0642\u0628\u0644 \u0645\u0627 \u062a\u0648\u0635\u0644\u060c \u0648\u0633\u062c\u0644 \u0628\u0643\u0644 \u062d\u0627\u0644\u0629.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>log</span></div><div class="pbfm-e"><b>\u062d\u062c\u0628 \u062a\u0644\u0642\u0627\u0626\u064a</b><p>\u0663 \u0631\u0633\u0627\u0626\u0644 \u0641\u064a\u0647\u0627 \u0631\u0648\u0627\u0628\u0637 \u2014 \u0627\u0646\u062d\u062c\u0628\u062a \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631.</p></div>' },
    { i: "form", t: "\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0627\u062a", d: "\u0623\u0633\u0626\u0644\u0629 \u0644\u0643\u0644 \u0646\u0648\u0639\u060c \u0648\u0627\u0644\u0631\u062f\u0648\u062f \u062a\u0648\u0635\u0644 \u0645\u0631\u062a\u0628\u0629 \u062f\u0627\u062e\u0644 \u0642\u0646\u0627\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u0629.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>forms</span></div><div class="pbfm-e"><b>\u0631\u062f \u062c\u062f\u064a\u062f</b><p>\u0627\u0644\u0627\u0633\u0645: \u0633\u0627\u0631\u0629 \u00b7 \u0627\u0644\u0646\u0648\u0639: \u0634\u0631\u0627\u0643\u0629 \u00b7 \u00ab\u062c\u0627\u0647\u0632\u064a\u0646 \u0646\u0628\u062f\u0623\u00bb.</p></div>' },
    { i: "level", t: "\u0627\u0644\u0645\u0633\u062a\u0648\u064a\u0627\u062a \u0648\u0627\u0644\u0633\u062a\u0631\u064a\u0643", d: "\u062e\u0628\u0631\u0629 \u0645\u0646 \u0627\u0644\u0634\u0627\u062a \u0648\u0627\u0644\u0635\u0648\u062a\u060c \u0631\u062a\u0628 \u062a\u0644\u0642\u0627\u0626\u064a\u0629\u060c \u0648\u062a\u0648\u0628 \u064a\u062a\u062d\u0633\u0628 \u0644\u062d\u0638\u064a\u0627\u064b.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>/top</span></div><div class="pbfm-e"><b>\u0627\u0644\u0645\u062a\u0635\u062f\u0631\u0648\u0646</b><p>\u0661) \u0644\u064a\u0646\u0627 \u2014 \u0661\u0662\u0664\u0660 \u062e\u0628\u0631\u0629 \u00b7 \u0662) \u0639\u0645\u0631 \u2014 \u0669\u0668\u0660</p></div>' },
    { i: "store", t: "\u0627\u0644\u0645\u062a\u062c\u0631", d: "\u0645\u0646\u062a\u062c\u0627\u062a \u0648\u0623\u0643\u0648\u0627\u062f \u0648\u062a\u0633\u0644\u064a\u0645 \u062a\u0644\u0642\u0627\u0626\u064a\u060c \u0648\u0627\u0644\u0631\u0635\u064a\u062f \u064a\u062a\u062e\u0635\u0645 \u0645\u0646 \u0646\u0641\u0633 \u0627\u0644\u062d\u0633\u0627\u0628.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>store</span></div><div class="pbfm-e"><b>\u0637\u0644\u0628 \u0645\u0643\u062a\u0645\u0644</b><p>\u062a\u0645 \u062e\u0635\u0645 \u0665\u0660 \u062f\u0627\u064a\u0645\u0648\u0646\u062f \u0648\u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u0643\u0648\u062f.</p></div>' },
    { i: "chart", t: "\u0627\u0644\u062a\u062d\u0644\u064a\u0644\u0627\u062a", d: "\u0623\u0631\u0642\u0627\u0645 \u0633\u064a\u0631\u0641\u0631\u0643 \u062a\u062a\u062d\u062f\u0651\u062b \u0644\u062d\u0638\u064a\u0627\u064b: \u0623\u0639\u0636\u0627\u0621\u060c \u0631\u0633\u0627\u0626\u0644\u060c \u062a\u0641\u0627\u0639\u0644.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>analytics</span></div><div class="pbfm-e"><b>\u0627\u0644\u064a\u0648\u0645</b><p>+\u0664\u0668 \u0639\u0636\u0648 \u00b7 \u0661\u0662\u0663\u0660 \u0631\u0633\u0627\u0644\u0629 \u00b7 \u0630\u0631\u0648\u0629 \u0662\u0661:\u0660\u0660</p></div>' }
  ];

  function css() {
    if (document.getElementById("pbftCss")) return;
    var s = document.createElement("style");
    s.id = "pbftCss";
    s.textContent = [
      "#pbftSec{max-width:1080px;margin:34px auto 8px;padding:0 14px;font-family:inherit;color:#e8f5ec}",
      "#pbftSec .pbft-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.3px;color:" + C + ";background:rgba(0,227,86,.09);border:1px solid rgba(0,227,86,.25);padding:6px 12px;border-radius:999px}",
      "#pbftSec h2{font-size:30px;line-height:1.25;margin:14px 0 8px;font-weight:900}",
      "#pbftSec .pbft-sub{margin:0 0 20px;color:#9fb3a8;font-size:14px;line-height:1.8;max-width:640px}",
      "#pbftSec .pbft-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}",
      "@media(max-width:860px){#pbftSec .pbft-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "@media(max-width:560px){#pbftSec .pbft-grid{grid-template-columns:1fr}#pbftSec h2{font-size:24px}}",
      "#pbftSec .pbft-c{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));border:1px solid rgba(255,255,255,.09);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px}",
      "#pbftSec .pbft-ic{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(0,227,86,.12);border:1px solid rgba(0,227,86,.28)}",
      "#pbftSec .pbft-t{font-weight:900;font-size:16px}",
      "#pbftSec .pbft-d{color:#9fb3a8;font-size:13px;line-height:1.75;margin:0}",
      "#pbftSec .pbfm{background:#0d1117;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:10px;font-size:11.5px;color:#c8d3ce}",
      "#pbftSec .pbfm-h{display:flex;justify-content:space-between;color:#8b98a5;font-size:10.5px;margin-bottom:6px}",
      "#pbftSec .pbfm-h b{color:" + C + "}",
      "#pbftSec .pbfm-e{border-right:3px solid " + C + ";background:rgba(0,227,86,.06);border-radius:8px;padding:8px 10px}",
      "#pbftSec .pbfm-e b{display:block;font-size:11.5px;margin-bottom:3px}",
      "#pbftSec .pbfm-e p{margin:0;color:#9fb3a8;line-height:1.7}",
      "#pbftSec .pbfm-b{display:flex;gap:6px;margin-top:8px}",
      "#pbftSec .pbfm-b span{background:rgba(88,101,242,.25);border:1px solid rgba(88,101,242,.5);color:#cdd3ff;border-radius:6px;padding:3px 9px;font-size:10.5px}",
      "#pbftSec .pbft-strip{margin-top:16px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between;border:1px solid rgba(0,227,86,.22);background:rgba(0,227,86,.06);border-radius:16px;padding:12px 16px}",
      "#pbftSec .pbft-nums{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#cfe6d8}",
      "#pbftSec .pbft-nums b{color:#fff;font-weight:900}",
      "#pbftSec .pbft-go{color:#04170b;background:" + C + ";border-radius:10px;padding:8px 14px;font-weight:900;font-size:13px;text-decoration:none}"
    ].join("");
    document.head.appendChild(s);
  }

  function html(nums) {
    var cards = CARDS.map(function (c) {
      return '<div class="pbft-c"><div class="pbft-ic">' + IC[c.i] + "</div>" +
        '<div class="pbft-t">' + c.t + "</div>" +
        '<p class="pbft-d">' + c.d + "</p>" +
        '<div class="pbfm">' + c.m + "</div></div>";
    }).join("");
    var n = nums || {};
    var strip = '<div class="pbft-strip"><div class="pbft-nums">' +
      "<span><b>" + (n.cmds || "\u2014") + "</b> \u0623\u0645\u0631 \u062c\u0627\u0647\u0632</span>" +
      "<span><b>" + (n.guilds || "\u2014") + "</b> \u0633\u064a\u0631\u0641\u0631</span>" +
      "<span>\u0639\u0631\u0628\u064a \u0648\u0625\u0646\u062c\u0644\u064a\u0632\u064a</span></div>" +
      '<a class="pbft-go" href="#/cmds">\u0643\u0644 \u0627\u0644\u0623\u0648\u0627\u0645\u0631</a></div>';
    return '<section id="pbftSec"><span class="pbft-eyebrow">\u0627\u0644\u0645\u0645\u064a\u0632\u0627\u062a</span>' +
      "<h2>\u0643\u0644 \u0634\u064a \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639\u060c \u0648\u0623\u062b\u0631\u0647 \u064a\u0628\u064a\u0646 \u062f\u0627\u062e\u0644 \u0633\u064a\u0631\u0641\u0631\u0643</h2>" +
      '<p class="pbft-sub">\u0645\u0648 \u0642\u0627\u0626\u0645\u0629 \u0623\u0648\u0627\u0645\u0631. \u0643\u0644 \u0645\u064a\u0632\u0629 \u062a\u062d\u062a \u062a\u0634\u0648\u0641 \u0634\u0643\u0644\u0647\u0627 \u0627\u0644\u062d\u0642\u064a\u0642\u064a \u062f\u0627\u062e\u0644 \u062f\u064a\u0633\u0643\u0648\u0631\u062f \u0642\u0628\u0644 \u0645\u0627 \u062a\u0634\u063a\u0651\u0644\u0647\u0627\u060c \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0641\u0648\u0642 \u0645\u0646 \u0627\u0644\u0628\u0648\u062a \u0645\u0628\u0627\u0634\u0631\u0629.</p>' +
      '<div class="pbft-grid">' + cards + "</div>" + strip + "</section>";
  }

  function place(nums) {
    var hero = document.getElementById("pbLd2Hero");
    if (!hero) return;
    var sec = document.getElementById("pbftSec");
    if (sec) { if (nums) { var st = sec.querySelector(".pbft-strip"); if (st) st.outerHTML = html(nums).match(/<div class="pbft-strip">[\s\S]*?<\/div><\/section>/)[0].replace("</section>", ""); } return; }
    css();
    var d = document.createElement("div");
    d.innerHTML = html(nums);
    hero.parentNode.insertBefore(d.firstChild, hero.nextSibling);
  }

  function boot() {
    var guest = false;
    try { guest = !localStorage.getItem("promobot_token"); } catch (e) { guest = true; }
    var h = String(location.hash || "").replace(/^#/, "").split("?")[0];
    if (!guest || (h !== "" && h !== "/")) return;
    place(null);
    fetch(API + "/api/public", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      var s = (j && j.stats) || {};
      place({ guilds: s.guilds || null, cmds: window.__pbCmds || null });
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 900); });
  else setTimeout(boot, 900);
  setInterval(function () {
    try {
      var guest = !localStorage.getItem("promobot_token");
      var h = String(location.hash || "").replace(/^#/, "").split("?")[0];
      if (guest && (h === "" || h === "/") && document.getElementById("pbLd2Hero") && !document.getElementById("pbftSec")) boot();
    } catch (e) {}
  }, 1500);
})();

/* PromoBot - keeps the features section right under the hero. */
(function () {
  if (window.__pbFeat2) return;
  window.__pbFeat2 = 1;
  function order() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || !hero.parentNode) return;
    if (hero.parentNode !== sec.parentNode) return;
    var s = hero.nextElementSibling, target = null;
    while (s) {
      if (s !== sec && s.tagName === "SECTION") { target = s; break; }
      s = s.nextElementSibling;
    }
    if (!target) return;
    // is target already after sec? then nothing to do
    var pos = target.compareDocumentPosition(sec);
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) return;
    target.parentNode.insertBefore(sec, target);
  }
  setInterval(function () { try { order(); } catch (e) {} }, 1000);
})();

/* PromoBot - keeps the features section directly under the hero, fills the real command count. */
(function () {
  if (window.__pbFeat3) return;
  window.__pbFeat3 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var cmds = null;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || hero.parentNode !== sec.parentNode) return;
    if (hero.nextElementSibling !== sec) hero.parentNode.insertBefore(sec, hero.nextElementSibling);
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
    if (cmds != null) {
      var b = sec.querySelector(".pbft-nums b");
      if (b && b.textContent.trim() === "\u2014") b.textContent = cmds.toLocaleString("en-US");
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 900);
  fetch(API + "/api/public/commands", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
    if (j && typeof j.count === "number") cmds = j.count;
    else if (j && j.commands) cmds = j.commands.length;
    try { fix(); } catch (e) {}
  }).catch(function () {});
})();

/* PromoBot - pins the features section right after the hero and shows its link. */
(function () {
  if (window.__pbFeat4) return;
  window.__pbFeat4 = 1;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || !hero.parentNode) return;
    var go = sec.querySelector(".pbft-go");
    if (go && (go.style.display === "none" || go.style.visibility === "hidden")) { go.style.display = ""; go.style.visibility = ""; }
    if (hero.nextElementSibling !== sec) {
      try { hero.parentNode.insertBefore(sec, hero.nextElementSibling); } catch (e) {}
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 700);
  try { fix(); } catch (e) {}
})();

/* PromoBot - place the features section directly under the hero card. */
(function () {
  if (window.__pbFeat5) return;
  window.__pbFeat5 = 1;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec) return;
    var card = hero.querySelector(".ld2-hero");
    if (!card) return;
    if (sec.parentNode === hero && card.nextElementSibling === sec) return;
    try { hero.insertBefore(sec, card.nextElementSibling); } catch (e) {}
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 600);
  try { fix(); } catch (e) {}
})();

/* PromoBot - pin the features section under the hero card with a wrapper + MutationObserver. */
(function () {
  if (window.__pbFeat6) return;
  window.__pbFeat6 = 1;
  function place() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec) return;
    var card = hero.querySelector(".ld2-hero");
    if (!card) return;
    var wrap = document.getElementById("pbFeatWrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.id = "pbFeatWrap"; }
    if (sec.parentNode !== wrap) wrap.appendChild(sec);
    if (card.nextElementSibling !== wrap) hero.insertBefore(wrap, card.nextElementSibling);
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
  }
  function watch() {
    var hero = document.getElementById("pbLd2Hero");
    if (!hero || hero.__pbObs) return;
    try {
      hero.__pbObs = new MutationObserver(function () { try { place(); } catch (e) {} });
      hero.__pbObs.observe(hero, { childList: true });
    } catch (e) {}
  }
  setInterval(function () { try { place(); watch(); } catch (e) {} }, 800);
  try { place(); watch(); } catch (e) {}
})();

/* PromoBot - put the features eyebrow badge on the same row as the heading. */
(function () {
  if (window.__pbFeat7) return;
  window.__pbFeat7 = 1;
  function fix() {
    var sec = document.getElementById("pbftSec");
    if (!sec || sec.querySelector(".pbft-head")) return;
    var eb = sec.querySelector(".pbft-eyebrow");
    var h2 = sec.querySelector("h2");
    if (!eb || !h2) return;
    var row = document.createElement("div");
    row.className = "pbft-head";
    sec.insertBefore(row, eb);
    row.appendChild(eb);
    row.appendChild(h2);
    if (!document.getElementById("pbftHeadCss")) {
      var st = document.createElement("style");
      st.id = "pbftHeadCss";
      st.textContent = "#pbftSec .pbft-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px}" +
        "#pbftSec .pbft-head h2{margin:0!important}" +
        "#pbftSec .pbft-head .pbft-eyebrow{margin:0}";
      document.head.appendChild(st);
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 500);
  try { fix(); } catch (e) {}
})();

/* PromoBot - numbers never block the page: 3s timeout, cached last-good values, never zero. */
(function () {
  if (window.__pbFeat8) return;
  window.__pbFeat8 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var KEY = "pbStatsLast";
  function cached() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "null"); return (v && v.guilds > 0 && v.members > 0) ? v : null; } catch (e) { return null; }
  }
  function setNum(el, v) {
    if (v == null || !isFinite(v) || Number(v) <= 0) return;
    var t = Number(v).toLocaleString("en-US");
    if (el.textContent.trim() !== t) el.textContent = t;
  }
  function paint(s) {
    if (!s) return;
    var nodes = [].slice.call(document.querySelectorAll("#pbLd2Hero bdi")).slice(0, 3);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var p = el.parentElement;
      var ctx = (p ? p.textContent : "") + (p && p.parentElement ? p.parentElement.textContent : "");
      if (ctx.indexOf("\u0623\u0645\u0631") >= 0) setNum(el, s.cmds);
      else if (ctx.indexOf("\u0639\u0636\u0648") >= 0) setNum(el, s.members);
      else if (ctx.indexOf("\u0633\u064a\u0631\u0641\u0631") >= 0) setNum(el, s.guilds);
    }
  }
  function fromCache() { var c = cached(); if (c) paint(c); }
  function timed(url) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 3000) : null;
    return fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (r) {
      if (t) clearTimeout(t);
      return r.json();
    }, function (e) { if (t) clearTimeout(t); throw e; });
  }
  /* __pbStaleGuard: cached numbers only after the API fails, and only if younger than 10 minutes */
  setTimeout(function () { try { var c = cached(); if (c && (Date.now() - (c.at || 0)) < 600000) paint(c); } catch (e) {} }, 3000);
  timed(API + "/api/public").then(function (j) {
    var s = (j && j.stats) || {};
    var g = Number(s.guilds) || 0, m = Number(s.members) || 0;
    if (g > 0 && m > 0) {
      var prev = cached() || {};
      var next = { guilds: g, members: m, cmds: prev.cmds || null, at: Date.now() };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
      paint(next);
    }
  }).catch(function () {});
  timed(API + "/api/public/commands").then(function (j) {
    var n = (j && typeof j.count === "number") ? j.count : (j && j.commands ? j.commands.length : 0);
    if (n > 0) {
      var prev = cached() || {};
      var next = { guilds: prev.guilds || null, members: prev.members || null, cmds: n, at: prev.at || Date.now() };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
      paint(next);
    }
  }).catch(function () {});
})();

/* ---- patch1.js ---- */
/* PromoBot site patches, loaded after the app bundles. */
(function () {
  try {
    function assets() {
      try {
        if (typeof S === "undefined" || !S) return null;
        return S.tkAssets || S.ctlAssets || null;
      } catch (e) { return null; }
    }
    /* The control page loads its role/channel lists into S.ctlAssets but renders
       from S.tkAssets, which only the ticket pages fill. Fall back to either. */
    window.tkAssets = function () {
      var a = assets();
      if (a && a.roles) return a;
      return { categories: [], channels: [], roles: [] };
    };
    function lang() { try { return (typeof LANG !== "undefined" && LANG) || "ar"; } catch (e) { return "ar"; } }
    function fix() {
      try {
        if (String(location.hash || "").indexOf("#/control") !== 0) return;
        var sel = document.getElementById("ctlRoleMember");
        if (!sel) return;
        var a = assets();
        var n = sel.querySelectorAll("option").length;
        var hasRoles = !!(a && a.roles && a.roles.length);
        if (hasRoles && n <= 1 && typeof viewControl === "function" && typeof bindControl === "function") {
          var v = document.getElementById("view");
          if (v) { v.innerHTML = viewControl(); bindControl(); }
          return;
        }
        if (!hasRoles && n <= 1 && !document.getElementById("ctlAssetsNote")) {
          var note = document.createElement("div");
          note.id = "ctlAssetsNote";
          note.className = "card";
          note.style.cssText = "margin:8px 0;padding:10px 12px;font-size:12px;line-height:1.9;color:#ffb3b3;border:1px solid rgba(255,120,120,.35)";
          note.textContent = lang() === "en"
            ? "Roles could not be loaded for this server. Reload the page; if it stays empty the bot is missing the Manage Roles permission in this server."
            : "ما قدرنا نجيب رتب هذا السيرفر. أعد تحميل الصفحة، وإذا بقيت فاضية فتأكد أن البوت عنده صلاحية «إدارة الرتب» في السيرفر.";
          if (sel.parentNode) sel.parentNode.insertBefore(note, sel);
        }
      } catch (e) {}
    }
    document.addEventListener("DOMContentLoaded", fix);
    window.addEventListener("hashchange", function () { setTimeout(fix, 400); });
    setInterval(fix, 900);
  } catch (e) {}
})();

/* ---- patch3.js ---- */
/* PromoBot: make the homepage chapter previews feel live (ticking activity). */
(function () {
  try {
    var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var st = document.createElement('style');
    st.id = 'lpLiveCss';
    st.textContent = '' +
      '.lp-ch .mk .live-on{animation:lpLiveRow 1.6s ease both}' +
      '@keyframes lpLiveRow{0%{background:rgba(0,255,94,.16);box-shadow:0 0 0 1px rgba(0,255,94,.35) inset}100%{background:transparent;box-shadow:none}}' +
      '.lp-ch .mk .live-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#00ff5e;margin-inline-end:6px;animation:lpPulse 1.8s ease-in-out infinite;vertical-align:middle}' +
      '@keyframes lpPulse{0%,100%{opacity:.35;transform:scale(.85)}50%{opacity:1;transform:scale(1.15)}}' +
      '@media (prefers-reduced-motion:reduce){.lp-ch .mk .live-on{animation:none}.lp-ch .mk .live-dot{animation:none}}';
    document.head.appendChild(st);
    if (rm) return;

    function rows(mk) {
      var out = [];
      var kids = mk.querySelectorAll(':scope > *');
      for (var i = 0; i < kids.length; i++) {
        var k = kids[i];
        if (k.children.length && k.children.length <= 6 && k.innerText && k.innerText.length < 160) out.push(k);
      }
      return out.length ? out : Array.prototype.slice.call(mk.children);
    }

    var active = [];
    function tick() {
      active.forEach(function (mk) {
        var rs = rows(mk);
        if (!rs.length) return;
        var i = Math.floor(Math.random() * rs.length);
        var el = rs[i];
        el.classList.remove('live-on');
        void el.offsetWidth;
        el.classList.add('live-on');
      });
    }

    function bind() {
      var mks = Array.prototype.slice.call(document.querySelectorAll('.lp-ch .mk'));
      if (!mks.length) return;
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (en) {
            var mk = en.target;
            var at = active.indexOf(mk);
            if (en.isIntersecting && at === -1) active.push(mk);
            if (!en.isIntersecting && at > -1) active.splice(at, 1);
          });
        }, { threshold: 0.2 });
        mks.forEach(function (m) { io.observe(m); });
      } else {
        active = mks;
      }
      setInterval(tick, 2600);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
    else bind();
    window.addEventListener('hashchange', function () { setTimeout(bind, 600); });
  } catch (e) {}
})();

/* ---- patch3.js ---- */
/* PromoBot: make the homepage chapter previews feel live (ticking activity). */
(function () {
  try {
    var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var st = document.createElement('style');
    st.id = 'lpLiveCss';
    st.textContent = '' +
      '.lp-ch .mk .live-on{animation:lpLiveRow 1.6s ease both}' +
      '@keyframes lpLiveRow{0%{background:rgba(0,255,94,.16);box-shadow:0 0 0 1px rgba(0,255,94,.35) inset}100%{background:transparent;box-shadow:none}}' +
      '.lp-ch .mk .live-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#00ff5e;margin-inline-end:6px;animation:lpPulse 1.8s ease-in-out infinite;vertical-align:middle}' +
      '@keyframes lpPulse{0%,100%{opacity:.35;transform:scale(.85)}50%{opacity:1;transform:scale(1.15)}}' +
      '@media (prefers-reduced-motion:reduce){.lp-ch .mk .live-on{animation:none}.lp-ch .mk .live-dot{animation:none}}';
    document.head.appendChild(st);
    if (rm) return;

    function rows(mk) {
      var out = [];
      var kids = mk.querySelectorAll(':scope > *');
      for (var i = 0; i < kids.length; i++) {
        var k = kids[i];
        if (k.children.length && k.children.length <= 6 && k.innerText && k.innerText.length < 160) out.push(k);
      }
      return out.length ? out : Array.prototype.slice.call(mk.children);
    }

    var active = [];
    function tick() {
      active.forEach(function (mk) {
        var rs = rows(mk);
        if (!rs.length) return;
        var i = Math.floor(Math.random() * rs.length);
        var el = rs[i];
        el.classList.remove('live-on');
        void el.offsetWidth;
        el.classList.add('live-on');
      });
    }

    function bind() {
      var mks = Array.prototype.slice.call(document.querySelectorAll('.lp-ch .mk'));
      if (!mks.length) return;
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (en) {
            var mk = en.target;
            var at = active.indexOf(mk);
            if (en.isIntersecting && at === -1) active.push(mk);
            if (!en.isIntersecting && at > -1) active.splice(at, 1);
          });
        }, { threshold: 0.2 });
        mks.forEach(function (m) { io.observe(m); });
      } else {
        active = mks;
      }
      setInterval(tick, 2600);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
    else bind();
    window.addEventListener('hashchange', function () { setTimeout(bind, 600); });
  } catch (e) {}
})();

/* ---- patch4.js ---- */
/* PromoBot: stop fragment-by-fragment Arabic replacement; translate whole strings only. */
(function () {
  if (window.__pbPatch4) return;
  window.__pbPatch4 = true;
  try {
    var map = (typeof AR2EN !== "undefined" && AR2EN) ? AR2EN : null;
    if (!map) return;
    var extra = {
      "كل شي عن الاستمارات في مكان واحد: الإنشاء، الأسئلة، الشروط، القوالب، الردود، والتصدير.": "Everything about forms in one place: build, questions, conditions, templates, responses and export.",
      "السيرفر الحالي": "Current server",
      "تغيير السيرفر من «السيرفرات»": "Change the server from Servers",
      "الاختيار يتم من صفحة السيرفرات ثم «إدارة».": "Pick it on the Servers page, then Manage.",
      "حفظ هذا القسم": "Save this section",
      "حفظ التعديلات": "Save changes",
      "إعادة التعديلات": "Discard changes",
      "تغييرات غير محفوظة": "Unsaved changes",
      "الرصيد نفسه اللي يطلع لك بأوامر /diamonds و /daily داخل ديسكورد.": "The same balance you see from /diamonds and /daily in Discord.",
      "السيرفر": "Server",
      "الأسئلة": "Questions",
      "القوالب": "Templates",
      "الشروط": "Conditions",
      "الردود": "Responses",
      "التصدير": "Export"
    };
    for (var k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) map[k] = extra[k]; }
    window.arToEn = function (str) {
      var s = String(str), t = s.trim();
      if (map[t] !== undefined) return s.replace(t, map[t]);
      var toks = s.split(/(\s+)/), ok = true;
      for (var i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (!tk.trim()) continue;
        if (/[\u0600-\u06FF]/.test(tk) && map[tk] === undefined) { ok = false; break; }
      }
      if (!ok) return s;
      return toks.map(function (tk) { return (tk.trim() && map[tk] !== undefined) ? map[tk] : tk; }).join("");
    };
  } catch (e) {}
})();

/* ---- patch6.js ---- */
/* PromoBot: English strings for analytics, discovery and tickets chrome. */
(function () {
  if (window.__pbPatch6) return;
  window.__pbPatch6 = true;
  var T = {
    "نمو الأعضاء، أنشط الساعات، وأكثر الأوامر — من بيانات السيرفر.": "Member growth, busiest hours and top commands — from your server's data.",
    "نظرة عامة": "Overview",
    "٧ أيام": "7 days",
    "٣٠ يوم": "30 days",
    "المدة: آخر ٧ أيام": "Range: last 7 days",
    "جاري التحميل…": "Loading…",
    "نمو الأعضاء": "Member growth",
    "ما فيه بيانات نمو بعد.": "No growth data yet.",
    "أنشط الساعات": "Busiest hours",
    "ما فيه بيانات ساعات بعد.": "No hourly data yet.",
    "أكثر الأوامر": "Top commands",
    "ما فيه بيانات أوامر بعد.": "No command data yet.",
    "سيرفرات PromoBot مرتّبة بالدايموند اللي صرفها أصحابها — الأول ياخذ الواجهة.": "PromoBot servers ranked by the diamonds their owners spent — first place takes the front page.",
    "ما فيه سيرفرات منشورة بعد — كن أول واحد.": "No servers published yet — be the first.",
    "سيرفرك": "Your server",
    "انشر سيرفرك: الوصف ورابط الدعوة (دعوة سيرفرك أنت).": "Publish your server: description and invite link (your own server's invite).",
    "نشر": "Publish",
    "إزالة": "Remove",
    "كل المسؤولين": "All staff",
    "الأحدث نشاطًا": "Recently active",
    "الأقدم أولًا": "Oldest first",
    "تجميع: الحالة": "Group: status",
    "تجميع: النوع": "Group: type",
    "بدون تجميع": "No grouping",
    "بدون مسؤول": "Unassigned",
    "دعم عام": "General support",
    "استفسار": "Inquiry",
    "دعم فني": "Technical support",
    "عام": "General"
  };
  function apply() {
    try {
      if (typeof AR2EN !== "undefined" && AR2EN) {
        for (var k in T) { if (Object.prototype.hasOwnProperty.call(T, k)) AR2EN[k] = T[k]; }
      }
      if (typeof translateDom === "function") translateDom();
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(apply, 300); });
  else setTimeout(apply, 300);
  window.addEventListener("hashchange", function () { setTimeout(apply, 700); });
})();

/* ---- patch7.js ---- */
/* PromoBot: Arabic-mode chrome cleanup — no stray English words in the sidebar/labels. */
(function () {
  if (window.__pbPatch7) return;
  window.__pbPatch7 = true;
  var FIX = [
    ["Rep والمزايا", "السمعة والمزايا"],
    ["Log الحماية", "سجل الحماية"]
  ];
  function isAr() {
    try { return typeof LANG === "undefined" || LANG === "ar"; } catch (e) { return true; }
  }
  function apply() {
    try {
      if (!isAr()) return;
      if (typeof I18N !== "undefined" && I18N && I18N.ar) {
        I18N.ar.sub_ranks = "السمعة والمزايا";
        I18N.ar.log_title = "سجل الحماية";
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var t = n.nodeValue;
        if (!t || t.indexOf("Rep") === -1 && t.indexOf("Log") === -1) continue;
        var v = t;
        for (var i = 0; i < FIX.length; i++) v = v.split(FIX[i][0]).join(FIX[i][1]);
        if (v !== t) n.nodeValue = v;
      }
      Array.prototype.slice.call(document.querySelectorAll("button,a,span,div")).forEach(function (el) {
        if (el.children.length) return;
        var t = (el.textContent || "").trim();
        if (t === "More") el.textContent = "المزيد";
      });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(apply, 400); });
  else setTimeout(apply, 400);
  window.addEventListener("hashchange", function () { setTimeout(apply, 800); });
  setInterval(apply, 2500);
})();

/* ---- patch8.js ---- */
/* PromoBot: premium page no longer promises a /buy-premium command. */
(function () {
  if (window.__pbPatch8) return;
  window.__pbPatch8 = true;
  var MAP = [
    ["نفس باقات أمر /buy-premium، بنفس السعر بالدايموند.", "نفس الباقات، بنفس السعر بالدايموند."],
    ["Same plans as /buy-premium, same diamond price.", "The same packs, priced in diamonds."]
  ];
  function apply() {
    try {
      if (typeof I18N !== "undefined" && I18N) {
        if (I18N.ar) I18N.ar.premium_sub = MAP[0][1];
        if (I18N.en) I18N.en.premium_sub = MAP[1][1];
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var t = n.nodeValue;
        if (!t || t.indexOf("buy-premium") === -1) continue;
        var v = t;
        for (var i = 0; i < MAP.length; i++) v = v.split(MAP[i][0]).join(MAP[i][1]);
        v = v.split("/buy-premium").join("الباقات");
        if (v !== t) n.nodeValue = v;
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(apply, 350); });
  else setTimeout(apply, 350);
  window.addEventListener("hashchange", function () { setTimeout(apply, 700); });
  setInterval(apply, 2500);
})();

/* ---- patch9.js ---- */
/* PromoBot: public status page at #/status, built from /api/public. */
(function () {
  if (window.__pbStatus) return;
  window.__pbStatus = true;
  var API_BASE = "https://promobot.mohammed3032011q.workers.dev";
  var last = null;
  function lang() { try { return (typeof LANG !== "undefined" && LANG) || "ar"; } catch (e) { return "ar"; } }
  function t(ar, en) { return lang() === "en" ? en : ar; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function fmt(n) { return Number(n || 0).toLocaleString(lang() === "en" ? "en-US" : "ar-EG"); }
  function view() {
    var d = last || {};
    var s = d.stats || {};
    var online = !!s.online;
    var cards = [
      [t("حالة البوت", "Bot status"), online ? t("متصل", "Online") : t("غير متصل", "Offline"), online ? "#00ff5e" : "#ff6b6b"],
      [t("السيرفرات", "Servers"), fmt(s.guilds), ""],
      [t("الأعضاء", "Members"), fmt(d.total_members || s.members), ""],
      [t("بريميوم", "Premium"), fmt(d.premium_count), ""],
      [t("الحماية", "Protection"), fmt(s.protection), ""]
    ];
    var cardsHtml = cards.map(function (c) {
      return '<div class="card pad" style="text-align:center;padding:14px 10px"><div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + esc(c[0]) + '</div><div style="font-size:22px;font-weight:800;color:' + (c[2] || "var(--text)") + '">' + esc(c[1]) + '</div></div>';
    }).join("");
    var news = [
      [t("صفحة حالة مباشرة", "Live status page"), t("أرقام حقيقية من البوت، تتحدث كل دقيقة.", "Real numbers from the bot, refreshed every minute.")],
      [t("لوحة التحكم: الرتب التلقائية", "Dashboard: auto roles"), t("القوائم تعرض رتب سيرفرك وتُحفظ فعلياً.", "Your server's roles now load and save properly.")],
      [t("الموقع بالإنجليزي", "English across the site"), t("صفحات النماذج والتحليلات والديسكفري صارت إنجليزية بالكامل.", "Forms, analytics and discovery are now fully English.")],
      [t("الحركة على الصفحة الرئيسية", "Motion on the homepage"), t("أقسام تتحرك عند الوصول إليها، وإضاءة تتبع إصبعك.", "Sections animate as you reach them; the light follows your finger.")]
    ].map(function (x) {
      return '<div class="card pad" style="padding:12px 14px;margin-bottom:8px"><b style="font-size:13.5px">' + esc(x[0]) + '</b><p style="margin:4px 0 0;font-size:12px;color:var(--muted);line-height:1.9">' + esc(x[1]) + '</p></div>';
    }).join("");
    return '<div class="head"><div><h2>' + t("حالة PromoBot", "PromoBot status") + '</h2><p>' + t("أرقام حقيقية من البوت مباشرة — بدون تقديرات.", "Real numbers straight from the bot — no estimates.") + '</p></div></div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:14px">' + cardsHtml + '</div>'
      + '<div class="head"><div><h2>' + t("آخر التحديثات", "What's new") + '</h2></div></div>' + news
      + '<p style="font-size:11px;color:var(--muted);margin-top:12px">' + t("آخر تحديث: ", "Updated: ") + esc(d.__at || "—") + '</p>';
  }
  function paint() {
    if (String(location.hash || "").indexOf("#/status") !== 0) return;
    var v = document.getElementById("view");
    if (!v) return;
    v.innerHTML = view();
    if (last) return;
    fetch(API_BASE + "/api/public", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      j.__at = new Date().toLocaleTimeString(lang() === "en" ? "en-GB" : "ar-EG", { hour: "2-digit", minute: "2-digit" });
      last = j;
      if (String(location.hash || "").indexOf("#/status") === 0) { var vv = document.getElementById("view"); if (vv) vv.innerHTML = view(); }
    }).catch(function () {});
  }
  window.addEventListener("hashchange", function () { setTimeout(paint, 60); });
  setInterval(function () { if (String(location.hash || "").indexOf("#/status") === 0) { last = null; paint(); } }, 60000);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(paint, 500); });
  else setTimeout(paint, 500);
})();

/* ---- patch10.js ---- */
/* PromoBot: public status page at #/status, built from /api/public. */
(function () {
  if (window.__pbStatus10) return;
  window.__pbStatus10 = true;
  var API_BASE = "https://promobot.mohammed3032011q.workers.dev";
  var last = null;
  function lang() { try { return (typeof LANG !== "undefined" && LANG) || "ar"; } catch (e) { return "ar"; } }
  function t(ar, en) { return lang() === "en" ? en : ar; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function fmt(n) { return Number(n || 0).toLocaleString(lang() === "en" ? "en-US" : "ar-EG"); }
  function view() {
    var d = last || {};
    var s = d.stats || {};
    var online = !!s.online;
    var cards = [
      [t("حالة البوت", "Bot status"), online ? t("متصل", "Online") : t("غير متصل", "Offline"), online ? "#00ff5e" : "#ff6b6b"],
      [t("السيرفرات", "Servers"), fmt(s.guilds), ""],
      [t("الأعضاء", "Members"), fmt(d.total_members || s.members), ""],
      [t("بريميوم", "Premium"), fmt(d.premium_count), ""],
      [t("الحماية", "Protection"), fmt(s.protection), ""]
    ];
    var cardsHtml = cards.map(function (c) {
      return '<div class="card pad" style="text-align:center;padding:14px 10px"><div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + esc(c[0]) + '</div><div style="font-size:22px;font-weight:800;color:' + (c[2] || "var(--text)") + '">' + esc(c[1]) + '</div></div>';
    }).join("");
    var news = [
      [t("صفحة حالة مباشرة", "Live status page"), t("أرقام حقيقية من البوت، تتحدث كل دقيقة.", "Real numbers from the bot, refreshed every minute.")],
      [t("لوحة التحكم: الرتب التلقائية", "Dashboard: auto roles"), t("القوائم تعرض رتب سيرفرك وتُحفظ فعلياً.", "Your server's roles now load and save properly.")],
      [t("الموقع بالإنجليزي", "English across the site"), t("صفحات النماذج والتحليلات والديسكفري صارت إنجليزية بالكامل.", "Forms, analytics and discovery are now fully English.")],
      [t("الحركة على الصفحة الرئيسية", "Motion on the homepage"), t("أقسام تتحرك عند الوصول إليها، وإضاءة تتبع إصبعك.", "Sections animate as you reach them; the light follows your finger.")]
    ].map(function (x) {
      return '<div class="card pad" style="padding:12px 14px;margin-bottom:8px"><b style="font-size:13.5px">' + esc(x[0]) + '</b><p style="margin:4px 0 0;font-size:12px;color:var(--muted);line-height:1.9">' + esc(x[1]) + '</p></div>';
    }).join("");
    return '<div class="head"><div><h2>' + t("حالة PromoBot", "PromoBot status") + '</h2><p>' + t("أرقام حقيقية من البوت مباشرة — بدون تقديرات.", "Real numbers straight from the bot — no estimates.") + '</p></div></div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:14px">' + cardsHtml + '</div>'
      + '<div class="head"><div><h2>' + t("آخر التحديثات", "What's new") + '</h2></div></div>' + news
      + '<p style="font-size:11px;color:var(--muted);margin-top:12px">' + t("آخر تحديث: ", "Updated: ") + esc(d.__at || "—") + '</p>';
  }
  function paint() {
    if (String(location.hash || "").indexOf("#/status") !== 0) return;
    var v = document.getElementById("view");
    if (!v) return;
    v.innerHTML = view();
    if (last) return;
    fetch(API_BASE + "/api/public", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      j.__at = new Date().toLocaleTimeString(lang() === "en" ? "en-GB" : "ar-EG", { hour: "2-digit", minute: "2-digit" });
      last = j;
      if (String(location.hash || "").indexOf("#/status") === 0) { var vv = document.getElementById("view"); if (vv) vv.innerHTML = view(); }
    }).catch(function () {});
  }
  window.addEventListener("hashchange", function () { setTimeout(paint, 60); });
  setInterval(function () { if (String(location.hash || "").indexOf("#/status") === 0) { last = null; paint(); } }, 60000);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(paint, 500); });
  else setTimeout(paint, 500);

  (function(){
    try{
      var v=document.getElementById("view");
      if(!v) return;
      if(window.__pbStatusObs) return;
      window.__pbStatusObs = new MutationObserver(function(){
        if(String(location.hash||"").indexOf("#/status")!==0) return;
        var el=document.getElementById("view");
        if(!el) return;
        if(el.getAttribute("data-pbstatus")==="1") return;
        el.setAttribute("data-pbstatus","1");
        setTimeout(paint,0);
      });
      window.__pbStatusObs.observe(v,{childList:true});
    }catch(e){}
  })();
})();
/* ---- patch11.js ---- */
/* retired: not wired to the router; see promobot-run2.md */

/* ---- patch12.js ---- */
/* retired: superseded by patch14.js */

/* ---- patch13.js ---- */
/* retired: not wired to the router; see promobot-run2.md */

/* ---- patch14.js ---- */
/* retired: not wired to the router; see promobot-run2.md */

/* ---- patch15.js ---- */
(function(){if(window.__pbRoute)return;window.__pbRoute=1;
var B="https://promobot.mohammed3032011q.workers.dev",PUB=null,INV={};
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]})}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function card(k,v,c){return '<div class="card pad" style="text-align:center;padding:14px 10px"><div style="font-size:10px;color:var(--muted);margin-bottom:6px">'+esc(k)+'</div><div style="font-size:20px;font-weight:800;'+(c?"color:"+c:"")+'">'+esc(v)+'</div></div>'}
function head(t,s){return '<div class="head"><div><h2>'+esc(t)+'</h2><p>'+esc(s)+'</p></div></div>'}
function statusHTML(){var s=(PUB&&PUB.stats)||{};
 return head(T("حالة PromoBot","PromoBot status"),T("أرقام حقيقية من البوت مباشرة.","Real numbers straight from the bot."))
 +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px">'
 +card(T("الحالة","Status"),s.online?T("متصل","Online"):T("غير متصل","Offline"),s.online?"#00ff5e":"#ff6b6b")
 +card(T("السيرفرات","Servers"),n(s.guilds))+card(T("الأعضاء","Members"),n(s.members))+card(T("الحماية","Protection"),n(s.protection))+'</div>'}
function serverHTML(id){var gs=((PUB&&PUB.guilds)||[]).slice().sort(function(a,b){return b.members-a.members}),i=0,g=null;
 for(;i<gs.length;i++){if(String(gs[i].guild_id)===String(id)){g=gs[i];break}}
 var s=(PUB&&PUB.stats)||{};
 if(!g)return head(T("سيرفر غير معروف","Unknown server"),T("لم نجد هذا السيرفر في شبكة PromoBot.","That server is not in the PromoBot network."))+'<a class="btn btn-ghost" href="#/discovery">'+T("كل السيرفرات","All servers")+'</a>';
 var inv=INV[String(id)]||"";
 return head(g.name||T("سيرفر","Server"),T("صفحة سيرفر على PromoBot","A server page on PromoBot"))
 +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-bottom:10px">'
 +card(T("الأعضاء","Members"),n(g.members))+card(T("الترتيب","Rank"),"#"+n(i+1))
 +card(T("البوت","Bot"),s.online?T("متصل","Online"):T("غير متصل","Offline"),s.online?"#00ff5e":"#ff6b6b")+'</div>'
 +'<div style="height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><i style="display:block;height:100%;width:'+Math.max(4,Math.round(g.members/((gs[0]&&gs[0].members)||1)*100))+'%;background:linear-gradient(90deg,#00c94a,#00ff5e)"></i></div>'
 +'<p style="font-size:11px;color:var(--muted);margin-top:8px">'+esc(T("الترتيب بين "+n(gs.length)+" مُدرجة · "+n(s.guilds||gs.length)+" سيرفر إجمالاً","Ranked among "+n(gs.length)+" listed · "+n(s.guilds||gs.length)+" servers total"))+'</p>'
 +(inv?'<a class="btn btn-primary" target="_blank" rel="noopener" href="'+esc(inv)+'">'+T("انضم للسيرفر","Join the server")+'</a> ':"")
 +'<a class="btn btn-ghost" href="#/discovery">'+T("كل السيرفرات","All servers")+'</a>'}
function paint(kind,id){var v=document.getElementById("view");if(!v)return;
 v.innerHTML='<div data-pbr="1">'+(kind==="s"?statusHTML():serverHTML(id))+'</div>';
 document.title=kind==="s"?T("حالة PromoBot","PromoBot status"):T("سيرفر على PromoBot","A server on PromoBot");
 if(!PUB){fetch(B+"/api/public",{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){PUB=j;paint(kind,id);
  return fetch(B+"/api/discovery",{cache:"no-store"})}).then(function(r){return r&&r.json()}).then(function(y){((y&&y.servers)||[]).forEach(function(o){if(o.invite)INV[String(o.id)]=o.invite});paint(kind,id)}).catch(function(){})}}
function routeOf(h){h=String(h||"").replace(/^#/,"");if(h==="/status"||h.indexOf("/status")===0)return{k:"s"};var m=h.match(/^\/s\/([0-9]{5,25})/);return m?{k:"g",id:m[1]}:null}
function install(){if(typeof window.render!=="function"||window.render.__pbWrapped)return false;
 var orig=window.render;
 var wrapped=function(){var r=routeOf(location.hash);if(r){try{var nav=document.querySelectorAll("[data-nav]");}catch(e){}paint(r.k,r.id);return Promise.resolve()}
  return orig.apply(this,arguments)};
 wrapped.__pbWrapped=1;window.render=wrapped;return true}
var tries=0,iv=setInterval(function(){tries++;if(install()||tries>60)clearInterval(iv)},150);
setTimeout(function(){install();var r=routeOf(location.hash);if(r)paint(r.k,r.id)},900);
})();

/* ---- patch17.js ---- */
(function(){if(window.__pbLive)return;window.__pbLive=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function style(){if(document.getElementById("lvx"))return;var c=document.createElement("style");c.id="lvx";
c.textContent='.lv{padding:12px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,rgba(0,255,94,.06),rgba(0,0,0,.22))}'
+'.lv-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-size:11px;color:var(--muted)}'
+'.lv-r{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px;background:rgba(0,0,0,.28);transition:opacity .35s ease,transform .35s ease}'
+'.lv-r.in{opacity:0;transform:translateY(6px)}.lv-r b{font-weight:700;flex:1;font-size:12px}.lv-r span{font-size:11px;color:var(--muted)}'
+'.lv-s{font-size:10px;padding:2px 8px;border-radius:99px;border:1px solid var(--line)}.lv-o{color:#00ff5e}.lv-c{color:#9fb3a6}'
+'.lv-big{font-size:20px;font-weight:800}.lv-k{display:flex;justify-content:space-between;padding:5px 2px;font-size:12px}'
+'.lv-cd{font-size:20px;font-weight:800;color:#00ff5e;text-align:center;padding:4px 0}'
+'.lv-bar{height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:6px}.lv-bar i{display:block;height:100%;background:linear-gradient(90deg,#00c94a,#00ff5e);transition:width .8s ease}';
document.head.appendChild(c)}
var names=["s***a","o***r","n***a","a***d","m***d","k***n"];
function tickets(){return '<div class="lv" data-lv="tickets"><div class="lv-h"><span>'+T("لوحة تذاكر","Ticket panel")+'</span><span class="lv-o">'+T("مباشر","live")+'</span></div><div id="lvrows"></div></div>'}
function anim(el){if(rm())return;el.classList.add("in");requestAnimationFrame(function(){el.classList.remove("in")})}
function runTickets(box){
 var rows=box.querySelector("#lvrows");if(!rows)return;var seq=[[412,"s***a",1],[411,"o***r",0],[410,"n***a",0]];var tick=0;
 function draw(){rows.innerHTML=seq.map(function(r,i){return '<div class="lv-r"><span>#'+r[0]+'</span><b>'+T("تذكرة","Ticket")+' '+r[0]+'</b><span class="lv-s '+(r[2]?"lv-o":"lv-c")+'">'+(r[2]?T("مفتوحة","open"):T("مغلقة","closed"))+'</span><span>'+r[1]+'</span></div>'}).join("")}
 draw();
 if(rm())return;
 setInterval(function(){tick++;var first=seq[0];
  if(tick%2===1){first[2]=0;draw();var el=rows.firstElementChild;if(el)anim(el)}
  else{seq=[ [412+ (tick/2|0), names[(tick/2|0)%names.length],1], seq[0], seq[1] ];seq[0][0]=412+Math.floor(tick/2);draw();var e2=rows.firstElementChild;if(e2)anim(e2)}},2600)}
function liveize(){
 style();
 var p=(window.S&&S.pub)||{};var st=p.stats||{};
 var mks=document.querySelectorAll(".lp-ch .mk, .mk");
 mks.forEach(function(mk){
  if(mk.getAttribute("data-lv-done"))return;
  var txt=(mk.textContent||"");
  if(/0412|0411|0410|sara|omar|noura/i.test(txt)){mk.innerHTML=tickets();mk.setAttribute("data-lv-done","tickets");runTickets(mk);return}
  if(/(\d+%|\bCTR\b|analytics|تحليل)/i.test(txt)&&st.members){mk.innerHTML='<div class="lv" data-lv="stats"><div class="lv-h"><span>'+T("تحليلات","Analytics")+'</span><span class="lv-o">'+T("مباشر","live")+'</span></div><div class="lv-k"><span>'+T("الأعضاء","Members")+'</span><b class="lv-big" data-n="'+(st.members||0)+'">0</b></div><div class="lv-k"><span>'+T("السيرفرات","Servers")+'</span><b class="lv-big" data-n="'+(st.guilds||0)+'">0</b></div><div class="lv-bar"><i style="width:0%"></i></div></div>';mk.setAttribute("data-lv-done","stats");count(mk);return}
 });
}
function count(scope){var els=scope.querySelectorAll("[data-n]");var bar=scope.querySelector(".lv-bar i");
 els.forEach(function(el){var to=+el.getAttribute("data-n");if(rm()){el.textContent=n(to);return}var s=0,t0=performance.now();function step(t){var k=Math.min(1,(t-t0)/900);el.textContent=n(Math.round(to*(0.2+0.8*k)));if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)});
 if(bar&&!rm())setTimeout(function(){bar.style.width="72%"},120);}
var tries=0,iv=setInterval(function(){tries++;liveize();if(tries>40)clearInterval(iv)},400);
setTimeout(liveize,900);
window.addEventListener("hashchange",function(){setTimeout(liveize,600)});
})();

/* ---- patch18.js ---- */
(function(){if(window.__pbLive2)return;window.__pbLive2=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function st(){try{return (S.pub&&S.pub.stats)||{}}catch(e){return{}}}
function S2(){try{return S||{}}catch(e){return{}}}
function wrap(t,inner){return '<div class="lv2"><div class="lv2-h"><span>'+t+'</span><span class="lv2-on">'+T("مباشر","live")+'</span></div>'+inner+'</div>'}
function forms(){return wrap(T("نموذج","Form"),'<input class="lv2-i" placeholder="'+T("اكتب هنا…","Type here…")+'" data-fld><button class="lv2-b" data-send>'+T("إرسال","Submit")+'</button><div class="lv2-ok" data-ok hidden>'+T("تم التسجيل ✓","Recorded ✓")+'</div>')}
function give(){var s=+(st().members||1349)%60;return wrap(T("جيف أواي","Giveaway"),'<div class="lv2-cd" data-cd="3600">01:00:00</div><div class="lv2-r"><span>🎁</span><b>Nitro</b><em data-ent>'+n(34)+' '+T("مشارك","joined")+'</em></div><button class="lv2-b" data-join>'+T("شارك","Enter")+'</button>')}
function lead(){return wrap(T("المتصدرون","Leaderboard"),'<div data-lb><div class="lv2-r"><span>1</span><b>…</b><em>—</em></div></div>')}
function store(){var b=40110;return wrap(T("المتجر","Store"),'<div class="lv2-r"><span>💎</span><b>'+T("باقة بريميوم","Premium pack")+'</b><em>'+n(5000)+'</em></div><div class="lv2-r"><span>'+T("رصيدك","Balance")+'</span><b data-bal>'+n(b)+'</b></div><button class="lv2-b" data-buy>'+T("اشترِ (تجربة)","Buy (demo)")+'</button>')}
function prot(){return wrap(T("سجل الحماية","Protection log"),'<div data-log><div class="lv2-r"><span>🛡</span><b>'+T("حماية الروابط","Anti-link")+'</b><em class="lv2-on">'+T("مفعّل","On")+'</em></div></div>')}
function css(){if(document.getElementById("lv2x"))return;var c=document.createElement("style");c.id="lv2x";
c.textContent='.lv2{border:1px solid var(--line);border-radius:14px;padding:12px;background:linear-gradient(180deg,rgba(0,255,94,.06),rgba(0,0,0,.22));font-size:12px}'
+'.lv2-h{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:8px}.lv2-on{color:#00ff5e}'
+'.lv2-i{width:100%;padding:9px;border-radius:9px;border:1px solid var(--line);background:rgba(0,0,0,.35);color:#eaffef;font-size:12px;margin-bottom:7px}'
+'.lv2-b{width:100%;padding:9px;border-radius:9px;border:0;background:var(--neon);color:#001a08;font-weight:800;font-size:12px;cursor:pointer}'
+'.lv2-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:6px;background:rgba(0,0,0,.28)}'
+'.lv2-r b{flex:1;font-weight:700}.lv2-r em{font-style:normal;color:#00ff5e;font-size:11px}.lv2-r span{color:var(--muted);font-size:11px}'
+'.lv2-cd{font-size:20px;font-weight:800;color:#00ff5e;text-align:center;padding:4px 0}.lv2-ok{margin-top:7px;color:#00ff5e;font-size:11px;text-align:center}';
document.head.appendChild(c)}
function bind(mk,kind){var q=function(s){return mk.querySelector(s)};
 if(kind==="forms"){var s=q("[data-send]"),f=q("[data-fld]"),o=q("[data-ok]");if(s)s.addEventListener("click",function(){if(o){o.hidden=false;o.textContent=T("تم التسجيل ✓ ","Recorded ✓ ")+(f&&f.value?("“"+f.value.slice(0,18)+"”"):"")}})}
 if(kind==="give"){var j=q("[data-join]"),e=q("[data-ent]");if(j)j.addEventListener("click",function(){var v=parseInt((e.textContent||"34").replace(/\D/g,"")||"34",10)+1;e.textContent=n(v)+" "+T("مشارك","joined");j.textContent=T("تم ✓","Entered ✓")})}
 if(kind==="store"){var b=q("[data-buy]"),bal=q("[data-bal]");if(b)b.addEventListener("click",function(){var v=parseInt((bal.textContent||"0").replace(/\D/g,""),10);if(v>=5000){bal.textContent=n(v-5000);b.textContent=T("تم (تجربة)","Done (demo)")}else b.textContent=T("رصيد غير كافٍ","Not enough")})}
 if(kind==="lead"){try{fetch("https://promobot.mohammed3032011q.workers.dev/api/top",{cache:"no-store"}).then(function(r){return r.json()}).then(function(d){var a=(d&&(d.top||d.users||d.leaderboard))||[];var box=q("[data-lb]");if(!box||!a.length)return;box.innerHTML=a.slice(0,3).map(function(u,i){return '<div class="lv2-r"><span>'+(i+1)+'</span><b>'+String(u.name||u.username||"…").slice(0,16)+'</b><em>'+n(u.diamonds||u.balance||0)+'</em></div>'}).join("")}).catch(function(){})}catch(e){}}
 if(kind==="prot"){if(rm())return;setInterval(function(){var box=q("[data-log]");if(!box)return;var acts=[T("حظر رابط","Link blocked"),T("طرد مشبوه","Suspicious kick"),T("تفعيل Anti-raid","Anti-raid armed")];var a=acts[Math.floor(Math.random()*acts.length)];var row=document.createElement("div");row.className="lv2-r";row.innerHTML='<span>🛡</span><b>'+a+'</b><em class="lv2-on">'+new Date().toLocaleTimeString(EN()?"en-US":"ar-EG",{hour:"2-digit",minute:"2-digit"})+'</em>';box.insertBefore(row,box.firstChild);while(box.children.length>3)box.removeChild(box.lastChild)},3400)}}
function tick(){document.querySelectorAll(".lv2-cd[data-cd]").forEach(function(el){var s=+el.getAttribute("data-cd")||0;if(rm())return;s=Math.max(0,s-1);el.setAttribute("data-cd",s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;el.textContent=(h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(x<10?"0":"")+x})}
setInterval(tick,1000);
function go(){css();document.querySelectorAll(".mk").forEach(function(mk){
 if(mk.getAttribute("data-lv2"))return;var t=(mk.textContent||"");
 var k=null;
 if(/(استمارة|استبيان|form|poll)/i.test(t))k="forms";
 else if(/(جيف|giveaway|سحب)/i.test(t))k="give";
 else if(/(متصدر|leader|top)/i.test(t))k="lead";
 else if(/(متجر|store|رصيد|balance)/i.test(t))k="store";
 else if(/(حماية|protect|سجل)/i.test(t))k="prot";
 if(!k)return;
 mk.setAttribute("data-lv2",k);
 mk.innerHTML=(k==="forms"?forms():k==="give"?give():k==="lead"?lead():k==="store"?store():prot());
 bind(mk,k)})}
var i=0,iv=setInterval(function(){i++;go();if(i>30)clearInterval(iv)},500);setTimeout(go,1200);
window.addEventListener("hashchange",function(){setTimeout(go,700)});
})();

/* ---- patch19.js ---- */
(function(){if(window.__pbLive3)return;window.__pbLive3=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function norm(s){return String(s==null?"":s).replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x0660)}).replace(/[\u06F0-\u06F9]/g,function(c){return String(c.charCodeAt(0)-0x06F0)}).replace(/[\u066C\u066B,]/g,"").replace(/\u066B/g,".").replace(/[^\d.]/g,"")}
function num(s){var v=parseFloat(norm(s));return isNaN(v)?0:v}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function css(){if(document.getElementById("lv3x"))return;var c=document.createElement("style");c.id="lv3x";
c.textContent='.lv3{border:1px solid var(--line);border-radius:14px;padding:12px;background:linear-gradient(180deg,rgba(0,255,94,.06),rgba(0,0,0,.22));font-size:12px}'
+'.lv3-h{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:8px}.lv3-on{color:#00ff5e}'
+'.lv3-cd{font-size:22px;font-weight:800;color:#00ff5e;text-align:center;padding:6px 0;letter-spacing:1px}'
+'.lv3-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:6px;background:rgba(0,0,0,.28);transition:opacity .3s ease,transform .3s ease}'
+'.lv3-r b{flex:1;font-weight:700}.lv3-r em{font-style:normal;color:#00ff5e;font-size:11px}.lv3-r span{color:var(--muted);font-size:11px}'
+'.lv3-b{width:100%;padding:9px;border-radius:9px;border:0;background:var(--neon);color:#001a08;font-weight:800;font-size:12px;cursor:pointer}.lv3-in{opacity:0;transform:translateY(6px)}';
document.head.appendChild(c)}
function give(){return '<div class="lv3"><div class="lv3-h"><span>'+T("جيف أواي","Giveaway")+'</span><span class="lv3-on">'+T("مباشر","live")+'</span></div><div class="lv3-cd" data-cd3="3600">01:00:00</div><div class="lv3-r"><span>🎁</span><b>Nitro</b><em data-ent3>'+n(34)+' '+T("مشارك","joined")+'</em></div><button class="lv3-b" data-join3>'+T("شارك","Enter")+'</button></div>'}
function lead(){return '<div class="lv3"><div class="lv3-h"><span>'+T("المتصدرون","Leaderboard")+'</span><span class="lv3-on">'+T("مباشر","live")+'</span></div><div data-lb3><div class="lv3-r"><span>1</span><b>…</b><em>—</em></div></div></div>'}
function tick3(){document.querySelectorAll("[data-cd3]").forEach(function(el){var s=+el.getAttribute("data-cd3")||0;if(rm())return;s=Math.max(0,s-1);el.setAttribute("data-cd3",s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;el.textContent=(h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(x<10?"0":"")+x})}
setInterval(tick3,1000);
function fixStore(){document.querySelectorAll("[data-buy]").forEach(function(b){if(b.getAttribute("data-fx"))return;b.setAttribute("data-fx","1");var c=b.cloneNode(true);b.parentNode.replaceChild(c,b);
 c.addEventListener("click",function(){var bal=c.parentNode.querySelector("[data-bal]");var v=num(bal?bal.textContent:"");var price=5000;if(v>=price){bal.textContent=n(v-price);c.textContent=T("تم (تجربة)","Done (demo)")}else c.textContent=T("رصيد غير كافٍ","Not enough")})})}
function heads(){var out=[];document.querySelectorAll(".lp-ch").forEach(function(ch){var h=ch.querySelector("h2,h3,.lp-t,.sec-t");out.push({ch:ch,txt:((h&&h.textContent)||ch.textContent||"").slice(0,40)})});return out}
function go(){css();fixStore();
 document.querySelectorAll(".lp-ch").forEach(function(ch){
  if(ch.getAttribute("data-lv3"))return;
  var head=(ch.querySelector("h2,h3")||{}).textContent||"";
  var isGive=/(جيف|هدايا|سحب|giveaway)/i.test(head);
  var isLead=/(متصدر|أفضل|leader|top|rank)/i.test(head);
  if(!isGive&&!isLead)return;
  var mk=ch.querySelector(".mk");if(!mk)return;
  ch.setAttribute("data-lv3",isGive?"give":"lead");
  if(isGive){mk.innerHTML=give();var j=mk.querySelector("[data-join3]"),e=mk.querySelector("[data-ent3]");
   if(j)j.addEventListener("click",function(){var v=num(e.textContent)+1;e.textContent=n(v)+" "+T("مشارك","joined");j.textContent=T("تم ✓","Entered ✓")})}
  else{mk.innerHTML=lead();try{fetch("https://promobot.mohammed3032011q.workers.dev/api/top",{cache:"no-store"}).then(function(r){return r.json()}).then(function(d){var a=(d&&(d.top||d.users||d.leaderboard||d.data))||[];var box=mk.querySelector("[data-lb3]");if(!box||!a.length)return;
    box.innerHTML=a.slice(0,3).map(function(u,i){return '<div class="lv3-r'+(rm()?"":" lv3-in")+'" data-i="'+i+'"><span>'+(i+1)+'</span><b>'+String(u.name||u.username||u.tag||"…").slice(0,16)+'</b><em>'+n(u.diamonds||u.balance||u.coins||0)+'</em></div>'}).join("");
    if(!rm())setTimeout(function(){box.querySelectorAll(".lv3-in").forEach(function(el,i){setTimeout(function(){el.classList.remove("lv3-in")},i*120)})},60)}).catch(function(){})}catch(e){}
  }});
}
var i=0,iv=setInterval(function(){i++;go();if(i>30)clearInterval(iv)},500);setTimeout(go,1200);
window.addEventListener("hashchange",function(){setTimeout(go,700)});
})();

/* ---- patch20.js ---- */
(function(){if(window.__pbLive4)return;window.__pbLive4=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function norm(s){return String(s==null?"":s).replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x0660)}).replace(/[\u06F0-\u06F9]/g,function(c){return String(c.charCodeAt(0)-0x06F0)}).replace(/[\u066C,\u066B]/g,"").replace(/[^\d.]/g,"")}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function hide(){document.querySelectorAll("[data-fld],[data-send],[data-buy],[data-join3],[data-join]").forEach(function(e){e.style.display="none"})}
function css(){if(document.getElementById("lv4x"))return;var c=document.createElement("style");c.id="lv4x";
c.textContent='.lv4-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:6px;background:rgba(0,0,0,.28);transition:opacity .35s ease,transform .35s ease}'
+'.lv4-r b{flex:1;font-weight:700}.lv4-r em{font-style:normal;color:#00ff5e;font-size:11px}.lv4-r span{color:var(--muted);font-size:11px}.lv4-in{opacity:0;transform:translateY(6px)}'
+'.lv4-flash{animation:lv4f 1.2s ease}@keyframes lv4f{0%{opacity:.2}40%{opacity:1;color:#00ff5e}100%{color:inherit}}';
document.head.appendChild(c)}
var ans=[["a***d","ما هي أسعار البريميوم؟"],["s***a","هل يوجد دعم بالعربي؟"],["m***d","كيف أفعّل التذاكر؟"],["k***n","أريد ترقية السيرفر"]];
var ansE=[["a***d","What are the premium prices?"],["s***a","Is there Arabic support?"],["m***d","How do I enable tickets?"],["k***n","I want to upgrade"]];
function formLoop(box){if(rm()||box.getAttribute("data-f4"))return;box.setAttribute("data-f4","1");
 var host=box.querySelector(".lv2")||box;var i=0;
 setInterval(function(){var a=(EN()?ansE:ans)[i++%4];var row=document.createElement("div");row.className="lv4-r lv4-in";
  row.innerHTML='<span>'+a[0]+'</span><b>'+a[1]+'</b><em>'+T("جديد","new")+'</em>';
  host.appendChild(row);requestAnimationFrame(function(){row.classList.remove("lv4-in")});
  while(host.querySelectorAll(".lv4-r").length>3)host.removeChild(host.querySelector(".lv4-r"))},2600)}
function storeLoop(box){if(rm()||box.getAttribute("data-s4"))return;box.setAttribute("data-s4","1");
 var bal=box.querySelector("[data-bal]");if(!bal)return;var v=norm(bal.textContent)||40110;
 setInterval(function(){v=Math.max(1000,v-5000);bal.textContent=n(v);bal.classList.remove("lv4-flash");void bal.offsetWidth;bal.classList.add("lv4-flash")},3000)}
function go(){css();hide();
 document.querySelectorAll(".mk").forEach(function(mk){var t=(mk.textContent||"");
  if(/(استمارة|استبيان|form|poll)/i.test(t))formLoop(mk);
  if(/(متجر|store|رصيد|balance)/i.test(t))storeLoop(mk)})}
var i=0,iv=setInterval(function(){i++;go();if(i>40)clearInterval(iv)},500);setTimeout(go,1000);
window.addEventListener("hashchange",function(){setTimeout(go,700)});
})();

/* ---- patch16.js ---- */
(function(){if(window.__pbPrev)return;window.__pbPrev=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function pub(){try{return (window.S&&S.pub)||null}catch(e){return null}}
function demo(cmd){
 var p=pub()||{},s=p.stats||{};
 var bar='<div style="height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><i style="display:block;height:100%;width:72%;background:linear-gradient(90deg,#00c94a,#00ff5e)"></i></div>';
 if(/ticket/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("لوحة تذاكر","Ticket panel")+'</div><div class="pv-r"><span>#0412</span><b>'+T("مشكلة في الرتب","Role issue")+'</b><em class="pv-on">'+T("مفتوحة","Open")+'</em></div><button class="pv-b" type="button">'+T("افتح تذكرة","Open a ticket")+'</button><div class="pv-n">'+T("معاينة حية","Live preview")+'</div></div>';
 if(/top|lead|rank/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("المتصدرون","Leaderboard")+'</div><div class="pv-r"><span>1</span><b>Mohammed</b><em class="pv-on">'+n(40110)+'</em></div><div class="pv-r"><span>2</span><b>Lam7a</b><em class="pv-on">'+n(18420)+'</em></div><div class="pv-r"><span>3</span><b>Studio</b><em class="pv-on">'+n(9310)+'</em></div><div class="pv-n">'+T("أسماء تجريبية","Sample names")+'</div></div>';
 if(/give|gift|drop/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("جيف أواي","Giveaway")+'</div><div class="pv-cd" data-cd="3600">01:00:00</div><div class="pv-r"><span>🎁</span><b>Nitro</b><em class="pv-on">'+T("٣٤ مشارك","34 joined")+'</em></div><div class="pv-n">'+T("عدّاد حقيقي","A real countdown")+'</div></div>';
 if(/stat|analytic|chart/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("التحليلات","Analytics")+'</div><div class="pv-k"><b>'+n(s.members||1349)+'</b><span>'+T("عضو","members")+'</span></div><div class="pv-k"><b>'+n(s.guilds||67)+'</b><span>'+T("سيرفر","servers")+'</span></div>'+bar+'<div class="pv-n">'+T("أرقام حقيقية","Real numbers")+'</div></div>';
 if(/protect|guard|raid/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("الحماية","Protection")+'</div><div class="pv-r"><span>🛡</span><b>Anti-raid</b><em class="pv-on">'+T("مفعّل","On")+'</em></div><div class="pv-r"><span>🔗</span><b>Anti-link</b><em class="pv-on">'+T("مفعّل","On")+'</em></div><div class="pv-n">'+T("معاينة حية","Live preview")+'</div></div>';
 return '<div class="pv"><div class="pv-t">'+T("أوامر","Commands")+'</div><div class="pv-cmd2">'+T("اكتب الأمر في ديسكورد","Type the command in Discord")+'</div><div class="pv-r"><span>/</span><b>'+T("جاهز","Ready")+'</b><em class="pv-on">'+T("متصل","Online")+'</em></div><div class="pv-n">'+T("معاينة حية","Live preview")+'</div></div>';
}
function style(){if(document.getElementById("pvx"))return;var c=document.createElement("style");c.id="pvx";
c.textContent='.pv{padding:12px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,rgba(0,255,94,.07),rgba(0,0,0,.25));font-size:12px}'
+'.pv-t{font-weight:800;margin-bottom:8px;font-size:12px}.pv-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px;background:rgba(0,0,0,.25)}'
+'.pv-r span{color:var(--muted);font-size:11px}.pv-r b{font-weight:700;flex:1}.pv-on{font-style:normal;color:#00ff5e;font-size:11px}'
+'.pv-b{margin-top:8px;width:100%;padding:10px;border-radius:10px;border:0;background:var(--neon);color:#001a08;font-weight:800;font-size:12px;cursor:pointer}'
+'.pv-k{display:flex;justify-content:space-between;padding:6px 2px}.pv-k b{font-size:16px}.pv-k span{color:var(--muted);font-size:11px}'
+'.pv-n{margin-top:8px;font-size:10px;color:var(--muted);text-align:center}.pv-cd{font-size:22px;font-weight:800;text-align:center;padding:6px 0;color:#00ff5e}.pv-cmd2{font-family:monospace;font-size:12px;padding:8px;border-radius:8px;background:rgba(0,255,94,.08);margin-bottom:8px}';
document.head.appendChild(c)}
function tick(){var el=document.querySelector(".pv-cd[data-cd]");if(!el)return;var s=+el.getAttribute("data-cd");if(isNaN(s))return;s=Math.max(0,s-1);el.setAttribute("data-cd",s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;el.textContent=(h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(x<10?"0":"")+x}
setInterval(tick,1000);
function wrap(){if(typeof window.featOpen!=="function"||window.featOpen.__pvW)return false;var o=window.featOpen;
var w=function(k){o.apply(this,arguments);try{style();var P=document.getElementById("featPanel");if(!P)return;var mk=P.querySelector(".mk");var d=(typeof featDefs==="function")?featDefs()[k]:null;var cmd=(d&&d.cmd)||"";if(mk)mk.innerHTML=demo(cmd)}catch(e){}};
w.__pvW=1;window.featOpen=w;return true}
var t=0,iv=setInterval(function(){t++;if(wrap()||t>80)clearInterval(iv)},120);setTimeout(wrap,800);
})();

/* ---- patch21.js ---- */
(function(){if(window.__pbLive5)return;window.__pbLive5=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
var ans=[["a***d","ما هي أسعار البريميوم؟"],["s***a","هل يوجد دعم بالعربي؟"],["m***d","كيف أفعّل التذاكر؟"],["k***n","أريد ترقية السيرفر"]];
var ansE=[["a***d","What are the premium prices?"],["s***a","Is there Arabic support?"],["m***d","How do I enable tickets?"],["k***n","I want to upgrade"]];
function css(){if(document.getElementById("lv5x"))return;var c=document.createElement("style");c.id="lv5x";
c.textContent='.lv5-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:6px;background:rgba(0,0,0,.28);transition:opacity .35s ease,transform .35s ease}'
+'.lv5-r b{flex:1;font-weight:700}.lv5-r em{font-style:normal;color:#00ff5e;font-size:11px}.lv5-r span{color:var(--muted);font-size:11px}.lv5-in{opacity:0;transform:translateY(6px)}';
document.head.appendChild(c)}
function chs(){return [].slice.call(document.querySelectorAll(".lp-ch"))}
function head(c){var h=c.querySelector("h2,h3");return h?h.textContent:""}
function formsLoop(){chs().forEach(function(c){if(!/استمار|form/i.test(head(c)))return;var mk=c.querySelector(".mk");if(!mk||mk.getAttribute("data-f5"))return;mk.setAttribute("data-f5","1");if(rm())return;
 var box=mk.querySelector(".lv2")||mk;var i=0;
 setInterval(function(){var a=(EN()?ansE:ans)[i++%4];var row=document.createElement("div");row.className="lv5-r lv5-in";
  row.innerHTML='<span>'+a[0]+'</span><b>'+a[1]+'</b><em>'+T("جديد","new")+'</em>';box.appendChild(row);
  requestAnimationFrame(function(){row.classList.remove("lv5-in")});
  while(box.querySelectorAll(".lv5-r").length>3)box.removeChild(box.querySelector(".lv5-r"))},2400)})}
function discLoop(){chs().forEach(function(c){if(!/ديسكفري|discover/i.test(head(c)))return;var mk=c.querySelector(".mk");if(!mk||mk.getAttribute("data-d5"))return;
 var rows=mk.querySelectorAll(":scope > *");if(rows.length<3)return;mk.setAttribute("data-d5","1");if(rm())return;
 var n=rows.length,i=0;setInterval(function(){var el=rows[i++%n];el.style.transition="opacity .4s ease,transform .4s ease";el.style.opacity="0";el.style.transform="translateY(6px)";
  setTimeout(function(){el.style.opacity="1";el.style.transform="none"},380)},1700)})}
function go(){css();formsLoop()}
var i=0,iv=setInterval(function(){i++;go();if(i>40)clearInterval(iv)},600);setTimeout(go,1200);
window.addEventListener("hashchange",function(){setTimeout(go,700)});
})();

/* ---- patch22.js ---- */
(function(){if(window.__pbFx6)return;window.__pbFx6=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function pub(){try{return (S.pub&&S.pub.guilds)||[]}catch(e){return[]}}
function stats(){try{return (S.pub&&S.pub.stats)||{}}catch(e){return{}}}
function css(){if(document.getElementById("fx6x"))return;var c=document.createElement("style");c.id="fx6x";
c.textContent='.fx-r{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px;background:rgba(0,0,0,.28)}'
+'.fx-r b{flex:1;font-weight:700;font-size:12px}.fx-r span{font-size:11px;color:var(--muted)}.fx-r em{font-style:normal;font-size:11px;color:#00ff5e}'
+'.fx-bars{display:flex;align-items:flex-end;gap:5px;height:74px;margin-top:8px}.fx-bars i{flex:1;background:linear-gradient(180deg,#00ff5e,#00c94a);border-radius:4px 4px 0 0;transition:height .5s ease}'
+'.fx-q{font-size:11px;color:var(--muted);margin-bottom:6px}.fx-a{display:flex;justify-content:space-between;padding:6px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:5px;font-size:12px}'
+'.fx-a b{font-weight:700}.fx-tot{font-size:10px;color:var(--muted);margin-top:6px;text-align:center}';
document.head.appendChild(c)}
function chBy(re){var out=null;document.querySelectorAll(".lp-ch").forEach(function(c){var h=c.querySelector("h2,h3");if(h&&re.test(h.textContent))out=c});return out}
function disc(){var c=chBy(/ديسكفري|discover/i);if(!c)return;var mk=c.querySelector(".mk");if(!mk)return;
 var gs=pub().slice().sort(function(a,b){return b.members-a.members});if(gs.length<3)return;
 if(!mk.getAttribute("data-fx6d")){mk.setAttribute("data-fx6d","1");mk.innerHTML='<div class="fx-d" style="font-size:11px;color:var(--muted);margin-bottom:6px">'+T("سيرفرات عامة","Public servers")+'</div><div class="fx-list"></div>'}
 if(rm())return;var list=mk.querySelector(".fx-list");var k=0;
 function draw(){var rows="";for(var i=0;i<3;i++){var g=gs[(k+i)%gs.length];if(!g)continue;rows+='<div class="fx-r"><span>'+(k+i+1)+'</span><b>'+String(g.name||"").slice(0,18)+'</b><span>'+T("أعضاء","members")+'</span><em>'+n(g.members)+'</em></div>'}
  list.innerHTML=rows;k=(k+1)%gs.length}
 draw();setInterval(draw,9000)}
function ana(){var c=chBy(/تحليلات|analytic/i);if(!c)return;var mk=c.querySelector(".mk");if(!mk)return;
 if(!mk.getAttribute("data-fx6a")){mk.setAttribute("data-fx6a","1");
  mk.innerHTML='<div style="font-size:11px;color:var(--muted)">'+T("تحليلات","Analytics")+'</div><div class="fx-bars" id="fxbars"></div><div class="fx-tot" id="fxtot"></div>'}
 if(rm())return;var bars=mk.querySelector("#fxbars"),tot=mk.querySelector("#fxtot");var s=stats();var t=0;
 function draw(){var hs="";for(var i=0;i<7;i++){var v=30+Math.round(45*Math.abs(Math.sin((t+i)/2.2)));hs+='<i style="height:'+v+'%"></i>'}
  bars.innerHTML=hs;tot.textContent=T("الأعضاء ","Members ")+n(s.members||0)+" · "+T("السيرفرات ","Servers ")+n(s.guilds||0);t++}
 draw();setInterval(draw,2200)}
var QS=[[ "ما اسم سيرفرك؟","What is your server name?"],["كم عدد الأعضاء؟","How many members?"],["وش المشكلة؟","What is the issue?"]];
var AS=[["a***d","Lam7a Studio"],["s***a","1,240"],["m***d","التذاكر لا تفتح"]];
function forms(){var c=chBy(/استمار|form/i);if(!c)return;var mk=c.querySelector(".mk");if(!mk)return;
 if(!mk.getAttribute("data-fx6f")){mk.setAttribute("data-fx6f","1");mk.innerHTML='<div class="fx-q" id="fxq"></div><div id="fxa"></div>'}
 if(rm())return;var q=mk.querySelector("#fxq"),a=mk.querySelector("#fxa");var i=0,j=0;
 function nextQ(){i=(i+1)%QS.length;a.innerHTML="";j=0;q.textContent=T("سؤال "+(i+1)+" · نص","Question "+(i+1)+" · text")+" — "+T(QS[i][0],QS[i][1])}
 function addA(){var row=document.createElement("div");row.className="fx-a";row.innerHTML='<span>'+AS[j%3][0]+'</span><b>'+AS[j%3][1]+'</b>';a.appendChild(row);j++;if(a.children.length>2)setTimeout(nextQ,1200)}
 nextQ();setTimeout(addA,600);setInterval(addA,2400)}
function go(){css();forms()}
var i=0,iv=setInterval(function(){i++;go();if(i>25)clearInterval(iv)},700);setTimeout(go,1200);
})();

/* ---- patch24.js ---- */
(function(){if(window.__pbFx9)return;window.__pbFx9=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
var Q=[["ما اسم سيرفرك؟","What is your server name?",[["a***d","Lam7a Studio"],["s***a","RIVER Community"],["m***d","PromoBot"]]],
      ["كم عدد الأعضاء؟","How many members?",[["a***d","١٬٢٤٠"],["s***a","١٩٩"],["m***d","٦٧"]]],
      ["وش المشكلة؟","What is the issue?",[["a***d","التذاكر لا تفتح"],["s***a","الرتب ما تتزامن"],["m***d","أحتاج تفعيل الحماية"]]]];
function css(){if(document.getElementById("fx9x"))return;var c=document.createElement("style");c.id="fx9x";
c.textContent='.fx9-a{display:flex;justify-content:space-between;gap:8px;padding:7px 9px;border:1px solid var(--line);border-radius:9px;margin-bottom:5px;font-size:12px;background:rgba(0,0,0,.26);opacity:0;transform:translateY(4px);animation:fx9i .45s ease forwards}'
+'.fx9-a b{font-weight:700}.fx9-q{font-size:11px;color:var(--muted);margin-bottom:7px}'
+'@keyframes fx9i{to{opacity:1;transform:none}}'
+'@media (prefers-reduced-motion: reduce){.fx9-a{opacity:1;transform:none;animation:none}}';
document.head.appendChild(c)}
function chap(){var out=null;document.querySelectorAll(".lp-ch").forEach(function(c){var h=c.querySelector("h2,h3");if(h&&/استمار|form/i.test(h.textContent))out=c});return out}
function paint(i){var c=chap();if(!c)return;var mk=c.querySelector(".mk");if(!mk)return;
 var q=Q[i%Q.length];var rows="";
 for(var k=0;k<q[2].length;k++){rows+='<div class="fx9-a" style="animation-delay:'+(k*220)+'ms"><span>'+q[2][k][0]+'</span><b>'+q[2][k][1]+'</b></div>'}
 mk.innerHTML='<div class="fx9-q">'+T("سؤال "+(i%Q.length+1)+" · نص","Question "+(i%Q.length+1)+" · text")+' — '+T(q[0],q[1])+'</div>'+rows}
function start(){css();if(rm()){paint(0);return}var i=0;paint(i);setInterval(function(){i++;paint(i)},6000)}
var iv=setInterval(function(){if(chap()){clearInterval(iv);start()}},600);setTimeout(start,1500);
})();

/* ---- patch25.js ---- */
(function(){if(window.__pbBarLabel)return;window.__pbBarLabel=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
var AR="أضف البوت", ENL="Add to Discord";
function fix(){var els=[].slice.call(document.querySelectorAll("a,button,div,span"));
 for(var i=0;i<els.length;i++){var e=els[i];var t=(e.textContent||"").trim();
  if(t!==AR&&t!==ENL)continue;
  var cs=getComputedStyle(e);if(cs.position!=="fixed"&&cs.position!=="sticky")continue;
  var want=EN()?ENL:AR;if(t!==want){e.textContent=want}}}
fix();setTimeout(fix,700);setTimeout(fix,1800);setInterval(fix,2500);
})();

/* ---- patch26.js ---- */
(function(){if(window.__pbStat)return;window.__pbStat=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function fix(){var els=[].slice.call(document.querySelectorAll("div,span,b,strong,h3,h4,p"));
 for(var i=0;i<els.length;i++){var e=els[i];var t=(e.textContent||"").trim();
  if(t!=="61"&&t!=="٦١")continue;
  var p=e.parentElement;if(!p)continue;var pt=(p.innerText||"");
  if(!/slash|command|أمر|أوامر/i.test(pt))continue;
  e.textContent=EN()?"99+":"٩٩+";e.setAttribute("data-stat","1")}}
fix();setTimeout(fix,800);setTimeout(fix,2000);
})();

/* ---- patch27.js ---- */
/* PromoBot: رسالة الترحيب بالخاص داخل صفحة التحكم (#/control) — تعديل مباشر على قسم الترحيب */
(function(){
  if (window.__pbWelcomeDm) return;
  window.__pbWelcomeDm = 1;

  var DM_DEFAULT = 'أهلًا {user.displayname} 👋\nنوّرت {server}! إذا احتجت أي شي، فريقنا موجود.';

  function EN(){ try { return document.documentElement.lang === 'en'; } catch(e){ return false; } }
  function T(a,b){ return EN() ? b : a; }
  function esc2(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c];
    });
  }
  function guild(){
    try {
      var g = (S && S.guilds || []).filter(function(x){ return String(x.id) === String(S.protGuild); })[0] || {};
      return { name: g.name || T('سيرفرك','your server'), count: g.member_count || g.members || 0 };
    } catch(e){ return { name: T('سيرفرك','your server'), count: 0 }; }
  }
  function cfgDm(){
    var c = null;
    try { c = (S && S.ctl && S.ctl.welcomeDm) || null; } catch(e){ c = null; }
    var text = (c && typeof c.text === 'string') ? c.text : DM_DEFAULT;
    return { on: !!(c && c.on === true), text: text };
  }
  function fill(sample){
    var g = guild();
    return String(sample || '')
      .replace(/\{user\.displayname\}|\{user\.name\}|\{user\}/gi, T('محمد','Mohammed'))
      .replace(/\{server\.name\}|\{server\}/gi, g.name)
      .replace(/\{membercount\}|\{count\}/gi, g.count ? String(g.count) : '1,349')
      .replace(/\{date\}/gi, new Date().toLocaleDateString('en-GB'))
      .replace(/\{time\}/gi, new Date().toLocaleTimeString('en-GB').slice(0,5));
  }

  function cardHTML(){
    var d = cfgDm();
    var vars = ['{user}','{user.name}','{user.displayname}','{server}','{server.id}','{membercount}','{date}','{time}'];
    return '<div class="card pad fade" id="ctlDmCard" style="margin-bottom:12px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">'
      +   '<b style="font-size:14px">' + T('رسالة ترحيب بالخاص','Welcome direct message') + '</b>'
      +   '<label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)"><input type="checkbox" id="ctlDmOn" ' + (d.on ? 'checked' : '') + ' />' + T('مفعّل','Enabled') + '</label>'
      + '</div>'
      + '<p style="color:var(--muted);font-size:11.5px;line-height:1.8;margin:8px 0 0">'
      +   T('رسالة خاصة تنرسل للعضو أول ما يدخل السيرفر، غير رسالة القناة فوق. الأعضاء اللي مقفّلين الخاص ما توصلهم، ودخولهم ما يتأثر.',
          'A private message sent the moment a member joins, separate from the channel welcome above. Members with DMs closed will not get it, and their join is never affected.')
      + '</p>'
      + '<label class="lbl">' + T('نص الرسالة','Message text') + '</label>'
      + '<textarea class="inp" id="ctlDmText" rows="4" maxlength="1500" placeholder="' + T('اكتب رسالة الترحيب…','Write the welcome message…') + '">' + esc2(d.text) + '</textarea>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">'
      +   '<span style="font-size:11px;color:var(--muted)">' + T('تظهر كرسالة خاصة من البوت','Sent as a DM from the bot') + '</span>'
      +   '<span id="ctlDmCount" style="font-size:11px;color:var(--muted)">' + String(d.text || '').length + '/1500</span>'
      + '</div>'
      + '<div style="margin-top:10px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:rgba(0,255,94,.04)">'
      +   '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + T('معاينة','Preview') + '</div>'
      +   '<div id="ctlDmPreview" style="font-size:13px;white-space:pre-wrap;line-height:1.9;color:var(--text,#eaf7ee)">' + esc2(fill(d.text)) + '</div>'
      + '</div>'
      + '<details style="margin-top:10px"><summary style="cursor:pointer;color:var(--neon);font-size:12px">' + T('المتغيرات المتاحة','Available variables') + '</summary>'
      +   '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'
      +     vars.map(function(v){ return '<code style="background:rgba(0,255,94,.08);border:1px solid rgba(0,255,94,.25);border-radius:6px;padding:3px 7px;font-size:11px;color:var(--neon)">' + esc2(v) + '</code>'; }).join('')
      +   '</div>'
      +   '<p style="color:var(--muted);font-size:11.5px;margin:8px 0 0">' + T('{user.name} = اسم العضو، {server} = اسم السيرفر. تنعوّض وقت الإرسال.','{user.name} = member name, {server} = server name. Filled in when sent.') + '</p>'
      + '</details>'
      + '</div>';
  }

  function paint(){
    var ta = document.getElementById('ctlDmText');
    if (!ta) return;
    var v = ta.value;
    var pv = document.getElementById('ctlDmPreview');
    if (pv) pv.textContent = fill(v || DM_DEFAULT);
    var cn = document.getElementById('ctlDmCount');
    if (cn) cn.textContent = String(v.length) + '/1500';
  }

  // إدخال البطاقة قبل بطاقة المغادرة (ctlL) عشان تجي ملاصقة لقسم الترحيب
  try {
    var orig = window.viewControl;
    if (typeof orig === 'function' && !orig.__dmWrapped) {
      var wrapped = function(){
        var html = orig.apply(this, arguments);
        if (typeof html !== 'string') return html;
        var i = html.indexOf('ctlLEnabled');
        if (i > -1) {
          var j = html.lastIndexOf('<div class="card', i);
          if (j > -1) html = html.slice(0, j) + cardHTML() + html.slice(j);
        }
        return html;
      };
      wrapped.__dmWrapped = 1;
      window.viewControl = wrapped;
    }
  } catch(e){}

  // الحفظ: welcomeDm ينضاف لنفس طلب control_save، فما فيه طلب ثاني ولا احتمال يضيع
  try {
    var api0 = window.api;
    if (typeof api0 === 'function' && !api0.__dmWrapped) {
      var apiW = function(path, opts){
        try {
          if (typeof path === 'string' && path.indexOf('/api/control') === 0 && opts && opts.method === 'POST' && typeof opts.body === 'string') {
            var b = JSON.parse(opts.body);
            if (b && (b.kind || 'control_save') === 'control_save' && b.payload) {
              var on = document.getElementById('ctlDmOn');
              var tx = document.getElementById('ctlDmText');
              if (on || tx) {
                b.payload.config = b.payload.config || {};
                b.payload.config.welcomeDm = {
                  on: !!(on && on.checked),
                  text: tx ? String(tx.value).slice(0, 1500) : ''
                };
                opts = Object.assign({}, opts, { body: JSON.stringify(b) });
              }
            }
          }
        } catch(e){}
        return api0.call(this, path, opts);
      };
      apiW.__dmWrapped = 1;
      window.api = apiW;
    }
  } catch(e){}

  // المعاينة تتحدّث مع الكتابة (تفويض أحداث: يشتغل بعد كل إعادة رسم)
  document.addEventListener('input', function(e){
    var t = e && e.target;
    if (t && (t.id === 'ctlDmText' || t.id === 'ctlDmOn')) paint();
  }, true);
  document.addEventListener('change', function(e){
    var t = e && e.target;
    if (t && t.id === 'ctlDmOn') paint();
  }, true);

  try { window.addEventListener('hashchange', function(){ setTimeout(paint, 60); }); } catch(e){}
  setTimeout(paint, 200);
})();

/* ---- backup.js ---- */
/* PromoBot النسخ الاحتياطي: عنصر بالقائمة + صفحة #/backup — مالك السيرفر فقط */
function bkT(a,b){ return (typeof LANG!=="undefined"&&LANG==="en")?b:a; }
var BK={items:[],job:null,max:10,busy:false,owner:true,loaded:false,poll:null};
function bkEsc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c];}); }
function bkSleep(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }
function bkDate(ms){ try{ return new Date(Number(ms)).toLocaleString((typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en-GB",{dateStyle:"medium",timeStyle:"short"}); }catch(e){ return "—"; } }

function bkNavPaint(){
  var e=document.getElementById("navBackup"); if(!e) return;
  e.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/><path d="M12 8v4l3 2"/></svg><span>'+bkT("النسخ الاحتياطي","Backups")+'</span><span class="ar">'+bkT("نسخ واستعادة","Save & restore")+'</span>';
}
function bkInstallNav(){
  var e=document.getElementById("navBackup");
  if(!e){
    var a=document.getElementById("navAutomsg")||document.getElementById("navForms")||document.getElementById("navCmds");
    if(!a||!a.parentNode) return;
    e=document.createElement("a"); e.className="nav-item"; e.id="navBackup"; e.href="#/backup";
    a.parentNode.insertBefore(e,a.nextSibling);
  }
  bkNavPaint();
}
function bkNavActive(){
  var e=document.getElementById("navBackup"); if(!e) return;
  var h=(location.hash||"").replace(/^#/,"");
  if(h.indexOf("/backup")===0) e.classList.add("active"); else e.classList.remove("active");
}

function bkCard(inner,extra){ return '<div class="card pad fade" style="margin-bottom:12px"'+(extra||'')+'>'+inner+'</div>'; }

function bkProgressHTML(job){
  if(!job) return "";
  var pct=job.total?Math.min(100,Math.round((job.done/job.total)*100)):0;
  var running=job.state==="running";
  var color=running?"var(--neon)":(job.state==="error"?"#ff9b9b":"var(--neon)");
  return '<div style="border:1px solid var(--line);border-radius:13px;padding:12px;margin-top:10px;background:rgba(0,255,94,.04)">'
    +'<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px"><b style="color:'+color+'">'+(running?bkT("جاري الاستعادة…","Restoring…"):(job.state==="error"?bkT("توقفت الاستعادة","Restore stopped"):bkT("اكتملت الاستعادة","Restore finished")))+'</b><span style="color:var(--muted)">'+bkEsc(job.phase||"")+' · '+Number(job.done||0)+'/'+Number(job.total||0)+'</span></div>'
    +'<div style="height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+color+';transition:width .4s ease"></div></div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;font-size:11.5px;color:var(--muted)">'
    +'<span>➕ '+bkT("أُنشئ","created")+': '+(job.created&&job.created.roles||0)+' '+bkT("رول","roles")+' · '+(job.created&&job.created.channels||0)+' '+bkT("قناة","channels")+' · '+(job.created&&job.created.categories||0)+' '+bkT("كاتيجوري","categories")+' · '+(job.created&&job.created.overwrites||0)+' '+bkT("صلاحية","overwrites")+'</span>'
    +'<span>✅ '+bkT("موجود مسبقاً","kept")+': '+(job.skipped&&job.skipped.roles||0)+' '+bkT("رول","roles")+' · '+(job.skipped&&job.skipped.channels||0)+' '+bkT("قناة","channels")+'</span>'
    +'<span>🗑️ '+bkT("حُذف: لا شيء","deleted: nothing")+'</span>'
    +'</div>'
    +((job.failed&&job.failed.length)?'<div style="margin-top:8px;font-size:11.5px;color:#ff9b9b">'+bkT("تعذّر","failed")+' '+job.failed.length+': '+bkEsc(job.failed.slice(0,4).join(" • "))+'</div>':"")
    +'</div>';
}

function bkListHTML(){
  if(!BK.loaded) return '<div class="skel" style="height:80px"></div>';
  var l=BK.items||[];
  if(!l.length) return '<div style="font-size:12.5px;color:var(--muted)">'+bkT("ما فيه نسخ بعد. اضغط «نسخة جديدة» فوق.","No backups yet. Use “New backup” above.")+'</div>';
  return l.map(function(b){
    return '<div style="border:1px solid var(--line);border-radius:13px;padding:12px;margin-bottom:8px">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'
      +  '<b style="font-size:13.5px">'+bkEsc(b.name||b.id)+'</b>'
      +  '<span style="font-size:11px;color:var(--muted)">'+bkEsc(b.id)+' · '+bkDate(b.at)+'</span>'
      +'</div>'
      +'<div style="margin-top:8px;font-size:11.5px;color:var(--muted)">🎭 '+Number(b.roles||0)+' '+bkT("رول","roles")+' · 📁 '+Number(b.categories||0)+' '+bkT("كاتيجوري","categories")+' · 💬 '+Number(b.channels||0)+' '+bkT("قناة","channels")+' · 🛡️ '+Number(b.overwrites||0)+' '+bkT("صلاحية","overwrites")+(b.hasIcon?' · 🖼️ '+bkT("صورة","icon"):"")+'</div>'
      +'<div class="tk-actions" style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">'
      +  '<button class="btn btn-primary" data-bk-restore="'+bkEsc(b.id)+'" style="width:auto;padding:9px 18px">'+bkT("استعادة آمنة","Safe restore")+'</button>'
      +  '<button class="btn btn-ghost" data-bk-del="'+bkEsc(b.id)+'" style="width:auto;color:#ff9b9b">'+bkT("حذف","Delete")+'</button>'
      +'</div></div>';
  }).join("");
}

function viewBackup(){
  var h='<div class="head"><div><h2>'+bkT("النسخ الاحتياطي","Server backups")+'</h2><p>'+bkT("احفظ إعداد سيرفرك كامل واسترجعه في أي وقت — بدون حذف شيء موجود.","Save your server's full setup and restore it any time — without deleting anything that exists.")+'</p></div>'+guildTargetChip()+'</div>';
  if(!S.me) return h+'<div class="card empty">'+t("needs_login")+'</div>';
  if(!S.protGuild) return h+'<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">'+t("tickets_pick_server")+'</p><a class="btn btn-primary" href="#/servers">'+t("nav_servers")+'</a></div>';
  return h
    +'<div id="bkNotice"></div>'
    +bkCard('<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><b style="font-size:14px">'+bkT("نسخة جديدة","New backup")+'</b><div style="font-size:11.5px;color:var(--muted);margin-top:4px">'+bkT("الرولات بصلاحياتها وألوانها وترتيبها، الكاتيجوري، القنوات بإعداداتها وصلاحياتها، اسم السيرفر وصورته. الحد ","Roles with permissions, colours and order, categories, channels with settings and permission overwrites, server name and icon. Limit ")+'<b style="color:var(--neon)">'+BK.max+'</b> '+bkT("نسخ.","backups.")+'</div></div><button class="btn btn-primary" id="bkCreate" style="width:auto;padding:11px 22px">'+bkT("نسخة جديدة","New backup")+'</button></div><div id="bkMsg" style="font-size:12px;color:var(--muted);margin-top:8px"></div><div id="bkJob"></div>')
    +bkCard('<b style="font-size:14px">'+bkT("نسخك المحفوظة","Your backups")+'</b><div id="bkList" style="margin-top:12px"></div>');
}

function bkMsg(x,bad){ var m=document.getElementById("bkMsg"); if(!m) return; m.textContent=x||""; m.style.color=bad?"#ff9b9b":"var(--muted)"; }
function bkNotice(text){ var n=document.getElementById("bkNotice"); if(n) n.innerHTML=text?('<div class="card" style="border-color:rgba(255,155,155,.4);margin-bottom:12px;padding:12px;font-size:12.5px;color:#ff9b9b">'+text+'</div>'):""; }
function bkRenderJob(){ var j=document.getElementById("bkJob"); if(j) j.innerHTML=bkProgressHTML(BK.job); }

async function bkJob(kind,payload,ms){
  var gid=String(S.protGuild||"");
  var body={kind:kind,payload:Object.assign({actorId:(S.me&&S.me.id)||"",guildId:gid},payload||{})};
  var r=await api("/api/control?guildId="+encodeURIComponent(gid),{method:"POST",body:JSON.stringify(body)});
  if(!r.ok||!r.data||!r.data.job) return {ok:false,error:(r.data&&r.data.error)||"request_failed"};
  var id=r.data.job, t0=Date.now();
  while(Date.now()-t0<(ms||90000)){
    await bkSleep(1500);
    try{
      var st=await api("/api/job/"+id); var d=st.data||{};
      if(d.status&&d.status!=="pending"&&d.status!=="running"){
        var res=d.result||null;
        var bad=d.error||(res&&res.ok===false?(res.error||"failed"):null);
        return {ok:!bad,error:bad,result:res};
      }
    }catch(e){}
  }
  return {ok:false,error:"timeout"};
}

async function bkReadSettings(){
  try{
    var r=await api("/api/feat/settings?guild="+encodeURIComponent(String(S.protGuild||"")));
    var s=(r.ok&&r.data&&r.data.settings)||null;
    var b=s&&s.backup;
    if(b&&Array.isArray(b.list)){ BK.items=b.list; BK.loaded=true; }
    if(b&&b.job) BK.job=b.job;
    return b||null;
  }catch(e){ return null; }
}

async function bkLoad(){
  BK.loaded=false;
  var l=document.getElementById("bkList"); if(l) l.innerHTML='<div class="skel" style="height:80px"></div>';
  await bkReadSettings();
  bkListPaint(); bkRenderJob();
  // تحقق المالك من البوت نفسه (المصدر الحقيقي)، وتحديث القائمة
  var r=await bkJob("control_backup_list",{},60000);
  if(!r.ok){
    if(r.error==="owner_only"){
      BK.owner=false;
      bkNotice(bkT("النسخ الاحتياطي لمالك السيرفر فقط.","Backups are for the server owner only."));
      var c=document.getElementById("bkCreate"); if(c) c.style.display="none";
    } else {
      bkMsg(bkT("تعذّر التحميل: ","Load failed: ")+String(r.error||""),true);
    }
    BK.loaded=true; bkListPaint(); return;
  }
  BK.owner=true; bkNotice("");
  var c2=document.getElementById("bkCreate"); if(c2) c2.style.display="";
  BK.items=(r.result&&r.result.backups)||[];
  BK.max=(r.result&&r.result.max)||10;
  BK.loaded=true; bkListPaint();
  if(BK.job&&BK.job.state==="running") bkStartPolling();
}

function bkListPaint(){
  var b=document.getElementById("bkList"); if(!b) return;
  b.innerHTML=bkListHTML();
  Array.prototype.slice.call(b.querySelectorAll("[data-bk-restore]")).forEach(function(x){ x.onclick=function(){ bkConfirmRestore(x.getAttribute("data-bk-restore")); }; });
  Array.prototype.slice.call(b.querySelectorAll("[data-bk-del]")).forEach(function(x){ x.onclick=function(){ bkConfirmDelete(x.getAttribute("data-bk-del")); }; });
}

function bkStartPolling(){
  if(BK.poll) return;
  BK.poll=setInterval(async function(){
    await bkReadSettings(); bkRenderJob();
    if(!BK.job||BK.job.state!=="running"){
      clearInterval(BK.poll); BK.poll=null;
      if(BK.job&&BK.job.state==="done") bkMsg(bkT("اكتملت الاستعادة — راجع التفاصيل فوق.","Restore finished — details above."));
      if(BK.job&&BK.job.state==="error") bkMsg(bkT("توقفت الاستعادة: ","Restore stopped: ")+String(BK.job.error||""),true);
    }
  },2000);
}

function bkModal(html){
  var wrap=document.getElementById("modalWrap"), modal=document.getElementById("modal");
  if(!wrap||!modal) return null;
  wrap.classList.add("on");
  modal.innerHTML=html;
  return modal;
}
function bkCloseModal(){ var wrap=document.getElementById("modalWrap"); if(wrap) wrap.classList.remove("on"); }

async function bkCreate(){
  if(BK.busy) return; BK.busy=true;
  var btn=document.getElementById("bkCreate"), old=btn?btn.textContent:"";
  if(btn){ btn.disabled=true; btn.textContent=bkT("جارٍ الحفظ…","Saving…"); }
  bkMsg(bkT("يجهّز النسخة… (البوت يستلم الطلب خلال ثوانٍ)","Preparing the backup… (the bot picks the request up within seconds)"));
  var r=await bkJob("control_backup_save",{},120000);
  BK.busy=false;
  if(btn){ btn.disabled=false; btn.textContent=old; }
  if(!r.ok){ bkMsg(bkT("فشل الحفظ: ","Save failed: ")+String(r.error||""),true); return; }
  BK.items=(r.result&&r.result.list)||BK.items;
  BK.loaded=true; bkListPaint();
  bkMsg(bkT("تم حفظ النسخة.","Backup saved."));
}

function bkConfirmDelete(id){
  var b=(BK.items||[]).filter(function(x){ return String(x.id)===String(id); })[0]||{id:id};
  var m=bkModal('<h3>'+bkT("حذف النسخة","Delete backup")+'</h3><div class="sub">'+bkEsc(b.name||id)+' · '+bkEsc(id)+'</div>'
    +'<p style="font-size:12.5px;color:var(--muted);margin-top:10px">'+bkT("تُحذف النسخة نهائيًا من مخزن البوت. السيرفر نفسه ما يتأثر.","The backup is deleted from the bot's storage. Your server is not touched.")+'</p>'
    +'<div class="actions" style="margin-top:14px;display:flex;gap:8px"><button class="btn btn-ghost" data-bk-close>'+bkT("إلغاء","Cancel")+'</button><button class="btn btn-primary" id="bkDelGo" style="background:#ff6b6b;color:#2a0000">'+bkT("حذف النسخة","Delete backup")+'</button></div>');
  if(!m) return;
  m.querySelector("[data-bk-close]").onclick=bkCloseModal;
  m.querySelector("#bkDelGo").onclick=async function(){
    var go=m.querySelector("#bkDelGo"); go.disabled=true; go.textContent=bkT("جارٍ الحذف…","Deleting…");
    var r=await bkJob("control_backup_delete",{id:id},90000);
    bkCloseModal();
    if(!r.ok){ bkMsg(bkT("فشل الحذف: ","Delete failed: ")+String(r.error||""),true); return; }
    BK.items=(r.result&&r.result.list)||BK.items.filter(function(x){ return String(x.id)!==String(id); });
    bkListPaint(); bkMsg(bkT("تم حذف النسخة.","Backup deleted."));
  };
}

function bkConfirmRestore(id){
  var b=(BK.items||[]).filter(function(x){ return String(x.id)===String(id); })[0]||{id:id};
  var m=bkModal('<h3>'+bkT("استعادة آمنة","Safe restore")+'</h3><div class="sub">'+bkEsc(b.name||id)+' · '+bkEsc(id)+'</div>'
    +'<div style="border:1px solid rgba(0,255,94,.35);border-radius:12px;padding:11px 12px;margin-top:12px;font-size:12.5px;line-height:1.9">'
    +'<b style="color:var(--neon)">'+bkT("الوضع الآمن — بدون حذف","Safe mode — nothing is deleted")+'</b><br>'
    +bkT("يُنشئ الرولات والكاتيجوري والقنوات الناقصة فقط، ويضيف صلاحيات الرولات الناقصة على القنوات الموجودة. كل قناة ورول موجود يبقى كما هو.","Creates only the missing roles, categories and channels, and adds missing role overwrites to existing channels. Everything that already exists stays exactly as it is.")+'</div>'
    +'<label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-size:12.5px;color:var(--muted)"><input type="checkbox" id="bkIdentity" />'+bkT("أيضًا أعِد اسم السيرفر وصورته من النسخة","Also restore the server name and icon from the backup")+'</label>'
    +'<div class="actions" style="margin-top:14px;display:flex;gap:8px"><button class="btn btn-ghost" data-bk-close>'+bkT("إلغاء","Cancel")+'</button><button class="btn btn-primary" id="bkGo">'+bkT("ابدأ الاستعادة","Start restore")+'</button></div>');
  if(!m) return;
  m.querySelector("[data-bk-close]").onclick=bkCloseModal;
  m.querySelector("#bkGo").onclick=async function(){
    var go=m.querySelector("#bkGo"), idChk=m.querySelector("#bkIdentity");
    go.disabled=true; go.textContent=bkT("جارٍ البدء…","Starting…");
    var r=await bkJob("control_backup_restore_start",{id:id,setIdentity:!!(idChk&&idChk.checked)},90000);
    bkCloseModal();
    if(!r.ok){ bkMsg(bkT("تعذّر بدء الاستعادة: ","Could not start: ")+String(r.error||""),true); return; }
    BK.job=(r.result&&r.result.job)||{state:"running",phase:"بداية",done:0,total:0};
    bkRenderJob(); bkMsg(bkT("الاستعادة تشتغل الآن — التقدم فوق. لا تحذف البوت أثناءها.","The restore is running — progress above. Do not remove the bot while it runs."));
    bkStartPolling();
  };
}

function bindBackup(){
  bkNavPaint(); bkNavActive();
  var c=document.getElementById("bkCreate");
  if(!c) return;
  c.onclick=bkCreate;
  bkLoad();
}

(function(){
  try{ bkInstallNav(); }catch(e){}
  try{
    if(typeof window.render==="function"&&!window.render.__bkW){
      var o=window.render;
      var w=function(){
        var h=(location.hash||"").replace(/^#/,"");
        if(h.indexOf("/backup")===0){
          try{ currentRoute="backup"; }catch(e){}
          var v=document.getElementById("view");
          if(v) v.innerHTML=viewBackup();
          bkInstallNav(); bkNavActive();
          try{ bindBackup(); }catch(e){}
          return;
        }
        return o.apply(this,arguments);
      };
      w.__bkW=1; window.render=w;
    }
  }catch(e){}
  try{ window.addEventListener("hashchange",bkNavActive); }catch(e){}
})();

/* ---- patch28.js ---- */
/* PromoBot — نظام البريميوم (نسخة كاملة): باقات، مزايا، مقارنة مع المجاني، وطريق الدايموند
   + ظهور حالة البريميوم على كروت السيرفرات وصفحة السيرفر.
   يقرأ الباقات من /api/premium/plans (نفس أسعار البوت) وحالة الحساب من S.me. */
(function(){
  if (window.__pbPremium28) return;
  window.__pbPremium28 = 1;

  function EN(){ try { return document.documentElement.lang === 'en'; } catch(e){ return false; } }
  function T(ar,en){ return EN() ? en : ar; }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function num(v){ return Number(v||0).toLocaleString('en-US'); }
  function dt(ms){ if(!ms) return '—'; try { return new Date(Number(ms)).toLocaleDateString(EN()?'en-GB':'ar',{year:'numeric',month:'short',day:'numeric'}); } catch(e){ return '—'; } }
  function left(ms){ var d = Math.ceil((Number(ms) - Date.now())/86400000); return d > 0 ? d : 0; }
  /* S في الموقع تعريف lexical مش على window، فنقرأه بالاسم */
  function st(){ try { return (typeof S !== 'undefined' && S) ? S : {}; } catch(e){ return {}; } }
  function me(){ var s=st(); return s.me || null; }
  function premActive(){ var m=me(); return !!(m && m.premium && m.premium.active); }
  function premUntil(){ var m=me(); return (m && m.premium) ? (Number(m.premium.expires_at)||0) : 0; }
  function bal(){ var m=me(); return m ? (Number(m.diamonds)||0) : 0; }

  var FALLBACK = [
    { id:'1w', days:7,   price:699   },
    { id:'1m', days:30,  price:1799  },
    { id:'3m', days:90,  price:4499  },
    { id:'1y', days:365, price:12999 }
  ];
  function plans(){
    var s = st();
    var list = (s.plans && s.plans.length) ? s.plans.slice() : FALLBACK.slice();
    return list.sort(function(a,b){ return a.days - b.days; });
  }
  function basePerDay(){ var p = plans()[0]; return p ? (p.price / p.days) : 0; }
  function savingOf(p){ var b = basePerDay(); if(!b || !p.days) return 0; return Math.max(0, Math.round((1 - (p.price / p.days) / b) * 100)); }
  function couponPct(){ var s = st(); return Number((s.shopData && s.shopData.coupon) || 0); }
  function effPrice(p){ var c = couponPct(); return c > 0 ? Math.max(1, Math.round(Number(p.price) * (100 - c) / 100)) : Number(p.price); }
  function bestId(){
    var best = null, bestSave = -1;
    plans().forEach(function(p){ var s = savingOf(p); if (s > bestSave) { bestSave = s; best = p.id; } });
    return best;
  }

  var CROWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px"><path d="m3 8 4 3 5-6 5 6 4-3-2 11H5L3 8Z"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px"><path d="m5 13 4 4L19 7"/></svg>';

  /* المزايا كما هي في البوت: utils/premium.js و utils/xp.js و utils/tax.js */
  var PERKS = [
    { t:['ضعف الخبرة','Double XP'],            d:['الخبرة تتضاعف، والكولداون بين الرسائل ٥ ثواني بدل الانتظار الطويل.','XP counts double and the cooldown between messages drops to 5 seconds.'], f:['عادي','Normal'], p:['×2','×2'] },
    { t:['ضريبة تحويل أقل','Lower transfer tax'], d:['التحويل بين الأعضاء والشراء من المتجر بضريبة ٢٪ بدل ٥٪.','Transfers and store purchases at 2% tax instead of 5%.'], f:['٥٪','5%'], p:['٢٪','2%'] },
    { t:['أولوية في التذاكر','Ticket priority'], d:['تذكرتك تتعلّم بأولوية عالية، وتنفتح لك ٣ تذاكر إضافية، وتقدر تصعّد للمسؤول.','Your tickets get high priority, 3 extra open slots, and escalation to staff.'], f:['عادي','Standard'], p:['عالية','High'] },
    { t:['قنوات صوت مؤقتة','Temporary voice channels'], d:['قنوات صوت تُنشأ وتنحذف تلقائياً — بدون حد على العدد.','Auto-created voice channels with no limit.'], f:['١','1'], p:['بلا حد','Unlimited'] },
    { t:['قوائم الرتب','Role menus'], d:['قوائم يختار منها الأعضاء رتبهم — بدون حد على العدد.','Members pick their own roles from menus, no limit.'], f:['٥','5'], p:['بلا حد','Unlimited'] },
    { t:['قيف أواي','Giveaways'], d:['عدد أكبر من القيف أواي في نفس الوقت — بدون حد.','More giveaways running at once, no limit.'], f:['٣','3'], p:['بلا حد','Unlimited'] },
    { t:['ردود تلقائية','Auto replies'], d:['ردود تلقائية على كلمات محددة — بدون حد.','Automatic replies on custom words, no limit.'], f:['١٠','10'], p:['بلا حد','Unlimited'] },
    { t:['رسائل مجدولة','Scheduled messages'], d:['رسائل تُرسل بوقت تختاره — بدون حد.','Messages sent at a time you set, no limit.'], f:['١','1'], p:['بلا حد','Unlimited'] },
    { t:['حسابات التواصل','Social feeds'], d:['حسابات تيك توك ويوتيوب وغيرها تُنشر في السيرفر — بدون حد.','TikTok, YouTube and other feeds posted in your server, no limit.'], f:['٣','3'], p:['بلا حد','Unlimited'] },
    { t:['أوامر بريميوم','Premium commands'], d:['‎/give-rep‎ والرتب المؤقتة وقوائم الرتب.','/give-rep, temporary roles and role menus.'], f:['مقفلة','Locked'], p:['متاحة','Unlocked'] }
  ];

  var CMP = [
    [['ضريبة التحويل','Transfer tax'], ['٥٪','5%'], ['٢٪','2%']],
    [['الخبرة','XP'], ['عادية','Normal'], ['ضعف + كولداون ٥ ثواني','Double + 5s cooldown']],
    [['أولوية التذاكر','Ticket priority'], ['—','—'], ['عالية','High']],
    [['تذاكر مفتوحة إضافية','Extra open tickets'], ['—','—'], ['+٣','+3']],
    [['تصعيد التذكرة','Ticket escalation'], ['—','—'], ['متاح','Yes']],
    [['قنوات صوت مؤقتة','Temp voice channels'], ['١','1'], ['بلا حد','Unlimited']],
    [['قوائم الرتب','Role menus'], ['٥','5'], ['بلا حد','Unlimited']],
    [['قيف أواي متزامن','Concurrent giveaways'], ['٣','3'], ['بلا حد','Unlimited']],
    [['ردود تلقائية','Auto replies'], ['١٠','10'], ['بلا حد','Unlimited']],
    [['رسائل مجدولة','Scheduled messages'], ['١','1'], ['بلا حد','Unlimited']],
    [['حسابات التواصل','Social feeds'], ['٣','3'], ['بلا حد','Unlimited']],
    [['‎/give-rep‎ والرتب المؤقتة','/give-rep and temp roles'], ['—','—'], ['متاح','Yes']]
  ];

  function statusCard(){
    var active = premActive(), until = premUntil();
    var m = me();
    var cheapest = plans()[0];
    var need = cheapest ? Math.max(0, Number(cheapest.price) - bal()) : 0;
    var right = m
      ? '<div style="margin-inline-start:auto;text-align:end">'
          + '<div style="color:var(--muted);font-size:11.5px">' + T('رصيدك','Your balance') + '</div>'
          + '<div style="font-weight:800;font-size:22px;margin-top:4px"><span class="diamond"></span>' + num(bal()) + '</div>'
          + (need > 0 && !active ? '<div style="color:var(--muted);font-size:11px;margin-top:4px">' + T('تحتاج ' + num(need) + ' للباقة الأسبوعية','Need ' + num(need) + ' more for the weekly plan') + '</div>' : '')
        + '</div>'
      : '';
    var chip = active
      ? '<span class="tag" style="color:#00190a;background:var(--neon);border-color:transparent">' + CROWN + ' ' + T('بريميوم نشط','Premium active') + '</span>'
      : '<span class="tag muted">' + T('بدون بريميوم','No premium') + '</span>';
    var sub = active
      ? '<div style="color:var(--muted);font-size:12px;margin-top:8px">' + T('ينتهي في','Ends') + ' <b style="color:var(--text)">' + dt(until) + '</b> · ' + T('باقي ' + num(left(until)) + ' يوم','' + num(left(until)) + ' days left') + '</div>'
      : '<div style="color:var(--muted);font-size:12px;margin-top:8px">' + T('البريميوم على حسابك، ويفتح كل سيرفر تملكه.','Premium is on your account and unlocks every server you own.') + '</div>';
    return '<section class="card pad fade" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">'
        + '<div><div style="display:flex;align-items:center;gap:8px">' + chip + '</div>' + sub + '</div>'
        + right
      + '</div>'
      + (active ? '<div style="margin-top:12px;height:6px;border-radius:999px;background:rgba(0,255,94,.12);overflow:hidden"><div style="height:100%;width:' + Math.min(100, Math.max(6, Math.round(left(until) / 365 * 100))) + '%;background:var(--neon)"></div></div>' : '')
      + '</section>';
  }

  function planCards(){
    var c = couponPct(), best = bestId();
    return plans().map(function(p){
      var price = effPrice(p), per = Math.round(price / p.days), save = savingOf(p);
      return '<div class="card plan' + (p.id === best ? ' best' : '') + '" data-plan="' + esc(p.id) + '">'
        + (p.id === best ? '<span class="best-tag">' + T('الأكثر توفيراً','Best value') + '</span>' : '')
        + '<div class="days">' + num(p.days) + ' ' + T('يوم','days') + '</div>'
        + '<div class="price"><span class="diamond"></span>' + num(price) + '</div>'
        + (c > 0 ? '<div class="per" style="color:var(--gold)">' + T('خصم القسيمة ' + c + '٪','Coupon ' + c + '% off') + ' <s style="opacity:.55">' + num(p.price) + '</s></div>' : '')
        + '<div class="per">' + num(per) + ' ' + T('دايموند باليوم','diamonds / day') + '</div>'
        + (save > 0 ? '<div class="save">' + T('توفير ' + save + '٪','Save ' + save + '%') + '</div>' : '')
        + '</div>';
    }).join('');
  }

  function perksGrid(){
    return PERKS.map(function(k){
      return '<div class="card" style="padding:13px">'
        + '<div style="font-weight:800;font-size:13px;display:flex;align-items:center;gap:7px;color:var(--neon)">' + CHECK + '<span style="color:var(--text)">' + esc(k.t[EN()?1:0]) + '</span></div>'
        + '<div style="color:var(--muted);font-size:11.5px;line-height:1.85;margin-top:6px">' + esc(k.d[EN()?1:0]) + '</div>'
        + '<div style="margin-top:9px;display:flex;align-items:center;gap:7px;font-size:11px">'
          + '<span class="tag muted">' + esc(k.f[EN()?1:0]) + '</span>'
          + '<span style="color:var(--muted)">←</span>'
          + '<span class="tag bot">' + esc(k.p[EN()?1:0]) + '</span>'
        + '</div>'
        + '</div>';
    }).join('');
  }

  function compareTable(){
    var rows = CMP.map(function(r){
      return '<tr><td>' + esc(r[0][EN()?1:0]) + '</td><td class="no">' + esc(r[1][EN()?1:0]) + '</td><td class="yes">' + esc(r[2][EN()?1:0]) + '</td></tr>';
    }).join('');
    return '<section class="card pad fade" style="margin-bottom:12px">'
      + '<table class="cmp"><thead><tr><th></th><th>' + T('مجاني','Free') + '</th><th>' + T('بريميوم','Premium') + '</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<div style="color:var(--muted);font-size:11px;margin-top:10px">' + T('الأرقام من إعدادات البوت نفسها.','Numbers come from the bot\'s own settings.') + '</div>'
      + '</section>';
  }

  function diamondsPath(){
    var step = function(n, title, sub, href, cta){
      return '<div class="card" style="padding:13px">'
        + '<div style="display:flex;align-items:center;gap:8px"><span class="tag admin" style="min-width:22px;text-align:center">' + n + '</span><b style="font-size:13px">' + esc(title) + '</b></div>'
        + '<div style="color:var(--muted);font-size:11.5px;line-height:1.85;margin-top:6px">' + esc(sub) + '</div>'
        + (href ? '<a class="btn btn-ghost sm" style="width:auto;margin-top:9px;text-decoration:none" href="' + href + '">' + esc(cta) + '</a>' : '')
        + '</div>';
    };
    return '<section style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">'
        + '<div><b style="font-size:14px">' + T('كيف تجيب الدايموند؟','How to get diamonds') + '</b>'
        + '<div style="color:var(--muted);font-size:11.5px;margin-top:3px">' + T('الدايموند هو الطريقة الوحيدة لشراء البريميوم.','Diamonds are the only way to buy premium.') + '</div></div>'
      + '</div>'
      + '<div class="plans">'
        + step('١', T('الهدية اليومية','Daily reward'), T('استلم من صفحتك كل ٢٤ ساعة.','Claim from your dashboard every 24 hours.'), '#/home', T('استلم الآن','Claim'))
        + step('٢', T('الألعاب','Games'), T('‎/guess‎ و‎/rps‎ و‎/mine‎ تربح منها دايموند.','/guess, /rps and /mine pay out diamonds.'), '', '')
        + step('٣', T('متجر البوت','Bot store'), T('المنتجات والترقيات داخل السيرفر، وكودات المكافأة.','Store items in your server, plus reward codes.'), '#/shop', T('المتجر','Store'))
        + step('٤', T('التحويلات','Transfers'), T('عضو يحوّل لك دايموند من رصيده.','Members can send you diamonds.'), '#/transfers', T('التحويلات','Transfers'))
      + '</div>'
      + '<div style="margin-top:9px"><a class="btn btn-ghost sm" style="width:auto;text-decoration:none" href="#/redeem">' + T('عندك كود مكافأة؟ استرده هنا','Have a reward code? Redeem it') + '</a></div>'
      + '</section>';
  }

  function giftCard(){
    return '<section class="card pad" style="margin-top:14px">'
      + '<div style="font-weight:800;margin-bottom:6px">' + T('أهدِ بريميوم','Gift premium') + '</div>'
      + '<div style="font-size:12px;color:var(--muted);margin-bottom:10px">' + T('الخصم من رصيدك أنت، والبريميوم يروح للحساب المحدد.','It comes out of your balance; premium goes to the account you pick.') + '</div>'
      + '<div class="gift-row"><input id="giftId" type="text" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="' + T('آي دي الحساب','Account ID') + '"><button class="btn btn-primary" id="giftSearch">' + T('بحث','Search') + '</button></div>'
      + '<div id="giftBox" style="margin-top:12px"></div>'
      + '</section>';
  }

  function viewPremium(){
    var head = '<div class="head"><div><h2>' + T('بريميوم PromoBot','PromoBot Premium') + '</h2>'
      + '<p>' + T('باقات بالدايموند تفتح مزايا إضافية على حسابك وكل سيرفر تملكه.','Diamond plans that unlock extra perks on your account and every server you own.') + '</p></div></div>';
    return head
      + statusCard()
      + '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 10px">'
        + '<b style="font-size:14px">' + T('اختر المدة','Pick a duration') + '</b>'
        + '<a href="#/compare" style="color:var(--muted);font-size:11.5px;text-decoration:none">' + T('قارن مع المجاني','Compare with free') + ' ←</a>'
      + '</div>'
      + '<div class="plans">' + planCards() + '</div>'
      + '<div style="color:var(--muted);font-size:11.5px;line-height:1.85;margin:10px 0 18px">' + T('الأسعار بالدايموند. إذا عندك بريميوم نشط، الأيام الجديدة تنضاف على تاريخ الانتهاء الحالي.','Prices are in diamonds. If premium is active, new days are added to the current end date.') + '</div>'
      + '<div style="font-weight:800;font-size:14px;margin-bottom:10px">' + T('شنو يفتح البريميوم','What premium unlocks') + '</div>'
      + '<div class="plans" style="margin-bottom:18px">' + perksGrid() + '</div>'
      + '<div style="font-weight:800;font-size:14px;margin-bottom:10px">' + T('مقارنة سريعة','Side by side') + '</div>'
      + compareTable()
      + diamondsPath()
      + giftCard()
      + '<div style="color:var(--muted);font-size:11.5px;line-height:1.9;margin-top:6px">'
        + T('البريميوم ينتهي تلقائياً ولا يتجدد وحده. الدفع بالدايموند فقط — ما فيه دفع بالبطاقة.', 'Premium ends on its own and never renews automatically. Diamonds only, no card payments.')
        + ' · <a href="#/manage" style="color:var(--muted)">' + T('إدارة الاشتراك','Manage subscription') + '</a>'
      + '</div>';
  }

  function viewPremiumCompare(){
    var head = '<div class="head"><div><h2>' + T('مقارنة: مجاني وبريميوم','Free vs Premium') + '</h2>'
      + '<p>' + T('الفرق بين الحساب المجاني والبريميوم، من إعدادات البوت الفعلية.','The difference between a free account and premium, from the bot\'s own settings.') + '</p></div></div>';
    return head
      + compareTable()
      + '<div style="display:flex;gap:9px;flex-wrap:wrap">'
        + '<a class="btn btn-primary" href="#/premium" style="width:auto;padding:11px 22px;text-decoration:none">' + T('شوف الباقات','See the plans') + '</a>'
        + '<a class="btn btn-ghost" href="#/manage" style="width:auto;padding:11px 22px;text-decoration:none">' + T('إدارة اشتراكي','Manage my subscription') + '</a>'
      + '</div>';
  }

  /* ------- حالة البريميوم على السيرفرات ------- */
  function premTag(){
    return '<span class="tag bot" style="color:var(--neon)">' + CROWN + ' ' + T('بريميوم','Premium') + '</span>';
  }
  function coversGuild(isOwner){
    /* البوت يعتبر السيرفر بريميوم إذا مالكه مشترك — نفس utils/premium.js */
    return !!isOwner && premActive();
  }

  function patchViews(){
    var origServers = window.viewServers;
    if (typeof origServers === 'function' && !origServers.__pb28) {
      var vs = function(){
        var html = origServers.apply(this, arguments);
        try {
          if (!coversGuild(true)) return html;
          var list = (st().guilds || []);
          list.forEach(function(g){
            if (!g || !g.owner) return;
            var name = esc(g.name || '');
            if (!name) return;
            var needle = '<div class="gname">' + name + '</div>';
            var repl = '<div class="gname">' + name + ' ' + premTag() + '</div>';
            if (html.indexOf(needle) > -1) html = html.replace(needle, repl);
          });
        } catch(e){}
        return html;
      };
      vs.__pb28 = 1;
      window.viewServers = vs;
    }

    var origServer = window.viewServer;
    if (typeof origServer === 'function' && !origServer.__pb28) {
      var v1 = function(d){
        var html = origServer.apply(this, arguments);
        try {
          var m = me(); if (!m || !d) return html;
          var ownerId = (d.info && d.info.owner_id) ? String(d.info.owner_id) : '';
          var isOwner = ownerId ? (ownerId === String(m.id)) : false;
          var line;
          if (coversGuild(isOwner)) {
            line = '<div class="tag bot" style="margin-top:9px;display:inline-flex;align-items:center;gap:6px">' + CROWN + ' ' + T('بريميوم نشط حتى ' + dt(premUntil()), 'Premium active until ' + dt(premUntil())) + '</div>';
          } else if (isOwner) {
            line = '<a href="#/premium" class="tag prot" style="margin-top:9px;display:inline-flex;text-decoration:none">' + T('فعّل البريميوم لهذا السيرفر','Unlock premium for this server') + '</a>';
          } else if (ownerId) {
            line = '<div class="tag muted" style="margin-top:9px;display:inline-flex">' + T('البريميوم يتبع حساب مالك السيرفر','Premium follows the server owner\'s account') + '</div>';
          } else {
            line = '';
          }
          if (!line) return html;
          var anchor = '<div class="gsub" style="margin-top:7px">';
          if (html.indexOf(anchor) > -1) html = html.replace(anchor, anchor + line);
        } catch(e){}
        return html;
      };
      v1.__pb28 = 1;
      window.viewServer = v1;
    }
  }

  window.viewPremium = viewPremium;
  window.viewPremiumCompare = viewPremiumCompare;
  patchViews();
  /* الـ bundles تحمّل قبل هذا الملف، وأي إعادة تعريف بعدها تحتاج نفس الشي */
  setTimeout(patchViews, 0);
})();

/* ---- patch29.js ---- */
/* PromoBot — patch29: premium product page v3, grouped comparison, FAQ,
   landing premium strip + FAQ, servers premium status. Bilingual (AR first).
   Loads after patch28; overrides viewPremium / viewPremiumCompare and wraps
   viewPricingPage / viewServers. */
(function(){
  if (window.__pbPremium29) return;
  window.__pbPremium29 = 1;

  /* ---------- helpers ---------- */
  function EN(){
    try{
      if (typeof LANG !== 'undefined' && LANG) return LANG === 'en';
    }catch(_){}
    try{ return document.documentElement.lang === 'en'; }catch(_){ return false; }
  }
  function T(ar,en){ return EN() ? en : ar; }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function num(v){ return Number(v||0).toLocaleString('en-US'); }
  function dt(ms){ if(!ms) return '—'; try{ return new Date(Number(ms)).toLocaleDateString(EN()?'en-GB':'ar-EG-u-nu-latn',{year:'numeric',month:'short',day:'numeric'}); }catch(_){ return '—'; } }
  function daysLeft(ms){ var d=Math.ceil((Number(ms)-Date.now())/86400000); return d>0?d:0; }
  function st(){ try{ return (typeof S!=='undefined'&&S)?S:{}; }catch(_){ return {}; } }
  function me(){ return st().me || null; }
  function logged(){ return !!me(); }
  function prem(){ var m=me(); return (m&&m.premium)?m.premium:{}; }
  function premActive(){ return !!(prem().active); }
  function premUntil(){ return Number(prem().expires_at)||0; }
  function balance(){ var m=me(); return m?(Number(m.diamonds)||0):0; }

  var FALLBACK=[
    {id:'1w',days:7,price:699},
    {id:'1m',days:30,price:1799},
    {id:'3m',days:90,price:4499},
    {id:'1y',days:365,price:12999}
  ];
  function plans(){
    var s=st(), list=(s.plans&&s.plans.length)?s.plans.slice():FALLBACK.slice();
    return list.sort(function(a,b){ return Number(a.days)-Number(b.days); });
  }
  function planById(id){ var l=plans(); for(var i=0;i<l.length;i++) if(l[i].id===id) return l[i]; return null; }
  function basePlan(){ var l=plans(); for(var i=0;i<l.length;i++) if(Number(l[i].days)===30) return l[i]; return l[0]||null; }
  function perDay(p){ return Number(p.price)/Math.max(1,Number(p.days)); }
  function savingVsBase(p){
    var b=basePlan(); if(!b||!p) return 0;
    var bp=perDay(b); if(!bp) return 0;
    var s=Math.round((1-perDay(p)/bp)*100);
    return s>0?s:0;
  }
  function couponPct(){ var s=st(); return Number((s.shopData&&s.shopData.coupon)||0); }
  function effPrice(p){ var c=couponPct(); return c>0?Math.max(1,Math.round(Number(p.price)*(100-c)/100)):Number(p.price); }
  function bestPlan(){
    var l=plans(), best=null, bestPD=Infinity;
    l.forEach(function(p){ var pd=perDay(p); if(pd<bestPD){ bestPD=pd; best=p; } });
    return best;
  }
  function cheapestPlan(){
    var l=plans(), c=null;
    l.forEach(function(p){ if(!c||Number(p.price)<Number(c.price)) c=p; });
    return c;
  }

  var I={
    crown:'<svg class="pv-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8 4 3 5-6 5 6 4-3-2 11H5L3 8Z"/></svg>',
    check:'<svg class="pv-ico pv-ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>',
    x:'<svg class="pv-ico pv-no" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    bolt:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
    tax:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5 5 19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
    ticket:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V6h18v3a3 3 0 0 0 0 6v3H3v-3a3 3 0 0 0 0-6Z"/></svg>',
    mic:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>',
    roles:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 11.5 19 14l3-3.5"/></svg>',
    gift:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 7v14M12 7S9 2 6.5 3.5 8 7 12 7s5.5 2 7-1S12 7 12 7Z"/></svg>',
    reply:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    clock:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    feed:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2.5"/><path d="m10 9 5 3-5 3z"/></svg>',
    shield:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-3Z"/></svg>',
    star:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.2L12 17.4 6.4 20.2l1.2-6.2L3 9.6l6.3-.8L12 3Z"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------- premium perks (from the bot's own limits) ---------- */
  var PERKS=[
    {ico:I.bolt, t:['ضعف الخبرة','Double XP'],
     d:['الخبرة تتضاعف، والكولداون بين الرسائل ٥ ثواني بدل الانتظار الطويل.','XP counts double and the cooldown between messages drops to 5 seconds.'],
     f:['عادي','Normal'], p:['×2','×2']},
    {ico:I.tax, t:['ضريبة تحويل أقل','Lower transfer tax'],
     d:['التحويل بين الأعضاء والشراء من المتجر بضريبة ٢٪ بدل ٥٪.','Transfers between members and store purchases at 2% tax instead of 5%.'],
     f:['5%','5%'], p:['2%','2%']},
    {ico:I.ticket, t:['أولوية في التذاكر','Ticket priority'],
     d:['تذكرتك توصل بأولوية عالية، وتنفتح لك ٣ تذاكر إضافية، وتقدر تصعّد للمسؤول.','Your tickets land with high priority, you get 3 extra open slots, and you can escalate to staff.'],
     f:['عادي','Standard'], p:['عالية','High']},
    {ico:I.mic, t:['قنوات صوت مؤقتة','Temporary voice channels'],
     d:['قنوات صوت تُنشأ وتنحذف تلقائياً، بدون حد على العدد.','Voice channels that create and delete themselves, with no limit.'],
     f:['1','1'], p:['بلا حد','Unlimited']},
    {ico:I.roles, t:['قوائم الرتب','Role menus'],
     d:['الأعضاء يختارون رتبهم من قوائم، بدون حد على العدد.','Members pick their own roles from menus, with no limit.'],
     f:['5','5'], p:['بلا حد','Unlimited']},
    {ico:I.gift, t:['قيف أواي متزامن','Concurrent giveaways'],
     d:['عدد أكبر من القيف أواي شغّال في نفس الوقت، بدون حد.','More giveaways running at the same time, with no limit.'],
     f:['3','3'], p:['بلا حد','Unlimited']},
    {ico:I.reply, t:['ردود تلقائية','Auto replies'],
     d:['ردود تلقائية على كلمات تختارها، بدون حد.','Automatic replies on words you choose, with no limit.'],
     f:['10','10'], p:['بلا حد','Unlimited']},
    {ico:I.clock, t:['رسائل مجدولة','Scheduled messages'],
     d:['رسائل تنرسل بالوقت اللي تحدده، بدون حد.','Messages sent at the time you set, with no limit.'],
     f:['1','1'], p:['بلا حد','Unlimited']},
    {ico:I.feed, t:['حسابات التواصل','Social feeds'],
     d:['تيك توك ويوتيوب وغيرها تننشر في سيرفرك، بدون حد.','TikTok, YouTube and other feeds posted in your server, with no limit.'],
     f:['3','3'], p:['بلا حد','Unlimited']},
    {ico:I.star, t:['أوامر بريميوم','Premium commands'],
     d:['‎/give-rep‎ والرتب المؤقتة وقوائم الرتب.','/give-rep, temporary roles and role menus.'],
     f:['مقفلة','Locked'], p:['مفتوحة','Unlocked']},
    {ico:I.shield, t:['لوحة الحماية','Protection panel'],
     d:['أوتومود وضد السبام والحماية المتقدمة من لوحة السيرفر.','Automod, anti-spam and advanced protection from the server panel.'],
     f:['مقفلة','Locked'], p:['مفتوحة','Unlocked']}
  ];

  /* ---------- grouped comparison ---------- */
  var GROUPS=[
    {g:['الاقتصاد','Economy'], rows:[
      [['ضريبة التحويل','Transfer tax'],['5%','5%'],['2%','2%']],
      [['الخبرة','XP'],['عادية','Normal'],['ضعف + كولداون ٥ ثواني','Double + 5s cooldown']],
      [['أمر /give-rep','/give-rep command'],['—','—'],['متاح','Yes']]
    ]},
    {g:['التذاكر والدعم','Tickets and support'], rows:[
      [['أولوية التذكرة','Ticket priority'],['عادي','Standard'],['عالية','High']],
      [['تذاكر مفتوحة إضافية','Extra open tickets'],['—','—'],['+3','+3']],
      [['تصعيد للمسؤول','Escalate to staff'],['—','—'],['متاح','Yes']],
      [['الدعم','Support'],['عادي','Standard'],['أولوية','Priority']]
    ]},
    {g:['القنوات والرتب','Channels and roles'], rows:[
      [['قنوات صوت مؤقتة','Temporary voice channels'],['1','1'],['بلا حد','Unlimited']],
      [['قوائم الرتب','Role menus'],['5','5'],['بلا حد','Unlimited']],
      [['رتب مؤقتة','Temporary roles'],['—','—'],['متاح','Yes']]
    ]},
    {g:['الأتمتة','Automation'], rows:[
      [['قيف أواي متزامن','Concurrent giveaways'],['3','3'],['بلا حد','Unlimited']],
      [['ردود تلقائية','Auto replies'],['10','10'],['بلا حد','Unlimited']],
      [['رسائل مجدولة','Scheduled messages'],['1','1'],['بلا حد','Unlimited']],
      [['حسابات التواصل','Social feeds'],['3','3'],['بلا حد','Unlimited']]
    ]},
    {g:['الحماية','Protection'], rows:[
      [['لوحة الحماية','Protection panel'],['مقفلة','Locked'],['مفتوحة','Unlocked']],
      [['أوتومود وضد السبام','Automod and anti-spam'],['أساسي','Basic'],['متقدم','Advanced']]
    ]}
  ];

  /* ---------- status strip ---------- */
  function statusCard(){
    var active=premActive(), until=premUntil(), left=daysLeft(until);
    var chip=active
      ? '<span class="pv-badge on">'+I.crown+T('بريميوم نشط','Premium active')+'</span>'
      : '<span class="pv-badge off">'+I.crown+T('بدون بريميوم','No premium')+'</span>';
    var sub;
    if(!logged()){
      sub='<div class="pv-status-sub">'+T('سجّل دخول بديسكورد عشان تشوف رصيدك وتفعّل البريميوم.','Sign in with Discord to see your balance and activate premium.')+'</div>';
    }else if(active){
      sub='<div class="pv-status-sub">'+T('ينتهي في','Ends')+' <b>'+dt(until)+'</b> · '+T('باقي','')+' <b>'+num(left)+'</b> '+T('يوم','days')+'</div>';
    }else{
      sub='<div class="pv-status-sub">'+T('البريميوم على حسابك، ويفتح المزايا في كل سيرفر تملكه.','Premium is tied to your account and unlocks the perks on every server you own.')+'</div>';
    }
    var bal='';
    if(logged()){
      var cheap=cheapestPlan(), need=cheap?Math.max(0,Number(cheap.price)-balance()):0;
      bal='<div class="pv-bal"><div class="k">'+T('رصيدك','Your balance')+'</div>'
        +'<div class="v"><span class="diamond"></span>'+num(balance())+'</div>'
        +(need>0?'<div class="pv-need">'+T('تحتاج '+num(need)+' دايموند لأرخص باقة','Need '+num(need)+' more diamonds for the cheapest plan')+'</div>':'')
        +'</div>';
    }
    var cta='';
    if(!logged()){
      cta='<a class="btn btn-primary" href="'+API+'/auth">'+T('تسجيل الدخول بديسكورد','Sign in with Discord')+'</a>';
    }else if(active){
      cta='<button class="btn btn-primary" data-pv-scroll="pvPlans">'+T('مدّد البريميوم','Extend premium')+'</button>'
        +'<a class="btn btn-ghost" href="#/manage">'+T('إدارة الاشتراك','Manage subscription')+'</a>';
    }else{
      cta='<button class="btn btn-primary" data-pv-scroll="pvPlans">'+T('اختر باقة','Pick a plan')+'</button>'
        +'<a class="btn btn-ghost" href="#/manage">'+T('إدارة الاشتراك','Manage subscription')+'</a>';
    }
    return '<section class="pv-status'+(active?'':' off')+'">'
      +'<div class="pv-status-row"><div class="pv-status-l">'+chip+sub+'</div>'+bal+'</div>'
      +'<div class="pv-status-cta">'+cta+'</div>'
      +'</section>';
  }

  /* ---------- free vs premium ---------- */
  function duoCards(){
    var freeItems=[
      T('تذاكر واستمارات بلا حد للأنواع','Tickets and forms with all field types'),
      T('مستويات وريب ولوحة متصدرين','Levels, Rep and leaderboards'),
      T('متجر منتجات وكوبونات','Store products and coupons'),
      T('أوامر أساسية وإمبدات','Core commands and embeds'),
      T('تحليلات السيرفر','Server analytics')
    ];
    var premItems=[
      T('ضعف الخبرة وضريبة تحويل ٢٪','Double XP and 2% transfer tax'),
      T('أولوية في التذاكر وتذاكر إضافية','Ticket priority and extra open tickets'),
      T('قنوات ورتب وقوائم بلا حد','Unlimited channels, roles and menus'),
      T('قيف أواي ورسائل وردود بلا حد','Unlimited giveaways, messages and replies'),
      T('لوحة الحماية وأوامر بريميوم','Protection panel and premium commands')
    ];
    var li=function(x){ return '<li>'+I.check+'<span>'+esc(x)+'</span></li>'; };
    var free='<div class="pv-card">'
      +'<div class="pv-card-top"><b>'+T('المجاني','Free')+'</b><span class="tag muted">'+T('للجميع','For everyone')+'</span></div>'
      +'<div class="pv-card-sub">'+T('كل اللي تحتاجه تشغّل سيرفرك.','Everything you need to run your server.')+'</div>'
      +'<div class="pv-card-price">0 <small>'+T('دايموند · للأبد','diamonds · forever')+'</small></div>'
      +'<ul class="pv-list">'+freeItems.map(li).join('')+'</ul>'
      +'<a class="btn btn-ghost" href="'+PROMO_INVITE+'" target="_blank" rel="noopener">'+T('أضف البوت','Add the bot')+'</a>'
      +'</div>';
    var best=bestPlan();
    var from=best?num(Math.round(perDay(best))):'';
    var premCard='<div class="pv-card prem">'
      +'<div class="pv-card-top"><b>'+T('البريميوم','Premium')+'</b></div>'
      +'<div class="pv-card-sub" style="margin-top:8px"><span class="tag" style="color:#231a00;background:var(--gold);border-color:transparent">'+T('كل شي في المجاني وأكثر','All of Free, plus')+'</span></div>'
      +'<div class="pv-card-sub">'+T('مزايا تفتح على حسابك وكل سيرفر تملكه.','Perks that unlock on your account and every server you own.')+'</div>'
      +'<div class="pv-card-price">'+T('من ','From ')+from+' <small>'+T('دايموند باليوم','diamonds / day')+'</small></div>'
      +'<ul class="pv-list">'+premItems.map(li).join('')+'</ul>'
      +'<button class="btn btn-primary" data-pv-scroll="pvPlans">'+T('شوف الباقات','See the plans')+'</button>'
      +'</div>';
    return '<div class="pv-duo">'+premCard+free+'</div>';
  }

  /* ---------- plans ---------- */
  function planCards(){
    var c=couponPct(), best=bestPlan(), b=balance(), loggedIn=logged();
    return plans().map(function(p){
      var price=effPrice(p), pd=Math.round(price/Number(p.days)), save=savingVsBase(p);
      var isBest=best&&p.id===best.id;
      var tag='';
      if(isBest) tag='<span class="pv-tag">'+T('أفضل قيمة','Best value')+'</span>';
      else if(Number(p.days)===7) tag='<span class="pv-tag gold">'+T('للتجربة','To try it')+'</span>';
      var short='';
      if(loggedIn&&b<price){
        short='<div class="pv-need" style="margin-top:8px">'+T('تحتاج '+num(price-b)+' دايموند','Need '+num(price-b)+' more')+'</div>';
      }
      var saveTxt = save>0
        ? '<div class="pv-save">'+T('توفير '+save+'٪ مقابل باقة 30 يوم','Save '+save+'% vs the 30-day plan')+'</div>'
        : (Number(p.days)===7?'<div class="pv-perday" style="margin-top:9px">'+T('أقصر مدة — جرّب قبل الالتزام','Shortest term — try it first')+'</div>':'' );
      return '<div class="pv-plan'+(isBest?' best':'')+'" data-plan="'+esc(p.id)+'" role="button" tabindex="0">'
        +tag
        +'<div class="pv-days">'+num(p.days)+' '+T('يوم','days')+'</div>'
        +'<div class="pv-amount"><span class="diamond"></span>'+num(price)+'</div>'
        +'<div class="pv-perday">'+num(pd)+' '+T('دايموند باليوم','diamonds / day')+'</div>'
        +(c>0?'<div class="pv-perday" style="color:var(--gold)">'+T('خصم القسيمة '+c+'٪','Coupon '+c+'% off')+' <s style="opacity:.6">'+num(p.price)+'</s></div>':'')
        +saveTxt
        +short
        +'<div class="pv-pick">'+T('اختر هذه الباقة','Choose this plan')+I.arrow+'</div>'
        +'</div>';
    }).join('');
  }

  /* ---------- perks ---------- */
  function perksGrid(){
    return PERKS.map(function(k){
      var idx=EN()?1:0;
      return '<div class="pv-perk">'
        +'<div class="top"><span class="ico">'+k.ico+'</span><b>'+esc(k.t[idx])+'</b></div>'
        +'<p>'+esc(k.d[idx])+'</p>'
        +'<div class="vals"><span class="f">'+esc(k.f[idx])+'</span>'+I.arrow+'<span class="p">'+esc(k.p[idx])+'</span></div>'
        +'</div>';
    }).join('');
  }

  /* ---------- comparison ---------- */
  function compareTable(){
    var cols='<colgroup><col><col width="132"><col width="132"></colgroup>';
    var head='<thead><tr><th></th><th class="c">'+T('مجاني','Free')+'</th><th class="c prem">'+T('بريميوم','Premium')+'</th></tr></thead>';
    var body=GROUPS.map(function(gr){
      var idx=EN()?1:0;
      var rows=gr.rows.map(function(r){
        var f=esc(r[1][idx]), p=esc(r[2][idx]);
        var fCell = (f==='—')? '<span class="pill">—</span>' : f;
        var pCell = (p==='—')? '<span class="pill">—</span>' : '<span class="pill on">'+p+'</span>';
        return '<tr class="row"><td>'+esc(r[0][idx])+'</td><td class="c">'+fCell+'</td><td class="c prem">'+pCell+'</td></tr>';
      }).join('');
      return '<tr class="grp"><td colspan="3">'+esc(gr.g[idx])+'</td></tr>'+rows;
    }).join('');
    return '<div class="pv-tbl-wrap"><table class="pv-tbl">'+cols+head+'<tbody>'+body+'</tbody></table></div>'
      +'<div class="pv-note" style="margin-top:8px">'+T('الأرقام من إعدادات البوت نفسها.','These numbers come from the bot\'s own limits.')+'</div>';
  }

  /* ---------- diamonds ---------- */
  function diamondsPath(){
    var step=function(n,t,d,href,cta){
      return '<div class="pv-step"><div class="n">'+n+'</div><b>'+esc(t)+'</b><p>'+esc(d)+'</p>'
        +(href?'<a href="'+href+'">'+esc(cta)+' '+''+'</a>':'')+'</div>';
    };
    return '<div class="pv-steps">'
      +step('1',T('الهدية اليومية','Daily reward'),T('استلمها من صفحتك كل ٢٤ ساعة.','Claim it from your dashboard every 24 hours.'),'#/','→ '+T('الرئيسية','Home'))
      +step('2',T('الألعاب','Games'),T('‎/guess‎ و‎/rps‎ و‎/mine‎ تربح منها دايموند.','/guess, /rps and /mine pay out diamonds.'),'#/cmds','→ '+T('الأوامر','Commands'))
      +step('3',T('متجر البوت','Bot store'),T('منتجات داخل السيرفر، وكوبونات، وأكواد مكافأة.','In-server products, coupons and reward codes.'),'#/store','→ '+T('المتجر','Store'))
      +step('4',T('التحويلات','Transfers'),T('أي عضو يقدر يحوّل لك من رصيده.','Any member can send you diamonds from their balance.'),'#/transfers','→ '+T('التحويلات','Transfers'))
      +'</div>'
      +'<div style="margin-top:10px"><a class="btn btn-ghost sm" style="width:auto" href="#/redeem">'+T('عندك كود مكافأة؟ استرده','Have a reward code? Redeem it')+'</a></div>';
  }

  /* ---------- faq ---------- */
  function faqBlock(){
    var items=[
      [T('كيف أدفع للبريميوم؟','How do I pay for premium?'),
       T('بالدايموند من رصيدك داخل الموقع. ما فيه دفع بالبطاقة، وما فيه تجديد تلقائي.','With diamonds from your balance on the site. There is no card payment and no automatic renewal.')],
      [T('على أيش ينطبق البريميوم؟','What does premium apply to?'),
       T('على حسابك. المزايا تفتح في كل سيرفر تملكه، ولو نقلت سيرفر يظل معك لأن الربط بالحساب.','It is tied to your account. The perks unlock on every server you own, and they follow you if you move servers.')],
      [T('لو عندي بريميوم نشط واشتريت مرة ثانية؟','I already have premium. What happens if I buy again?'),
       T('الأيام الجديدة تنضاف على تاريخ الانتهاء الحالي، ما تروح عليك.','The new days are added to your current end date, so nothing is lost.')],
      [T('هل يتجدد تلقائياً؟','Does it renew automatically?'),
       T('لا. البريميوم ينتهي في تاريخه ويوقف، وتقدر ترجع تفعّله وقت ما تبغى.','No. Premium ends on its date and stops. You can turn it back on whenever you want.')],
      [T('كيف أجيب دايموند؟','How do I get diamonds?'),
       T('الهدية اليومية، الألعاب مثل ‎/guess‎، متجر البوت، تحويلات الأعضاء، وأكواد المكافأة. الخطوات فوق.','The daily reward, games like /guess, the bot store, member transfers and reward codes. The steps are above.')],
      [T('أقدر أهدي بريميوم لشخص ثاني؟','Can I gift premium to someone else?'),
       T('نعم. اكتب آيدي حسابه في بطاقة الإهداء تحت، والسعر ينخصم من رصيدك.','Yes. Put their account ID in the gift card below; the price comes out of your balance.')],
      [T('أقدر أسترد؟','Can I get a refund?'),
       T('تقدر تلغي من إدارة الاشتراك ويترجع لك نسبة من الدايموند حسب الأيام المتبقية. التفاصيل في سياسة الاسترداد.','You can cancel from Manage subscription and get diamonds back in proportion to the days left. Details are in the refund policy.')],
      [T('ليش بعض المزايا لسا مقفلة؟','Why is a perk still locked?'),
       T('المزايا تفتح لحظة ما يتأكد التفعيل من البوت. لو التأخير طال، حدّث الصفحة أو انتظر دقيقة.','Perks unlock as soon as the bot confirms activation. If it takes long, refresh the page or wait a minute.')]
    ];
    return '<div class="pv-faq">'+items.map(function(q){
      return '<details><summary>'+esc(q[0])+'</summary><div class="a">'+esc(q[1])+'</div></details>';
    }).join('')+'</div>';
  }

  /* ---------- gift ---------- */
  function giftCard(){
    return '<section class="card pad" style="margin-top:6px">'
      +'<div style="font-weight:800;margin-bottom:6px">'+T('أهدِ بريميوم','Gift premium')+'</div>'
      +'<div style="font-size:12px;color:var(--muted);margin-bottom:10px">'+T('السعر ينخصم من رصيدك، والبريميوم يروح للحساب اللي تحدده.','The price comes out of your balance; premium goes to the account you pick.')+'</div>'
      +'<div class="gift-row"><input id="giftId" type="text" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="'+T('آيدي الحساب','Account ID')+'"><button class="btn btn-primary" id="giftSearch">'+T('بحث','Search')+'</button></div>'
      +'<div id="giftBox" style="margin-top:12px"></div>'
      +'</section>';
  }

  /* ---------- premium page ---------- */
  function viewPremium(){
    var head='<div class="pv-hero"><div class="head" style="margin:0"><div><h2>'+T('بريميوم PromoBot','PromoBot Premium')+'</h2>'
      +'<p>'+T('مزايا إضافية على حسابك وكل سيرفر تملكه. الدفع بالدايموند فقط.','Extra perks on your account and every server you own. Paid with diamonds only.')+'</p></div></div>'
      +'<div class="pv-chips">'
        +'<span class="pv-chip">'+I.check+T('بدون بطاقة','No card')+'</span>'
        +'<span class="pv-chip">'+I.check+T('بدون تجديد تلقائي','No auto-renew')+'</span>'
        +'<span class="pv-chip">'+I.check+T('يفتح فوراً','Unlocks instantly')+'</span>'
      +'</div></div>';

    var plansHead='<div class="pv-sec-title"><span class="bar"></span>'+T('اختر المدة','Pick a duration')
      +'<span class="hint">'+T('كل الباقات تفتح نفس المزايا — الفرق في المدة والسعر','Every plan unlocks the same perks — only the length and price change')+'</span></div>';

    return head
      +statusCard()
      +duoCards()
      +'<div id="pvPlans">'+plansHead+'<div class="pv-plans">'+planCards()+'</div></div>'
      +'<div class="pv-note" style="margin-top:10px">'
        +T('الأسعار بالدايموند. لو عندك بريميوم نشط، الأيام الجديدة تنضاف على تاريخ الانتهاء الحالي.','Prices are in diamonds. If premium is active, new days are added to your current end date.')
      +'</div>'
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('شنو يفتح البريميوم','What premium unlocks')
        +'<span class="hint">'+T('كل باقة تفتحها كلها','Every plan unlocks all of it')+'</span></div>'
      +'<div class="pv-perks">'+perksGrid()+'</div>'
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('المقارنة الكاملة','Full comparison')
        +'<a class="hint" href="#/compare" style="text-decoration:none">'+T('صفحة المقارنة','Comparison page')+' →</a></div>'
      +compareTable()
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('كيف تجيب الدايموند','How to get diamonds')
        +'<span class="hint">'+T('الطريقة الوحيدة للشراء','The only way to buy')+'</span></div>'
      +diamondsPath()
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('أسئلة متكررة','Questions')+'</div>'
      +faqBlock()
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('أهدِ بريميوم','Gift premium')+'</div>'
      +giftCard()
      +'<div class="pv-note" style="margin-top:14px">'
        +T('البريميوم ينتهي تلقائياً ولا يتجدد وحده. الدفع بالدايموند فقط — ما فيه دفع بالبطاقة.','Premium ends on its own and never renews. Diamonds only — there is no card payment.')
        +' · <a href="#/manage">'+T('إدارة الاشتراك','Manage subscription')+'</a>'
        +' · <a href="/refund">'+T('سياسة الاسترداد','Refund policy')+'</a>'
      +'</div>';
  }

  function viewPremiumCompare(){
    var head='<div class="head"><div><h2>'+T('مقارنة: مجاني وبريميوم','Free vs Premium')+'</h2>'
      +'<p>'+T('كل فرق بين الحساب المجاني والبريميوم، من إعدادات البوت الفعلية.','Every difference between a free account and premium, from the bot\'s own limits.')+'</p></div></div>';
    return head
      +compareTable()
      +'<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:14px">'
        +'<a class="btn btn-primary" href="#/premium" style="width:auto;padding:11px 22px;text-decoration:none">'+T('شوف الباقات','See the plans')+'</a>'
        +'<a class="btn btn-ghost" href="#/manage" style="width:auto;padding:11px 22px;text-decoration:none">'+T('إدارة اشتراكي','Manage my subscription')+'</a>'
      +'</div>';
  }

  /* ---------- landing: diamond prices + faq ---------- */
  function priceStrip(){
    var l=plans();
    var cells=l.map(function(p){
      return '<div class="lp-dia-cell"><b>'+num(p.price)+'</b><span>'+num(p.days)+' '+T('يوم','days')+'</span></div>';
    }).join('');
    return '<div class="lp-dia-strip">'+cells+'</div>'
      +'<div class="lp-dia-note">'+T('الأسعار بالدايموند — تجيبها من الهدية اليومية والألعاب والمتجر والتحويلات.','Prices are in diamonds — earn them from the daily reward, games, the store and transfers.')+'</div>';
  }
  function landFaq(){
    var items=[
      [T('البوت مجاني؟','Is the bot free?'),
       T('نعم. التذاكر والاستمارات والمستويات والمتجر والتحليلات مجانية. البريميوم مزايا إضافية بالدايموند.','Yes. Tickets, forms, levels, the store and analytics are free. Premium is optional and paid in diamonds.')],
      [T('كيف أدفع؟','How do I pay?'),
       T('بالدايموند من رصيدك داخل الموقع. ما فيه دفع بالبطاقة، وما فيه تجديد تلقائي.','With diamonds from your balance on the site. No card payment and no automatic renewal.')],
      [T('أحتاج خبرة تقنية؟','Do I need technical skills?'),
       T('لا. تضيف البوت، تسجّل دخول من ديسكورد، وتعدّل كل شي من الموقع.','No. Add the bot, sign in with Discord, and change everything from the site.')],
      [T('يشتغل مع ديسكورد العربي؟','Does it work in Arabic?'),
       T('نعم، البوت عربي أولاً — الأوامر والرسائل والقوائم كلها عربية، والموقع فيه عربي وإنجليزي.','Yes, it is Arabic first — commands, messages and menus, and the site runs in Arabic and English.')],
      [T('أقدر أنقل إعدادات سيرفري؟','Can I move my server settings?'),
       T('عندك نسخ احتياطي واستعادة من لوحة السيرفر.','There is backup and restore from the server panel.')]
    ];
    return '<section class="lp-sec"><div class="lp-sec-head">'
      +'<div class="lp-eyebrow2">'+T('أسئلة متكررة','FAQ')+'</div>'
      +'<h2 class="lp-h2">'+T('كل اللي تسأل عنه قبل ما تضيفه','What people ask before adding it')+'</h2></div>'
      +'<div class="lp-faq pv-faq">'+items.map(function(q){
        return '<details><summary>'+esc(q[0])+'</summary><div class="a">'+esc(q[1])+'</div></details>';
      }).join('')+'</div></section>';
  }
  function fixNotes(html){
    return String(html||'')
      .replace(/>لكل سيرفر</g,'>'+T('على حسابك','on your account')+'<')
      .replace(/>Per server</g,'>On your account<');
  }

  

  /* ---------- servers: premium status strip ---------- */
  function serversBanner(){
    if(!premActive()) return '';
    var until=premUntil(), left=daysLeft(until);
    return '<div class="pv-status" style="margin-bottom:12px">'
      +'<div class="pv-status-row"><div class="pv-status-l">'
        +'<span class="pv-badge on">'+I.crown+T('بريميوم نشط','Premium active')+'</span>'
        +'<div class="pv-status-sub">'+T('ينتهي في','Ends')+' <b>'+dt(until)+'</b> · '+T('باقي','')+' <b>'+num(left)+'</b> '+T('يوم','days')
          +' — '+T('المزايا مفتوحة في كل سيرفر تملكه.','The perks are open on every server you own.')+'</div>'
      +'</div></div></div>';
  }
  function wrapServers(){
    var orig=window.viewServers;
    if(typeof orig==='function' && !orig.__pb29){
      var f=function(){
        var html=orig.apply(this,arguments);
        try{
          var banner=serversBanner();
          if(banner && html.indexOf('pv-badge')<0 && html.indexOf('<div class="list">')>-1){
            html=html.replace('<div class="list">', banner+'<div class="list">');
          }
        }catch(_){}
        return html;
      };
      f.__pb29=1; window.viewServers=f;
    }
  }

  /* ---------- English pass: leftovers that are hardcoded in the app ---------- */
  var ENMAP=[
    ['الأنواع: text (نص قصير) · long (نص طويل) · select (اختيار واحد) · multi (اختيار متعدد) · bool (نعم/لا) · number (رقم) · scale (تقييم 1-5) · file (رفع ملف في الثريد). حط - قبل السؤال لجعله اختيارياً.',
     'Types: text (short) · long (long text) · select (one choice) · multi (many choices) · bool (yes/no) · number · scale (rating 1-5) · file (upload in the thread). Put - before a question to make it optional.'],
    ['الأسعار على دخل طبيعي: /daily يعطي 1–20 دايموند يوميًا (متوسط ~10).','Prices are set against normal income: /daily pays 1–20 diamonds a day (about 10 on average).'],
    ['دايموند يشتري أشياء تبان في بروفايلك — أي أحد يفتحه يشوفها.','Spend diamonds on things that show on your profile — anyone who opens it sees them.'],
    ['تصير بائعًا معتمدًا بأي طريق من الاثنين — ما تحتاج الاثنين مع بعض.','Become a trusted seller by either route — you do not need both.'],
    ['من ١٠. أول ما يوصل Rep إلى ١٠ تنعتمد تلقائيًا بدون مراجعة، وبدون صور.','. As soon as Rep reaches 10 you are approved automatically — no review, no screenshots.'],
    ['Upload 3 to 5 images (deal screenshots, reputation, proof). ثلاث صور كافية بدون Rep، ونراجعها ونعتمدك يدويًا.','Upload 3 to 5 images (deal screenshots, reputation, proof). Three images are enough without Rep; we review them and approve you manually.'],
    ['اختر ٣ صور على الأقل، أو اجمع ١٠ Rep.','Pick at least 3 images, or earn 10 Rep.'],
    ['الطريق الأول: ١٠ Rep — اعتماد تلقائي','Route one: 10 Rep — automatic approval'],
    ['الطريق الثاني: ثلاث دلائل — بمراجعة','Route two: three proofs — manual review'],
    ['وايت ليبل (شعارك على الموقع)','White label (your logo on the site)'],
    ['سعة إضافية (سيرفرات/أعضاء أكثر)','Extra capacity (more servers and members)'],
    ['قريبًا — نبنيها بعد المتجر.','Coming soon — built after the store.'],
    ['لون رتبة مخصص','Custom role colour'],
    ['مكافآت السيرفر','Server rewards'],
    ['كيف أجمع Rep؟','How do I earn Rep?'],
    ['متجر البروفايل','Profile store'],
    ['١٧ ديسمبر ٢٠٢٦','17 December 2026'],
    ['١٦ ديسمبر ٢٠٢٦','16 December 2026'],
    ['قريبًا.','Coming soon.'],
    ['عندك','You have'],
    ['رصيدك','Your balance'],
    ['دايموند','diamonds']

    ['الكوبون منتهي — الشراء يكمل بالسعر الأصلي.','The coupon expired — the purchase continues at the full price.'],
    ['الكوبون مستخدم من قبل — الشراء يكمل بالسعر الأصلي.','The coupon was already used — the purchase continues at the full price.'],
    ['الكوبون غير موجود — الشراء يكمل بالسعر الأصلي.','The coupon was not found — the purchase continues at the full price.'],
    ['الكود غير موجود — الشراء يكمل بالسعر الأصلي.','The code was not found — the purchase continues at the full price.'],
    ['ما وصل تأكيد التفعيل — تقدر تجرّب مرة ثانية بعد شوي.','Activation was not confirmed — you can try again in a moment.'],
    ['البوت تأخر في الرد — جرّب بعد شوي.','The bot took too long to answer — try again in a moment.'],
    ['رصيدك ما يكفي لهذي الباقة.','Your balance is not enough for this plan.'],
    ['الباقة غير معروفة للبوت.','The bot does not know this plan.'],
    ['ما تقدر تهدي نفسك — استخدم الشراء العادي','You cannot gift yourself — use the normal purchase.'],
    ['ما تم الإهداء وانرجع المبلغ — جرّب مرة ثانية','The gift failed and the diamonds were refunded — try again.'],
    ['كود الخصم خلصت استخداماته','That discount code has no uses left.'],
    ['البوت لسا ما فعّل الإهداء — جرّب بعد دقايق','The bot has not enabled gifting yet — try again in a few minutes.'],
    ['البوت لسا ما فعّل الكوبونات — جرّب بعد دقايق','The bot has not enabled coupons yet — try again in a few minutes.'],
    ['رصيدك ما يكفي لهذي الباقة','Your balance is not enough for this plan.'],
    ['المنتج مو متوفر.','That item is not available.'],
    ['كود الخصم غير موجود','That discount code does not exist.'],
    ['كود الخصم منتهي','That discount code has expired.'],
    ['استخدمت هذا الكود من قبل','You already used this code.'],
    ['الكود ما يخص هذا السيرفر','That code does not belong to this server.'],
    ['الباقة غير صحيحة','That plan is not valid.'],
    ['الحساب غير صحيح','That account is not valid.'],
    ['ما صار الشراء: ','The purchase failed: '],
    ['ما انحفظ الكوبون، جرّب مرة ثانية','The coupon was not saved — try again.'],
    ['الكود قصير — ٣ أحرف على الأقل (A-Z 0-9 _ -)','The code is too short — at least 3 characters (A-Z 0-9 _ -)'],
    ['قيمة الخصم غير صحيحة (أعلى نسبة ٩٠٪)','That discount value is not valid (maximum 90%).'],
    ['الكود موجود من قبل','That code already exists.'],
    ['الكوبون غير موجود','That coupon does not exist.'],
    ['الكود غير موجود.','That code does not exist.'],
    ['الكود منتهي.','That code has expired.'],
    ['الكود مستخدم من قبل.','That code was already used.'],
    ['ما قدرنا نتحقق من الكود.','We could not verify that code.'],
    ['ما قدرنا نتحقق من الكود — الشراء يكمل بالسعر الأصلي.','We could not verify the code — the purchase continues at the full price.'],
    ['الخصم يتأكد عند الشراء.','The discount is confirmed at checkout.'],
    ['ما وصل رد التحقق — الكود بيترسل مع الطلب.','No verification reply yet — the code is sent with the order.'],
    ['هذي الميزة لأصحاب البريميوم فقط — شوف باقات البريميوم','This perk is for premium accounts — see the premium plans'],
    ['هذي الميزة لأصحاب البريميوم فقط','This perk is for premium accounts'],
    ['وصلت حد الباقة المجانية','You reached the free plan limit'],
    ['البوت ما رد بالوقت المتوقع، جرّب مرة ثانية','The bot did not answer in time — try again'],
    ['ما عندك صلاحية إدارة في هذا السيرفر','You do not have manage permission on this server'],
    ['تعذّر إكمال الشراء — تحقق من الاتصال.','The purchase could not be completed — check your connection.'],
    ['قبل الخصم','Before discount'],
    ['بعد الخصم','After discount'],
    ['(مجاني بالكوبون)','(free with the coupon)'],
    ['تم الحفظ تلقائياً','Saved automatically'],
    ['تم النسخ','Copied'],
    ['جارٍ الحفظ','Saving'],
    ['اكتب اسم الأمر أولاً','Type the command name first'],
    ['فشل الحذف','Delete failed'],
    ['اسم غير صالح','That name is not valid'],
    ['فشل التعديل','The change failed'],
    ['الكلمة مضافة من قبل','That word is already added'],
    ['اكتب السؤال','Type the question'],
    ['اكتب الكلمة والرد','Type the word and the reply'],
    ['ما فيه تذاكر للتصدير','There are no tickets to export'],
    ['اكتب نص تجربة','Write some test text'],
    ['تم الحذف','Deleted']

    ['تم تعبئة أسئلة القالب — احفظ لتطبيقه','Template questions filled — save to apply'],
    ['احذف رسالة قديمة أول عشان تضيف رسالة جديدة','Delete an old message first to add a new one'],
    ['احذف رد قديم أول عشان تضيف رد جديد','Delete an old reply first to add a new one'],
    ['تعذّر تنفيذ القرار — تحقق من الاتصال.','The action failed — check your connection.'],
    ['تم اختيار الإيموجي — احفظ لتطبيقه','Emoji picked — save to apply'],
    ['اختر القناة واكتب عنوان أو وصف','Pick a channel and write a title or description'],
    ['انلغى العرض — القطعة باقية عندك','The offer was cancelled — the item stays yours'],
    ['ارفع ٣ دلائل على الأقل، أو اجمع ١٠ Rep','Upload at least 3 proofs, or earn 10 Rep'],
    ['الحد الأقصى ٢٠٠ كلمة للسيرفر','The limit is 200 words per server'],
    ['أكملت ٧ أيام — لك صندوق غامض مجاني!','Seven days done — you get a free mystery box!'],
    ['زر الحفظ غير موجود في الصفحة','The save button is not on the page'],
    ['تعذّر إضافة النوع: ','Could not add the type: '],
    ['ما قدرنا نلغي العرض (','We could not cancel the offer ('],
    ['الكود لازم ٣ أحرف على الأقل','The code needs at least 3 characters'],
    ['تم تعديل الاسم إلى /','Renamed to /'],
    ['الحد ٤٠ حرفًا للكلمة','The limit is 40 characters'],
    ['انضاف السؤال — احفظ','Question added — save it'],
    ['انحفظت المدة: ','Duration saved: '],
    ['ما قدرت أجيب الأرشيف','Could not load the archive'],
    ['ما تحقق الهدف بعد.','Goal not reached yet.'],
    ['تم التقييم — ','Rated — '],
    ['آيدي غير صالح','That ID is not valid'],
    ['أعلى خصم نسبة ٩٠٪','Maximum discount is 90%'],
    ['تم — صار عندك ','Done — you now have '],
    ['هدية مفاجأة: +','Surprise gift: +'],
    ['انرسل الإيمبد','Embed sent'],
    ['انحذف الكوبون','Coupon deleted'],
    ['انصنع الكوبون ','Coupon created '],
    ['جارٍ حذف /','Deleting /'],
    ['تم حذف /','Deleted /'],
    ['أُضيف /','Added /']
  ].sort(function(a,b){ return b[0].length-a[0].length; });

  function fixText(node){
    var v=node.nodeValue;
    if(!v || !/[\u0600-\u06FF]/.test(v)) return;
    var out=v;
    for(var i=0;i<ENMAP.length;i++){
      if(out.indexOf(ENMAP[i][0])>-1) out=out.split(ENMAP[i][0]).join(ENMAP[i][1]);
    }
    if(out!==v) node.nodeValue=out;
  }
  function fixTree(root){
    if(!EN() || !root) return;
    try{
      if(root.nodeType===3){ fixText(root); return; }
      var tw=document.createTreeWalker(root, 4, null);
      var n, list=[];
      while((n=tw.nextNode())) list.push(n);
      list.forEach(fixText);
    }catch(_){}
  }
  function installEnFix(){
    try{
      fixTree(document.body);
      var mo=new MutationObserver(function(muts){
        if(!EN()) return;
        for(var i=0;i<muts.length;i++){
          var m=muts[i];
          if(m.type==='childList'){
            for(var j=0;j<m.addedNodes.length;j++) fixTree(m.addedNodes[j]);
          }else if(m.type==='characterData' && m.target){ fixText(m.target); }
        }
      });
      mo.observe(document.body,{childList:true,subtree:true,characterData:true});
    }catch(_){}
  }
  try{ installEnFix(); }catch(_){}
  setTimeout(function(){ try{ fixTree(document.body); }catch(_){} }, 600);
  setTimeout(function(){ try{ fixTree(document.body); }catch(_){} }, 1800);


  /* ---------- language pill: always show the language you switch TO ---------- */
  function fixLangPill(){
    try{
      var n=document.getElementById('langName'), f=document.getElementById('langFlag');
      if(!n||!f) return;
      var en=EN();
      n.textContent = en ? 'العربية' : 'English';
      f.textContent = en ? '🇸🇦' : '🇬🇧';
      /* The emoji flag renders as an empty box on some systems, so the phone pill shows a short
         text label instead: the language you would switch to. The drawer button stays as well. */
      /* the flag glyph does not render on every system, so on phones the pill shows a short code instead */
      var code=document.getElementById('pbLangCode');
      if(!code){
        var pill=document.querySelector('.lang-pill');
        if(pill){ code=document.createElement('span'); code.id='pbLangCode'; code.className='pb-lang-code'; pill.appendChild(code); }
      }
      if(code) code.textContent = en ? 'عربي' : 'EN';
    }catch(_){}
  }

  /* ---------- landing: product shot + why strip ---------- */
  function heroShot(){
    return '<section class="lp-shot">'
      +'<figure class="lp-shot-frame">'
        +'<img src="/assets/bot-panel.png?v=4" alt="'+esc(T('لوحة التذاكر داخل ديسكورد','The ticket panel inside Discord'))+'" loading="lazy">'
        +'<figcaption>'+esc(T('هذا شكل لوحة التذاكر في سيرفرك — نفس الشي تشوفه من الموقع.','This is the ticket panel in your server, the same thing you manage from the site.'))+'</figcaption>'
      +'</figure>'
      +'<div class="lp-shot-side">'
        +'<div class="lp-shot-k">'+esc(T('من أول دقيقة','From the first minute'))+'</div>'
        +'<ul class="lp-shot-list">'
          +'<li>'+I.check+esc(T('تضيف البوت وتختار سيرفرك','Add the bot and pick your server'))+'</li>'
          +'<li>'+I.check+esc(T('تسجل دخول وتلقى سيرفراتك جاهزة','Sign in and your servers are already there'))+'</li>'
          +'<li>'+I.check+esc(T('تفتح التذاكر والاستمارات والمتجر بضغطة','Turn on tickets, forms and the store with one click'))+'</li>'
        +'</ul>'
        +'<a class="btn-lp primary" style="width:auto" href="'+PROMO_INVITE+'" target="_blank" rel="noopener">'+esc(T('أضف البوت لسيرفري','Add it to my server'))+'</a>'
      +'</div>'
      +'</section>';
  }
  function whyStrip(){
    var cards=[
      [I.star, T('عربي أولاً','Arabic first'), T('الأوامر والقوائم والرسائل عربية، والموقع عربي وإنجليزي.','Commands, menus and messages are Arabic, and the site runs in Arabic and English.')],
      [I.roles, T('كل شي من الموقع','Everything from the site'), T('تذاكر، استمارات، إمبدات، رتب، متجر — بدون حفظ أوامر.','Tickets, forms, embeds, roles, the store — no command syntax to memorise.')],
      [I.bolt, T('بدون بطاقة','No card'), T('البريميوم بالدايموند اللي تجمعه من البوت نفسه، وبدون تجديد تلقائي.','Premium is paid with diamonds you earn in the bot, and it never auto-renews.')],
      [I.shield, T('بياناتك عندك','Your data stays yours'), T('نسخ احتياطي واستعادة من لوحة السيرفر، وحذف بياناتك لو طلبت.','Backup and restore from the server panel, and deletion if you ask for it.')]
    ];
    return '<section class="lp-why"><div class="lp-sec-head" style="margin-bottom:22px">'
      +'<div class="lp-eyebrow2">'+esc(T('ليش PromoBot','Why PromoBot'))+'</div>'
      +'<h2 class="lp-h2">'+esc(T('بوت واحد بدل خمسة','One bot instead of five'))+'</h2></div>'
      +'<div class="lp-why-grid">'+cards.map(function(c){
        return '<div class="lp-why-card"><span class="ico">'+c[0]+'</span><b>'+esc(c[1])+'</b><p>'+esc(c[2])+'</p></div>';
      }).join('')+'</div></section>';
  }

  


  /* ---------- manage subscription page ---------- */
  var PM={state:null, quote:null, loading:false};
  function pmActive(){ var st=PM.state; if(st&&st.premium) return !!st.premium.active; return premActive(); }
  function pmUntil(){ var st=PM.state; if(st&&st.premium&&st.premium.expires_at) return Number(st.premium.expires_at); return premUntil(); }
  function pmLast(){ return (PM.state&&PM.state.last_purchase)||null; }
  function ownedServers(){
    var g=st().guilds||[]; var n=0;
    g.forEach(function(x){ if(x && x.owner && x.has_bot) n++; });
    return n;
  }
  function loadManage(){
    if(PM.loading) return Promise.resolve();
    PM.loading=true;
    var jobs=[
      api("/api/premium/state").then(function(r){ if(r&&r.ok&&r.data) PM.state=r.data; }).catch(function(){}),
      api("/api/premium/refund-quote").then(function(r){ if(r&&r.ok&&r.data) PM.quote=r.data; }).catch(function(){})
    ];
    return Promise.all(jobs).then(function(){
      PM.loading=false;
      try{ if((location.hash||"").indexOf("/manage")>-1){ var v=document.getElementById("view"); if(v) v.innerHTML=viewManage(); } }catch(_){}
    });
  }
  function pmStatusCard(){
    var active=pmActive(), until=pmUntil(), left=daysLeft(until), last=pmLast();
    var chip=active
      ? '<span class="pv-badge on">'+I.crown+T('اشتراك نشط','Active')+'</span>'
      : '<span class="pv-badge off">'+I.crown+T('بدون اشتراك','No subscription')+'</span>';
    var planLine='';
    if(last&&last.plan&&PLAN_DAYS[last.plan]){
      var d=PLAN_DAYS[last.plan];
      var start=Number(last.created_at)||0;
      planLine='<div class="pv-note" style="margin-top:8px">'
        +T('الباقة: '+d+' يوم','Plan: '+d+' days')
        +(start?' · '+T('بدأت '+dt(start),'started '+dt(start)):'')
        +'</div>';
    }
    var sub = active
      ? '<div class="pv-status-sub">'+T('ينتهي في','Ends')+' <b>'+dt(until)+'</b> · '+T('باقي','')+' <b>'+num(left)+'</b> '+T('يوم','days')+'</div>'+planLine
      : '<div class="pv-status-sub">'+T('ما عندك اشتراك نشط. تقدر تشترك بالدايموند من الباقات تحت.','No active subscription. You can start one with diamonds from the plans below.')+'</div>';
    var servers='';
    if(active){
      var n=ownedServers();
      servers='<div class="pv-note" style="margin-top:10px">'+(n>0
        ? T('المزايا مفتوحة في '+num(n)+' سيرفر تملكها.','The perks are open on '+num(n)+' servers you own.')
        : T('المزايا تفتح في كل سيرفر تملكه.','The perks unlock on every server you own.'))+'</div>';
    }
    return '<section class="pv-status'+(active?'':' off')+'">'
      +'<div class="pv-status-row"><div class="pv-status-l">'+chip+sub+servers+'</div>'
      +'<div class="pv-bal"><div class="k">'+T('رصيدك','Your balance')+'</div><div class="v"><span class="diamond"></span>'+num(balance())+'</div></div>'
      +'</div></section>';
  }
  var PLAN_DAYS={'1w':7,'1m':30,'3m':90,'1y':365};
  function pmExtend(){
    return '<div class="pv-sec-title"><span class="bar"></span>'+T('تمدید الاشتراك','Extend your subscription')
      +'<span class="hint">'+T('الأيام تنضاف على تاريخ الانتهاء الحالي','Days are added to your current end date')+'</span></div>'
      +'<div class="pv-plans">'+planCards()+'</div>';
  }
  function pmHistory(){
    var last=pmLast();
    if(!last) return '';
    var d=PLAN_DAYS[last.plan]||null;
    return '<div class="pv-note" style="margin-top:2px">'
      + T('آخر عملية: ','Last purchase: ')
      + (d?num(d)+' '+T('يوم','days'):esc(String(last.plan||'—')))
      + ' · ' + num(last.price) + ' ' + T('دايموند','diamonds')
      + (last.created_at?(' · '+dt(last.created_at)):'')
      + '</div>';
  }
  function pmCancel(){
    var q=PM.quote, active=pmActive();
    if(!active) return '';
    if(q&&q.eligible&&Number(q.amount)>0){
      return '<div class="pv-sec-title"><span class="bar"></span>'+T('إلغاء واسترداد','Cancel and refund')+'</div>'
        +'<section class="card pad"><div class="kv"><span>'+T('الأيام المتبقية','Days left')+'</span><b>'+num(q.days_left)+'</b></div>'
        +'<div class="kv"><span>'+T('الاسترداد المتاح','Refund available')+'</span><b class="ok">'+num(q.amount)+'<span class="diamond"></span></b></div>'
        +'<div style="margin-top:14px"><button class="btn btn-ghost" id="cancelSubBtn" style="border-color:rgba(255,93,93,.4);color:#ff9b9b;width:auto">'+T('إلغاء الاشتراك واسترداد المتبقي','Cancel and refund the rest')+'</button></div>'
        +'<div class="pv-note" style="margin-top:8px">'+T('الإلغاء يوقف البريميوم فوراً ويرجع لك الدايموند المتبقي.','Cancelling stops premium immediately and returns the remaining diamonds.')+'</div></section>';
    }
    return '<div class="pv-sec-title"><span class="bar"></span>'+T('إلغاء واسترداد','Cancel and refund')+'</div>'
      +'<section class="card pad"><div class="pv-note">'
      +T('اشتراكك نشط، لكن الاسترداد غير متاح له: ما فيه عملية شراء مسجلة يترجع منها. تقدر تخليه ينتهي في تاريخه.','Your subscription is active, but it has no refundable purchase on record. You can let it run to its end date.')
      +'</div></section>';
  }
  function viewManage(){
    var head='<div class="pv-hero"><div class="head" style="margin:0"><div><h2>'+T('إدارة الاشتراك','Manage subscription')+'</h2>'
      +'<p>'+T('حالتك، تمديد، استرداد، وآخر عملية — كله من هنا.','Your status, extending, refunds and your last purchase, all here.')+'</p></div></div>'
      +'<div class="pv-chips"><span class="pv-chip">'+I.check+T('بدون تجديد تلقائي','No auto-renew')+'</span><span class="pv-chip">'+I.check+T('بالدايموند','Diamonds')+'</span></div></div>';
    var cta = pmActive()
      ? '<div class="pv-status-cta"><a class="btn btn-ghost" href="#/premium" style="width:auto;padding:11px 20px;text-decoration:none">'+T('تفاصيل البريميوم','Premium details')+'</a></div>'
      : '<div class="pv-status-cta"><a class="btn btn-primary" href="#/premium" style="width:auto;padding:11px 20px;text-decoration:none">'+T('شوف الباقات','See the plans')+'</a></div>';
    return head
      +pmStatusCard()+cta
      +pmExtend()
      +(pmLast()?('<div class="pv-sec-title"><span class="bar"></span>'+T('آخر عملية','Last purchase')+'</div>'+pmHistory()):'')
      +pmCancel()
      +'<div class="pv-note" style="margin-top:14px"><a href="/refund">'+T('سياسة الاسترداد','Refund policy')+'</a></div>';
  }

  /* ---------- solid numbers ----------
     The hero stat numbers counted up from zero on every visit (a requestAnimationFrame loop in the app).
     He wants them solid: they render once and stay. The reveal classes are kept so nothing else changes. */
  (function solidNumbers(){
    var orig=window.bindLandingFx;
    function revealOnly(){
      try{ document.querySelectorAll('.lp-how-step,.lp-ch').forEach(function(el){ el.classList.add('in'); }); }catch(_){}
    }
    if(typeof orig==='function' && !orig.__pb29solid){
      var f=function(){ revealOnly(); };
      f.__pb29solid=1;
      window.bindLandingFx=f;
    }
    /* the compact header hides the sign-in label; give the button a name for screen readers */
    try{
      var lt=document.getElementById('loginTop');
      if(lt && !lt.getAttribute('aria-label')) lt.setAttribute('aria-label', T('تسجيل الدخول بديسكورد','Sign in with Discord'));
    }catch(_){}
  })();

  /* ---------- logged-out experience ----------
     A visitor without a session used to get the dashboard's navigation, where most links
     fell back to this same page. Public visitors now get their own nav, their own header
     links, and one obvious action: add the bot, or sign in. */
  function isIn(){ try{ return !!localStorage.getItem('promobot_token'); }catch(_){ return false; } }
  function publicPaint(){
    var out=!isIn();
    try{ document.body.classList.toggle('pb-out', out); }catch(_){}
    var drawer=document.getElementById('drawer');
    if(!drawer) return;
    var nav=document.getElementById('pbPubNav');
    if(!out){ if(nav) nav.parentNode.removeChild(nav); return; }
    /* header links: no link that lands back on this page */
    try{
      var inv=(document.querySelector('.lp-cta .btn-lp.primary')||{}).href||'#';
      var hc=document.getElementById('hCmds'), hd=document.getElementById('hDocs');
      if(hc){ hc.textContent=T('كل الميزات','All features'); hc.setAttribute('href','/features'); hc.removeAttribute('data-pv-scroll'); hc.removeAttribute('data-nav'); }
      /* the docs page needs a session, and the bar already carries Pricing: hide it for a visitor */
      if(hd){ hd.style.display='none'; }
      /* the hero's third button used to open the command list, which needs a session */
      var alt=document.querySelector('.lp-cta a[href="#/cmds"]');
      if(alt){ alt.setAttribute('href','#/pricing'); alt.textContent=T('الأسعار','Pricing'); }
    }catch(_){}
    if(nav) return;
    var auth='';
    try{ auth=(document.getElementById('loginTop')||{}).href||''; }catch(_){}
    var box=document.createElement('div');
    box.id='pbPubNav';
    box.className='pb-pub';
    box.innerHTML=
      '<a class="pb-pub-link" href="#/">'+T('الرئيسية','Home')+'</a>'
      +'<a class="pb-pub-link" href="/features">'+T('كل الميزات','All features')+'</a>'
      +'<a class="pb-pub-link" href="#/pricing">'+T('الأسعار','Pricing')+'</a>'
      +'<a class="pb-pub-link" href="#lpPricing" data-pv-scroll="lpPricing">'+T('الباقات','Plans')+'</a>'
      +'<a class="pb-pub-link" href="https://discord.gg/f79FVyQSFj" target="_blank" rel="noopener">'+T('الدعم','Support')+'</a>'
      +'<div class="pb-pub-cta">'
        +'<a class="pb-pub-add" href="'+((document.querySelector('.lp-cta .btn-lp.primary')||{}).href||'#')+'" target="_blank" rel="noopener">'+T('أضف البوت','Add to Discord')+'</a>'
        +(auth?'<a class="pb-pub-signin" href="'+auth+'">'+T('تسجيل الدخول بديسكورد','Sign in with Discord')+'</a>':'')
      +'</div>';
    var firstSec=drawer.querySelector('.nav-sec');
    if(firstSec) drawer.insertBefore(box, firstSec); else drawer.appendChild(box);
  }

  /* ---------- build label ----------
     The footer/drawer used to print a build date that was hardcoded inside an old app bundle
     ("2026-12-20.96"). Nothing on the site or the API ever updates it, so it printed a stale date.
     We hide it instead of showing a wrong one. If a real version should be visible, paint it from
     a value the deploy actually changes. */
  (function hideBuildLabel(){
    try{
      var st=document.createElement('style');
      st.id='pb29-build';
      st.textContent='#buildFoot,#buildTag{display:none!important}';
      document.head.appendChild(st);
    }catch(_){}
    function clear(){ ['buildFoot','buildTag'].forEach(function(id){ var el=document.getElementById(id); if(el) el.textContent=''; }); }
    try{ clear(); setTimeout(clear,700); setTimeout(clear,3000); }catch(_){}
  })();

  /* ---------- install ---------- */
  function revealFix(){
    try{
      document.querySelectorAll('.lp-how-step,.lp-ch').forEach(function(el){ el.classList.add('in'); });
    }catch(_){}
  }
  try{
    window.viewPremium=viewPremium;
    window.viewPremiumCompare=viewPremiumCompare;
    wrapServers();
    publicPaint();
    window.viewManage=viewManage;
    fixLangPill();
  }catch(_){}

  document.addEventListener('click', function(e){
    var t=e.target;
    if(!t||!t.closest) return;
    var b=t.closest('[data-pv-scroll]');
    if(b){
      var el=document.getElementById(b.getAttribute('data-pv-scroll'));
      if(el && el.scrollIntoView){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
    }
  });
  document.addEventListener('keydown', function(e){
    if(e.key!=='Enter' && e.key!==' ') return;
    var t=e.target;
    if(t && t.classList && t.classList.contains('pv-plan')){
      e.preventDefault();
      var id=t.getAttribute('data-plan');
      try{ if(typeof openConfirm==='function' && id) openConfirm(id); }catch(_){}
    }
  });
  setTimeout(function(){ revealFix(); fixLangPill(); try{ publicPaint(); }catch(_){} }, 700);
  window.addEventListener('hashchange', function(){ setTimeout(fixLangPill, 120); setTimeout(function(){ try{ publicPaint(); }catch(_){} }, 140); if((location.hash||'').indexOf('/manage')>-1) setTimeout(loadManage, 60); });
  setTimeout(function(){ if((location.hash||'').indexOf('/manage')>-1) loadManage(); }, 200);
  try{ var _al=window.applyLang; if(typeof _al==='function' && !_al.__pb29){ var _w=function(){ var r=_al.apply(this,arguments); try{ fixLangPill(); publicPaint(); }catch(_){} return r; }; _w.__pb29=1; window.applyLang=_w; } }catch(_){}
  setTimeout(function(){ try{  wrapServers(); publicPaint(); }catch(_){} }, 0);
})();

/* ---- embed-preview.js ---- */
/* PromoBot — live message preview
   Wherever a message is configured (embed, welcome, leave), show exactly what the member will get
   in Discord while it is being edited. It renders only the fields on the page: empty stays empty. */
(function(){
  function lang(){ try{ return (document.documentElement.lang||"ar")==="en"?"en":"ar"; }catch(_){ return "ar"; } }
  function T(ar,en){ return lang()==="en"?en:ar; }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){ return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]; }); }
  function val(id){ var e=document.getElementById(id); return e?String(e.value||"").trim():""; }
  function el(id){ return document.getElementById(id); }

  /* sample values so a template reads like the real thing instead of showing raw {user} tokens */
  var SAMPLE={ '{user}':'محمد', '{member}':'محمد', '{server}':'PromoBot Community', '{guild}':'PromoBot Community', '{count}':'1,393' };
  var SAMPLE_EN={ '{user}':'Mohammed', '{member}':'Mohammed', '{server}':'PromoBot Community', '{guild}':'PromoBot Community', '{count}':'1,393' };
  function fill(text){
    var out=String(text||''), used=false;
    var map=(lang()==='en')?SAMPLE_EN:SAMPLE;
    Object.keys(map).forEach(function(k){
      if(out.indexOf(k)>-1){ used=true; out=out.split(k).join(map[k]); }
    });
    return { text:out, sample:used };
  }

  /* each group is a message (or a product card) the bot actually shows, with the fields the page uses */
  function groups(){
    return [
      { key:'embN', title:T('معاينة الإمبد','Embed preview') },
      { key:'ctlW', title:T('معاينة رسالة الترحيب','Welcome message preview') },
      { key:'ctlL', title:T('معاينة رسالة المغادرة','Leave message preview') },
      { key:'sp',   title:T('معاينة بطاقة المنتج','Product card preview'), card:true }
    ].filter(function(g){ return g.card ? !!el(g.key+'Name') : (!!el(g.key+'Title')||!!el(g.key+'Desc')); });
  }

  function cardBody(g){
    var name=val('spName'), desc=val('spDesc'), price=val('spPrice'), qty=val('spQty');
    var empty=!name&&!desc&&!price;
    return '<div class="pb-card">'
      +'<div class="pb-card-top"><div class="pb-card-ico">'+(name?esc(name.slice(0,1)):'•')+'</div>'
      +'<div class="pb-card-main"><div class="pb-card-name">'+(name?esc(name):'<span class="pb-emb-empty">'+T('اسم المنتج','Product name')+'</span>')+'</div>'
      +(desc?'<div class="pb-card-desc">'+esc(desc)+'</div>':'')+'</div></div>'
      +'<div class="pb-card-foot">'
      +'<div class="pb-card-price">'+(price?esc(price)+'<span class="diamond"></span>':'—')+'</div>'
      +'<div class="pb-card-qty">'+T('متوفر','Available')+': '+(qty?esc(qty):'—')+'</div>'
      +'<span class="pb-card-buy">'+T('شراء','Buy')+'</span>'
      +'</div>'
      +(empty?'<div class="pb-emb-empty" style="margin-top:8px">'+T('عبّ الاسم والسعر ويطلع شكل البطاقة هنا.','Fill the name and the price and the card shows up here.')+'</div>':'')
      +'</div>';
  }

  function body(g){
    if(g.card) return cardBody(g);
    var k=g.key;
    var rawT=val(k+'Title'), rawD=val(k+'Desc'), rawF=val(k+'Footer');
    var ft=fill(rawT), fd=fill(rawD), ff=fill(rawF);
    var title=ft.text, desc=fd.text, foot=ff.text, color=val(k+'Color')||'#00E356';
    var img=val(k+'Image'), th=val(k+'Thumb');
    var sampled=ft.sample||fd.sample||ff.sample;
    var empty=!title&&!desc&&!img&&!foot;
    return '<div class="pb-emb" style="border-inline-start-color:'+esc(color)+'">'
      +'<div class="pb-emb-main">'
      +(title?'<div class="pb-emb-t">'+esc(title)+'</div>':'')
      +(desc?'<div class="pb-emb-d">'+esc(desc)+'</div>':'')
      +(img?'<div class="pb-emb-i"><img src="'+esc(img)+'" alt="" onerror="this.parentNode.style.display=\'none\'"></div>':'')
      +(foot?'<div class="pb-emb-f">'+esc(foot)+'</div>':'')
      +(empty?'<div class="pb-emb-empty">'+T('الحقول فاضية — اللي تكتبه هنا هو اللي يوصل للعضو.','The fields are empty. Whatever you type here is what the member gets.')+'</div>':'')
      +(sampled?'<div class="pb-emb-sample">'+T('الأسماء هنا تجريبية — {user} و {server} تنبدل باسم العضو والسيرفر وقت الإرسال.','Names here are samples: {user} and {server} are replaced with the real member and server when it sends.')+'</div>':'')
      +'</div>'
      +(th?'<div class="pb-emb-th"><img src="'+esc(th)+'" alt="" onerror="this.parentNode.style.display=\'none\'"></div>':'')
      +'</div>';
  }

  function panel(g,sticky){
    return '<section class="pb-prev'+(sticky?'':' pb-prev-static')+'" id="pbPrev-'+g.key+'">'
      +'<div class="pb-prev-h"><span class="dot"></span><b>'+esc(g.title)+'</b>'
      +'<span>'+T('هذا اللي يشوفه الأعضاء في ديسكورد','What members see in Discord')+'</span></div>'
      +'<div class="pb-prev-msg"><div class="pb-prev-ava">P</div><div class="pb-prev-body">'
      +'<div class="pb-prev-who">PromoBot <i>APP</i> <em>'+T('الآن','now')+'</em></div>'
      +'<div id="pbPrevBody-'+g.key+'"></div>'
      +'</div></div></section>';
  }

  function render(g){
    var host=el('pbPrevBody-'+g.key);
    if(host) host.innerHTML=body(g);
  }

  function mount(){
    try{
      var gs=groups();
      if(!gs.length) return;
      var sticky=gs.length===1;
      gs.forEach(function(g){
        render(g);
        if(el('pbPrev-'+g.key)) return;
        var anchor=el(g.key+'Title')||el(g.key+'Desc');
        if(!anchor) return;
        var sec=anchor.closest('section')||anchor.closest('.card');
        if(!sec||!sec.parentNode) return;
        var holder=document.createElement('div');
        holder.innerHTML=panel(g,sticky);
        sec.parentNode.insertBefore(holder.firstChild, sec);
        render(g);
      });
    }catch(_){}
  }

  function boot(){
    mount();
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      mount();
      if(tries>24) clearInterval(iv);
    },600);
    try{
      var v=document.getElementById('view');
      if(v&&!v.__pbPrevObs){
        var t=null;
        v.__pbPrevObs=new MutationObserver(function(){
          clearTimeout(t);
          t=setTimeout(function(){ mount(); groups().forEach(render); },90);
        });
        v.__pbPrevObs.observe(v,{childList:true,subtree:true});
      }
    }catch(_){}
    if(!window.__pbPrevBound){
      window.__pbPrevBound=1;
      var onEdit=function(e){
        var id=(e.target&&e.target.id)||'';
        if(!/^(embN|ctlW|ctlL|sp)/.test(id)) return;
        groups().forEach(render);
      };
      document.addEventListener('input',onEdit,true);
      document.addEventListener('change',onEdit,true);
    }
    window.addEventListener('hashchange',function(){ setTimeout(mount,160); });
    try{ var al=window.applyLang; if(typeof al==='function'&&!al.__pbPrev){ var w=function(){ var r=al.apply(this,arguments); setTimeout(function(){ mount(); groups().forEach(render); },80); return r; }; w.__pbPrev=1; window.applyLang=w; } }catch(_){}
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();

/* ---- premium2.js ---- */
/* ============================================================================
   PromoBot — صفحة البريميوم (نسخة المنتج الكاملة)
   تحل محل viewPremium القديمة، وتشتغل للزائر غير المسجل وللعضو المسجل.
   تعتمد على نفس مسارات الشراء والإهداء الموجودة في الموقع (data-plan / gift flow).
   لا تغيّر أي سعر: الأسعار كلها تجي من /api/premium/plans.
   ============================================================================ */
(function () {
  "use strict";

  var P2 = { mounted: 0, busy: 0 };

  function isEn() { try { return LANG === "en"; } catch (e) { return false; } }
  function T(ar, en) { return isEn() ? en : ar; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function n(x) { try { return fmt(x); } catch (e) { return String(x == null ? 0 : x); } }
  function dstr(ms) { try { return dateStr(ms); } catch (e) { return ""; } }
  function logged() { try { return !!token(); } catch (e) { return false; } }
  function me() { return (typeof S !== "undefined" && S.me) || null; }
  function plans() { return (typeof S !== "undefined" && S.plans) || []; }
  function couponPct() {
    var c = (typeof S !== "undefined" && S.shopData && Number(S.shopData.coupon)) || 0;
    return c > 0 && c < 100 ? Math.round(c) : 0;
  }

  /* ---------- أيقونات (SVG، بدون إيموجي) ---------- */
  var I = {
    bolt: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    diamond: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 3h12l3 6-9 12L3 9l3-6z"/><path d="M3 9h18M9 3l-1.5 6L12 21l4.5-12L15 3"/></svg>',
    gift: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7S9.5 3 7.5 3 5 6 7 7h5zM12 7s2.5-4 4.5-4S19 6 17 7h-5z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    voice: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3v18M8 7v10M4 10v4M16 7v10M20 10v4"/></svg>',
    roles: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.4"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M12 6v12"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    tax: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M19 5 5 19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
    crown: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 18h18M4 8l4 4 4-6 4 6 4-4v8H4z"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12.5 5.5 5.5L20 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.1"/></svg>'
  };

  /* ---------- أرقام حقيقية من إعدادات البوت (utils/premium.js) ---------- */
  var LIM = { giveaways: 3, autorespond: 10, scheduled: 1, tempVoice: 1, reactionRoles: 5, social: 3 };

  var UNLOCKS = [
    { ic: "bolt", ar: "خبرة مضاعفة", en: "Double XP", arD: "ضِعف الخبرة من كل رسالة وكل دقيقة في الرومات الصوتية.", enD: "2× XP from every message and every minute in voice." },
    { ic: "diamond", ar: "دايموند أكثر", en: "More diamonds", arD: "١.٥× على الدايموند اللي تجمعه من البوت.", enD: "1.5× on the diamonds you earn in the bot." },
    { ic: "gift", ar: "قيف أواي بلا حدود", en: "Unlimited giveaways", arD: "المجاني ٣ قيف أواي نشطة — البريميوم بلا سقف.", enD: "Free plan: 3 active giveaways. Premium: no cap." },
    { ic: "chat", ar: "ردود تلقائية بلا حدود", en: "Unlimited auto-replies", arD: "المجاني ١٠ ردود — البريميوم بلا سقف.", enD: "Free plan: 10 auto-replies. Premium: no cap." },
    { ic: "clock", ar: "رسائل مجدولة بلا حدود", en: "Unlimited scheduled messages", arD: "المجاني رسالة وحدة — البريميوم بلا سقف.", enD: "Free plan: 1 scheduled message. Premium: no cap." },
    { ic: "voice", ar: "قنوات صوت مؤقتة بلا حدود", en: "Unlimited temp voice", arD: "المجاني قناة وحدة — البريميوم بلا سقف.", enD: "Free plan: 1 temp channel. Premium: no cap." },
    { ic: "roles", ar: "رياكشن رولز بلا حدود", en: "Unlimited reaction roles", arD: "المجاني ٥ رسائل رياكشن رول — البريميوم بلا سقف.", enD: "Free plan: 5 reaction-role messages. Premium: no cap." },
    { ic: "bell", ar: "تنبيهات سوشيال بلا حدود", en: "Unlimited social alerts", arD: "المجاني ٣ حسابات — البريميوم بلا سقف.", enD: "Free plan: 3 accounts. Premium: no cap." },
    { ic: "ticket", ar: "تذاكر أسرع", en: "Faster tickets", arD: "أولوية أعلى في الطابور، و٣ فتحات إضافية لكل عضو.", enD: "Higher queue priority and 3 extra open tickets per member." },
    { ic: "chart", ar: "تحليلات السيرفر", en: "Server analytics", arD: "نمو الأعضاء، أنشط الساعات، وأكثر الأوامر — صفحة كاملة.", enD: "Member growth, busiest hours and top commands, on their own page." },
    { ic: "tax", ar: "ضريبة متجر أقل", en: "Lower store tax", arD: "نسبة أقل على كل بيعة في متجرك.", enD: "A smaller cut on every sale in your store." },
    { ic: "crown", ar: "اسم ذهبي وشارة", en: "Gold name and badge", arD: "اسمك ذهبي مع تاج في البروفايل والمتصدرين.", enD: "Your name in gold with a crown in profiles and leaderboards." }
  ];

  var CMP = [
    { ar: "الخبرة (XP)", en: "XP", free: "×1", prem: "×2" },
    { ar: "الدايموند", en: "Diamonds", free: "×1", prem: "×1.5" },
    { ar: "قيف أواي نشطة", en: "Active giveaways", free: String(LIM.giveaways), premU: 1 },
    { ar: "ردود تلقائية", en: "Auto-replies", free: String(LIM.autorespond), premU: 1 },
    { ar: "رسائل مجدولة", en: "Scheduled messages", free: String(LIM.scheduled), premU: 1 },
    { ar: "قنوات صوت مؤقتة", en: "Temp voice channels", free: String(LIM.tempVoice), premU: 1 },
    { ar: "رياكشن رولز", en: "Reaction roles", free: String(LIM.reactionRoles), premU: 1 },
    { ar: "تنبيهات سوشيال", en: "Social alerts", free: String(LIM.social), premU: 1 },
    { ar: "أولوية التذاكر", en: "Ticket priority", freeAr: "عادية", freeEn: "Normal", premAr: "عالية", premEn: "High" },
    { ar: "فتحات تذاكر إضافية", en: "Extra open tickets", free: "0", prem: "3" },
    { ar: "تحليلات السيرفر", en: "Server analytics", free: false, prem: true },
    { ar: "ضريبة المتجر", en: "Store tax", freeAr: "الأساسية", freeEn: "Base", premAr: "أقل", premEn: "Lower" }
  ];

  var EARN = [
    { ic: "diamond", ar: "الهدية اليومية", en: "Daily reward", arD: "من ٣ إلى ١٥ دايموند يوميًا، وتزيد كل يوم تواصل فيه السلسلة.", enD: "3 to 15 diamonds a day, rising as your streak grows." },
    { ic: "gift", ar: "الألعاب والقيف أواي", en: "Games and giveaways", arD: "ألعاب البوت وجوائز القيف أواي كلها دايموند.", enD: "Bot games and giveaway prizes all pay in diamonds." },
    { ic: "roles", ar: "متجرك", en: "Your store", arD: "بيع منتجاتك في المتجر — كل بيعة تدخل رصيدك.", enD: "Sell your products in the store; every sale credits your balance." },
    { ic: "chat", ar: "التحويلات", en: "Transfers", arD: "استقبل دايموند من أي حساب ثاني في البوت.", enD: "Receive diamonds from any other account in the bot." },
    { ic: "crown", ar: "الشريك", en: "Partner", arD: "١٠٠ دايموند كل أسبوع و١٤ يوم بريميوم مع برنامج الشركاء.", enD: "100 diamonds a week and 14 days of premium in the partner program." }
  ];

  var FAQ = [
    { qAr: "هل يتجدد تلقائيًا؟", qEn: "Does it auto-renew?",
      aAr: "لا. تختار المدة وتدفع بالدايموند مرة وحدة، وينتهي وقت ما ينتهي بدون أي خصم تلقائي.",
      aEn: "No. You pick a duration, pay in diamonds once, and it ends when it ends. Nothing is charged automatically." },
    { qAr: "وش يصير بعد ما ينتهي؟", qEn: "What happens when it ends?",
      aAr: "ترجع الحدود المجانية على الميزات اللي لها سقف. بياناتك ومحتواك — تذاكر، منتجات، رتب — كلها تبقى زي ما هي.",
      aEn: "The capped features go back to the free limits. Your data stays: tickets, products and roles are untouched." },
    { qAr: "البريميوم على حسابي ولا على سيرفري؟", qEn: "Is premium on my account or my server?",
      aAr: "على حسابك. وكل سيرفر أنت مالكه ياخذ مزايا البريميوم طول ما هو نشط.",
      aEn: "On your account. Every server you own gets the premium perks while it is active." },
    { qAr: "أقدر أسترد فلوسي؟", qEn: "Can I get it back?",
      aAr: "تقدر تطلب استرداد من صفحة إدارة الاشتراك، ويحسب لك الباقي من المدة.",
      aEn: "You can request a refund from the subscription page; the remaining time is calculated for you." },
    { qAr: "أقدر أهديه لصاحبي؟", qEn: "Can I gift it?",
      aAr: "تقدر. تحدد حسابه وتختار المدة، وينزل البريميوم على حسابه هو. الإهداء نهائي وما يرجع.",
      aEn: "Yes. Pick their account and duration; it lands on their account. Gifts are final and non-refundable." },
    { qAr: "من وين أجيب الدايموند؟", qEn: "Where do diamonds come from?",
      aAr: "من البوت نفسه: الهدية اليومية، الألعاب، متجرك، والتحويلات. ما تحتاج بطاقة ولا دفع.",
      aEn: "From the bot itself: daily rewards, games, your store and transfers. No card and no payment needed." }
  ];

  /* ---------- CSS ---------- */
  function p2Style() {
    if (document.getElementById("p2css")) return;
    var s = document.createElement("style");
    s.id = "p2css";
    s.textContent = [
      ".p2{display:flex;flex-direction:column;gap:14px}",
      "#view:has(> .p2[data-prem-page]) > .lv7{display:none !important}",
      ".p2-hero{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:20px;padding:22px 20px;background:radial-gradient(120% 140% at 85% 0%,rgba(0,255,94,.13),rgba(0,255,94,0) 60%),linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012))}",
      ".p2-eyebrow{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.3px;color:var(--neon);border:1px solid var(--line);background:rgba(0,255,94,.08);border-radius:999px;padding:5px 11px}",
      ".p2-h1{margin:12px 0 6px;font-size:26px;line-height:1.35;font-weight:800;letter-spacing:-.2px}",
      ".p2-lead{margin:0;color:var(--muted);font-size:13px;line-height:1.95;max-width:62ch}",
      ".p2-status{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:18px;padding:15px;border:1px solid var(--line-2);border-radius:16px;background:rgba(0,0,0,.22)}",
      ".p2-status.on{border-color:rgba(0,255,94,.38);background:rgba(0,255,94,.055)}",
      ".p2-k{font-size:11px;color:var(--muted);letter-spacing:.2px}",
      ".p2-days{font-size:30px;font-weight:800;color:var(--neon);line-height:1.1}",
      ".p2-bal{display:inline-flex;align-items:center;gap:7px;font-size:19px;font-weight:800;color:var(--gold)}",
      ".p2-sec{border:1px solid var(--line-2);border-radius:18px;padding:18px;background:rgba(255,255,255,.022)}",
      ".p2-sec-h{display:flex;align-items:center;gap:9px;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px}",
      ".p2-sec-t{font-size:15px;font-weight:800}",
      ".p2-sec-s{font-size:12px;color:var(--muted);line-height:1.8;margin-top:4px}",
      ".p2-plans{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}",
      ".p2-plan{position:relative;display:flex;flex-direction:column;gap:7px;border:1px solid var(--line-2);border-radius:16px;padding:22px 14px 15px;background:rgba(255,255,255,.025);cursor:pointer;transition:transform .16s ease,border-color .18s ease,box-shadow .18s ease;text-align:start;min-height:206px}",
      ".p2-plan:hover{transform:translateY(-2px);border-color:rgba(0,255,94,.42);box-shadow:0 16px 40px rgba(0,255,94,.09)}",
      ".p2-plan.best{border-color:rgba(0,255,94,.5);background:linear-gradient(180deg,rgba(0,255,94,.09),rgba(255,255,255,.02) 62%)}",
      ".p2-plan:focus-visible{outline:2px solid var(--neon);outline-offset:2px}",
      ".p2-ribbon{position:absolute;top:-9px;inset-inline-start:12px;background:var(--neon);color:#04150a;font-size:10px;font-weight:800;padding:3px 9px;border-radius:999px;white-space:nowrap}",
      ".p2-dur{font-size:12.5px;color:var(--muted);font-weight:700}",
      ".p2-price{display:flex;align-items:center;gap:6px;font-size:23px;font-weight:800}",
      ".p2-price .diamond{width:.6em;height:.6em}",
      ".p2-per{font-size:11px;color:var(--muted)}",
      ".p2-save{font-size:11px;font-weight:800;color:var(--neon)}",
      ".p2-cta{margin-top:auto;width:100%;justify-content:center;text-decoration:none;font-size:12.5px;padding:10px 12px}",
      ".p2-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}",
      ".p2-feat{display:flex;gap:11px;align-items:flex-start;padding:13px;border:1px solid var(--line-2);border-radius:14px;background:rgba(255,255,255,.02)}",
      ".p2-ico{width:34px;height:34px;flex:0 0 auto;border-radius:11px;display:grid;place-items:center;background:rgba(0,255,94,.10);color:var(--neon);border:1px solid rgba(0,255,94,.18)}",
      ".p2-ft{font-size:13px;font-weight:800;margin-bottom:3px}",
      ".p2-fd{font-size:11.5px;color:var(--muted);line-height:1.8}",
      ".p2-tblwrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--line-2);border-radius:14px}",
      ".p2-tbl{width:100%;border-collapse:collapse;font-size:12.5px;min-width:420px}",
      ".p2-tbl th,.p2-tbl td{padding:11px 12px;text-align:start;border-bottom:1px solid var(--line-2)}",
      ".p2-tbl thead th{font-size:11px;color:var(--muted);font-weight:700;background:rgba(0,0,0,.18)}",
      ".p2-tbl thead th.p2-col-p{color:var(--neon)}",
      ".p2-tbl tbody tr:last-child td{border-bottom:0}",
      ".p2-tbl td.p2-col-p{color:var(--neon);font-weight:700}",
      ".p2-tbl td.p2-col-f{color:var(--muted)}",
      ".p2-yes{color:var(--neon);display:inline-flex;align-items:center;gap:5px}",
      ".p2-no{color:#6d7f74;display:inline-flex;align-items:center;gap:5px}",
      ".p2-earn{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}",
      ".p2-giftrow{display:flex;gap:8px;flex-wrap:wrap}",
      ".p2-giftrow input{flex:1 1 220px;min-width:0;height:42px;padding:0 14px;border-radius:12px;border:1px solid var(--line-2);background:rgba(0,0,0,.35);color:var(--text);font-size:13px;font-family:inherit}",
      ".p2-giftrow input:focus{outline:none;border-color:rgba(0,255,94,.5)}",
      ".p2-faq{border:1px solid var(--line-2);border-radius:14px;overflow:hidden;background:rgba(255,255,255,.02)}",
      ".p2-faq details{border-bottom:1px solid var(--line-2)}",
      ".p2-faq details:last-child{border-bottom:0}",
      ".p2-faq summary{cursor:pointer;padding:13px 14px;font-size:13px;font-weight:700;list-style:none;display:flex;justify-content:space-between;gap:10px;align-items:center;color:var(--text);background:transparent}",
      ".p2-faq summary::-webkit-details-marker{display:none}",
      ".p2-faq summary:after{content:'+';color:var(--neon);font-weight:800;font-size:15px}",
      ".p2-faq details[open] summary:after{content:'\\2212'}",
      ".p2-faq .p2-a{padding:0 14px 14px;font-size:12.5px;color:var(--muted);line-height:1.95}",
      ".p2-note{display:flex;gap:8px;align-items:flex-start;font-size:11.5px;color:var(--muted);line-height:1.8}",
      ".p2-note svg{flex:0 0 auto;margin-top:2px;color:var(--muted)}",
      ".p2-chip{display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:800;color:var(--gold);border:1px solid rgba(255,211,92,.45);background:rgba(255,211,92,.08);border-radius:999px;padding:3px 8px;vertical-align:middle}",
      "@media(max-width:760px){.p2-plans{grid-template-columns:repeat(2,1fr)}.p2-h1{font-size:22px}.p2-hero{padding:18px 15px}.p2-sec{padding:15px}}",
      "@media(max-width:420px){.p2-plans{grid-template-columns:1fr 1fr;gap:8px}.p2-plan{padding:13px 11px}.p2-price{font-size:19px}.p2-days{font-size:26px}}"
    ].join("");
    document.head.appendChild(s);
  }

  /* ---------- الحالة ---------- */
  function statusHTML() {
    var m = me();
    if (!logged()) {
      return '<div class="p2-status">' +
        '<div style="flex:1 1 220px;min-width:0">' +
          '<div class="p2-k">' + T("حالتك", "Your status") + '</div>' +
          '<div style="font-weight:800;font-size:15px;margin-top:5px">' + T("سجّل الدخول عشان تفعّل البريميوم", "Sign in to activate premium") + '</div>' +
          '<div class="p2-fd" style="margin-top:4px">' + T("الباقات والأسعار تحت قدامك — التحقق فقط يحتاج حسابك في ديسكورد.", "Plans and prices are below; only activation needs your Discord account.") + '</div>' +
        '</div>' +
        '<a class="btn btn-primary" style="width:auto;padding:11px 20px;text-decoration:none" href="/login/">' + T("تسجيل الدخول بديسكورد", "Sign in with Discord") + '</a>' +
      '</div>';
    }
    var prem = (m && m.premium) || {};
    var active = !!(prem.active && Number(prem.expires_at) > Date.now());
    var days = active ? Math.max(0, Math.ceil((Number(prem.expires_at) - Date.now()) / 86400000)) : 0;
    var bal = '<div style="text-align:end">' +
      '<div class="p2-k">' + T("رصيدك", "Your balance") + '</div>' +
      '<div class="p2-bal"><span class="diamond"></span>' + n(m ? m.diamonds : 0) + '</div>' +
      (couponPct() ? '<div class="p2-save" style="margin-top:4px">' + T("كوبون " + couponPct() + "% على الشراء", couponPct() + "% coupon on purchase") + '</div>' : '') +
      '</div>';
    if (active) {
      return '<div class="p2-status on">' +
        '<div style="flex:1 1 190px;min-width:0">' +
          '<div class="p2-k">' + T("بريميومك نشط", "Premium is active") + '</div>' +
          '<div class="p2-days">' + T("باقي " + n(days) + " يوم", n(days) + " days left") + '</div>' +
          '<div class="p2-fd" style="margin-top:4px">' + T("ينتهي " + dstr(Number(prem.expires_at)), "Ends " + dstr(Number(prem.expires_at))) + '</div>' +
        '</div>' + bal +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<a class="btn btn-ghost" style="width:auto;padding:10px 16px;text-decoration:none" href="#/manage">' + T("إدارة الاشتراك", "Manage subscription") + '</a>' +
          '<button class="btn btn-primary" type="button" data-p2-scroll="p2plans" style="width:auto;padding:10px 16px">' + T("مدّد المدة", "Extend") + '</button>' +
        '</div>' +
      '</div>';
    }
    return '<div class="p2-status">' +
      '<div style="flex:1 1 190px;min-width:0">' +
        '<div class="p2-k">' + T("حالتك", "Your status") + '</div>' +
        '<div style="font-weight:800;font-size:15px;margin-top:5px">' + T("أنت على الخطة المجانية", "You are on the free plan") + '</div>' +
        '<div class="p2-fd" style="margin-top:4px">' + T("اختر مدة تحت وفعّله من رصيدك بالدايموند.", "Pick a duration below and activate it from your diamond balance.") + '</div>' +
      '</div>' + bal +
    '</div>';
  }

  function plansHTML() {
    var list = plans();
    if (!list.length) {
      return '<div class="p2-plans">' + [0, 1, 2, 3].map(function () {
        return '<div class="skel" style="height:132px;border-radius:16px"></div>';
      }).join("") + '</div>';
    }
    var best = null, bestSaving = -1;
    list.forEach(function (p) { var s = Number(p.saving) || 0; if (s > bestSaving) { bestSaving = s; best = p.id; } });
    var cpn = couponPct();
    var signedIn = logged();
    var cards = list.map(function (p) {
      var price = Number(p.price) || 0;
      var days = Number(p.days) || 0;
      var per = days ? Math.round(price / days * 30) : 0;
      var eff = cpn > 0 ? Math.max(1, Math.round(price * (100 - cpn) / 100)) : price;
      var save = Number(p.saving) || 0;
      var isBest = p.id === best && bestSaving > 0;
      var label = days === 7 ? T("أسبوع", "1 week") : days === 30 ? T("شهر", "1 month") : days === 90 ? T("٣ أشهر", "3 months") : days === 365 ? T("سنة كاملة", "1 year") : (n(days) + " " + T("يوم", "days"));
      var btn = signedIn
        ? '<button class="btn btn-primary p2-cta" type="button" data-plan="' + esc(p.id) + '">' + T("اختر", "Choose") + '</button>'
        : '<a class="btn btn-primary p2-cta" href="/login/">' + T("سجّل الدخول", "Sign in") + '</a>';
      return '<div class="p2-plan' + (isBest ? " best" : "") + '" data-plan-card="' + esc(p.id) + '">' +
        (isBest ? '<span class="p2-ribbon">' + T("أفضل قيمة", "Best value") + '</span>' : "") +
        '<div class="p2-dur">' + esc(label) + '</div>' +
        '<div class="p2-price"><span class="diamond"></span>' + n(eff) +
          (cpn > 0 ? ' <s style="font-size:12px;font-weight:600;color:var(--muted);opacity:.75">' + n(price) + '</s>' : "") +
        '</div>' +
        '<div class="p2-per">' + T("≈ " + n(per) + " دايموند / شهر", "≈ " + n(per) + " diamonds / month") + '</div>' +
        '<div class="p2-per">' + T(n(Math.round(eff / Math.max(1, days))) + " دايموند / يوم", n(Math.round(eff / Math.max(1, days))) + " diamonds / day") + '</div>' +
        (save > 0 ? '<div class="p2-save">' + T("توفير " + save + "٪ عن الأسبوعي", save + "% cheaper than weekly") + '</div>' : '<div class="p2-save" style="color:var(--muted);font-weight:600">' + T("الأساس", "Base rate") + '</div>') +
        btn +
      '</div>';
    }).join("");
    return '<div class="p2-plans">' + cards + '</div>';
  }

  function unlocksHTML() {
    return '<div class="p2-grid">' + UNLOCKS.map(function (f) {
      return '<div class="p2-feat"><div class="p2-ico">' + (I[f.ic] || I.check) + '</div>' +
        '<div><div class="p2-ft">' + esc(T(f.ar, f.en)) + '</div><div class="p2-fd">' + esc(T(f.arD, f.enD)) + '</div></div></div>';
    }).join("") + '</div>';
  }

  function compareHTML() {
    var rows = CMP.map(function (r) {
      function cell(v, alt) {
        if (v === true) return '<span class="p2-yes">' + I.check + '</span>';
        if (v === false) return '<span class="p2-no">' + I.x + '</span>';
        if (alt) return esc(T(alt[0], alt[1]));
        return esc(v);
      }
      var free = r.free !== undefined ? r.free : null;
      var prem = r.prem !== undefined ? r.prem : null;
      var freeAlt = r.freeAr ? [r.freeAr, r.freeEn] : null;
      var premAlt = r.premAr ? [r.premAr, r.premEn] : (r.premU ? ['بلا حدود', 'Unlimited'] : null);
      return '<tr><td>' + esc(T(r.ar, r.en)) + '</td><td class="p2-col-f">' + cell(free, freeAlt) + '</td><td class="p2-col-p">' + cell(prem, premAlt) + '</td></tr>';
    }).join("");
    return '<div class="p2-tblwrap"><table class="p2-tbl"><thead><tr>' +
      '<th>' + T("الميزة", "Feature") + '</th><th>' + T("مجاني", "Free") + '</th><th class="p2-col-p">' + T("بريميوم", "Premium") + '</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function earnHTML() {
    return '<div class="p2-earn">' + EARN.map(function (e) {
      return '<div class="p2-feat"><div class="p2-ico">' + (I[e.ic] || I.diamond) + '</div>' +
        '<div><div class="p2-ft">' + esc(T(e.ar, e.en)) + '</div><div class="p2-fd">' + esc(T(e.arD, e.enD)) + '</div></div></div>';
    }).join("") + '</div>';
  }

  function giftHTML() {
    if (!logged()) return "";
    return '<section class="p2-sec" id="p2gift">' +
      '<div class="p2-sec-h"><div><div class="p2-sec-t">' + I.gift + ' ' + T("أهدِ بريميوم لحساب ثاني", "Gift premium to another account") + '</div>' +
      '<div class="p2-sec-s">' + T("يدخل على حساب الشخص اللي تختاره هو، مو حسابك.", "It lands on the account you pick, not yours.") + '</div></div></div>' +
      '<div class="p2-giftrow"><input id="giftId" type="text" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="' + T("آيدي حساب ديسكورد", "Discord account ID") + '">' +
      '<button class="btn btn-primary" id="giftSearch" type="button" style="width:auto;padding:0 18px;height:42px">' + T("بحث", "Search") + '</button></div>' +
      '<div id="giftBox" style="margin-top:12px"></div>' +
      '<div class="p2-note" style="margin-top:10px">' + I.info + '<span>' + T("الإهداء نهائي وما يرجع، ويخصم من رصيدك أنت.", "Gifts are final and non-refundable, and are charged to your balance.") + '</span></div>' +
    '</section>';
  }

  function faqHTML() {
    return '<div class="p2-faq">' + FAQ.map(function (f) {
      return '<details><summary>' + esc(T(f.qAr, f.qEn)) + '</summary><div class="p2-a">' + esc(T(f.aAr, f.aEn)) + '</div></details>';
    }).join("") + '</div>';
  }

  function pageHTML() {
    var list = plans();
    var from = list.length ? Math.min.apply(null, list.map(function (p) { return Number(p.price) || 0; })) : 0;
    return '<div class="p2" data-prem-page="1">' +
      '<section class="p2-hero">' +
        '<span class="p2-eyebrow">' + I.crown + ' ' + T("بريميوم PromoBot", "PromoBot Premium") + '</span>' +
        '<h1 class="p2-h1">' + T("كل شي في البوت، بلا سقف.", "Everything in the bot, with no caps.") + '</h1>' +
        '<p class="p2-lead">' + T(
          "بريميوم واحد يفتح الحدود الأعلى والمزايا اليومية — بالدايموند اللي تجمعه من البوت نفسه. بدون بطاقة، وبدون تجديد تلقائي.",
          "One premium tier that lifts the caps and adds the daily perks — paid in diamonds you earn inside the bot. No card, no auto-renewal."
        ) + '</p>' +
        statusHTML() +
      '</section>' +

      '<section class="p2-sec" id="p2plans">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("اختر المدة", "Choose a duration") + '</div>' +
        '<div class="p2-sec-s">' + (from ? T("تبدأ من " + n(from) + " دايموند. كل الأسعار بالدايموند، مرة وحدة.", "From " + n(from) + " diamonds. One payment, no renewal.") : T("الأسعار بالدايموند، مرة وحدة.", "Prices are in diamonds, paid once.")) + '</div></div></div>' +
        plansHTML() +
        '<div class="p2-note" style="margin-top:12px">' + I.info + '<span>' + T("المدة تنضاف على بريميومك الحالي لو كان نشط — ما يضيع عليك شي.", "If premium is already active, the duration is added to what you have left.") + '</span></div>' +
      '</section>' +

      '<section class="p2-sec">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("وش يفتح لك البريميوم", "What premium unlocks") + '</div>' +
        '<div class="p2-sec-s">' + T("الأرقام هي حدود البوت الفعلية، مو كلام تسويقي.", "These are the bot's real limits, not marketing lines.") + '</div></div></div>' +
        unlocksHTML() +
      '</section>' +

      '<section class="p2-sec">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("مجاني مقابل بريميوم", "Free vs premium") + '</div></div></div>' +
        compareHTML() +
      '</section>' +

      '<section class="p2-sec">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("كيف تجمع الدايموند", "How to earn diamonds") + '</div>' +
        '<div class="p2-sec-s">' + T("كلها من داخل البوت — ما تحتاج بطاقة ولا دفع.", "All of it inside the bot. No card, no payment.") + '</div></div></div>' +
        earnHTML() +
      '</section>' +

      giftHTML() +

      '<section class="p2-sec">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("أسئلة متكررة", "Questions") + '</div></div></div>' +
        faqHTML() +
      '</section>' +
    '</div>';
  }

  /* ---------- التنصيب ---------- */
  function onPremRoute() {
    var h = (location.hash || "").replace(/^#/, "");
    return h === "/premium" || h === "/pricing" || h.indexOf("/premium?") === 0;
  }

  function mount(force) {
    if (!onPremRoute()) return false;
    var v = document.getElementById("view");
    if (!v) return false;
    p2Style();
    var already = v.querySelector("[data-prem-page]");
    if (already && !force) return true;
    v.innerHTML = pageHTML();
    Array.prototype.forEach.call(v.children, function (c) {
      if (c.className && /(^|\s)(lv7|lp)(\s|$)/.test(c.className)) c.parentNode.removeChild(c);
    });
    loadData();
    return true;
  }

  var loading = false;
  function loadData() {
    if (loading) return;
    loading = true;
    var jobs = [];
    if (!plans().length) jobs.push(Promise.resolve().then(function () { return loadPlans(); }).catch(function () {}));
    if (logged() && !me()) jobs.push(Promise.resolve().then(function () { return loadMe(true); }).catch(function () {}));
    if (logged() && !(typeof S !== "undefined" && S.shopData)) jobs.push(Promise.resolve().then(function () { return loadShop(); }).catch(function () {}));
    Promise.all(jobs).then(function () {
      loading = false;
      if (onPremRoute()) {
        var v = document.getElementById("view");
        if (v) { v.innerHTML = pageHTML(); }
      }
    }).catch(function () { loading = false; });
  }

  /* viewPremium: يستخدمها الراوتر بعد تسجيل الدخول */
  try {
    window.viewPremium = function () { p2Style(); return pageHTML(); };
  } catch (e) {}

  /* راوتر الزائر: #/premium و #/pricing يفتحون صفحة البريميوم */
  function hook() {
    var run = function () {
      if ((location.hash || '') === '#/pricing' && logged()) { location.hash = '#/premium'; return; }
      setTimeout(function () { mount(false); }, 90);
    };
    window.addEventListener("hashchange", run);
    document.addEventListener("click", function (e) {
      if (!e.target.closest) return;
      var pr = e.target.closest('a[href="#/pricing"]');
      if (pr) {
        e.preventDefault();
        if (location.hash !== '#/premium') location.hash = '#/premium';
        setTimeout(function () { mount(false); }, 60);
        return;
      }
      var a = e.target.closest('a[href="#/premium"]');
      if (a) setTimeout(function () { mount(false); }, 60);
      var sc = e.target.closest('[data-p2-scroll]');
      if (sc) {
        e.preventDefault();
        var el = document.getElementById(sc.getAttribute('data-p2-scroll'));
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      var card = e.target.closest('[data-plan-card]');
      if (card && !e.target.closest('[data-plan]')) {
        var pid = card.getAttribute('data-plan-card');
        if (!logged()) { location.href = '/login/'; return; }
        if (pid && typeof openConfirm === 'function') openConfirm(pid);
      }
    }, true);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
    setTimeout(run, 700);
    setTimeout(run, 2000);
  }

  /* شارة البريميوم على كروت السيرفرات */
  function premiumActive() {
    var m = me();
    return !!(m && m.premium && m.premium.active && Number(m.premium.expires_at) > Date.now());
  }
  function guildChips() {
    if (!premiumActive()) return;
    var list = (typeof S !== "undefined" && S.guilds) || [];
    if (!list.length) return;
    var own = {};
    list.forEach(function (g) { if (g && g.owner) own[String(g.id)] = true; });
    document.querySelectorAll(".card.guild").forEach(function (card) {
      if (card.querySelector(".p2-chip")) return;
      var btn = card.querySelector("[data-manage],[data-invite]");
      var gid = btn ? String(btn.getAttribute("data-manage") || btn.getAttribute("data-invite") || "") : "";
      if (!gid || !own[gid]) return;
      var sub = card.querySelector(".gsub");
      if (!sub) return;
      var chip = document.createElement("span");
      chip.className = "p2-chip";
      chip.title = T("البريميوم على حسابك يغطي هذا السيرفر", "Your premium covers this server");
      chip.innerHTML = I.crown + T("بريميوم", "Premium");
      sub.insertBefore(chip, sub.firstChild);
    });
  }
  try {
    var _vs = window.viewServers;
    if (typeof _vs === "function" && !_vs.__p2) {
      var wrapped = function () { var out = _vs.apply(this, arguments); setTimeout(guildChips, 0); return out; };
      wrapped.__p2 = 1;
      window.viewServers = wrapped;
    }
  } catch (e) {}

  try {
    var _r = window.render;
    if (typeof _r === 'function' && !_r.__p2) {
      var rw = function () {
        var pr = _r.apply(this, arguments);
        Promise.resolve(pr).then(function () { setTimeout(function () { mount(false); guildChips(); }, 0); }).catch(function () {});
        return pr;
      };
      rw.__p2 = 1;
      window.render = rw;
    }
  } catch (e) {}

  hook();
  window.__p2 = { mount: mount, page: pageHTML, guildChips: guildChips };
})();

/* ---- patch32.js ---- */
/* PromoBot patch32 — عمق الدعوات (invites depth)
   يضيف لصفحة «المميزات» قسم الدعوات المتقدم: حد الدعوة الوهمية، تنبيه الريد، وإحصائيات النمو.
   ---------------------------------------------------------------------------------------------
   مفاتيح البوت الحقيقية (setFeatures يرفض أي مفتاح غير معروف، فلا نكتب غير هذي):
     invites   = { on, channel, fakeDays }                  // fakeDays هنا
     antiNuke  = { on, log, maxBans, maxDeletes, raidJoins } // raidJoins + log هنا
   الصفحة تدمج المفاتيح الموجودة قبل الحفظ (Object.assign) حتى لا تمسح on/channel/maxBans… إلخ.
   أرقام النمو بيانات وقت تشغيل في قاعدة featdata عند البوت — الصفحة تقرأها ولا تكتبها أبداً.
   تقرأها من أول مصدر متاح: invites.stats أو inviteStats أو stats.invites (حسب ما يرسله البوت في
   الـmirror)، وإذا ما وصل شي تعرض سطراً هادئاً بدل أرقام وهمية.
   الشكل المتوقع للإحصائيات:
     { updatedAt, joins:{d1,d7,d30}, leaves:{d1,d7,d30}, net:{d1,d7,d30}, top:[{id,name,joins,fake,left}] }
*/
(function () {
  if (window.__pbInvites32) return;
  window.__pbInvites32 = 1;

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
  function settings() { try { return ((S.feat || {}).settings || {}); } catch (e) { return {}; } }
  function inv() { var c = settings().invites; return (c && typeof c === "object") ? c : {}; }
  function an() { var c = settings().antiNuke; return (c && typeof c === "object") ? c : {}; }
  function stats() {
    var s = settings(), c = inv();
    if (c.stats && typeof c.stats === "object") return c.stats;
    if (s.inviteStats && typeof s.inviteStats === "object") return s.inviteStats;
    if (s.stats && s.stats.invites && typeof s.stats.invites === "object") return s.stats.invites;
    return null;
  }
  function n(v) { try { return Number(v || 0).toLocaleString("en-US"); } catch (e) { return String(v || 0); } }
  function num(id, dflt) {
    var el = document.getElementById(id);
    var v = el ? Number(String(el.value || "").replace(/[^\d.-]/g, "")) : NaN;
    return Number.isFinite(v) ? v : dflt;
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون تنبيه", "No alert") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) {
      out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    }
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>';

  function statTile(label, val, tone) {
    return '<div style="flex:1;min-width:86px;border:1px solid var(--line);border-radius:10px;padding:9px 10px;background:rgba(0,0,0,.25)">' +
      '<div style="font-size:10.5px;color:var(--muted)">' + esc(label) + "</div>" +
      '<div style="font-size:16px;font-weight:800;margin-top:3px;color:' + (tone || "var(--text)") + '">' + esc(val) + "</div></div>";
  }

  function statsHTML() {
    var s = stats();
    if (!s || typeof s !== "object") {
      return '<div style="font-size:11.5px;color:var(--muted);margin-top:10px;line-height:1.9">' +
        T("ما وصلت إحصائيات من البوت بعد. تظهر هنا تلقائياً بعد أول تحديث يرسله البوت.",
          "No stats from the bot yet. They appear here after the bot's first sync.") + "</div>";
    }
    var out = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
      statTile(T("دخول اليوم", "Joins today"), n(s.joinsToday)) +
      statTile(T("دخول 7 أيام", "Joins 7d"), n(s.joins7d)) +
      statTile(T("دخول 30 يوم", "Joins 30d"), n(s.joins30d)) +
      statTile(T("خروج 7 أيام", "Leaves 7d"), n(s.leaves7d), "#ff9b9b") +
      statTile(T("الصافي 7 أيام", "Net 7d"), n(s.net7d), "var(--neon)") +
      "</div>";
    var top = Array.isArray(s.top) ? s.top.slice(0, 5) : [];
    if (top.length) {
      out += '<div style="margin-top:12px"><div class="lbl">' + T("أعلى الداعين", "Top inviters") + "</div>" +
        '<div style="margin-top:6px">' + top.map(function (r, i) {
          return '<div style="display:flex;align-items:center;gap:8px;padding:7px 9px;border:1px solid var(--line);border-radius:9px;margin-bottom:5px;font-size:12px">' +
            '<span style="color:var(--muted);width:16px">' + (i + 1) + "</span>" +
            '<b style="flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r.name || r.userId || "—") + "</b>" +
            '<span style="color:var(--muted);font-size:11px">' + T("وهمية", "fake") + " " + n(r.fake) + "</span>" +
            '<span style="color:var(--muted);font-size:11px">' + T("خروج", "left") + " " + n(r.left) + "</span>" +
            '<em style="font-style:normal;color:var(--neon);font-weight:700">' + n(r.count) + "</em></div>";
        }).join("") + "</div></div>";
    }
    return out;
  }

  function sectionHTML() {
    var i = inv(), a = an();
    var fakeDays = i.fakeDays === undefined ? 7 : Number(i.fakeDays || 0);
    var raidJoins = a.raidJoins === undefined ? 0 : Number(a.raidJoins || 0);
    return '' +
      '<section class="card pad" id="secInvDepth" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("الدعوات — إعدادات متقدمة", "Invites — advanced") + "</b>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("يميّز الدعوات الحقيقية من الوهمية حسب عمر الحساب، وينبّهك إذا صار دخول جماعي مفاجئ.",
        "Separates real invites from fakes by account age, and alerts you on sudden join spikes.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:150px"><label class="lbl">' + T("عمر الحساب أقل من (يوم) = وهمية", "Account age under (days) = fake") + "</label>" +
      '<input class="inp" id="ivdFakeDays" type="number" min="0" max="365" value="' + fakeDays + '"></div>' +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة تنبيه الريد", "Raid alert channel") + "</label>" +
      '<select class="inp" id="ivdRaidCh">' + chOpts(a.log) + "</select></div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("عدد الدخولات في نافذة البوت", "Joins in the bot's window") + "</label>" +
      '<input class="inp" id="ivdRaidCount" type="number" min="0" max="500" value="' + raidJoins + '"></div>' +
      '<div style="flex:2;min-width:170px;font-size:11px;color:var(--muted);line-height:1.8;padding-bottom:8px">' +
      T("صفر = تنبيه الريد متوقف. عدد الدخولات يقيسه البوت في نافذته الزمنية.", "Zero turns the raid alert off. The bot counts joins inside its own window.") + "</div>" +
      "</div>" +

      '<div id="ivdStats">' + statsHTML() + "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="ivdSave">' + T("حفظ إعدادات الدعوات", "Save invite settings") + "</button>" +
      '<span id="ivdState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function inject(html) {
    if (!html || typeof html !== "string") return html;
    if (html.indexOf('id="secInvDepth"') >= 0) return html;
    var marker = '<section class="card pad" id="secCt"';
    var i = html.indexOf(marker);
    if (i < 0) return html;
    return html.slice(0, i) + sectionHTML() + html.slice(i);
  }

  function setState(msg, err) {
    var el = document.getElementById("ivdState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function paintStats() {
    var box = document.getElementById("ivdStats");
    if (box) box.innerHTML = statsHTML();
  }

  function bind() {
    var btn = document.getElementById("ivdSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", async function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var base = Object.assign({}, inv()), anBase = Object.assign({}, an());
      delete base.stats;
      var patch = {
        invites: Object.assign({}, base, { fakeDays: Math.max(0, Math.min(365, num("ivdFakeDays", 7))) }),
        antiNuke: Object.assign({}, anBase, {
          raidJoins: Math.max(0, Math.min(500, num("ivdRaidCount", 0))),
          log: (document.getElementById("ivdRaidCh") || {}).value || ""
        })
      };
      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = T("جارٍ الحفظ…", "Saving…");
      setState("");
      try {
        var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
        if (!r.ok || (r.data && r.data.error)) {
          setState(T("ما قدرنا نحفظ — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not save — check your manage-server permission."), true);
          btn.disabled = false; btn.textContent = old; return;
        }
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
        setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
        var job = null;
        if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 20000); } catch (e) {} }
        if (job && job.status === "failed") {
          setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب تحفظ مرة ثانية بعد شوي.", "The bot got the job but could not apply it. Try saving again shortly."), true);
        } else if (job && job.status === "done") {
          setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
        }
        try { await loadFeat(); paintStats(); } catch (e) {}
      } catch (e) {
        setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
      }
      btn.disabled = false; btn.textContent = old;
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try { return inject(out); } catch (e) { return out; }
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

/* ---- patch33.js ---- */
/* PromoBot patch33 — الحماية من التخريب (anti-nuke)
   يضيف لصفحة «الحماية» كرت إعدادات anti-nuke + زر استرجاع آخر نسخة قبل التخريب.
   ---------------------------------------------------------------------------------------------
   مفاتيح البوت الحقيقية (setFeatures يرفض أي مفتاح غير معروف):
     antiNuke = { on, log, maxBans, maxDeletes, raidJoins }
   الصفحة تدمج المفاتيح الموجودة قبل الحفظ (Object.assign) فلا تمسح raidJoins أو غيره.
   زر الاسترجاع يمشي داخل نفس مسار feat_save بباتش مستقل:
     patch = { antiNuke: { action: "restore" } }
   يحتاج البوت يقبل action:"restore" داخل antiNuke (طلب منفصل، مو مفتاح جديد). إذا رفضه،
   الصفحة تعرض سطراً هادئاً «البوت ما قدر ينفّذ الاسترجاع» بدون أكواد تشخيص.
   الحماية صفحة بريميوم أصلاً: الكرت يظهر فقط في النسخة المفتوحة، والبريميوم غير المشترك يشوف قفل الصفحة.
*/
(function () {
  if (window.__pbAntiNuke33) return;
  window.__pbAntiNuke33 = 1;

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
  function an() {
    try { var c = ((S.feat || {}).settings || {}).antiNuke; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function num(id, dflt) {
    var el = document.getElementById(id);
    var v = el ? Number(String(el.value || "").replace(/[^\d.-]/g, "")) : NaN;
    return Number.isFinite(v) ? v : dflt;
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون قناة", "No channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) {
      out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    }
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';

  function sectionHTML() {
    var a = an();
    var on = a.on === undefined ? false : !!a.on;
    var maxBans = a.maxBans === undefined ? 3 : Number(a.maxBans || 0);
    var maxDeletes = a.maxDeletes === undefined ? 5 : Number(a.maxDeletes || 0);
    return '' +
      '<section class="card pad fade" id="secAntiNuke" style="margin-bottom:10px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:15px">' + T("الحماية من التخريب", "Anti-nuke") + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("يوقف العضو اللي يحذف أو يحظر بسرعة، وينبّهك في القناة المحددة.", "Stops a member who bans or deletes in bursts, and alerts the channel you pick.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="anOn" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة التنبيه", "Alert channel") + "</label>" +
      '<select class="inp" id="anLog">' + chOpts(a.log) + "</select></div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("أقصى حظرات", "Max bans") + "</label>" +
      '<input class="inp" id="anMaxBans" type="number" min="0" max="100" value="' + maxBans + '"></div>' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("أقصى حذف رسائل", "Max deletes") + "</label>" +
      '<input class="inp" id="anMaxDeletes" type="number" min="0" max="500" value="' + maxDeletes + '"></div>' +
      '<div style="flex:1;min-width:140px;font-size:11px;color:var(--muted);line-height:1.8;padding-bottom:8px">' +
      T("صفر = بلا حد لهذا النوع.", "Zero means no limit for that action.") + "</div>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="anSave">' + T("حفظ إعدادات الحماية", "Save anti-nuke settings") + "</button>" +
      '<button class="btn btn-ghost" type="button" id="anRestore">' + T("استرجاع آخر نسخة", "Restore last snapshot") + "</button>" +
      '<span id="anState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      '<div style="font-size:11px;color:var(--muted);margin-top:8px;line-height:1.8">' +
      T("الاسترجاع يرجّع الرتب والقنوات اللي تغيّرت وقت التخريب. يحتاج البوت يكون مشغّل في السيرفر.",
        "Restore puts back the roles and channels that changed during the attack. The bot must be online in the server.") + "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("anState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  async function send(patch, okMsg) {
    var g = gid();
    if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return null; }
    var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
    if (!r.ok || (r.data && r.data.error)) {
      setState(T("ما قدرنا نحفظ — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not save — check your manage-server permission."), true);
      return null;
    }
    setState(okMsg || T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
    var job = null;
    if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 20000); } catch (e) {} }
    if (job && job.status === "failed") {
      setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
    } else if (job && job.status === "done") {
      setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
    }
    return job;
  }

  function bind() {
    var save = document.getElementById("anSave");
    if (save && !save.__pbBound) {
      save.__pbBound = 1;
      save.addEventListener("click", async function () {
        var base = an();
        var patch = {
          antiNuke: Object.assign({}, base, {
            on: !!(document.getElementById("anOn") || {}).checked,
            log: (document.getElementById("anLog") || {}).value || "",
            maxBans: Math.max(0, Math.min(100, num("anMaxBans", 3))),
            maxDeletes: Math.max(0, Math.min(500, num("anMaxDeletes", 5)))
          })
        };
        save.disabled = true;
        var old = save.textContent;
        save.textContent = T("جارٍ الحفظ…", "Saving…");
        setState("");
        try {
          var job = await send(patch);
          if (job) {
            try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
            try { await loadFeat(); } catch (e) {}
          }
        } catch (e) {
          setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
        }
        save.disabled = false; save.textContent = old;
      });
    }
    var rest = document.getElementById("anRestore");
    if (rest && !rest.__pbBound) {
      rest.__pbBound = 1;
      rest.addEventListener("click", async function () {
        rest.disabled = true;
        var old = rest.textContent;
        rest.textContent = T("جارٍ الاسترجاع…", "Restoring…");
        setState("");
        try {
          var job = await send({ antiNuke: { action: "restore" } }, T("وصل طلب الاسترجاع للبوت.", "Restore request sent to the bot."));
          if (!job) setState(T("البوت ما قدر ينفّذ الاسترجاع الآن.", "The bot could not run the restore now."), true);
        } catch (e) {
          setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
        }
        rest.disabled = false; rest.textContent = old;
      });
    }
  }

  var origView = window.viewProtection;
  if (typeof origView === "function") {
    window.viewProtection = function () {
      var out = origView.apply(this, arguments);
      try {
        // الكرت يظهر فقط في النسخة المفتوحة (فيها إعدادات anti-hacks)، مو في شاشة القفل
        if (typeof out === "string" && out.indexOf('id="ah_action"') >= 0 && out.indexOf('id="secAntiNuke"') < 0) {
          out = out + sectionHTML();
          setTimeout(function () { try { bind(); } catch (e) {} }, 60);
        }
      } catch (e) {}
      return out;
    };
  }
})();

/* ---- patch32.js ---- */
/* PromoBot patch32 — عمق الدعوات (invites depth)
   يضيف لصفحة «المميزات» قسم الدعوات المتقدم: حد الدعوة الوهمية، تنبيه الريد، وإحصائيات النمو.
   ---------------------------------------------------------------------------------------------
   مفاتيح البوت الحقيقية (setFeatures يرفض أي مفتاح غير معروف، فلا نكتب غير هذي):
     invites   = { on, channel, fakeDays }                  // fakeDays هنا
     antiNuke  = { on, log, maxBans, maxDeletes, raidJoins } // raidJoins + log هنا
   الصفحة تدمج المفاتيح الموجودة قبل الحفظ (Object.assign) حتى لا تمسح on/channel/maxBans… إلخ.
   أرقام النمو بيانات وقت تشغيل في قاعدة featdata عند البوت — الصفحة تقرأها ولا تكتبها أبداً.
   تقرأها من أول مصدر متاح: invites.stats أو inviteStats أو stats.invites (حسب ما يرسله البوت في
   الـmirror)، وإذا ما وصل شي تعرض سطراً هادئاً بدل أرقام وهمية.
   الشكل المتوقع للإحصائيات:
     { updatedAt, joins:{d1,d7,d30}, leaves:{d1,d7,d30}, net:{d1,d7,d30}, top:[{id,name,joins,fake,left}] }
*/
(function () {
  if (window.__pbInvites32) return;
  window.__pbInvites32 = 1;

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
  function settings() { try { return ((S.feat || {}).settings || {}); } catch (e) { return {}; } }
  function inv() { var c = settings().invites; return (c && typeof c === "object") ? c : {}; }
  function an() { var c = settings().antiNuke; return (c && typeof c === "object") ? c : {}; }
  function stats() {
    var s = settings(), c = inv();
    if (c.stats && typeof c.stats === "object") return c.stats;
    if (s.inviteStats && typeof s.inviteStats === "object") return s.inviteStats;
    if (s.stats && s.stats.invites && typeof s.stats.invites === "object") return s.stats.invites;
    return null;
  }
  function n(v) { try { return Number(v || 0).toLocaleString("en-US"); } catch (e) { return String(v || 0); } }
  function num(id, dflt) {
    var el = document.getElementById(id);
    var v = el ? Number(String(el.value || "").replace(/[^\d.-]/g, "")) : NaN;
    return Number.isFinite(v) ? v : dflt;
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون تنبيه", "No alert") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) {
      out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    }
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>';

  function statTile(label, val, tone) {
    return '<div style="flex:1;min-width:86px;border:1px solid var(--line);border-radius:10px;padding:9px 10px;background:rgba(0,0,0,.25)">' +
      '<div style="font-size:10.5px;color:var(--muted)">' + esc(label) + "</div>" +
      '<div style="font-size:16px;font-weight:800;margin-top:3px;color:' + (tone || "var(--text)") + '">' + esc(val) + "</div></div>";
  }

  function statsHTML() {
    var s = stats();
    if (!s || typeof s !== "object") {
      return '<div style="font-size:11.5px;color:var(--muted);margin-top:10px;line-height:1.9">' +
        T("ما وصلت إحصائيات من البوت بعد. تظهر هنا تلقائياً بعد أول تحديث يرسله البوت.",
          "No stats from the bot yet. They appear here after the bot's first sync.") + "</div>";
    }
    var out = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
      statTile(T("دخول اليوم", "Joins today"), n(s.joinsToday)) +
      statTile(T("دخول 7 أيام", "Joins 7d"), n(s.joins7d)) +
      statTile(T("دخول 30 يوم", "Joins 30d"), n(s.joins30d)) +
      statTile(T("خروج 7 أيام", "Leaves 7d"), n(s.leaves7d), "#ff9b9b") +
      statTile(T("الصافي 7 أيام", "Net 7d"), n(s.net7d), "var(--neon)") +
      "</div>";
    var top = Array.isArray(s.top) ? s.top.slice(0, 5) : [];
    if (top.length) {
      out += '<div style="margin-top:12px"><div class="lbl">' + T("أعلى الداعين", "Top inviters") + "</div>" +
        '<div style="margin-top:6px">' + top.map(function (r, i) {
          return '<div style="display:flex;align-items:center;gap:8px;padding:7px 9px;border:1px solid var(--line);border-radius:9px;margin-bottom:5px;font-size:12px">' +
            '<span style="color:var(--muted);width:16px">' + (i + 1) + "</span>" +
            '<b style="flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r.name || r.userId || "—") + "</b>" +
            '<span style="color:var(--muted);font-size:11px">' + T("وهمية", "fake") + " " + n(r.fake) + "</span>" +
            '<span style="color:var(--muted);font-size:11px">' + T("خروج", "left") + " " + n(r.left) + "</span>" +
            '<em style="font-style:normal;color:var(--neon);font-weight:700">' + n(r.count) + "</em></div>";
        }).join("") + "</div></div>";
    }
    return out;
  }

  function sectionHTML() {
    var i = inv(), a = an();
    var fakeDays = i.fakeDays === undefined ? 7 : Number(i.fakeDays || 0);
    var raidJoins = a.raidJoins === undefined ? 0 : Number(a.raidJoins || 0);
    return '' +
      '<section class="card pad" id="secInvDepth" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("الدعوات — إعدادات متقدمة", "Invites — advanced") + "</b>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("يميّز الدعوات الحقيقية من الوهمية حسب عمر الحساب، وينبّهك إذا صار دخول جماعي مفاجئ.",
        "Separates real invites from fakes by account age, and alerts you on sudden join spikes.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:150px"><label class="lbl">' + T("عمر الحساب أقل من (يوم) = وهمية", "Account age under (days) = fake") + "</label>" +
      '<input class="inp" id="ivdFakeDays" type="number" min="0" max="365" value="' + fakeDays + '"></div>' +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة تنبيه الريد", "Raid alert channel") + "</label>" +
      '<select class="inp" id="ivdRaidCh">' + chOpts(a.log) + "</select></div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("عدد الدخولات في نافذة البوت", "Joins in the bot's window") + "</label>" +
      '<input class="inp" id="ivdRaidCount" type="number" min="0" max="500" value="' + raidJoins + '"></div>' +
      '<div style="flex:2;min-width:170px;font-size:11px;color:var(--muted);line-height:1.8;padding-bottom:8px">' +
      T("صفر = تنبيه الريد متوقف. عدد الدخولات يقيسه البوت في نافذته الزمنية.", "Zero turns the raid alert off. The bot counts joins inside its own window.") + "</div>" +
      "</div>" +

      '<div id="ivdStats">' + statsHTML() + "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="ivdSave">' + T("حفظ إعدادات الدعوات", "Save invite settings") + "</button>" +
      '<span id="ivdState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function inject(html) {
    if (!html || typeof html !== "string") return html;
    if (html.indexOf('id="secInvDepth"') >= 0) return html;
    var marker = '<section class="card pad" id="secCt"';
    var i = html.indexOf(marker);
    if (i < 0) return html;
    return html.slice(0, i) + sectionHTML() + html.slice(i);
  }

  function setState(msg, err) {
    var el = document.getElementById("ivdState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function paintStats() {
    var box = document.getElementById("ivdStats");
    if (box) box.innerHTML = statsHTML();
  }

  function bind() {
    var btn = document.getElementById("ivdSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", async function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var base = Object.assign({}, inv()), anBase = Object.assign({}, an());
      delete base.stats;
      var patch = {
        invites: Object.assign({}, base, { fakeDays: Math.max(0, Math.min(365, num("ivdFakeDays", 7))) }),
        antiNuke: Object.assign({}, anBase, {
          raidJoins: Math.max(0, Math.min(500, num("ivdRaidCount", 0))),
          log: (document.getElementById("ivdRaidCh") || {}).value || ""
        })
      };
      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = T("جارٍ الحفظ…", "Saving…");
      setState("");
      try {
        var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
        if (!r.ok || (r.data && r.data.error)) {
          setState(T("ما قدرنا نحفظ — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not save — check your manage-server permission."), true);
          btn.disabled = false; btn.textContent = old; return;
        }
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
        setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
        var job = null;
        if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 20000); } catch (e) {} }
        if (job && job.status === "failed") {
          setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب تحفظ مرة ثانية بعد شوي.", "The bot got the job but could not apply it. Try saving again shortly."), true);
        } else if (job && job.status === "done") {
          setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
        }
        try { await loadFeat(); paintStats(); } catch (e) {}
      } catch (e) {
        setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
      }
      btn.disabled = false; btn.textContent = old;
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try { return inject(out); } catch (e) { return out; }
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

/* ---- patch33.js ---- */
/* PromoBot patch33 — الحماية من التخريب (anti-nuke)
   يضيف لصفحة «الحماية» كرت إعدادات anti-nuke + زر استرجاع آخر نسخة قبل التخريب.
   ---------------------------------------------------------------------------------------------
   مفاتيح البوت الحقيقية (setFeatures يرفض أي مفتاح غير معروف):
     antiNuke = { on, log, maxBans, maxDeletes, raidJoins }
   الصفحة تدمج المفاتيح الموجودة قبل الحفظ (Object.assign) فلا تمسح raidJoins أو غيره.
   زر الاسترجاع يمشي داخل نفس مسار feat_save بباتش مستقل:
     patch = { antiNuke: { action: "restore" } }
   يحتاج البوت يقبل action:"restore" داخل antiNuke (طلب منفصل، مو مفتاح جديد). إذا رفضه،
   الصفحة تعرض سطراً هادئاً «البوت ما قدر ينفّذ الاسترجاع» بدون أكواد تشخيص.
   الحماية صفحة بريميوم أصلاً: الكرت يظهر فقط في النسخة المفتوحة، والبريميوم غير المشترك يشوف قفل الصفحة.
*/
(function () {
  if (window.__pbAntiNuke33) return;
  window.__pbAntiNuke33 = 1;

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
  function an() {
    try { var c = ((S.feat || {}).settings || {}).antiNuke; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function num(id, dflt) {
    var el = document.getElementById(id);
    var v = el ? Number(String(el.value || "").replace(/[^\d.-]/g, "")) : NaN;
    return Number.isFinite(v) ? v : dflt;
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون قناة", "No channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) {
      out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    }
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';

  function sectionHTML() {
    var a = an();
    var on = a.on === undefined ? false : !!a.on;
    var maxBans = a.maxBans === undefined ? 3 : Number(a.maxBans || 0);
    var maxDeletes = a.maxDeletes === undefined ? 5 : Number(a.maxDeletes || 0);
    return '' +
      '<section class="card pad fade" id="secAntiNuke" style="margin-bottom:10px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:15px">' + T("الحماية من التخريب", "Anti-nuke") + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("يوقف العضو اللي يحذف أو يحظر بسرعة، وينبّهك في القناة المحددة.", "Stops a member who bans or deletes in bursts, and alerts the channel you pick.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="anOn" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة التنبيه", "Alert channel") + "</label>" +
      '<select class="inp" id="anLog">' + chOpts(a.log) + "</select></div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("أقصى حظرات", "Max bans") + "</label>" +
      '<input class="inp" id="anMaxBans" type="number" min="0" max="100" value="' + maxBans + '"></div>' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("أقصى حذف رسائل", "Max deletes") + "</label>" +
      '<input class="inp" id="anMaxDeletes" type="number" min="0" max="500" value="' + maxDeletes + '"></div>' +
      '<div style="flex:1;min-width:140px;font-size:11px;color:var(--muted);line-height:1.8;padding-bottom:8px">' +
      T("صفر = بلا حد لهذا النوع.", "Zero means no limit for that action.") + "</div>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="anSave">' + T("حفظ إعدادات الحماية", "Save anti-nuke settings") + "</button>" +
      '<button class="btn btn-ghost" type="button" id="anRestore">' + T("استرجاع آخر نسخة", "Restore last snapshot") + "</button>" +
      '<span id="anState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      '<div style="font-size:11px;color:var(--muted);margin-top:8px;line-height:1.8">' +
      T("الاسترجاع يرجّع الرتب والقنوات اللي تغيّرت وقت التخريب. يحتاج البوت يكون مشغّل في السيرفر.",
        "Restore puts back the roles and channels that changed during the attack. The bot must be online in the server.") + "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("anState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  async function send(patch, okMsg) {
    var g = gid();
    if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return null; }
    var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
    if (!r.ok || (r.data && r.data.error)) {
      setState(T("ما قدرنا نحفظ — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not save — check your manage-server permission."), true);
      return null;
    }
    setState(okMsg || T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
    var job = null;
    if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 20000); } catch (e) {} }
    if (job && job.status === "failed") {
      setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
    } else if (job && job.status === "done") {
      setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
    }
    return job;
  }

  function bind() {
    var save = document.getElementById("anSave");
    if (save && !save.__pbBound) {
      save.__pbBound = 1;
      save.addEventListener("click", async function () {
        var base = an();
        var patch = {
          antiNuke: Object.assign({}, base, {
            on: !!(document.getElementById("anOn") || {}).checked,
            log: (document.getElementById("anLog") || {}).value || "",
            maxBans: Math.max(0, Math.min(100, num("anMaxBans", 3))),
            maxDeletes: Math.max(0, Math.min(500, num("anMaxDeletes", 5)))
          })
        };
        save.disabled = true;
        var old = save.textContent;
        save.textContent = T("جارٍ الحفظ…", "Saving…");
        setState("");
        try {
          var job = await send(patch);
          if (job) {
            try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
            try { await loadFeat(); } catch (e) {}
          }
        } catch (e) {
          setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
        }
        save.disabled = false; save.textContent = old;
      });
    }
    var rest = document.getElementById("anRestore");
    if (rest && !rest.__pbBound) {
      rest.__pbBound = 1;
      rest.addEventListener("click", async function () {
        rest.disabled = true;
        var old = rest.textContent;
        rest.textContent = T("جارٍ الاسترجاع…", "Restoring…");
        setState("");
        try {
          var job = await send({ antiNuke: { action: "restore" } }, T("وصل طلب الاسترجاع للبوت.", "Restore request sent to the bot."));
          if (!job) setState(T("البوت ما قدر ينفّذ الاسترجاع الآن.", "The bot could not run the restore now."), true);
        } catch (e) {
          setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
        }
        rest.disabled = false; rest.textContent = old;
      });
    }
  }

  var origView = window.viewProtection;
  if (typeof origView === "function") {
    window.viewProtection = function () {
      var out = origView.apply(this, arguments);
      try {
        // الكرت يظهر فقط في النسخة المفتوحة (فيها إعدادات anti-hacks)، مو في شاشة القفل
        if (typeof out === "string" && out.indexOf('id="ah_action"') >= 0 && out.indexOf('id="secAntiNuke"') < 0) {
          out = out + sectionHTML();
          setTimeout(function () { try { bind(); } catch (e) {} }, 60);
        }
      } catch (e) {}
      return out;
    };
  }
})();

/* ---- patch34.js ---- */
/* PromoBot patch34 — الردود التلقائية: رد واحد يقبل نص أو رابط + حذف رسالة العضو
   يضيف لكرت «ردود وأوامر مخصصة» في صفحة المميزات حقلين لكل رد:
     file : رابط https لصورة أو فيديو أو ملف يرفقه البوت مع الرد
     del  : مفتاح «احذف رسالة العضو» (افتراضي مقفول)
   ---------------------------------------------------------------------------------------------
   عقد البوت: ar_<guildId> = [{ id, trigger, reply, mode:"exact"|"contains", file, del }]
   الصفحة لا تغيّر مسار الإضافة الأصلي: تلتف على featJob فتحقن file/del في أي ar_add.
   الردود الموجودة تبقى كما هي — تعرض شارة صغيرة لحالتها فقط، وما تنكتب إلا عند إضافة رد جديد.
*/
(function () {
  if (window.__pbAr34) return;
  window.__pbAr34 = 1;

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

  var FORM_HTML =
    '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);padding-bottom:10px"><input type="checkbox" id="arDel"> ' + T("احذف رسالة العضو", "Delete the member's message") + "</label>";

  function injectForm(html) {
    if (typeof html !== "string" || html.indexOf('id="secAr"') < 0) return html;
    if (html.indexOf('id="arDel"') >= 0) return html;
    var marker = '<button class="btn btn-primary sm" id="arAddBtn"';
    var i = html.indexOf(marker);
    if (i < 0) return html;
    return html.slice(0, i) + FORM_HTML + html.slice(i);
  }

  function chip(txt, on) {
    var c = on ? "var(--neon)" : "var(--muted)";
    var b = on ? "rgba(0,255,94,.45)" : "rgba(255,255,255,.16)";
    return '<span style="font-size:10px;font-weight:700;color:' + c + ";border:1px solid " + b + ';border-radius:20px;padding:1px 7px;white-space:nowrap">' + esc(txt) + "</span>";
  }

  function paintRows() {
    var items = [];
    try { items = ((S.ar && S.ar.items) || []); } catch (e) { items = []; }
    if (!items.length) return;
    var byId = {};
    items.forEach(function (it) { if (it && it.id) byId[String(it.id)] = it; });
    document.querySelectorAll("[data-ar-del]").forEach(function (btn) {
      var row = btn.parentElement;
      var it = byId[String(btn.getAttribute("data-ar-del") || "")];
      if (!row || !it || row.querySelector("[data-pb-ar34]")) return;
      var span = document.createElement("span");
      span.setAttribute("data-pb-ar34", "1");
      span.style.cssText = "display:inline-flex;gap:5px;align-items:center;flex:0 0 auto";
      span.innerHTML = (it.__saving ? chip(T("جارٍ الحفظ…", "saving…"), false) : "") +
        chip(it.del ? T("يحذف رسالة العضو", "deletes message") : T("يخلي الرسالة", "keeps message"), !!it.del) +
        (it.file ? chip(T("مرفق", "attachment"), true) : "");
      row.insertBefore(span, btn);
    });
  }

  // رسائل الفشل بالعربي — كل فشل ينتهي برسالة واضحة، مو سبينرة
  function errMsg(code) {
    var c = String(code || "").toLowerCase();
    if (c.indexOf("limit") >= 0) return T("وصلت حد الباقة المجانية — احذف رد قديم أو اشترك بريميوم.", "Free plan limit reached — delete an old reply or go premium.");
    if (c.indexOf("timeout") >= 0) return T("البوت ما رد بالوقت المتوقع — جرّب مرة ثانية.", "The bot did not answer in time — try again.");
    if (c.indexOf("forbidden") >= 0) return T("ما عندك صلاحية إدارة في هذا السيرفر.", "You do not have manage-server permission.");
    if (c.indexOf("bad") >= 0 || c.indexOf("invalid") >= 0 || c.indexOf("url") >= 0) return T("الرابط غير صحيح — لازم يبدأ بـ https://", "Invalid link — it must start with https://");
    if (c.indexOf("network") >= 0) return T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again.");
    return T("ما قدرنا ننفّذ الطلب — جرّب مرة ثانية.", "Could not complete the request — try again.");
  }
  try { window.pbErrMsg = errMsg; } catch (e) {}

  function isPrem() { try { return !!(S.me && S.me.premium && S.me.premium.active); } catch (e) { return false; } }
  function items() { try { return (S.ar && S.ar.items) || []; } catch (e) { return []; } }
  // آخر كتابة نجحت لنا — نثق فيها لفترة قصيرة بدل ما نصدّق نسخة متأخرة
  var recent = {};
  function applyRecent(it) {
    var o = Object.assign({}, it || {});
    var r = recent[String(o.id)];
    if (r && (Date.now() - r.at) < 60000) o.del = r.del;
    if (o.del === undefined) o.del = false;
    return o;
  }

  function setItems(list) { try { S.ar = S.ar || {}; S.ar.items = list; } catch (e) {} }
  function repaint() {
    try { document.getElementById("view").innerHTML = viewFeat(); bindFeat(); } catch (e) {}
  }
  function clearForm() {
    ["arTrigger", "arReply"].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ""; });
    var d = document.getElementById("arDel"); if (d) d.checked = false;
  }
  function fillForm(trigger, reply, del) {
    var t = document.getElementById("arTrigger"); if (t) t.value = trigger || "";
    var r = document.getElementById("arReply"); if (r) r.value = reply || "";
    var d = document.getElementById("arDel"); if (d) d.checked = !!del;
  }

  function bindForm() {
    var d = document.getElementById("arDel");
    var rep = document.getElementById("arReply");
    if (rep && rep.parentElement && !rep.parentElement.querySelector("[data-pb-ar34h]")) {
      var h = document.createElement("div");
      h.setAttribute("data-pb-ar34h", "1");
      h.style.cssText = "font-size:10.5px;color:var(--muted);margin-top:4px";
      h.textContent = T("تقدر تحط كلام، أو رابط صورة أو فيديو، أو الاثنين.", "Text, an image or video link, or both.");
      rep.parentElement.appendChild(h);
    }
    if (d && document.getElementById("arAddBtn") && document.getElementById("arAddBtn").disabled) d.disabled = true;

    // زر الإضافة: نسخة بدون مستمع الصفحة القديم، عشان نطبق فوراً
    var old = document.getElementById("arAddBtn");
    if (old && !old.__pbOpt) {
      var btn = old.cloneNode(true);
      btn.__pbOpt = 1;
      old.parentNode.replaceChild(btn, old);
      btn.addEventListener("click", function () {
        var trigger = String((document.getElementById("arTrigger") || {}).value || "").trim();
        var reply = String((document.getElementById("arReply") || {}).value || "").trim();
        var mode = (document.getElementById("arMode") || {}).value || "exact";
        var del = !!(document.getElementById("arDel") || {}).checked;
        if (!trigger || !reply) { toast(T("اكتب الكلمة والرد", "Write the trigger and the reply"), true); return; }
        if (!isPrem() && items().length >= 1) { toast(errMsg("limit"), true); return; }
        var tmp = { id: "tmp-" + Date.now(), trigger: trigger, reply: reply, mode: mode, del: del, __saving: 1 };
        setItems([tmp].concat(items()));
        repaint();
        clearForm();
        var payload = { trigger: trigger, reply: reply, exact: mode === "exact", mode: mode, del: del };
        // ندمج ردّ السيرفر مع اللي أرسلناه — نطابق بالكلمة والرد، والقيمة اللي أرسلناها تبقى
        function absorb(list) {
          var arr = Array.isArray(list) ? list.slice() : [];
          var idx = -1;
          for (var i = 0; i < arr.length; i++) {
            var it = arr[i] || {};
            if (String(it.trigger || "") === trigger && String(it.reply || "") === reply) { idx = i; break; }
          }
          if (idx >= 0) {
            var merged = Object.assign({}, arr[idx]);
            merged.del = del;
            if (merged.file === undefined) merged.file = "";
            arr[idx] = merged;
            try { recent[String(merged.id)] = { del: del, at: Date.now() }; } catch (e) {}
          } else {
            arr = [{ id: tmp.id, trigger: trigger, reply: reply, mode: mode, del: del }].concat(arr);
          }
          return arr.map(applyRecent);
        }
        Promise.resolve().then(function () { return origFeatJob.call(window, "ar_add", payload); }).then(function (r) {
          if (!r || !r.ok) {
            setItems(items().filter(function (x) { return String(x.id) !== String(tmp.id); }));
            repaint();
            fillForm(trigger, reply, del);
            toast(errMsg(r && r.error), true);
            return;
          }
          if (r.result && Array.isArray(r.result.items)) { setItems(absorb(r.result.items)); repaint(); return; }
          return Promise.resolve().then(function () { return origFeatJob.call(window, "ar_list"); }).then(function (rl) {
            if (rl && rl.ok && rl.result && Array.isArray(rl.result.items)) { setItems(absorb(rl.result.items)); repaint(); }
            else { setItems(items().map(function (x) { if (String(x.id) === String(tmp.id)) delete x.__saving; return x; })); repaint(); }
          });
        }).catch(function () {
          setItems(items().filter(function (x) { return String(x.id) !== String(tmp.id); }));
          repaint(); fillForm(trigger, reply, del);
          toast(errMsg("network"), true);
        });
      });
    }
  }

  // الحذف فوري كمان
  function bindDeletes() {
    document.querySelectorAll("[data-ar-del]").forEach(function (old) {
      if (old.__pbOpt) return;
      var btn = old.cloneNode(true);
      btn.__pbOpt = 1;
      old.parentNode.replaceChild(btn, old);
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-ar-del");
        if (!id) return;
        var snapshot = items().slice();
        setItems(items().filter(function (x) { return String(x.id) !== String(id); }));
        repaint();
        Promise.resolve().then(function () { return origFeatJob.call(window, "ar_remove", { id: id }); }).then(function (r) {
          if (!r || !r.ok) { setItems(snapshot); repaint(); toast(errMsg(r && r.error), true); }
        }).catch(function () { setItems(snapshot); repaint(); toast(errMsg("network"), true); });
      });
    });
  }

  // حقن file/del في أي طلب ar_add يصير من الصفحة
  var origFeatJob = window.featJob;
  if (typeof origFeatJob === "function") {
    window.featJob = function (kind, payload) {
      try {
        if (kind === "ar_add" && payload && typeof payload === "object") {
          // القيمة تنقرأ وقت الضغط، وقبل ما ينمسح النموذج — ما نقرأها من الصفحة بعد المسح
          if (typeof payload.del !== "boolean") {
            var d = document.getElementById("arDel");
            payload.del = d ? !!d.checked : false;
          } else {
            payload.del = !!payload.del;
          }
        }
      } catch (e) {}
      var pr = origFeatJob.call(this, kind, payload);
      try {
        if (pr && typeof pr.then === "function") {
          return pr.then(function (r) {
            try {
              if (kind === "ar_list" && r && r.ok && r.result && Array.isArray(r.result.items)) {
                r.result.items = r.result.items.map(applyRecent);
                S.ar = S.ar || {}; S.ar.items = r.result.items;
              }
            } catch (e) {}
            if (r && r.ok === false) { try { toast(errMsg(r.error), true); } catch (e) {} }
            return r;
          });
        }
      } catch (e) {}
      return pr;
    };
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try { return injectForm(out); } catch (e) { return out; }
    };
  }
  var origBind = window.bindFeat;
  if (typeof origBind === "function") {
    window.bindFeat = function () {
      var r = origBind.apply(this, arguments);
      try { setTimeout(function () { bindForm(); paintRows(); }, 60); } catch (e) {}
      return r;
    };
  }
})();

/* ---- patch35.js ---- */
/* PromoBot patch35 — السجلّات (logs)
   كرت في صفحة المميزات: تشغيل/إيقاف، قناة السجل، ومفاتيح تعديل الرسائل وحذفها والرتب والصوت.
   ---------------------------------------------------------------------------------------------
   مفتاح البوت الحقيقي: logs = { on, channel, msgEdit, msgDelete, roles, voice }
   الدمج قبل الحفظ حتى لا يمسح أي مفتاح ثاني داخل logs.
*/
(function () {
  if (window.__pbLogs35) return;
  window.__pbLogs35 = 1;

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
  function lg() {
    try { var c = ((S.feat || {}).settings || {}).logs; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون قناة", "No channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h13"/></svg>';

  function row(id, label, on) {
    return '<label style="display:flex;align-items:center;gap:7px;font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:10px;padding:9px 11px">' +
      '<input type="checkbox" id="' + id + '" ' + (on ? "checked" : "") + "> " + esc(label) + "</label>";
  }

  function sectionHTML() {
    var c = lg();
    return '' +
      '<section class="card pad" id="secLogs" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("سجلّات السيرفر", "Server logs") + "</b>" +
      '<span class="tag ' + (c.on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (c.on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("يسجّل اللي يصير في السيرفر في قناة واحدة ترتّبها.", "Records what happens in the server into one channel you choose.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="lgOn" ' + (c.on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة السجل", "Log channel") + "</label>" +
      '<select class="inp" id="lgCh">' + chOpts(c.channel) + "</select></div>" +
      "</div>" +

      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px">' +
      row("lgEdit", T("تعديل الرسائل", "Message edits"), c.msgEdit !== false) +
      row("lgDelete", T("حذف الرسائل", "Message deletes"), c.msgDelete !== false) +
      row("lgRoles", T("الرتب", "Roles"), !!c.roles) +
      row("lgVoice", T("الصوت", "Voice"), !!c.voice) +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="lgSave">' + T("حفظ السجلّات", "Save logs") + "</button>" +
      '<span id="lgState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("lgState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function bind() {
    var btn = document.getElementById("lgSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, lg());
      var patch = {
        logs: Object.assign({}, prev, {
          on: !!(document.getElementById("lgOn") || {}).checked,
          channel: (document.getElementById("lgCh") || {}).value || "",
          msgEdit: !!(document.getElementById("lgEdit") || {}).checked,
          msgDelete: !!(document.getElementById("lgDelete") || {}).checked,
          roles: !!(document.getElementById("lgRoles") || {}).checked,
          voice: !!(document.getElementById("lgVoice") || {}).checked
        })
      };
      // ينطبق في الصفحة فوراً — الزر ما يتوقف وما ننتظر السيرفر
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
      setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
      function revert(code) {
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, { logs: prev }); } catch (e) {}
        var m = { lgOn: !!prev.on, lgCh: prev.channel || "", lgEdit: prev.msgEdit !== false, lgDelete: prev.msgDelete !== false, lgRoles: !!prev.roles, lgVoice: !!prev.voice };
        Object.keys(m).forEach(function (id) {
          var el = document.getElementById(id);
          if (!el) return;
          if (el.type === "checkbox") el.checked = m[id]; else el.value = m[id];
        });
        setState((typeof window.pbErrMsg === "function") ? window.pbErrMsg(code) : T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again."), true);
      }
      api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
        if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
        if (r.data && r.data.id && typeof waitJob === "function") {
          return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
            if (job && job.status === "failed") setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
          }).catch(function () {});
        }
      }).catch(function () { revert("network"); });
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secLogs"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + sectionHTML() + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 60); }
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

/* ---- patch36.js ---- */
/* PromoBot patch36 — المستويات: تشغيل، قناة الترقية، ورتب المكافآت
   كرت في صفحة المميزات: مفتاح تشغيل + قناة إعلان الترقية + خريطة «مستوى ← رتبة».
   ---------------------------------------------------------------------------------------------
   مفاتيح البوت الحقيقية: levels = { on, channel } · levelRewards = { "<level>": "<roleId>" }
                          levelChannel = "<channelId>" (مفتاح قديم، نبقيه متزامن)
   الخريطة مملوكة لهذي الصفحة، فتنرسل كاملة بعد الدمج مع أي مفاتيح موجودة.
   levels ينرسل مدموج بعد: أي مفتاح ثاني داخل levels ما ينمسح.
*/
(function () {
  if (window.__pbLvl36) return;
  window.__pbLvl36 = 1;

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
  function rewards() {
    try {
      var c = ((S.feat || {}).settings || {}).levelRewards;
      return (c && typeof c === "object") ? c : {};
    } catch (e) { return {}; }
  }
  function levelChannel() { try { return String(((S.feat || {}).settings || {}).levelChannel || ""); } catch (e) { return ""; } }
  function levelsCfg() {
    try { var c = ((S.feat || {}).settings || {}).levels; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function lvlOn() { return !!levelsCfg().on; }
  function lvlChannel() {
    var lv = levelsCfg();
    if (lv.channel !== undefined && lv.channel !== null) return String(lv.channel || "");
    return levelChannel();
  }
  function roleList() {
    var list = [];
    try { list = (((S.prot || {}).roles) || []); } catch (e) { list = []; }
    if (!list.length) { try { list = (((S.meta || {}).roles) || []); } catch (e) { list = []; } }
    return list.filter(function (r) { return r && !r.managed; });
  }
  function roleName(id) {
    var r = roleList().find(function (x) { return String(x.id) === String(id); });
    return r ? (r.name || String(id)) : String(id || "");
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون إعلان", "No announcement") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    return out;
  }
  function roleOpts(sel) {
    var cur = String(sel || "");
    var out = '<option value="">' + T("اختر رتبة", "Pick a role") + "</option>";
    out += roleList().map(function (r) {
      return '<option value="' + esc(r.id) + '"' + (cur === String(r.id) ? " selected" : "") + ">" + esc(r.name) + "</option>";
    }).join("");
    if (cur && !roleList().some(function (r) { return String(r.id) === cur; })) out += '<option value="' + esc(cur) + '" selected>' + esc(cur) + "</option>";
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18V9m5 9V5m5 13v-7m5 7V8"/></svg>';

  function rowsHTML() {
    var map = rewards();
    var keys = Object.keys(map).filter(function (k) { return /^\d+$/.test(k); }).sort(function (a, b) { return Number(a) - Number(b); });
    if (!keys.length) {
      return '<div style="font-size:12px;color:var(--muted)">' + T("ما فيه رتب مكافآت بعد. أضف أول مستوى تحت.", "No level rewards yet. Add the first one below.") + "</div>";
    }
    return keys.map(function (k) {
      return '<div class="kv" style="display:flex;align-items:center;gap:8px">' +
        '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
        T("مستوى", "Level") + " <b style=\"color:var(--neon)\">" + esc(k) + "</b> → " + esc(roleName(map[k])) + "</span>" +
        '<button class="btn btn-ghost sm" type="button" data-lvl-del="' + esc(k) + '">' + T("حذف", "Delete") + "</button>" +
        "</div>";
    }).join("");
  }

  function sectionHTML() {
    return '' +
      '<section class="card pad" id="secLevels" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("المستويات والرتب", "Levels and roles") + "</b>" +
      '<span class="tag ' + (lvlOn() ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (lvlOn() ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("شغّله عشان الأعضاء يجمعون XP من الدردشة العادية مو بس من الأوامر، واختر قناة إعلان الترقية.", "Switch it on so members earn XP from ordinary chat, not only from commands, then pick the level-up channel.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="lvlOn" ' + (lvlOn() ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة إعلان الترقية", "Level-up channel") + "</label>" +
      '<select class="inp" id="lvlCh">' + chOpts(lvlChannel()) + "</select></div>" +
      "</div>" +

      '<div style="margin-top:12px"><div class="lbl">' + T("رتب المكافآت", "Reward roles") + "</div>" +
      '<div id="lvlRows" style="margin-top:8px;display:flex;flex-direction:column;gap:6px">' + rowsHTML() + "</div></div>" +

      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="width:130px"><label class="lbl">' + T("المستوى", "Level") + "</label>" +
      '<input class="inp" id="lvlNew" type="number" min="1" max="500" placeholder="5"></div>' +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("الرتبة", "Role") + "</label>" +
      '<select class="inp" id="lvlRole">' + roleOpts("") + "</select></div>" +
      '<button class="btn btn-ghost sm" type="button" id="lvlAdd">' + T("أضف", "Add") + "</button>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="lvlSave">' + T("حفظ المستويات", "Save levels") + "</button>" +
      '<span id="lvlState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("lvlState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }
  function repaintRows() {
    var box = document.getElementById("lvlRows");
    if (box) box.innerHTML = rowsHTML();
    bindRows();
  }
  // نسخة محلية من الخريطة، تنحفظ على السيرفر بزر الحفظ
  function draft() {
    try { S.__lvlDraft = S.__lvlDraft || Object.assign({}, rewards()); } catch (e) {}
    return S.__lvlDraft;
  }
  function bindRows() {
    document.querySelectorAll("[data-lvl-del]").forEach(function (b) {
      if (b.__pbBound) return;
      b.__pbBound = 1;
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-lvl-del");
        var d = draft(); delete d[k];
        repaintRows();
        setState(T("انحذف من القائمة — اضغط حفظ لتثبيته.", "Removed from the list — press Save to keep it."));
      });
    });
  }

  function bind() {
    try { S.__lvlDraft = Object.assign({}, rewards()); } catch (e) {}
    var add = document.getElementById("lvlAdd");
    if (add && !add.__pbBound) {
      add.__pbBound = 1;
      add.addEventListener("click", function () {
        var lv = Number((document.getElementById("lvlNew") || {}).value || 0);
        var rid = (document.getElementById("lvlRole") || {}).value || "";
        if (!lv || lv < 1) { toast(T("اكتب رقم المستوى", "Enter a level number"), true); return; }
        if (!rid) { toast(T("اختر الرتبة", "Pick a role"), true); return; }
        var d = draft(); d[String(lv)] = rid;
        repaintRows();
        setState(T("انضاف للقائمة — اضغط حفظ لتثبيته.", "Added to the list — press Save to keep it."));
      });
    }
    var btn = document.getElementById("lvlSave");
    if (btn && !btn.__pbBound) {
      btn.__pbBound = 1;
      btn.addEventListener("click", function () {
        var g = gid();
        if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
        var prev = Object.assign({}, rewards());
        var prevLevels = Object.assign({}, levelsCfg());
        var prevCh = (function () { try { return (S.feat && S.feat.settings && S.feat.settings.levelChannel) || ""; } catch (e) { return ""; } })();
        var map = Object.assign({}, draft());
        var ch = (document.getElementById("lvlCh") || {}).value || "";
        var on = !!(document.getElementById("lvlOn") || {}).checked;
        var patch = {
          levels: Object.assign({}, prevLevels, { on: on, channel: ch }),
          levelRewards: map,
          levelChannel: ch
        };
        // ينطبق فوراً — ما نوقف الزر ولا ننتظر السيرفر
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
        setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
        function revert(code) {
          try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, { levels: prevLevels, levelRewards: prev, levelChannel: prevCh }); } catch (e) {}
          try { S.__lvlDraft = Object.assign({}, prev); } catch (e) {}
          repaintRows();
          var chEl = document.getElementById("lvlCh"); if (chEl) chEl.value = prevCh;
          var onEl = document.getElementById("lvlOn"); if (onEl) onEl.checked = !!prevLevels.on;
          setState((typeof window.pbErrMsg === "function") ? window.pbErrMsg(code) : T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again."), true);
        }
        api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
          if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
          if (r.data && r.data.id && typeof waitJob === "function") {
            return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
              if (job && job.status === "failed") setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            }).catch(function () {});
          }
        }).catch(function () { revert("network"); });
      });
    }
    bindRows();
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secLevels"') < 0) {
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

/* ---- patch37.js ---- */
/* PromoBot patch37 — النسخ الاحتياطي (backup)
   كرت في صفحة المميزات: خذ نسخة، اعرض النسخ، واسترجع نسخة.
   ---------------------------------------------------------------------------------------------
   العقد: نفس مسار feat_save، والباتش يحمل الإجراء:
     { backup: { action: "take" } }        // نسخة جديدة
     { backup: { action: "list" } }        // قائمة النسخ
     { backup: { action: "restore", id } } // استرجاع نسخة محددة
   البوت يرجّع نتيجة الإجراء في نتيجة الـjob، والصفحة تعرض اللي رجع فعلاً — مو "تم" على العميان.
*/
(function () {
  if (window.__pbBk37) return;
  window.__pbBk37 = 1;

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
  function fmtDate(ms) {
    var v = Number(ms || 0);
    if (!v) return "—";
    try { return new Date(v).toLocaleString(EN() ? "en-GB" : "ar-EG"); } catch (e) { return "—"; }
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>';

  function sectionHTML() {
    return '' +
      '<section class="card pad" id="secBackup" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("النسخ الاحتياطي", "Backups") + "</b>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("نسخة من الرتب والقنوات والإعدادات، ترجّعها وقت تحتاج.", "A snapshot of roles, channels and settings that you can restore when needed.") + "</div>" +
      '<div class="tk-actions" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
      '<button class="btn btn-primary sm" type="button" id="bkTake">' + T("خذ نسخة الآن", "Take a snapshot") + "</button>" +
      '<button class="btn btn-ghost sm" type="button" id="bkList">' + T("اعرض النسخ", "List snapshots") + "</button>" +
      "</div>" +
      '<div id="bkOut" style="margin-top:10px;font-size:12px;color:var(--muted)"></div>' +
      "</section>";
  }

  function setOut(html, err) {
    var el = document.getElementById("bkOut");
    if (!el) return;
    el.innerHTML = html || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function listHTML(items) {
    if (!Array.isArray(items) || !items.length) {
      return '<div style="font-size:12px;color:var(--muted)">' + T("ما فيه نسخ محفوظة بعد.", "No snapshots yet.") + "</div>";
    }
    return items.slice(0, 10).map(function (it) {
      var id = String(it.id || it.key || it.name || "");
      return '<div class="kv" style="display:flex;align-items:center;gap:8px">' +
        '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
        esc(it.name || it.label || id) + " · " + esc(fmtDate(it.at || it.createdAt || it.ts)) + "</span>" +
        (id ? '<button class="btn btn-ghost sm" type="button" data-bk-restore="' + esc(id) + '">' + T("استرجاع", "Restore") + "</button>" : "") +
        "</div>";
    }).join("");
  }

  async function run(patch, label) {
    var g = gid();
    if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
    setOut(T("جارٍ التنفيذ…", "Working…"));
    try {
      var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
      if (!r.ok || (r.data && r.data.error)) {
        setOut(T("ما قدرنا نرسل الطلب — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not send the request — check your manage-server permission."), true);
        return;
      }
      var job = null;
      if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 25000); } catch (e) {} }
      if (!job) { setOut(T("البوت ما رد بالوقت المتوقع. جرّب مرة ثانية.", "The bot did not answer in time. Try again."), true); return; }
      if (job.status === "failed") {
        setOut(T("البوت رفض الطلب. جرّب بعد شوي.", "The bot refused the request. Try again shortly."), true);
        return;
      }
      var res = job.result || {};
      var items = res.snapshots || res.list || (Array.isArray(res.items) ? res.items : null);
      if (label === "list" || items) {
        setOut(listHTML(items || []));
        bindRestore();
        return;
      }
      if (res.id || res.name || res.at) {
        setOut('<div style="color:var(--neon)">' + T("تم إنشاء نسخة", "Snapshot created") + ": " + esc(res.name || res.id || "") + " · " + esc(fmtDate(res.at)) + "</div>");
        return;
      }
      setOut(T("نفّذ البوت الطلب. اضغط «اعرض النسخ» للتأكد.", "The bot ran the request. Press List snapshots to confirm."));
    } catch (e) {
      setOut(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
    }
  }

  function bindRestore() {
    document.querySelectorAll("[data-bk-restore]").forEach(function (b) {
      if (b.__pbBound) return;
      b.__pbBound = 1;
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-bk-restore");
        if (!id) return;
        run({ backup: { action: "restore", id: id } }, "restore");
      });
    });
  }

  function bind() {
    var t = document.getElementById("bkTake");
    if (t && !t.__pbBound) {
      t.__pbBound = 1;
      t.addEventListener("click", function () { run({ backup: { action: "take" } }, "take"); });
    }
    var l = document.getElementById("bkList");
    if (l && !l.__pbBound) {
      l.__pbBound = 1;
      l.addEventListener("click", function () { run({ backup: { action: "list" } }, "list"); });
    }
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secBackup"') < 0) {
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

/* ---- patch38.js ---- */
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

/* ---- patch40a.js ---- */
/* PromoBot patch40 — قاعدة معرفة المساعد (knowledge file)
   كرت في صفحة المميزات: نص يعتمد عليه المساعد في ردوده، مع مفتاح تشغيل وحد 8000 حرف.
   ---------------------------------------------------------------------------------------------
   العقد: aiAssistant.knowledge = { text, updatedAt, enabled } داخل مفتاح aiAssistant الذي يملكه البوت.
   الحد 8000 حرف. البوت يرفض الزيادة ويرجّع العدد — فنعرض العدد ولا نقصّ النص من عندنا أبداً.
   الدمج قبل الحفظ يحافظ على on/guildId/allowManagers/dailyBudget، ونشيل العدّادات المحسوبة
   (used/day) لأنها تُحسب عند القراءة ولا ترجع في الحفظ.
   ملفات PDF و DOCX غير مدعومة — مكتوب على الصفحة بصراحة. المدعوم: نص ملصوق أو ملف .txt/.md.
*/
(function () {
  if (window.__pbKnow40) return;
  window.__pbKnow40 = 1;
  var CAP = 8000;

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
  function ai() {
    try { var c = ((S.feat || {}).settings || {}).aiAssistant; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function know() {
    var k = ai().knowledge;
    return (k && typeof k === "object") ? k : { text: "", enabled: false, updatedAt: 0 };
  }
  function fmtDate(ms) {
    var v = Number(ms || 0);
    if (!v) return "—";
    try { return new Date(v).toLocaleString(EN() ? "en-GB" : "ar-EG"); } catch (e) { return "—"; }
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';

  function sectionHTML() {
    var k = know();
    var text = String(k.text || "");
    return '' +
      '<section class="card pad" id="secKnow" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("قاعدة معرفة المساعد", "Assistant knowledge") + "</b>" +
      '<span class="tag ' + (k.enabled ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (k.enabled ? T("مستخدمة", "In use") : T("موقوفة", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("اكتب هنا المعلومات اللي تبي المساعد يجاوب منها بس — الأسعار، الأوقات، القوانين، أي شي يخص سيرفرك.",
        "Put the facts the assistant should answer from — prices, hours, rules, anything about your server.") + "</div>" +

      '<div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="knOn" ' + (k.enabled ? "checked" : "") + "> " + T("استخدم القاعدة في الردود", "Use this knowledge") + "</label>" +
      '<label class="btn btn-ghost sm" style="cursor:pointer;width:auto">' + T("ارفع ملف .txt أو .md", "Load a .txt or .md file") +
      '<input type="file" id="knFile" accept=".txt,.md,text/plain,text/markdown" style="display:none"></label>' +
      '<span style="font-size:10.5px;color:var(--muted)">' + T("ملفات PDF و DOCX غير مدعومة حالياً.", "PDF and DOCX are not supported yet.") + "</span>" +
      "</div>" +

      '<div style="margin-top:10px"><textarea class="inp" id="knText" rows="8" maxlength="' + CAP + '" placeholder="' + esc(T("مثال: البريميوم ٣٠ يوم بـ ١٧٩٩ دايموند. الدعم يفتح ٤ العصر.", "Example: Premium is 1799 diamonds for 30 days.")) + '" style="resize:vertical;line-height:1.9">' + esc(text) + "</textarea>" +
      '<div style="display:flex;justify-content:space-between;gap:8px;margin-top:5px;font-size:10.5px;color:var(--muted)">' +
      '<span id="knCount">' + text.length + " / " + CAP + "</span>" +
      '<span>' + T("آخر تحديث", "Updated") + ": " + esc(fmtDate(k.updatedAt)) + "</span>" +
      "</div></div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="knSave">' + T("حفظ القاعدة", "Save knowledge") + "</button>" +
      '<span id="knState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("knState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }
  function paintCount() {
    var t = document.getElementById("knText");
    var c = document.getElementById("knCount");
    if (t && c) c.textContent = String(t.value.length) + " / " + CAP;
  }

  function bind() {
    var ta = document.getElementById("knText");
    if (ta && !ta.__pbBound) { ta.__pbBound = 1; ta.addEventListener("input", paintCount); }
    var fi = document.getElementById("knFile");
    if (fi && !fi.__pbBound) {
      fi.__pbBound = 1;
      fi.addEventListener("change", function () {
        var f = fi.files && fi.files[0];
        if (!f) return;
        if (!/\.(txt|md)$/i.test(f.name || "")) { toast(T("المدعوم .txt أو .md فقط", "Only .txt or .md"), true); return; }
        var fr = new FileReader();
        fr.onload = function () {
          var v = String(fr.result || "");
          if (v.length > CAP) {
            setState(T("الملف أطول من الحد (" + v.length + " حرف). اختصر النص قبل الحفظ.", "The file is over the limit (" + v.length + " chars). Shorten it before saving."), true);
            v = v.slice(0, CAP);
          }
          var t = document.getElementById("knText");
          if (t) { t.value = v; paintCount(); }
          setState(T("انقرأ الملف — راجع النص ثم احفظ.", "File loaded — review the text, then save."));
        };
        fr.readAsText(f);
      });
    }
    var btn = document.getElementById("knSave");
    if (btn && !btn.__pbBound) {
      btn.__pbBound = 1;
      btn.addEventListener("click", function () {
        var g = gid();
        if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
        var text = String((document.getElementById("knText") || {}).value || "");
        if (text.length > CAP) {
          setState(T("النص " + text.length + " حرف، والحد " + CAP + ". اختصره بنفسك — ما نقصّه عنك.", "Text is " + text.length + " chars, limit is " + CAP + ". Please shorten it yourself — we never cut your text."), true);
          return;
        }
        var prev = know();
        var base = Object.assign({}, ai());
        delete base.used; delete base.day; // عدّادات محسوبة عند القراءة
        var patch = {
          aiAssistant: Object.assign({}, base, {
            knowledge: { text: text, enabled: !!(document.getElementById("knOn") || {}).checked, updatedAt: Date.now() }
          })
        };
        // ينطبق فوراً — الزر ما يتوقف
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (err) {}
        setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
        function revert(code) {
          try {
            var keep = Object.assign({}, ai(), { knowledge: prev });
            S.feat = S.feat || {};
            S.feat.settings = Object.assign({}, S.feat.settings || {}, { aiAssistant: keep });
          } catch (err) {}
          var e = String(code || "");
          if (/limit|length|cap|too_long|chars/i.test(e)) setState(T("رفض البوت الحفظ — النص أطول من الحد المسموح.", "The bot refused the save — the text is over the limit."), true);
          else setState((typeof window.pbErrMsg === "function") ? window.pbErrMsg(code) : T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again."), true);
        }
        api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
          if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
          if (!(r.data && r.data.id && typeof waitJob === "function")) return;
          return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
            if (job && job.status === "failed") setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            else if (job && job.status === "done") setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
          }).catch(function () {});
        }).catch(function () { revert("network"); });
      });
    }
  }
  try { window.__pbKnow40 = { sectionHTML: sectionHTML, bind: bind }; } catch (e) {}
})();

/* ---- patch40b.js ---- */
/* PromoBot patch40b — يوصّل كرت قاعدة المعرفة بصفحة المميزات (بقية الكود في patch40a). */
(function () {
  if (window.__pbKnow40Wired) return;
  window.__pbKnow40Wired = 1;
  function api() { try { return window.__pbKnow40 || null; } catch (e) { return null; } }
  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        var A = api();
        if (A && typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secKnow"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + A.sectionHTML() + out.slice(i); setTimeout(function () { try { A.bind(); } catch (e) {} }, 70); }
        }
      } catch (e) {}
      return out;
    };
  }
  var origBind = window.bindFeat;
  if (typeof origBind === "function") {
    window.bindFeat = function () {
      var r = origBind.apply(this, arguments);
      try { var A = api(); if (A) A.bind(); } catch (e) {}
      return r;
    };
  }
})();

/* ---- patch41.js ---- */
/* PromoBot patch41 — الرتب الذاتية (self-roles)
   كرت في صفحة المميزات: اختيار الرتب، قناة النشر، العنوان، نشر القائمة، وإلغاء النشر.
   ---------------------------------------------------------------------------------------------
   العقد (نفس شكل action-key):
     { selfRoles: { action: "publish", channel: "<id>", roles: ["<roleId>", …], title: "اختر رتبك" } }
     { selfRoles: { action: "clear" } }   // يحذف rr_<guildId>
   البوت يكتب rr_<guildId> وينشر قائمة الاختيار ويرجّع read-back + message id.
   ملاحظة: النشر يشتغل بعد نشر البوت القادم؛ قبلها الزر يرجّع رفض والصفحة تقولها بصراحة.
*/
(function () {
  if (window.__pbSelf41) return;
  window.__pbSelf41 = 1;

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
  function rr() {
    try {
      var c = ((S.feat || {}).settings || {}).selfRoles;
      return (c && typeof c === "object") ? c : {};
    } catch (e) { return {}; }
  }
  function roleList() {
    var list = [];
    try { list = (((S.prot || {}).roles) || []); } catch (e) { list = []; }
    if (!list.length) { try { list = (((S.meta || {}).roles) || []); } catch (e) { list = []; } }
    return list.filter(function (r) { return r && !r.managed && String(r.name || "") !== "@everyone"; });
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("اختر قناة", "Pick a channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M17 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path d="M3 21v-1a6 6 0 0 1 12 0v1"/><path d="M17 21v-1a5 5 0 0 0-2-4"/></svg>';

  function rolesHTML() {
    var cur = Array.isArray(rr().roles) ? rr().roles.map(String) : [];
    var list = roleList();
    if (!list.length) {
      return '<div style="font-size:12px;color:var(--muted)">' + T("ما قدرت أقرأ رتب السيرفر. جرّب تحدّث الصفحة.", "Could not read the server roles. Try refreshing.") + "</div>";
    }
    return list.slice(0, 40).map(function (r) {
      var id = String(r.id);
      return '<label style="display:flex;align-items:center;gap:7px;font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:10px;padding:8px 10px">' +
        '<input type="checkbox" data-sr-role="' + esc(id) + '" ' + (cur.indexOf(id) >= 0 ? "checked" : "") + "> " + esc(r.name || id) + "</label>";
    }).join("");
  }

  function sectionHTML() {
    var c = rr();
    return '' +
      '<section class="card pad" id="secSelf" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("الرتب الذاتية", "Self-roles") + "</b>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("انشر قائمة يختار منها الأعضاء رتبهم بأنفسهم.", "Publish a menu where members pick their own roles.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة النشر", "Publish channel") + "</label>" +
      '<select class="inp" id="srCh">' + chOpts(c.channel) + "</select></div>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("عنوان القائمة", "Menu title") + "</label>" +
      '<input class="inp" id="srTitle" maxlength="80" value="' + esc(c.title || T("اختر رتبك", "Pick your roles")) + '"></div>' +
      "</div>" +

      '<div style="margin-top:12px"><div class="lbl">' + T("الرتب المتاحة", "Available roles") + "</div>" +
      '<div id="srRoles" style="margin-top:8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px">' + rolesHTML() + "</div></div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="srPublish">' + T("نشر القائمة", "Publish menu") + "</button>" +
      '<button class="btn btn-ghost" type="button" id="srClear">' + T("إلغاء النشر", "Remove menu") + "</button>" +
      '<span id="srState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("srState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  async function send(patch, btn) {
    var g = gid();
    if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
    if (btn && btn.__pbBusy) { setState(T("الطلب السابق لسا شغال…", "The previous request is still running…")); return; }
    if (btn) btn.__pbBusy = 1;
    setState(T("جارٍ التنفيذ…", "Working…"));
    try {
      var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
      if (!r.ok || (r.data && r.data.error)) {
        setState(T("ما قدرنا نرسل الطلب — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not send — check your manage-server permission."), true);
      } else {
        var job = null;
        if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 25000); } catch (e) {} }
        if (!job) setState(T("البوت ما رد بالوقت المتوقع. جرّب مرة ثانية.", "The bot did not answer in time. Try again."), true);
        else if (job.status === "failed") setState(T("البوت ما نفّذ الطلب بعد — هذي الميزة تحتاج آخر تحديث للبوت.", "The bot has not run this yet — it needs the bot's next update."), true);
        else {
          var res = job.result || {};
          var n = Array.isArray(res.roles) ? res.roles.length : 0;
          if (res.messageId) setState(T("انشرت القائمة (" + n + " رتبة).", "Menu published (" + n + " roles)."));
          else if (patch.selfRoles && patch.selfRoles.action === "clear") setState(T("انحذفت القائمة.", "Menu removed."));
          else setState(T("نفّذ البوت الطلب.", "The bot ran the request."));
        }
      }
    } catch (e) {
      setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
    }
    if (btn) btn.__pbBusy = 0;
  }

  function bind() {
    var pub = document.getElementById("srPublish");
    if (pub && !pub.__pbBound) {
      pub.__pbBound = 1;
      pub.addEventListener("click", function () {
        var ch = (document.getElementById("srCh") || {}).value || "";
        var roles = [];
        document.querySelectorAll("[data-sr-role]").forEach(function (i) { if (i.checked) roles.push(i.getAttribute("data-sr-role")); });
        if (!ch) { toast(T("اختر قناة النشر", "Pick a publish channel"), true); return; }
        if (!roles.length) { toast(T("اختر رتبة وحدة على الأقل", "Pick at least one role"), true); return; }
        var title = String((document.getElementById("srTitle") || {}).value || "").trim() || T("اختر رتبك", "Pick your roles");
        send({ selfRoles: { action: "publish", channel: ch, roles: roles, title: title } }, pub);
      });
    }
    var clr = document.getElementById("srClear");
    if (clr && !clr.__pbBound) {
      clr.__pbBound = 1;
      clr.addEventListener("click", function () { send({ selfRoles: { action: "clear" } }, clr); });
    }
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secSelf"') < 0) {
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

/* ---- patch42.js ---- */
/* PromoBot patch42 — كروت الميزات الجديدة: أعياد الميلاد، البلاغات، شكر البوستات، لوحة الصوت
   ---------------------------------------------------------------------------------------------
   المفاتيح (عقد البوت): birthdays {on, channel, message} · reports {on, channel}
                          boosts {on, channel, message}   · voicePanel {on, channel, title}
   الدمج قبل الحفظ: نقرأ الكائن الحالي ونضيف عليه، ما نستبدله.
   الحفظ متفائل: ينطبق في الصفحة فوراً، يروح بالخلفية، ويرجع بالعربي لو فشل.
   بعد النجاح نتأكد إن البوت فعلاً خزّن المفتاح — لو ما خزّنه نقولها بصراحة.
*/
(function () {
  if (window.__pbNew42) return;
  window.__pbNew42 = 1;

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
  function settings() { try { return ((S.feat || {}).settings) || {}; } catch (e) { return {}; } }
  function cur(key) {
    var c = settings()[key];
    return (c && typeof c === "object") ? c : {};
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var curId = String(sel || "");
    var out = '<option value="">' + T("بدون قناة", "No channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (curId === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (curId && !list.some(function (c) { return String(c.id) === curId; })) out += '<option value="' + curId + '" selected># ' + esc(curId) + "</option>";
    return out;
  }
  function errMsg(code) {
    if (typeof window.pbErrMsg === "function") return window.pbErrMsg(code);
    return T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again.");
  }

  var ICON = {
    cake: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16M5 20v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M9 12V9M15 12V9M12 12V8"/></svg>',
    flag: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4h9l-1 3h6l-2 5 2 5h-6l-1 3H5"/></svg>',
    gem: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 6 3-6M12 9v12"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'
  };

  var FEATS = [
    {
      key: "birthdays", id: "secBd", icon: ICON.cake,
      ar: { t: "أعياد الميلاد", d: "البوت يبارك للعضو في يوم ميلاده ويكتبها في قناة تختارها.", m: "رسالة التهنئة", ph: "كل عام وأنت بخير يا {user} 🎉" },
      en: { t: "Birthdays", d: "The bot greets members on their birthday and posts it in the channel you pick.", m: "Greeting message", ph: "Happy birthday {user} 🎉" },
      msg: true
    },
    {
      key: "reports", id: "secRp", icon: ICON.flag,
      ar: { t: "البلاغات", d: "الأعضاء يبلّغون عن رسالة أو عضو بأمر /report، والبلاغ يوصل لقناة تختارها.", m: "", ph: "" },
      en: { t: "Reports", d: "Members report a message or a member with /report, and it lands in the channel you pick.", m: "", ph: "" },
      msg: false
    },
    {
      key: "boosts", id: "secBs", icon: ICON.gem,
      ar: { t: "شكر البوستات", d: "البوت يشكر من يرفع السيرفر ويكتب الشكر في قناة تختارها.", m: "رسالة الشكر", ph: "شكراً {user} على البوست 🚀" },
      en: { t: "Boost thanks", d: "The bot thanks whoever boosts the server and posts it in the channel you pick.", m: "Thank-you message", ph: "Thanks {user} for the boost 🚀" },
      msg: true
    },
    {
      key: "voicePanel", id: "secVp", icon: ICON.mic,
      ar: { t: "لوحة الصوت", d: "البوت ينشر لوحة يدخل منها العضو للقناة الصوتية بضغطة.", m: "عنوان اللوحة", ph: "ادخل الصوت" },
      en: { t: "Voice panel", d: "The bot posts a panel members tap to join the voice channel.", m: "Panel title", ph: "Join voice" },
      msg: false, title: true
    }
  ];

  function cardHTML(f) {
    var c = cur(f.key);
    var L = EN() ? f.en : f.ar;
    var on = !!c.on;
    var extra = "";
    if (f.msg) {
      extra += '<div style="flex:1;min-width:220px"><label class="lbl">' + esc(L.m) + "</label>" +
        '<input class="inp" id="' + f.key + 'Msg" type="text" value="' + esc(c.message || "") + '" placeholder="' + esc(L.ph) + '"></div>';
    }
    if (f.title) {
      extra += '<div style="flex:1;min-width:200px"><label class="lbl">' + esc(L.m) + "</label>" +
        '<input class="inp" id="' + f.key + 'Title" type="text" value="' + esc(c.title || "") + '" placeholder="' + esc(L.ph) + '"></div>';
    }
    return '' +
      '<section class="card pad" id="' + f.id + '" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + f.icon + "</span>" +
      '<b style="font-size:14px">' + esc(L.t) + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' + esc(L.d) + "</div>" +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="' + f.key + 'On" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:1;min-width:170px"><label class="lbl">' + T("القناة", "Channel") + "</label>" +
      '<select class="inp" id="' + f.key + 'Ch">' + chOpts(c.channel) + "</select></div>" +
      extra +
      "</div>" +
      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" style="width:auto;flex:0 0 auto" id="' + f.key + 'Save">' + T("حفظ", "Save") + "</button>" +
      '<span id="' + f.key + 'State" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(key, msg, err) {
    var el = document.getElementById(key + "State");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function repaintCard(key) {
    var box = document.getElementById(key === "birthdays" ? "secBd" : key === "reports" ? "secRp" : key === "boosts" ? "secBs" : "secVp");
    var f = FEATS.filter(function (x) { return x.key === key; })[0];
    if (!box || !f) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML(f);
    box.parentNode.replaceChild(tmp.firstChild, box);
    bindCard(f);
  }

  function bindCard(f) {
    var btn = document.getElementById(f.key + "Save");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, cur(f.key));
      var obj = Object.assign({}, prev, {
        on: !!(document.getElementById(f.key + "On") || {}).checked,
        channel: (document.getElementById(f.key + "Ch") || {}).value || ""
      });
      if (f.msg) obj.message = String((document.getElementById(f.key + "Msg") || {}).value || "");
      if (f.title) obj.title = String((document.getElementById(f.key + "Title") || {}).value || "");
      var patch = {};
      patch[f.key] = obj;

      // ينطبق فوراً — الزر ما يتوقف
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), patch); } catch (e) {}
      setState(f.key, T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));

      function revert(code) {
        var back = {};
        back[f.key] = prev;
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), back); } catch (e) {}
        repaintCard(f.key);
        setState(f.key, errMsg(code), true);
      }

      api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
        if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
        if (!(r.data && r.data.id && typeof waitJob === "function")) return;
        return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
          if (job && job.status === "failed") {
            setState(f.key, T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            return;
          }
          // تأكيد إن البوت خزّن المفتاح فعلاً
          return api("/api/feat/settings?guild=" + encodeURIComponent(g)).then(function (s) {
            var got = s && s.data && s.data.settings && s.data.settings[f.key];
            if (s && s.ok && s.data && s.data.settings && !got) {
              setState(f.key, T("البوت ما خزّن هذا الإعداد — الميزة تحتاج آخر تحديث للبوت.", "The bot did not store this setting — the feature needs the bot's latest update."), true);
              return;
            }
            if (got && typeof got === "object") {
              var fixed = {};
              fixed[f.key] = Object.assign({}, got);
              try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), fixed); } catch (e) {}
            }
            setState(f.key, T("تم التطبيق على السيرفر.", "Applied on the server."));
          }).catch(function () {});
        }).catch(function () {});
      }).catch(function () { revert("network"); });
    });
  }

  function bind() {
    FEATS.forEach(function (f) { try { bindCard(f); } catch (e) {} });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secBd"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) {
            var add = FEATS.map(cardHTML).join("");
            out = out.slice(0, i) + add + out.slice(i);
            setTimeout(function () { try { bind(); } catch (e) {} }, 70);
          }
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

/* ---- patch43.js ---- */
/* PromoBot patch43 — قنوات الإحصاء (statsChannels)
   ---------------------------------------------------------------------------------------------
   المفتاح (عقد البوت): statsChannels = { on, members, online, boosts }
   كل حقل = معرّف قناة، والبوت يغيّر اسم القناة بالعدد الحالي.
   الدمج قبل الحفظ: نقرأ الكائن الحالي ونضيف عليه، ما نستبدله.
   الحفظ متفائل: ينطبق فوراً، يروح بالخلفية، ويرجع بالعربي لو فشل، وبعدها نتأكد إن البوت خزّنه.
*/
(function () {
  if (window.__pbStats43) return;
  window.__pbStats43 = 1;

  var KEY = "statsChannels";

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
  function settings() { try { return ((S.feat || {}).settings) || {}; } catch (e) { return {}; } }
  function cur() {
    var c = settings()[KEY];
    return (c && typeof c === "object") ? c : {};
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 2, 5, 15].includes(Number(c.type)); });
    var curId = String(sel || "");
    var out = '<option value="">' + T("بدون قناة", "No channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (curId === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (curId && !list.some(function (c) { return String(c.id) === curId; })) out += '<option value="' + curId + '" selected># ' + esc(curId) + "</option>";
    return out;
  }
  function errMsg(code) {
    if (typeof window.pbErrMsg === "function") return window.pbErrMsg(code);
    return T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again.");
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>';

  var FIELDS = [
    { id: "members", ar: "قناة الأعضاء", en: "Members channel" },
    { id: "online", ar: "قناة المتصلين", en: "Online channel" },
    { id: "boosts", ar: "قناة البوستات", en: "Boosts channel" }
  ];

  function cardHTML() {
    var c = cur();
    return '' +
      '<section class="card pad" id="secStats" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("قنوات الإحصاء", "Stats channels") + "</b>" +
      '<span class="tag ' + (c.on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (c.on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("اختر قناة لكل رقم، والبوت يغيّر اسمها بالعدد الحالي على طول.", "Pick a channel for each number and the bot keeps its name on the live count.") +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="scOn" ' + (c.on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      FIELDS.map(function (f) {
        return '<div style="flex:1;min-width:160px"><label class="lbl">' + T(f.ar, f.en) + "</label>" +
          '<select class="inp" id="sc_' + f.id + '">' + chOpts(c[f.id]) + "</select></div>";
      }).join("") +
      "</div>" +
      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" style="width:auto;flex:0 0 auto" id="scSave">' + T("حفظ", "Save") + "</button>" +
      '<span id="scState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("scState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function repaint() {
    var box = document.getElementById("secStats");
    if (!box) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML();
    box.parentNode.replaceChild(tmp.firstChild, box);
    bind();
  }

  function bind() {
    var btn = document.getElementById("scSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, cur());
      var obj = Object.assign({}, prev, { on: !!(document.getElementById("scOn") || {}).checked });
      FIELDS.forEach(function (f) {
        var el = document.getElementById("sc_" + f.id);
        if (el) obj[f.id] = el.value || "";
      });
      var patch = {};
      patch[KEY] = obj;

      // ينطبق فوراً — الزر ما يتوقف
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), patch); } catch (e) {}
      setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));

      function revert(code) {
        var back = {};
        back[KEY] = prev;
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), back); } catch (e) {}
        repaint();
        setState(errMsg(code), true);
      }

      api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
        if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
        if (!(r.data && r.data.id && typeof waitJob === "function")) return;
        return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
          if (job && job.status === "failed") {
            setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            return;
          }
          return api("/api/feat/settings?guild=" + encodeURIComponent(g)).then(function (s) {
            var got = s && s.ok && s.data && s.data.settings && s.data.settings[KEY];
            if (s && s.ok && s.data && s.data.settings && !got) {
              setState(T("البوت ما خزّن هذا الإعداد — الميزة تحتاج آخر تحديث للبوت.", "The bot did not store this setting — the feature needs the bot's latest update."), true);
              return;
            }
            if (got && typeof got === "object") {
              var fixed = {};
              fixed[KEY] = Object.assign({}, got);
              try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), fixed); } catch (e) {}
            }
            setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
          }).catch(function () {});
        }).catch(function () {});
      }).catch(function () { revert("network"); });
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secStats"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + cardHTML() + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 70); }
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

/* ---- patch44.js ---- */
/* PromoBot patch44 — بوابة الدخول (joinGate)
   ---------------------------------------------------------------------------------------------
   المفتاح (عقد البوت): joinGate = { on, minAgeDays, timeoutMinutes, log }
   الحساب الأحدث من minAgeDays ينعطى تايم أوت timeoutMinutes، والبوتات ما تنمس.
   سقف ديسكورد للتايم أوت = 10,080 دقيقة (7 أيام) — نقصّ عليه ونقول للمستخدم.
   الدمج قبل الحفظ، حفظ متفائل، ورسالة عربية واضحة عند الفشل.
*/
(function () {
  if (window.__pbJoin44) return;
  window.__pbJoin44 = 1;

  var KEY = "joinGate";
  var MAX_TIMEOUT = 10080; // 7 أيام — سقف ديسكورد
  var MAX_AGE = 3650;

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
  function settings() { try { return ((S.feat || {}).settings) || {}; } catch (e) { return {}; } }
  function cur() {
    var c = settings()[KEY];
    return (c && typeof c === "object") ? c : {};
  }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var curId = String(sel || "");
    var out = '<option value="">' + T("بدون سجل", "No log") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (curId === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (curId && !list.some(function (c) { return String(c.id) === curId; })) out += '<option value="' + curId + '" selected># ' + esc(curId) + "</option>";
    return out;
  }
  function errMsg(code) {
    if (typeof window.pbErrMsg === "function") return window.pbErrMsg(code);
    return T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again.");
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';

  function cardHTML() {
    var c = cur();
    var on = !!c.on;
    var age = num(c.minAgeDays, 7);
    var tmo = num(c.timeoutMinutes, 1440);
    return '' +
      '<section class="card pad" id="secJoin" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("بوابة الدخول", "Join gate") + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("أي حساب عمره أقل من عدد الأيام ينعطى تايم أوت فوراً. البوتات ما تنمس.", "Any account younger than the minimum age gets an instant timeout. Bots are exempt.") +
      "</div>" +
      '<div style="font-size:11px;color:var(--muted);margin-top:4px;line-height:1.8">' +
      T("سقف ديسكورد للتايم أوت 10,080 دقيقة (7 أيام) — أي رقم أعلى نقيصّه على 7 أيام.", "Discord caps a timeout at 10,080 minutes (7 days) — anything higher is trimmed to 7 days.") +
      "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="jgOn" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="width:150px"><label class="lbl">' + T("أقل عمر للحساب (أيام)", "Min account age (days)") + "</label>" +
      '<input class="inp" id="jgAge" type="number" min="0" max="' + MAX_AGE + '" step="1" value="' + age + '"></div>' +
      '<div style="width:170px"><label class="lbl">' + T("مدة التايم أوت (دقائق)", "Timeout (minutes)") + "</label>" +
      '<input class="inp" id="jgTmo" type="number" min="1" max="' + MAX_TIMEOUT + '" step="1" value="' + tmo + '"></div>' +
      '<div style="flex:1;min-width:160px"><label class="lbl">' + T("قناة السجل", "Log channel") + "</label>" +
      '<select class="inp" id="jgLog">' + chOpts(c.log) + "</select></div>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" style="width:auto;flex:0 0 auto" id="jgSave">' + T("حفظ", "Save") + "</button>" +
      '<span id="jgState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("jgState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function repaint() {
    var box = document.getElementById("secJoin");
    if (!box) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML();
    box.parentNode.replaceChild(tmp.firstChild, box);
    bind();
  }

  function bind() {
    var btn = document.getElementById("jgSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, cur());
      var ageEl = document.getElementById("jgAge");
      var tmoEl = document.getElementById("jgTmo");
      var age = num(ageEl && ageEl.value, 0);
      var tmo = num(tmoEl && tmoEl.value, 0);
      var trimmed = false;
      if (age < 0) age = 0;
      if (age > MAX_AGE) { age = MAX_AGE; trimmed = true; }
      if (tmo < 1) tmo = 1;
      if (tmo > MAX_TIMEOUT) { tmo = MAX_TIMEOUT; trimmed = true; }
      if (ageEl) ageEl.value = String(age);
      if (tmoEl) tmoEl.value = String(tmo);
      var obj = Object.assign({}, prev, {
        on: !!(document.getElementById("jgOn") || {}).checked,
        minAgeDays: age,
        timeoutMinutes: tmo,
        log: (document.getElementById("jgLog") || {}).value || ""
      });
      var patch = {};
      patch[KEY] = obj;

      // ينطبق فوراً — الزر ما يتوقف
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), patch); } catch (e) {}
      setState(trimmed
        ? T("انحفظ — قصّينا التايم أوت على 10,080 دقيقة (7 أيام)، وهو سقف ديسكورد.", "Saved — the timeout was trimmed to 10,080 minutes (7 days), Discord's cap.")
        : T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));

      function revert(code) {
        var back = {};
        back[KEY] = prev;
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), back); } catch (e) {}
        repaint();
        setState(errMsg(code), true);
      }

      api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
        if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
        if (!(r.data && r.data.id && typeof waitJob === "function")) return;
        return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
          if (job && job.status === "failed") {
            setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            return;
          }
          return api("/api/feat/settings?guild=" + encodeURIComponent(g)).then(function (s) {
            var got = s && s.ok && s.data && s.data.settings && s.data.settings[KEY];
            if (s && s.ok && s.data && s.data.settings && !got) {
              setState(T("البوت ما خزّن هذا الإعداد — الميزة تحتاج آخر تحديث للبوت.", "The bot did not store this setting — the feature needs the bot's latest update."), true);
              return;
            }
            if (got && typeof got === "object") {
              var fixed = {};
              fixed[KEY] = Object.assign({}, got);
              try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), fixed); } catch (e) {}
            }
            setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
          }).catch(function () {});
        }).catch(function () {});
      }).catch(function () { revert("network"); });
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secJoin"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + cardHTML() + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 70); }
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

/* ---- patch45.js ---- */
/* PromoBot patch45 — الشارات (achievements)
   ---------------------------------------------------------------------------------------------
   المفتاح (عقد البوت): achievements = { on, channel }
   البوت يعطي كل عضو الشارة مرة وحدة، ويعلنها في القناة المختارة.
   الدمج قبل الحفظ، حفظ متفائل، ورسالة عربية واضحة عند الفشل.
*/
(function () {
  if (window.__pbAch45) return;
  window.__pbAch45 = 1;

  var KEY = "achievements";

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
  function settings() { try { return ((S.feat || {}).settings) || {}; } catch (e) { return {}; } }
  function cur() {
    var c = settings()[KEY];
    return (c && typeof c === "object") ? c : {};
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var curId = String(sel || "");
    var out = '<option value="">' + T("بدون إعلان", "No announcement") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (curId === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (curId && !list.some(function (c) { return String(c.id) === curId; })) out += '<option value="' + curId + '" selected># ' + esc(curId) + "</option>";
    return out;
  }
  function errMsg(code) {
    if (typeof window.pbErrMsg === "function") return window.pbErrMsg(code);
    return T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again.");
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14.5L7 22l5-3 5 3-1.5-7.5"/></svg>';

  var BADGES = [
    { ar: "أول رسالة", en: "First message" },
    { ar: "مستوى 5", en: "Level 5" },
    { ar: "مستوى 10", en: "Level 10" },
    { ar: "مستوى 25", en: "Level 25" },
    { ar: "مستوى 50", en: "Level 50" },
    { ar: "بوست للسيرفر", en: "Server boost" }
  ];

  function chips() {
    return BADGES.map(function (b) {
      return '<span style="font-size:10.5px;font-weight:700;color:var(--neon);border:1px solid rgba(0,255,94,.35);border-radius:20px;padding:2px 9px;white-space:nowrap">' + esc(EN() ? b.en : b.ar) + "</span>";
    }).join("");
  }

  function cardHTML() {
    var c = cur();
    var on = !!c.on;
    return '' +
      '<section class="card pad" id="secAch" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("الشارات", "Achievements") + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("كل شارة تنعطى للعضو مرة وحدة، والبوت يعلنها في القناة اللي تختارها.", "Each badge is granted to a member once, and the bot announces it in the channel you pick.") +
      "</div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' + chips() + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="achOn" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:1;min-width:170px"><label class="lbl">' + T("قناة الإعلان", "Announcement channel") + "</label>" +
      '<select class="inp" id="achCh">' + chOpts(c.channel) + "</select></div>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" style="width:auto;flex:0 0 auto" id="achSave">' + T("حفظ", "Save") + "</button>" +
      '<span id="achState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("achState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function repaint() {
    var box = document.getElementById("secAch");
    if (!box) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML();
    box.parentNode.replaceChild(tmp.firstChild, box);
    bind();
  }

  function bind() {
    var btn = document.getElementById("achSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, cur());
      var obj = Object.assign({}, prev, {
        on: !!(document.getElementById("achOn") || {}).checked,
        channel: (document.getElementById("achCh") || {}).value || ""
      });
      var patch = {};
      patch[KEY] = obj;

      // ينطبق فوراً — الزر ما يتوقف
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), patch); } catch (e) {}
      setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));

      function revert(code) {
        var back = {};
        back[KEY] = prev;
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), back); } catch (e) {}
        repaint();
        setState(errMsg(code), true);
      }

      api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
        if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
        if (!(r.data && r.data.id && typeof waitJob === "function")) return;
        return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
          if (job && job.status === "failed") {
            setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            return;
          }
          return api("/api/feat/settings?guild=" + encodeURIComponent(g)).then(function (s) {
            var got = s && s.ok && s.data && s.data.settings && s.data.settings[KEY];
            if (s && s.ok && s.data && s.data.settings && !got) {
              setState(T("البوت ما خزّن هذا الإعداد — الميزة تحتاج آخر تحديث للبوت.", "The bot did not store this setting — the feature needs the bot's latest update."), true);
              return;
            }
            if (got && typeof got === "object") {
              var fixed = {};
              fixed[KEY] = Object.assign({}, got);
              try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), fixed); } catch (e) {}
            }
            setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
          }).catch(function () {});
        }).catch(function () {});
      }).catch(function () { revert("network"); });
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secAch"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + cardHTML() + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 70); }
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

/* ---- patch46.js ---- */
/* PromoBot patch46 — إعادة رسم كروت المميزات بعد وصول الإعدادات
   ---------------------------------------------------------------------------------------------
   المشكلة: الصفحة ترسم #/feat قبل ما توصل الإعدادات من المرآة، فالكروت تطلع بقيم افتراضية
   (وشارة «متوقف» حتى لو الميزة مفعّلة)، وما فيه إعادة رسم لما توصل. النتيجة: أول رسم بعد
   تحديث الصفحة يوريك حالة قديمة.
   الحل: ننتظر وصول S.feat.settings (حتى 5 ثواني)، وأول ما توصل نعيد رسم الصفحة مرة وحدة —
   بشرط إن المستخدم ما بدأ يكتب في حقل، عشان ما نمسح شغله.
*/
(function () {
  if (window.__pbReady46) return;
  window.__pbReady46 = 1;

  function settingsReady() {
    try {
      var s = S && S.feat && S.feat.settings;
      return !!(s && typeof s === "object" && Object.keys(s).length);
    } catch (e) { return false; }
  }
  function typing() {
    try {
      var v = document.getElementById("view");
      var a = document.activeElement;
      if (!v || !a) return false;
      if (!v.contains(a)) return false;
      return /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) || a.isContentEditable;
    } catch (e) { return false; }
  }
  function rerender() {
    try {
      var v = document.getElementById("view");
      if (!v || typeof window.viewFeat !== "function") return false;
      v.innerHTML = viewFeat();
      if (typeof window.bindFeat === "function") bindFeat();
      return true;
    } catch (e) { return false; }
  }

  var orig = window.viewFeat;
  if (typeof orig !== "function") return;

  window.viewFeat = function () {
    var out = orig.apply(this, arguments);
    try {
      if (!settingsReady()) {
        var tries = 0;
        var iv = setInterval(function () {
          tries++;
          if (settingsReady()) {
            clearInterval(iv);
            if (!typing()) rerender();
            return;
          }
          if (tries >= 50) clearInterval(iv); // 5 ثواني وبس
        }, 100);
      }
    } catch (e) {}
    return out;
  };
})();

/* ---- patch47.js ---- */
/* PromoBot patch47 — تنبيه «العرض المباشر قديم من …»
   ---------------------------------------------------------------------------------------------
   المشكلة: الموقع يقرأ الإعدادات من مرآة (feat_settings) يكتبها البوت بعد ما ياخذ الأمر.
   لو تأخّر البوت، الصفحة تعرض نسخة قديمة وتخلي الحفظ يبيّن كأنه ضاع — والمستخدم ما عنده
   طريقة يعرف إن اللي يشوفه أقدم من اللي حفظه.
   الحل: نراقب آخر حفظ أرسلناه، ونقارنه باللي رجع من المرآة. لو ما وصل نقول له بالعربي
   من أي وقت والعرض قديم، ونعطيه زر تحديث. أول ما يوصل، التنبيه يختفي لحاله.
   ملاحظة: هذا كله من نفس الصفحة — ما نغيّر أي مفتاح إعداد ولا نكتب شي للسيرفر.
*/
(function () {
  if (window.__pbStale47) return;
  window.__pbStale47 = 1;

  var LS = "pbStale47.v1";
  var MAX_AGE = 6 * 60 * 60 * 1000; // بعد 6 ساعات ما عاد يفيد التنبيه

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
  function settings() { try { return ((S.feat || {}).settings) || {}; } catch (e) { return {}; } }

  function num(n) {
    var s = String(n);
    if (EN()) return s;
    return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }
  function fmtTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString(EN() ? "en-US" : "ar-OM", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      var d = new Date(ts);
      return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2);
    }
  }
  function ageText(ms) {
    var m = Math.floor(ms / 60000);
    if (m < 1) return T("قبل لحظات", "moments ago");
    if (m < 60) {
      if (EN()) return m + (m === 1 ? " min ago" : " min ago");
      if (m === 1) return "قبل دقيقة";
      if (m === 2) return "قبل دقيقتين";
      return "قبل " + num(m) + (m <= 10 ? " دقايق" : " دقيقة");
    }
    var h = Math.floor(m / 60);
    if (h < 24) {
      if (EN()) return h + " h ago";
      if (h === 1) return "قبل ساعة";
      if (h === 2) return "قبل ساعتين";
      return "قبل " + num(h) + (h <= 10 ? " ساعات" : " ساعة");
    }
    var d = Math.floor(h / 24);
    if (EN()) return d + " d ago";
    if (d === 1) return "قبل يوم";
    if (d === 2) return "قبل يومين";
    return "قبل " + num(d) + (d <= 10 ? " أيام" : " يوم");
  }

  function load() {
    try { var v = localStorage.getItem(LS); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }
  function put(rec) {
    try { if (rec) localStorage.setItem(LS, JSON.stringify(rec)); else localStorage.removeItem(LS); } catch (e) {}
  }

  // مقارنة شكلية: كل مفتاح في الباتش لازم يكون موجود ومطابق في اللي رجع من المرآة
  function norm(v) {
    if (v === null || typeof v !== "object") return JSON.stringify(v);
    if (Array.isArray(v)) return "[" + v.map(norm).join(",") + "]";
    var k = Object.keys(v).sort();
    return "{" + k.map(function (x) { return JSON.stringify(x) + ":" + norm(v[x]); }).join(",") + "}";
  }
  function reflected(patch, st) {
    if (!patch || typeof patch !== "object") return true;
    if (!st || typeof st !== "object") return false;
    for (var k in patch) {
      if (!Object.prototype.hasOwnProperty.call(patch, k)) continue;
      if (!(k in st)) return false;
      if (norm(st[k]) !== norm(patch[k])) return false;
    }
    return true;
  }

  function staleRecord() {
    var rec = load();
    if (!rec || !rec.at || !rec.patch) return null;
    if (String(rec.gid || "") !== gid()) return null;
    if (Date.now() - Number(rec.at) > MAX_AGE) { put(null); return null; }
    var st = settings();
    if (!st || !Object.keys(st).length) return null;
    if (reflected(rec.patch, st)) { put(null); return null; }
    return rec;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>';

  function bannerHTML(rec) {
    var when = fmtTime(rec.at);
    var age = ageText(Date.now() - Number(rec.at));
    return '' +
      '<section class="card pad" id="secStale" style="margin-bottom:12px;border-color:rgba(0,255,94,.38)">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon);display:flex">' + ICON + "</span>" +
      '<b style="font-size:13.5px;color:var(--neon)">' +
      T("العرض المباشر قديم من " + when, "Live view is behind since " + when) +
      "</b>" +
      '<button class="btn btn-ghost sm" type="button" id="staleRefresh" style="width:auto;margin-inline-start:auto">' +
      T("تحديث الآن", "Refresh now") +
      "</button>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("آخر حفظ لك " + age + " لسه ما وصل للمرآة، فاللي تشوفه هنا ممكن يكون أقدم من اللي حفظته. البوت يطبّقه خلال لحظات عادةً.",
        "Your last save (" + age + ") has not reached the mirror yet, so what you see here may be older than what you saved. The bot usually applies it within moments.") +
      "</div>" +
      '<div id="staleNote" style="font-size:11.5px;color:var(--muted);margin-top:4px"></div>' +
      "</section>";
  }

  function refresh() {
    var g = gid();
    if (!g || typeof window.api !== "function") return;
    var b = document.getElementById("staleRefresh");
    if (b) { b.disabled = true; b.textContent = T("جاري التحديث…", "Refreshing…"); }
    var note = document.getElementById("staleNote");
    api("/api/feat/settings?guild=" + encodeURIComponent(g)).then(function (r) {
      var st = r && r.ok && r.data && r.data.settings;
      if (st && typeof st === "object") { try { S.feat = { settings: st }; } catch (e) {} }
      var rec = load();
      if (rec && st && reflected(rec.patch, st)) { put(null); }
      var v = document.getElementById("view");
      if (v && typeof window.viewFeat === "function") {
        v.innerHTML = window.viewFeat();
        if (typeof window.bindFeat === "function") window.bindFeat();
        var again = document.getElementById("staleNote");
        if (again && load()) again.textContent = T("المرآة ما زالت قديمة — البوت يمكن ما طبّق الأمر بعد.", "The mirror is still behind — the bot may not have applied it yet.");
        return;
      }
      if (note) note.textContent = T("المرآة ما زالت قديمة — البوت يمكن ما طبّق الأمر بعد.", "The mirror is still behind — the bot may not have applied it yet.");
    }).catch(function () {
      if (note) note.textContent = T("ما قدرنا نحدّث — جرّب بعد شوي.", "Could not refresh — try again shortly.");
    }).then(function () {
      var bb = document.getElementById("staleRefresh");
      if (bb) { bb.disabled = false; bb.textContent = T("تحديث الآن", "Refresh now"); }
    });
  }

  function bind() {
    var b = document.getElementById("staleRefresh");
    if (!b || b.__pbBound) return;
    b.__pbBound = 1;
    b.addEventListener("click", refresh);
  }

  function banner() {
    var rec = staleRecord();
    return rec ? bannerHTML(rec) : "";
  }

  // نراقب الحفظ وقراءة الإعدادات من نفس دالة api اللي يستخدمها الموقع
  var origApi = window.api;
  if (typeof origApi === "function" && !origApi.__pb47) {
    var wrapped = function (path, opts) {
      var p = String(path || "");
      var pr = origApi.apply(this, arguments);
      try {
        if (p.indexOf("/api/feat/save") === 0 && opts && String(opts.method || "").toUpperCase() === "POST") {
          var body = {};
          try { body = JSON.parse(opts.body || "{}"); } catch (e) {}
          Promise.resolve(pr).then(function (r) {
            if (r && r.ok && r.data && !r.data.error && body && body.patch && body.guild) {
              put({ gid: String(body.guild), at: Date.now(), patch: body.patch, jobId: (r.data.id || null) });
            }
          }).catch(function () {});
        }
        if (p.indexOf("/api/feat/settings") === 0) {
          Promise.resolve(pr).then(function (r) {
            var st = r && r.data && r.data.settings;
            var rec = load();
            if (rec && st && reflected(rec.patch, st)) put(null);
          }).catch(function () {});
        }
        if (p.indexOf("/api/job/") === 0 || p.indexOf("/api/admin/jobs") === 0) {
          Promise.resolve(pr).then(function (r) {
            var rec = load();
            if (!rec || !rec.jobId) return;
            var d = (r && r.data) || {};
            var row = d.job || (Array.isArray(d.jobs) ? d.jobs.filter(function (x) { return x && String(x.id) === String(rec.jobId); })[0] : null);
            if (row && String(row.status) === "failed") put(null); // الأمر فشل — patch45/44 يوضّحون السبب
          }).catch(function () {});
        }
      } catch (e) {}
      return pr;
    };
    wrapped.__pb47 = 1;
    window.api = wrapped;
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secStale"') < 0) {
          var html = banner();
          if (html) {
            var i = out.indexOf('<section class="card');
            if (i > 0) { out = out.slice(0, i) + html + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 60); }
          }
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

/* ---- patch48.js ---- */
/* PromoBot patch48 — صفحة تعديل البروفايل (البايو + اللون + الخلفية)
   ---------------------------------------------------------------------------------------------
   نفس اللي كان يسويه أمر profile-edit في البوت، لكن من الموقع:
   • بايو 40 حرف كحد أقصى (يُقصّ، والفراغ وحده يعني فاضي مو خطأ).
   • لون من عشرة ألوان جاهزة أو لون مخصص #RRGGBB، مع رفض الألوان الغامقة.
   • خلفية: نقصّها في المتصفح إلى 1000×370 بالضبط ونحوّلها JPEG بجودة 0.88 قبل الرفع،
     فاللي ينحفظ صغير ومطابق للي كان ينتجه الأمر.
   • إزالة/تصفير لكل حقل، والحفظ متفائل: ينطبق فوراً ويرجع لو فشل برسالة عربية واضحة.
   • بريميوم فقط، ويقول له ليش بدل ما يخفي النموذج.
   البيانات تنحفظ في الوركر (/api/profile/me…) والبوت يسحبها.
*/
(function () {
  if (window.__pbProf48) return;
  window.__pbProf48 = 1;

  var PRESETS = ["#FFD700", "#FF4757", "#FF9F43", "#2ECC71", "#3498DB", "#9B59B6", "#FF6B9D", "#00D2D3", "#A3E635", "#FFFFFF"];
  var MAX_BIO = 40, MAX_UPLOAD = 8 * 1024 * 1024, W = 1000, H = 370;

  // لغة الموقع: نفس المفتاح اللي يحفظه الموقع (promobot_lang)، وبعده LANG ثم وسم <html>
  function siteLang() {
    try { if (typeof LANG !== "undefined" && LANG) return String(LANG) === "en" ? "en" : "ar"; } catch (e) {}
    try { var m = location.pathname.match(/^\/(en|ar)(\/|$)/); if (m) return m[1]; } catch (e) {}
    try { var v = localStorage.getItem("promobot_lang"); if (v === "en" || v === "ar") return v; } catch (e) {}
    try { var h = document.documentElement.getAttribute("lang"); if (h) return String(h); } catch (e) {}
    return "ar";
  }
  function EN() { return siteLang() === "en"; }
  function T(a, b) { return EN() ? b : a; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function $id(x) { return document.getElementById(x); }
  function num(n) { return EN() ? String(n) : String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function me() { try { return (S && S.me) || null; } catch (e) { return null; } }
  function isPrem() { var m = me(); return !!(m && m.premium && m.premium.active); }
  function logged() { try { return typeof token === "function" ? !!token() : false; } catch (e) { return false; } }

  var P = { loaded: false, color: "#FFD700", bio: "", hasBg: false, updatedAt: 0, preview: "", busy: false, colorSet: false, bioSet: false, bgSet: false };

  function normHex(v) {
    var s = String(v || "").trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3}$/.test(s)) s = s.split("").map(function (c) { return c + c; }).join("");
    if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
    return "#" + s.toUpperCase();
  }
  function tooDark(hex) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return ((0.299 * r + 0.587 * g + 0.114 * b) / 255) < 0.22;
  }
  function errText(code) {
    if (code === "too_dark") return T("هذا اللون غامق جداً ولن يظهر بوضوح، اختر لوناً أفتح.", "That colour is too dark to read clearly — pick a lighter one.");
    if (code === "bad_color") return T("اللون غير صحيح — استخدم صيغة #RRGGBB.", "That colour is not valid — use #RRGGBB.");
    if (code === "bio_long") return T("البايو أطول من " + num(MAX_BIO) + " حرف.", "The bio is longer than " + MAX_BIO + " characters.");
    if (code === "too_large") return T("الخلفية كبيرة — الحد ٨ ميغا.", "The background is too large — the limit is 8 MB.");
    if (code === "bad_image") return T("الملف مو صورة JPEG صالحة.", "That file is not a valid JPEG image.");
    if (code === "premium_only") return T("تعديل البروفايل لمشتركي بريميوم.", "Custom profiles are for premium members.");
    if (code === "network") return T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again.");
    if (typeof window.pbErrMsg === "function") { try { return window.pbErrMsg(code); } catch (e) {} }
    return T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again.");
  }

  var ICON = {
    user: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
    text: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h13"/></svg>',
    palette: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 0-4H13a2 2 0 0 1 0-4h4a4 4 0 0 0 4-4c0-3.3-4-6-9-6z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/></svg>',
    image: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 16l-5-5-6 6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    reset: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/></svg>'
  };

  function swatches() {
    return PRESETS.map(function (h) {
      var on = String(P.color || "").toUpperCase() === h;
      return '<button type="button" class="pb-sw" data-hex="' + h + '" title="' + h + '" style="width:34px;height:34px;border-radius:10px;cursor:pointer;background:' + h +
        ';border:2px solid ' + (on ? "var(--neon)" : "rgba(255,255,255,.14)") + ';box-shadow:' + (on ? "0 0 0 3px rgba(0,255,94,.18)" : "none") + '"></button>';
    }).join("");
  }

  function setChip(on) {
    if (!on) return "";
    return '<span class="tag bot" style="font-size:10px;padding:1px 7px">' + T("محدد من الموقع", "Set here") + "</span>";
  }

  function gateHTML() {
    return '<section class="card pad" style="text-align:center;padding:26px 18px">' +
      '<div style="color:#ffd35c;margin-bottom:10px;display:flex;justify-content:center">' + ICON.lock + "</div>" +
      '<b style="font-size:15px">' + T("البروفايل المخصص لمشتركي بريميوم", "Custom profile is for premium members") + "</b>" +
      '<div style="font-size:12.5px;color:var(--muted);margin-top:8px;line-height:1.9">' +
      T("البايو واللون والخلفية تتغيّر لحسابك كله، وتظهر على كرت بروفايلك في البوت. اشترك في بريميوم وترجع هنا.",
        "Your bio, colour and background follow your account and show on your bot profile card. Subscribe to premium and come back.") +
      "</div>" +
      '<a class="btn btn-primary" href="#/premium" style="margin-top:14px;width:auto;display:inline-block">' + T("الأسعار والبريميوم", "Premium plans") + "</a>" +
      "</section>";
  }

  function viewHTML() {
    if (!logged()) {
      return '<div class="head"><div><h2>' + T("بروفايلي", "My profile") + '</h2><p>' + T("عدّل بايو حسابك ولونه وخلفيته.", "Edit your bio, colour and background.") + "</p></div></div>" +
        '<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">' + T("سجّل الدخول أولاً.", "Sign in first.") + "</p>" +
        '<a class="btn btn-primary" href="#/login">' + T("تسجيل الدخول", "Sign in") + "</a></div>";
    }
    var head = '<div class="head"><div><h2>' + T("بروفايلي", "My profile") + '</h2><p>' +
      T("البايو واللون والخلفية تظهر على كرت بروفايلك في البوت.", "Your bio, colour and background show on your bot profile card.") + "</p></div></div>";
    if (!isPrem()) return head + gateHTML();
    if (!P.loaded) return head + '<div class="list"><div class="skel" style="height:220px"></div></div>';

    var bioLen = (P.bio || "").length;
    return head +
      // البايو
      '<section class="card pad" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px"><span style="color:var(--neon);display:flex">' + ICON.text + "</span>" +
      '<b style="font-size:14px">' + T("البايو", "Bio") + "</b>" +
      '<span style="margin-inline-start:auto;display:flex;align-items:center;gap:6px">' + setChip(P.bioSet) +
      '<span id="pbBioCount" style="font-size:11.5px;color:var(--muted)">' + num(bioLen) + " / " + num(MAX_BIO) + "</span></span></div>" +
      '<input class="inp" id="pbBio" maxlength="' + MAX_BIO + '" value="' + esc(P.bio) + '" placeholder="' + T("سطر تعرّف فيه عن نفسك", "One line about you") + '" style="margin-top:10px">' +
      '<div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">' +
      '<button class="btn btn-primary" type="button" id="pbBioSave" style="width:auto">' + T("حفظ البايو", "Save bio") + "</button>" +
      '<button class="btn btn-ghost sm" type="button" id="pbBioClear" style="width:auto">' + T("مسح البايو", "Clear bio") + "</button>" +
      '<span id="pbBioState" style="font-size:11.5px;color:var(--muted)"></span></div>' +
      "</section>" +
      // اللون
      '<section class="card pad" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px"><span style="color:var(--neon);display:flex">' + ICON.palette + "</span>" +
      '<b style="font-size:14px">' + T("اللون", "Colour") + "</b>" +
      '<span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted);display:flex;align-items:center;gap:6px">' +
      setChip(P.colorSet) + T("الحالي", "Current") + '<span id="pbColorChip" style="width:16px;height:16px;border-radius:5px;display:inline-block;border:1px solid rgba(255,255,255,.2);background:' + esc(P.color) + '"></span></span></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px" id="pbSw">' + swatches() + "</div>" +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:150px"><label class="lbl">' + T("لون مخصص", "Custom colour") + '</label><input class="inp" id="pbHex" placeholder="#2ECC71" value="" style="direction:ltr;text-align:start"></div>' +
      '<button class="btn btn-ghost" type="button" id="pbHexApply" style="width:auto">' + T("تطبيق", "Apply") + "</button>" +
      "</div>" +
      '<div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">' +
      '<button class="btn btn-ghost sm" type="button" id="pbColorReset" style="width:auto">' + T("رجّع الذهبي الافتراضي", "Back to default gold") + "</button>" +
      '<span id="pbColorState" style="font-size:11.5px;color:var(--muted)"></span></div>' +
      "</section>" +
      // الخلفية
      '<section class="card pad" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px"><span style="color:var(--neon);display:flex">' + ICON.image + "</span>" +
      '<b style="font-size:14px">' + T("الخلفية", "Background") + "</b>" +
      '<span style="margin-inline-start:auto;display:flex;align-items:center;gap:6px">' + setChip(P.bgSet) +
      '<span id="pbBgTag" class="tag ' + (P.hasBg ? "bot" : "muted") + '">' +
      (P.hasBg ? T("محفوظة", "Saved") : T("بدون", "None")) + "</span></span></div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("المقاس ١٠٠٠×٣٧٠ بالضبط، ونقصّ الصورة من الوسط تلقائياً. الحد ٨ ميغا قبل القص.",
        "Exactly 1000×370, cropped from the centre automatically. 8 MB limit before cropping.") + "</div>" +
      '<div id="pbBgPrev" style="margin-top:10px"></div>' +
      '<div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">' +
      '<button class="btn btn-primary" type="button" id="pbBgPick" style="width:auto">' + T("اختر صورة", "Choose image") + "</button>" +
      '<button class="btn btn-ghost sm" type="button" id="pbBgRemove" style="width:auto">' + T("احذف الخلفية", "Remove background") + "</button>" +
      '<input type="file" id="pbBgFile" accept="image/*" style="display:none">' +
      '<span id="pbBgState" style="font-size:11.5px;color:var(--muted)"></span></div>' +
      "</section>" +
      // تصفير
      '<section class="card pad" style="border-color:rgba(255,155,155,.28)">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
      '<span style="color:#ff9b9b;display:flex">' + ICON.reset + "</span>" +
      '<b style="font-size:13.5px">' + T("تصفير البروفايل", "Reset profile") + "</b>" +
      '<button class="btn btn-ghost sm" type="button" id="pbReset" style="width:auto;margin-inline-start:auto">' + T("امسح كل شي", "Clear everything") + "</button></div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px">' +
      T("يرجّع البايو واللون والخلفية للوضع الافتراضي.", "Puts bio, colour and background back to default.") + "</div>" +
      '<div id="pbResetState" style="font-size:11.5px;color:var(--muted);margin-top:6px"></div>' +
      "</section>";
  }

  function state(id, msg, bad) {
    var el = $id(id);
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = bad ? "#ff9b9b" : "var(--muted)";
  }

  var GENERIC = ["حفظ هذا القسم", "Save this section"];
  function stripGeneric(root) {
    try {
      var btns = root.querySelectorAll("button");
      for (var i = 0; i < btns.length; i++) {
        var t = String(btns[i].textContent || "").trim();
        if (GENERIC.indexOf(t) >= 0) btns[i].remove();
      }
    } catch (e) {}
  }
  function watchGeneric() {
    var v = $id("view");
    if (!v || v.__pbWatch48) return;
    v.__pbWatch48 = 1;
    try {
      var mo = new MutationObserver(function () { stripGeneric(v); });
      mo.observe(v, { childList: true, subtree: true });
    } catch (e) {}
  }

  function paint() {
    var v = $id("view");
    if (!v) return;
    v.innerHTML = viewHTML();
    bind();
    stripGeneric(v);
    watchGeneric();
  }

  function loadProfile(force) {
    if (P.loaded && !force) { paint(); return; }
    api("/api/profile/me").then(function (r) {
      var d = (r && r.data) || {};
      if (r && r.ok && d.profile) {
        P.color = normHex(d.profile.color) || "#FFD700";
        P.bio = String(d.profile.bio || "");
        P.hasBg = !!d.profile.hasBg;
        P.updatedAt = Number(d.profile.updatedAt || 0);
        P.colorSet = !!d.profile.colorSet;
        P.bioSet = !!d.profile.bioSet;
        P.bgSet = !!d.profile.bgSet;
        P.loaded = true;
      } else if (r && d.error === "no_session") {
        P.loaded = true;
      }
      paint();
    }).catch(function () { P.loaded = true; paint(); });
  }

  function save(body, opts) {
    opts = opts || {};
    return api("/api/profile/me/save", { method: "POST", body: JSON.stringify(body) }).then(function (r) {
      var d = (r && r.data) || {};
      if (!r || !r.ok || d.error) return { ok: false, code: d.error || "network" };
      if (d.profile) {
        P.color = normHex(d.profile.color) || P.color;
        P.bio = String(d.profile.bio || "");
        P.hasBg = !!d.profile.hasBg;
        P.updatedAt = Number(d.profile.updatedAt || 0);
        P.colorSet = !!d.profile.colorSet;
        P.bioSet = !!d.profile.bioSet;
        P.bgSet = !!d.profile.bgSet;
      }
      return { ok: true };
    }).catch(function () { return { ok: false, code: "network" }; });
  }

  function bind() {
    var bio = $id("pbBio");
    if (bio && !bio.__pbBound) {
      bio.__pbBound = 1;
      bio.addEventListener("input", function () {
        var c = $id("pbBioCount");
        if (c) c.textContent = num(bio.value.length) + " / " + num(MAX_BIO);
      });
    }
    var bs = $id("pbBioSave");
    if (bs && !bs.__pbBound) {
      bs.__pbBound = 1;
      bs.addEventListener("click", function () {
        var v = ($id("pbBio") || {}).value || "";
        var next = v.trim();
        if (next.length > MAX_BIO) { state("pbBioState", errText("bio_long"), true); return; }
        var prev = P.bio;
        P.bio = next;
        state("pbBioState", T("انحفظ — البوت ياخذه خلال لحظة.", "Saved — the bot picks it up in a moment."));
        save({ bio: next }).then(function (r) {
          if (!r.ok) { P.bio = prev; var b = $id("pbBio"); if (b) b.value = prev; state("pbBioState", errText(r.code), true); }
        });
      });
    }
    var bc = $id("pbBioClear");
    if (bc && !bc.__pbBound) {
      bc.__pbBound = 1;
      bc.addEventListener("click", function () {
        var prev = P.bio;
        P.bio = "";
        var b = $id("pbBio"); if (b) b.value = "";
        var c = $id("pbBioCount"); if (c) c.textContent = "0 / " + num(MAX_BIO);
        state("pbBioState", T("انمسح.", "Cleared."));
        save({ remove: "bio" }).then(function (r) {
          if (!r.ok) { P.bio = prev; var b2 = $id("pbBio"); if (b2) b2.value = prev; state("pbBioState", errText(r.code), true); }
        });
      });
    }
    var sw = $id("pbSw");
    if (sw && !sw.__pbBound) {
      sw.__pbBound = 1;
      sw.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest("[data-hex]") : null;
        if (!b) return;
        applyColor(b.getAttribute("data-hex"));
      });
    }
    var ha = $id("pbHexApply");
    if (ha && !ha.__pbBound) {
      ha.__pbBound = 1;
      ha.addEventListener("click", function () {
        var raw = ($id("pbHex") || {}).value || "";
        var hex = normHex(raw);
        if (!hex) { state("pbColorState", errText("bad_color"), true); return; }
        if (tooDark(hex)) { state("pbColorState", errText("too_dark"), true); return; }
        applyColor(hex);
      });
    }
    var cr = $id("pbColorReset");
    if (cr && !cr.__pbBound) {
      cr.__pbBound = 1;
      cr.addEventListener("click", function () { applyColor("#FFD700", true); });
    }
    var pick = $id("pbBgPick");
    if (pick && !pick.__pbBound) {
      pick.__pbBound = 1;
      pick.addEventListener("click", function () { var f = $id("pbBgFile"); if (f) f.click(); });
    }
    var file = $id("pbBgFile");
    if (file && !file.__pbBound) {
      file.__pbBound = 1;
      file.addEventListener("change", function () { if (file.files && file.files[0]) uploadBg(file.files[0]); });
    }
    var br = $id("pbBgRemove");
    if (br && !br.__pbBound) {
      br.__pbBound = 1;
      br.addEventListener("click", function () {
        var prev = P.hasBg, prevPrev = P.preview;
        P.hasBg = false; P.preview = "";
        paint();
        state("pbBgState", T("انحذفت — البوت يمسح نسخته.", "Removed — the bot deletes its copy."));
        save({ remove: "background" }).then(function (r) {
          if (!r.ok) { P.hasBg = prev; P.preview = prevPrev; paint(); state("pbBgState", errText(r.code), true); }
        });
      });
    }
    var rs = $id("pbReset");
    if (rs && !rs.__pbBound) {
      rs.__pbBound = 1;
      rs.addEventListener("click", function () {
        var prev = { color: P.color, bio: P.bio, hasBg: P.hasBg, preview: P.preview };
        P.color = "#FFD700"; P.bio = ""; P.hasBg = false; P.preview = "";
        paint();
        state("pbResetState", T("انصفّر — البوت ياخذه خلال لحظة.", "Reset — the bot picks it up in a moment."));
        save({ reset: true }).then(function (r) {
          if (!r.ok) { P.color = prev.color; P.bio = prev.bio; P.hasBg = prev.hasBg; P.preview = prev.preview; paint(); state("pbResetState", errText(r.code), true); }
        });
      });
    }
    // معاينة الخلفية لو عندنا صورة من نفس الجلسة
    var prevBox = $id("pbBgPrev");
    if (prevBox) {
      if (P.preview) {
        prevBox.innerHTML = '<img src="' + P.preview + '" alt="" style="width:100%;border-radius:12px;border:1px solid var(--line);display:block">';
      } else if (P.hasBg) {
        prevBox.innerHTML = '<div id="pbBgLoad" style="font-size:11.5px;color:var(--muted)">' + T("نجيب الخلفية…", "Loading the background…") + "</div>";
        loadBgImage(prevBox);
      } else {
        prevBox.innerHTML = "";
      }
    }
  }

  function applyColor(hex, isReset) {
    var prev = P.color;
    P.color = hex;
    var chip = $id("pbColorChip");
    if (chip) chip.style.background = hex;
    var sw = $id("pbSw");
    if (sw) sw.innerHTML = swatches();
    state("pbColorState", T("انحفظ اللون.", "Colour saved."));
    save(isReset ? { remove: "color" } : { color: hex }).then(function (r) {
      if (!r.ok) {
        P.color = prev;
        var c2 = $id("pbColorChip"); if (c2) c2.style.background = prev;
        var s2 = $id("pbSw"); if (s2) s2.innerHTML = swatches();
        state("pbColorState", errText(r.code), true);
      }
    });
  }

  function loadBgImage(box) {
    try {
      fetch(API + "/api/profile/me/bg", { headers: { authorization: "Bearer " + token() } })
        .then(function (res) {
          if (!res.ok) throw new Error("no_bg");
          return res.blob();
        })
        .then(function (blob) {
          var u = URL.createObjectURL(blob);
          if (box && box.isConnected) {
            box.innerHTML = '<img src="' + u + '" alt="" style="width:100%;border-radius:12px;border:1px solid var(--line);display:block">';
          }
        })
        .catch(function () {
          if (box && box.isConnected) box.innerHTML = '<div style="font-size:11.5px;color:var(--muted)">' + T("ما قدرنا نجيب الخلفية الآن.", "Could not load the background right now.") + "</div>";
        });
    } catch (e) {}
  }

  function uploadBg(f) {
    if (!f.type || f.type.indexOf("image/") !== 0) { state("pbBgState", errText("bad_image"), true); return; }
    if (f.size > MAX_UPLOAD) { state("pbBgState", errText("too_large"), true); return; }
    state("pbBgState", T("نجهّز الصورة…", "Preparing the image…"));
    var url = URL.createObjectURL(f);
    var img = new Image();
    img.onload = function () {
      try {
        var c = document.createElement("canvas");
        c.width = W; c.height = H;
        var ctx = c.getContext("2d");
        var s = Math.max(W / img.width, H / img.height);
        var dw = img.width * s, dh = img.height * s;
        ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
        c.toBlob(function (blob) {
          URL.revokeObjectURL(url);
          if (!blob) { state("pbBgState", errText("bad_image"), true); return; }
          var prevHas = P.hasBg;
          P.hasBg = true;
          P.preview = c.toDataURL("image/jpeg", 0.6);
          paint();
          state("pbBgState", T("نرفع…", "Uploading…"));
          fetch(API + "/api/profile/me/bg", {
            method: "POST",
            headers: { "content-type": "image/jpeg", authorization: "Bearer " + token() },
            body: blob
          }).then(function (res) { return res.json().catch(function () { return {}; }).then(function (d) { return { ok: res.ok, d: d }; }); })
            .then(function (out) {
              if (!out.ok || (out.d && out.d.error)) {
                P.hasBg = prevHas; P.preview = "";
                paint();
                state("pbBgState", errText((out.d && out.d.error) || "network"), true);
                return;
              }
              if (out.d && out.d.profile) {
                P.hasBg = !!out.d.profile.hasBg;
                P.updatedAt = Number(out.d.profile.updatedAt || 0);
                P.bgSet = !!out.d.profile.bgSet;
              }
              paint();
              state("pbBgState", T("انحفظت الخلفية — البوت ياخذها خلال لحظة.", "Background saved — the bot picks it up in a moment."));
            }).catch(function () {
              P.hasBg = prevHas; P.preview = "";
              paint();
              state("pbBgState", errText("network"), true);
            });
        }, "image/jpeg", 0.88);
      } catch (e) {
        URL.revokeObjectURL(url);
        state("pbBgState", errText("bad_image"), true);
      }
    };
    img.onerror = function () { URL.revokeObjectURL(url); state("pbBgState", errText("bad_image"), true); };
    img.src = url;
  }

  // رابط في القائمة الجانبية
  function nav() {
    try {
      if (document.getElementById("navProf")) return;
      var feat = document.getElementById("navFeat");
      if (!feat || !feat.parentNode) return;
      var a = feat.cloneNode(true);
      a.id = "navProf";
      a.setAttribute("href", "#/profile");
      a.removeAttribute("aria-current");
      var label = T("بروفايلي", "My profile");
      var spans = a.querySelectorAll("span");
      if (spans.length) spans[spans.length - 1].textContent = label;
      else a.appendChild(document.createTextNode(" " + label));
      feat.parentNode.insertBefore(a, feat.nextSibling);
    } catch (e) {}
  }

  // شيم: التطبيق يصفّر أي هاش ما يعرفه وقت الإقلاع. القشرة تحفظ الهاش الأصلي في
  // sessionStorage قبل ما يشتغل التطبيق، وهنا نرجّعه (مع محاولات) إلا إذا اختار المستخدم صفحة ثانية.
  try {
    var want = "";
    try { want = String(sessionStorage.getItem("pbStartHash") || ""); } catch (e) { want = ""; }
    if (want.indexOf("#/profile") === 0) {
      var stop = false;
      window.__pbForceProfile = 1;
      document.addEventListener("click", function (e) {
        try { if (e.target && e.target.closest && e.target.closest('a[href^="#/"]')) { stop = true; window.__pbForceProfile = 0; } } catch (_) {}
      }, true);
      [40, 250, 700, 1400, 2200].forEach(function (ms) {
        setTimeout(function () {
          if (stop) return;
          try { if (String(location.hash || "").indexOf("#/profile") !== 0) location.hash = "#/profile"; } catch (e) {}
        }, ms);
      });
    }
  } catch (e) {}

  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      try {
        var h = String(location.hash || "");
        if (h.indexOf("#/profile") === 0 || window.__pbForceProfile === 1) {
          var v = document.getElementById("view");
          if (v) {
            P.loaded = false;
            v.innerHTML = viewHTML();
            loadProfile(true);
            nav();
            return;
          }
        }
      } catch (e) {}
      var r = origRender.apply(this, arguments);
      try { nav(); } catch (e) {}
      return r;
    };
  }
  // إذا بدّل اللغة وهو على الصفحة، نعيد الرسم بالإنجليزية/العربية فوراً
  try {
    new MutationObserver(function () {
      try {
        if ((String(location.hash || "").indexOf("#/profile") === 0 || window.__pbForceProfile === 1) && document.getElementById("pbSw")) {
          paint();
          nav();
        }
      } catch (e) {}
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  } catch (e) {}
  try { setTimeout(nav, 400); setTimeout(nav, 1500); } catch (e) {}
  window.addEventListener("hashchange", function () { try { setTimeout(nav, 120); } catch (e) {} });
})();

/* ---- patch49.js ---- */
/* PromoBot patch49 — قسم الألعاب + حدود البريميوم
   ---------------------------------------------------------------------------------------------
   قسم الألعاب: xo / roulette / dice تعيش في ديسكورد فقط. مافي سجل ولا إحصائيات ولا لوحة صدارة
     (الجولة تنتهي وتضيع)، فالصفحة تقول الألعاب وأوامرها وإن اللعب داخل ديسكورد — وبس.
     ونعرض رصيد الدايموند لأن الموقع أصلاً يعرفه من /api/me.
   حدود البريميوم: نضيف كرت للخطط (١٠٠ / ٣٠٠ / ٧٠٠ رد ذكاء اصطناعي يومياً لكل سيرفر) داخل صفحة
     الأسعار الموجودة. ما نطبع أي سعر — الأسعار تجي من البوت في نفس الصفحة (/api/premium/plans).
     والبريميوم يتبع الحساب ويغطي كل سيرفراته، فالحساب المشترك ما ينعرض له شراء جديد.
*/
(function () {
  if (window.__pbGames49) return;
  window.__pbGames49 = 1;

  var PB_API = (function () { try { if (window.PB_API) return String(window.PB_API); } catch (e) {} return "https://promobot.mohammed3032011q.workers.dev"; })();

  function pbApiFetch(path) {
    var opt = {};
    try { var t = localStorage.getItem("promobot_token"); if (t) opt.headers = { authorization: "Bearer " + t }; } catch (e) {}
    return fetch(PB_API + path, opt);
  }

  function siteLang() {
    try { if (typeof LANG !== "undefined" && LANG) return String(LANG) === "en" ? "en" : "ar"; } catch (e) {}
    try { var m = location.pathname.match(/^\/(en|ar)(\/|$)/); if (m) return m[1]; } catch (e) {}
    try { var v = localStorage.getItem("promobot_lang"); if (v === "en" || v === "ar") return v; } catch (e) {}
    try { var h = document.documentElement.getAttribute("lang"); if (h) return String(h); } catch (e) {}
    return "ar";
  }
  function EN() { return siteLang() === "en"; }
  function T(a, b) { return EN() ? b : a; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function num(n) { return EN() ? String(n) : String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function me() { try { return (S && S.me) || null; } catch (e) { return null; } }
  function fmtDia(n) {
    try { if (typeof fmt === "function") return fmt(n); } catch (e) {}
    return Number(n || 0).toLocaleString("en-US");
  }

  var ICON = {
    text: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',
    dice: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/><circle cx="12" cy="12" r="1"/></svg>',
    grid: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M9 4v16M15 4v16"/></svg>',
    wheel: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
    diamond: '<span class="diamond" aria-hidden="true"></span>',
    bolt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>'
  };

  var GAMES = [
    { cmd: "/xo", icon: ICON.grid, ar: "اكس او", en: "Tic-tac-toe",
      arD: "طاولة فيها انضمام — تلعب ضد البوت بثلاث صعوبات أو ضد عضو ثاني، وأفضل من ثلاث.",
      enD: "A table you join — play the bot at three difficulties or another member, best of three." },
    { cmd: "/roulette", icon: ICON.wheel, ar: "روليت", en: "Roulette",
      arD: "لوبي تنضم له، والمنشئ يبدأ الجولة، والمقاعد على صفحات، ودوران متحرك، وآخر واحد يبقى يفوز.",
      enD: "A lobby you join; the host starts it, seats are paginated, the wheel spins, and the last one standing wins." },
    { cmd: "/dice", icon: ICON.dice, ar: "نرد", en: "Dice",
      arD: "من ٢ إلى ٦ مقاعد، كل واحد يرمي، والتعادل يفتح جولة منفصلة.",
      enD: "Two to six seats, everyone rolls, and a tie opens a split round." },
    { cmd: "/connect4", icon: ICON.grid, ar: "كونكت ٤", en: "Connect 4",
      arD: "لوح ٦×٧ بأزرار للأعمدة، وأفضل من جولتين.",
      enD: "A 6x7 board with column buttons, best of two rounds." },
    { cmd: "/press", icon: ICON.bolt, ar: "ضغط", en: "Press",
      arD: "تبدأ فوراً بدون لوبي، تنوّر خلية في لحظة عشوائية، خمس جولات، وتشتغل لحالك.",
      enD: "Starts instantly with no lobby; a cell lights at a random moment, five rounds, and it works alone." },
    { cmd: "/speed", icon: ICON.text, ar: "سرعة", en: "Speed",
      arD: "تبدأ فوراً، وأول واحد يكتب الكلمة صح ياخذ الجولة، خمس جولات.",
      enD: "Starts instantly; the first to type the word correctly takes the round, five rounds." }
  ];

  function gameCard(g) {
    return '<section class="card pad" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:9px">' +
      '<span style="color:var(--neon);display:flex">' + g.icon + "</span>" +
      '<b style="font-size:14px">' + T(g.ar, g.en) + "</b>" +
      '<span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted);direction:ltr">' + esc(g.cmd) + "</span>" +
      "</div>" +
      '<div style="font-size:12px;color:var(--muted);margin-top:7px;line-height:1.9">' + T(g.arD, g.enD) + "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:8px">' + T("تُلعب داخل ديسكورد — اكتب الأمر في القناة.", "Played inside Discord — type the command in the channel.") + "</div>" +
      "</section>";
  }

  function viewGames() {
    var m = me();
    var bal = m ? Number(m.diamonds || (m.stats && m.stats.diamonds) || 0) : null;
    var head = '<div class="head"><div><h2>' + T("الألعاب", "Games") + '</h2><p>' +
      T("ست ألعاب سريعة بين أعضاء السيرفر، كلها بأوامر سلاش.", "Six quick games between your members, all slash commands.") + "</p></div></div>";
    var balCard = "";
    if (m) {
      balCard = '<section class="card pad" style="margin-bottom:12px;display:flex;align-items:center;gap:10px">' +
        '<span style="color:var(--neon);display:flex">' + ICON.bolt + "</span>" +
        '<div><div style="font-size:11.5px;color:var(--muted)">' + T("رصيدك من الدايموند", "Your diamond balance") + "</div>" +
        '<div style="font-weight:800;font-size:18px;margin-top:2px">' + ICON.diamond + " " + fmtDia(bal) + "</div></div>" +
        '<a class="btn btn-ghost sm" href="#/shopd" style="margin-inline-start:auto;width:auto">' + T("المتجر", "Store") + "</a>" +
        "</section>";
    }
    var freeCard = '<section class="card pad" style="margin-bottom:12px;display:flex;align-items:center;gap:9px">' +
      '<span style="color:var(--neon);display:flex">' + ICON.diamond + "</span>" +
      '<div style="font-size:12px;line-height:1.9">' +
      T("الألعاب مجانية بالكامل — ما تاخذ ولا دايموند، وما فيها رهان ولا رسوم دخول. هذا مقصود، مو ناقص.",
        "Games are completely free — they cost no diamonds, with no stakes and no entry fees. That is deliberate, not an omission.") +
      "</div></section>";
    return '<div id="pbGamesRoot">' + head + balCard + freeCard + GAMES.map(gameCard).join("") + "</div>";
  }

  // باقات المساعد + بريميوم PromoBot: تصميم واحد للاثنين
  var PREMIUM_PLANS = null;
  var PKG_PERIOD = "m"; // شهري / سنوي — لباقات المساعد وحدها
  var ASST_PKGS = null; // الأسعار من الـ worker، ما فيه رقم مكتوب في الصفحة
  var ASST_TIER = "";   // باقة السيرفر المختار، لتعليم البطاقة الحالية
  function asstPkg(tier) {
    var list = ASST_PKGS || [];
    for (var i = 0; i < list.length; i++) { if (String(list[i].tier) === String(tier)) return list[i]; }
    return null;
  }
  function loadAsstMeta(cb) {
    var need = 2;
    function done() { need -= 1; if (need <= 0) { try { cb(); } catch (e) {} } }
    if (!ASST_PKGS) {
      try {
        pbApiFetch("/api/ai/packages").then(function (r) { return r.json(); }).then(function (d) {
          ASST_PKGS = (d && d.packages) || [];
          done();
        }).catch(done);
      } catch (e) { done(); }
    } else done();
    if (!ASST_TIER) {
      var gid = "";
      try { gid = String(localStorage.getItem("promobot_guild") || ""); } catch (e) {}
      if (gid && /^\d{5,25}$/.test(gid)) {
        try {
          pbApiFetch("/api/ai/settings?guild_id=" + encodeURIComponent(gid)).then(function (r) { return r.json(); }).then(function (d) {
            ASST_TIER = String((d && d.tier) || "");
            done();
          }).catch(done);
        } catch (e) { done(); }
      } else done();
    } else done();
  }
  function loadPremiumPlans(cb) {
    if (PREMIUM_PLANS) { try { cb(); } catch (e) {} return; }
    try {
      pbApiFetch("/api/premium/plans")
        .then(function (r) { return r.json(); })
        .then(function (d) { PREMIUM_PLANS = (d && d.plans) || []; try { cb(); } catch (e) {} })
        .catch(function () {});
    } catch (e) {}
  }

  function pkgStyles() {
    if (document.getElementById("pbPkgCss")) return;
    var st = document.createElement("style");
    st.id = "pbPkgCss";
    st.textContent =
      ".pbPkgWrap{display:flex;flex-direction:column;gap:12px}" +
      ".pbPkgHead{display:flex;align-items:center;gap:9px;margin:18px 2px 2px}" +
      ".pbPkgHead i{display:block;width:3px;height:17px;border-radius:2px;background:var(--neon);box-shadow:0 0 12px rgba(0,255,94,.65)}" +
      ".pbPkgHead b{font-size:15.5px;letter-spacing:.2px}" +
      ".pbPkgSub{font-size:11.5px;color:var(--muted);margin:0 2px 4px;line-height:1.9}" +
      ".pbCard{position:relative;display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:18px;" +
      "border:1px solid rgba(0,255,94,.22);background:linear-gradient(150deg,rgba(0,255,94,.055),rgba(255,255,255,.012) 42%,rgba(0,0,0,0) 75%),#0a1510;" +
      "transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}" +
      ".pbCard:hover{transform:translateY(-2px);border-color:rgba(0,255,94,.42);box-shadow:0 12px 30px rgba(0,0,0,.45)}" +
      ".pbCard.on{border-color:rgba(0,255,94,.62);box-shadow:0 0 0 1px rgba(0,255,94,.25) inset,0 10px 34px rgba(0,255,94,.14)}" +
      ".pbCard.on:before{content:'';position:absolute;inset-inline-start:0;top:14px;bottom:14px;width:3px;border-radius:3px;background:var(--neon);box-shadow:0 0 14px rgba(0,255,94,.8)}" +
      ".pbMain{min-width:0;flex:1 1 auto}" +
      ".pbTitle{display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:800}" +
      ".pbTag{font-size:10px;font-weight:700;padding:2px 9px;border-radius:20px;color:#04170c;background:var(--neon)}" +
      ".pbDesc{font-size:11.8px;color:var(--muted);line-height:1.95;margin-top:6px}" +
      ".pbPrice{flex:0 0 auto;text-align:end;display:flex;flex-direction:column;align-items:flex-end;gap:2px}" +
      ".pbNum{font-size:26px;font-weight:900;line-height:1;letter-spacing:-.5px}" +
      ".pbCur{font-size:10.5px;color:var(--muted);display:flex;align-items:center;gap:4px}" +
      ".pbCur svg{width:11px;height:11px}" +
      ".pbFree{font-size:15px;font-weight:800;color:var(--neon)}" +
      ".pbPeriod{display:inline-flex;gap:4px;padding:4px;border-radius:14px;margin:2px 2px 8px;width:max-content;" +
      "background:rgba(255,255,255,.04);border:1px solid rgba(0,255,94,.18)}" +
      ".pbSeg{appearance:none;border:0;background:transparent;color:var(--muted);font:inherit;font-size:12px;font-weight:800;" +
      "padding:7px 16px;border-radius:11px;cursor:pointer;transition:background .15s ease,color .15s ease}" +
      ".pbSeg.on{background:var(--neon);color:#04170c;box-shadow:0 0 16px rgba(0,255,94,.35)}" +
      "@media(max-width:560px){.pbCard{flex-direction:column;align-items:flex-start;gap:10px}" +
      ".pbPrice{flex-direction:row;align-items:baseline;gap:7px;text-align:start}" +
      ".pbNum{font-size:23px}}";
    document.head.appendChild(st);
  }

  function pkgCard(o) {
    pkgStyles();
    return '<section class="pbCard' + (o.on ? " on" : "") + '">' +
      '<div class="pbMain">' +
      '<div class="pbTitle">' + esc(o.title) + (o.on ? '<span class="pbTag">' + esc(o.tag) + "</span>" : "") + "</div>" +
      '<div class="pbDesc">' + esc(o.desc) + "</div>" +
      "</div>" +
      '<div class="pbPrice">' +
      (o.price > 0
        ? '<div class="pbNum">' + num(o.price) + '</div><div class="pbCur">' + ICON.diamond + "<span>" + esc(o.unit) + "</span></div>"
        : '<div class="pbFree">' + esc(o.free) + "</div>") +
      "</div></section>";
  }

  var ICON2 = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20c0-8 6-14 16-14 0 10-6 16-16 14z"/><path d="M4 20c4-4 8-7 12-9"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8l4 3 5-6 5 6 4-3-2 11H5z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 5.6L20 11l-5.8 2.4L12 19l-2.2-5.6L4 11l5.8-2.4z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'
  };

  function asstStyles() {
    if (document.getElementById("pbAsstCss")) return;
    var st = document.createElement("style");
    st.id = "pbAsstCss";
    st.textContent =
      ".pbAsstHero{position:relative;padding:24px 22px 20px;border-radius:22px;margin-bottom:16px;overflow:hidden;" +
      "border:1px solid rgba(0,255,94,.22);background:linear-gradient(160deg,rgba(0,255,94,.10),rgba(0,255,94,.02) 46%,rgba(0,0,0,0) 78%),#08130d}" +
      ".pbAsstHero:after{content:'';position:absolute;inset:auto -25% -70% -25%;height:190px;background:radial-gradient(closest-side,rgba(0,255,94,.16),transparent);pointer-events:none}" +
      ".pbAsstKicker{display:inline-flex;align-items:center;gap:7px;font-size:10.5px;font-weight:800;letter-spacing:.5px;color:var(--neon);margin-bottom:10px;text-transform:uppercase}" +
      ".pbAsstKicker svg{width:13px;height:13px}" +
      ".pbAsstTitle{font-size:23px;font-weight:900;letter-spacing:-.3px;margin:0 0 8px;line-height:1.35}" +
      ".pbAsstLead{font-size:12.5px;color:var(--muted);line-height:2;max-width:560px;margin:0}" +
      ".pbAsstBar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 18px}" +
      ".pbAsstBarTxt{font-size:11px;color:var(--muted);display:inline-flex;align-items:center;gap:6px}" +
      ".pbAsstBarTxt svg{width:12px;height:12px;color:var(--neon)}" +
      ".pbAsstCards{display:flex;flex-direction:column;gap:16px}" +
      "@media(min-width:880px){.pbAsstCards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch}}" +
      ".pbAsstCard{position:relative;display:flex;flex-direction:column;gap:15px;padding:24px 22px;border-radius:22px;" +
      "border:1px solid rgba(0,255,94,.20);background:linear-gradient(165deg,rgba(0,255,94,.06),rgba(255,255,255,.012) 40%,rgba(0,0,0,0) 72%),#0a1510;" +
      "transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}" +
      ".pbAsstCard:hover{transform:translateY(-3px);border-color:rgba(0,255,94,.40);box-shadow:0 16px 36px rgba(0,0,0,.5)}" +
      ".pbAsstCard.best{border-color:rgba(0,255,94,.50);box-shadow:0 0 0 1px rgba(0,255,94,.22) inset,0 14px 40px rgba(0,255,94,.12)}" +
      ".pbAsstRibbon{position:absolute;top:-11px;inset-inline-start:18px;background:var(--neon);color:#04170c;font-size:10.5px;font-weight:900;padding:3px 10px;border-radius:999px;box-shadow:0 6px 18px rgba(0,255,94,.35)}" +
      ".pbAsstNow{position:absolute;top:-11px;inset-inline-end:18px;background:rgba(0,255,94,.16);border:1px solid rgba(0,255,94,.5);color:#bff7d2;font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:999px}" +
      ".pbAsstCard.cur{border-color:rgba(0,255,94,.78);box-shadow:0 0 0 1px rgba(0,255,94,.35) inset,0 12px 34px rgba(0,255,94,.16)}" +
      ".pbAsstTop{display:flex;align-items:center;justify-content:space-between;gap:10px}" +
      ".pbAsstName{font-size:15.5px;font-weight:800;letter-spacing:.1px}" +
      ".pbAsstIcon{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;color:var(--neon);" +
      "background:rgba(0,255,94,.10);border:1px solid rgba(0,255,94,.22)}" +
      ".pbAsstIcon svg{width:17px;height:17px}" +
      ".pbAsstPrice{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;min-height:34px}" +
      ".pbAsstNum{font-size:34px;font-weight:900;line-height:1;letter-spacing:-1px;white-space:nowrap}" +
      ".pbAsstCur{font-size:11px;color:var(--muted);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}" +
      ".pbAsstCur svg,.pbAsstCur .diamond{width:11px;height:11px}" +
      ".pbAsstFree{font-size:26px;font-weight:900;color:var(--neon);line-height:1}" +
      ".pbAsstMonth{font-size:11.5px;color:var(--muted);line-height:1.8}" +
      ".pbSave{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:800;color:#04170c;background:var(--neon);" +
      "padding:3px 10px;border-radius:20px;white-space:nowrap}" +
      ".pbAsstFeats{display:flex;flex-direction:column;gap:10px;margin:0;padding-top:14px;border-top:1px solid rgba(0,255,94,.12)}" +
      ".pbFeat{display:flex;align-items:flex-start;gap:9px;font-size:12px;line-height:1.8;color:var(--muted)}" +
      ".pbFeat svg{width:13px;height:13px;flex:0 0 auto;margin-top:3px;color:var(--neon)}" +
      ".pbAsstNote{display:flex;align-items:flex-start;gap:9px;margin-top:18px;padding:14px 16px;border-radius:16px;" +
      "border:1px solid rgba(0,255,94,.14);background:rgba(0,255,94,.035);font-size:11.5px;color:var(--muted);line-height:1.95}" +
      ".pbAsstNote svg{width:14px;height:14px;flex:0 0 auto;margin-top:2px;color:var(--neon)}" +
      "@media(max-width:560px){.pbAsstTitle{font-size:20px}.pbAsstNum{font-size:30px}.pbAsstCard{padding:20px 18px;gap:13px}" +
      ".pbAsstHero{padding:20px 18px 17px}}";
    document.head.appendChild(st);
  }

  function asstCard(o) {
    return '<section class="pbAsstCard' + (o.best ? " best" : "") + (o.cur ? " cur" : "") + '"' + (o.plan ? ' data-plan="' + o.plan + '" role="button" tabindex="0"' : "") + '>' +
      (o.best ? '<div class="pbAsstRibbon">' + T("الأكثر اختيارًا", "Most popular") + "</div>" : "") +
      (o.cur ? '<div class="pbAsstNow">' + T("باقتك الحالية", "Your current plan") + "</div>" : "") +
      '<div class="pbAsstTop"><div class="pbAsstName">' + esc(o.name) + '</div>' +
      '<div class="pbAsstIcon">' + o.icon + "</div></div>" +
      '<div class="pbAsstPrice">' + o.price + "</div>" +
      (o.sub ? '<div class="pbAsstMonth">' + o.sub + "</div>" : "") +
      (o.save ? '<div><span class="pbSave">' + o.save + "</span></div>" : "") +
      '<div class="pbAsstFeats">' + o.feats.map(function (f) {
        return '<div class="pbFeat">' + ICON2.check + "<span>" + f + "</span></div>";
      }).join("") + "</div></section>";
  }

  function asstSwitch(year) {
    return '<div class="pbPeriod" role="tablist" aria-label="' + T("مدة باقات المساعد", "Assistant package period") + '">' +
      '<button type="button" class="pbSeg' + (year ? "" : " on") + '" data-pkgp="m">' + T("شهري", "Monthly") + "</button>" +
      '<button type="button" class="pbSeg' + (year ? " on" : "") + '" data-pkgp="y">' + T("سنوي", "Yearly") + "</button>" +
      "</div>";
  }

  try {
    window.addEventListener("hashchange", function () {
      var mw = document.getElementById("modalWrap");
      if (mw) mw.classList.remove("on");
    });
  } catch (e) {}

  function viewAssistant() {
    pkgStyles(); asstStyles();
    var year = PKG_PERIOD === "y";
    var plusP = asstPkg("plus") || {};
    var premP = asstPkg("premium") || {};
    var plusPrice = year ? Number(plusP.yearly) || 0 : Number(plusP.monthly) || 0;
    var premPrice = year ? Number(premP.yearly) || 0 : Number(premP.monthly) || 0;
    var plusMonth = year && plusP.yearly ? Math.round(Number(plusP.yearly) / 12) : 0;
    var premMonth = year && premP.yearly ? Math.round(Number(premP.yearly) / 12) : 0;
    var plusSave = year && plusP.yearly && plusP.monthly ? Math.round((1 - plusP.yearly / (plusP.monthly * 12)) * 100) : 0;
    var premSave = year && premP.yearly && premP.monthly ? Math.round((1 - premP.yearly / (premP.monthly * 12)) * 100) : 0;
    var plusSaveAmt = year && plusP.yearly && plusP.monthly ? Math.max(0, plusP.monthly * 12 - plusP.yearly) : 0;
    var premSaveAmt = year && premP.yearly && premP.monthly ? Math.max(0, premP.monthly * 12 - premP.yearly) : 0;
    var dia = '<span class="pbAsstCur">' + ICON.diamond + "<span>" + T("دايموند", "diamonds") + "</span></span>";

    var cards = [
      asstCard({
        name: T("المجاني", "Free"),
        cur: ASST_TIER === "free" || ASST_TIER === "",
        icon: ICON2.leaf,
        price: '<div class="pbAsstFree">' + T("مجاني", "Free") + "</div>",
        sub: "",
        save: "",
        feats: [
          T(num(10) + " رد مساعد في اليوم لكل سيرفر", "10 assistant replies a day on each server"),
          T("يشتغل على كل سيرفراتك من غير أي دفع", "Works on every server you own, with no payment")
        ]
      }),
      asstCard({
        name: T("بلس", "Plus"),
        plan: "plus",
        cur: ASST_TIER === "plus",
        icon: ICON2.bolt,
        price: '<div class="pbAsstNum">' + (plusPrice ? num(plusPrice) : "…") + "</div>" + (plusPrice ? dia : ""),
        sub: year ? T("تعادل " + num(plusMonth) + " في الشهر", "Works out to " + num(plusMonth) + " a month") : "",
        save: year ? T("وفّر " + num(plusSaveAmt) + " دايموند · " + num(plusSave) + "٪", "Save " + num(plusSaveAmt) + " diamonds · " + num(plusSave) + "%") : "",
        feats: [
          T(num(30) + " رد مساعد في اليوم لكل سيرفر", "30 assistant replies a day on each server"),
          T("ثلاثة أضعاف حد المجاني", "Three times the free limit"),
          T("الحد الأعلى لعدد السيرفرات نفسه", "The same server count, a higher limit")
        ]
      }),
      asstCard({
        name: T("بريميوم", "Premium"),
        plan: "premium",
        icon: ICON2.crown,
        best: true,
        cur: ASST_TIER === "premium",
        price: '<div class="pbAsstNum">' + (premPrice ? num(premPrice) : "…") + "</div>" + (premPrice ? dia : ""),
        sub: year ? T("تعادل " + num(premMonth) + " في الشهر", "Works out to " + num(premMonth) + " a month") : "",
        save: year ? T("وفّر " + num(premSaveAmt) + " دايموند · " + num(premSave) + "٪", "Save " + num(premSaveAmt) + " diamonds · " + num(premSave) + "%") : "",
        feats: [
          T(num(70) + " رد مساعد في اليوم لكل سيرفر", "70 assistant replies a day on each server"),
          T("أعلى حد متاح، وكل ميزات المساعد", "The highest limit, with every assistant feature"),
          T("مناسب للسيرفرات الكبيرة والمزدحمة", "Built for big, busy servers")
        ]
      })
    ].join("");

    var out = '<div id="pbPlansRoot"><div id="pbAsstRoot">' +
      '<div class="pbAsstHero">' +
      '<div class="pbAsstKicker">' + ICON2.spark + "<span>" + T("ردود المساعد", "Assistant replies") + "</span></div>" +
      '<h2 class="pbAsstTitle">' + T("باقات المساعد", "Assistant packages") + "</h2>" +
      '<p class="pbAsstLead">' + T("اختر كم رد مساعد ياخذ كل سيرفر تملكه في اليوم. السعر بالدايموند، ويغطي المدة اللي تختارها كاملة.",
        "Choose how many assistant replies each of your servers gets a day. Priced in diamonds, covering the whole period you pick.") + "</p>" +
      "</div>" +
      '<div class="pbAsstBar">' + asstSwitch(year) +
      '<span class="pbAsstBarTxt">' + ICON2.info + "<span>" + T("الأسعار بالدايموند", "Prices are in diamonds") + "</span></span></div>" +
      '<div class="pbAsstCards">' + cards + "</div>" +
      "</div></div>";
    loadAsstMeta(function () {
      var v = document.getElementById("view");
      if (v && document.getElementById("pbAsstRoot") && (!ASST_PKGS || !ASST_TIER)) return;
      if (v && document.getElementById("pbAsstRoot")) { v.innerHTML = viewAssistant(); }
    });
    return out;
  }

  // ===== بريميوم PromoBot: صفحته الخاصة =====
  function viewPackages() { return viewAssistant(); }

  // الاسم القديم للمسار يبقى شغال
  function viewPlans() { return viewPackages(); }

  // مسار خاص بقسم باقات المساعد: يفتح الصفحة وينزل على البطاقات مباشرة
  function wantsAsst(h) { return String(h || "").indexOf("#/assistant") === 0; }
  function scrollAsst(h) {
    if (!wantsAsst(h)) return;
    setTimeout(function () {
      try {
        var t = document.getElementById("pbAsstRoot");
        if (!t) return;
        var y = t.getBoundingClientRect().top + (window.pageYOffset || 0) - 84;
        window.scrollTo(0, y > 0 ? y : 0);
      } catch (e) {}
    }, 80);
  }

  // قسم الألعاب: مسار خاص + رابط في القائمة
  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      try {
        var h = String(location.hash || "");
        if (h.indexOf("#/games") === 0) {
          var v = document.getElementById("view");
          if (v) { v.innerHTML = viewGames(); nav(); return; }
        }
        if (h.indexOf("#/premium") === 0) {
          // صفحة بريميوم يملكها التطبيق — ما نتدخل فيها
        } else if (h.indexOf("#/plans") === 0 || h.indexOf("#/packages") === 0 || wantsAsst(h)) {
          var v2 = document.getElementById("view");
          if (v2) { v2.innerHTML = viewAssistant(); nav(); scrollAsst(h); return; }
        }
      } catch (e) {}
      var r = origRender.apply(this, arguments);
      try { nav(); } catch (e) {}
      return r;
    };
  }

  // كرت الحدود داخل صفحة الأسعار: موقوف لين يُحسم تعارض الأسعار مع البوت

  function nav() {
    try {
      var feat = document.getElementById("navFeat");
      if (!feat || !feat.parentNode) return;
      var anchor = document.getElementById("navProf") || feat;
      if (!document.getElementById("navGames")) {
        var a = feat.cloneNode(true);
        a.id = "navGames";
        a.setAttribute("href", "#/games");
        a.removeAttribute("aria-current");
        var label = T("الألعاب", "Games");
        var spans = a.querySelectorAll("span");
        if (spans.length) spans[spans.length - 1].textContent = label;
        else a.appendChild(document.createTextNode(" " + label));
        anchor.parentNode.insertBefore(a, anchor.nextSibling);
      }
      if (!document.getElementById("navPkgs")) {
        var srcRow = document.getElementById("navPremium") || anchor;
        var pk = srcRow.cloneNode(true);
        pk.id = "navPkgs";
        pk.setAttribute("href", "#/assistant");
        pk.removeAttribute("aria-current");
        var lbl = T("باقات المساعد", "Assistant packages");
        var dsc = T("باقات ردود المساعد", "Reply plans");
        var spk = pk.querySelectorAll("span");
        if (spk.length >= 2) { spk[0].textContent = lbl; spk[1].textContent = dsc; }
        else if (spk.length === 1) { spk[0].textContent = lbl; }
        else pk.appendChild(document.createTextNode(" " + lbl));
        srcRow.parentNode.insertBefore(pk, srcRow.nextSibling);
        if (!document.getElementById("pbNavCss")) {
          var ns = document.createElement("style");
          ns.id = "pbNavCss";
          ns.textContent = "#navPkgs>span{white-space:nowrap}#navPkgs>span:first-of-type{flex:0 0 auto;overflow:visible;text-overflow:clip}#navPkgs>span.ar{overflow:hidden;text-overflow:ellipsis}";
          document.head.appendChild(ns);
        }
      }
      var g = document.getElementById("navGames") || anchor;
      if (!document.getElementById("navPlans")) {
        var b = feat.cloneNode(true);
        b.id = "navPlans";
        b.setAttribute("href", "#/plans");
        b.removeAttribute("aria-current");
        var lb = T("الخطط", "Plans");
        var sp = b.querySelectorAll("span");
        if (sp.length) sp[sp.length - 1].textContent = lb;
        else b.appendChild(document.createTextNode(" " + lb));
        g.parentNode.insertBefore(b, g.nextSibling);
      }
    } catch (e) {}
  }
  // المسار لازم يثبت: التطبيق يعيد رسم الرئيسية بعد أول رسم، فالرابط المباشر لـ #/games كان يطيح على الرئيسية
  function assertRoute() {
    try {
      var h = String(location.hash || "");
      var v = document.getElementById("view");
      if (!v) return;
      if (h.indexOf("#/games") === 0) {
        if (!document.getElementById("pbGamesRoot")) { v.innerHTML = viewGames(); nav(); }
      } else if (h.indexOf("#/plans") === 0 || h.indexOf("#/packages") === 0 || wantsAsst(h)) {
        if (!document.getElementById("pbAsstRoot")) { v.innerHTML = viewAssistant(); nav(); }
        scrollAsst(h);
      }
    } catch (e) {}
  }
  try {
    loadPremiumPlans(function () {
      try {
        var hh = String(location.hash || "");
        if (hh.indexOf("#/plans") === 0 || hh.indexOf("#/packages") === 0 || wantsAsst(hh)) {
          var v = document.getElementById("view");
          if (v) { v.innerHTML = viewPlans(); nav(); scrollAsst(hh); }
        }
      } catch (e) {}
    });
  } catch (e) {}
  try { setTimeout(nav, 400); setTimeout(nav, 1500); } catch (e) {}
  try {
    [60, 250, 600, 1200, 2200, 3500].forEach(function (d) { setTimeout(assertRoute, d); });
  } catch (e) {}
  // مفتاح شهري/سنوي — يبدّل بطاقات المساعد وحدها
  document.addEventListener("click", function (ev) {
    try {
      var b = ev.target && ev.target.closest ? ev.target.closest("[data-pkgp]") : null;
      if (!b) return;
      var p = b.getAttribute("data-pkgp");
      if (p === PKG_PERIOD) return;
      PKG_PERIOD = p;
      var v = document.getElementById("view");
      if (v) { v.innerHTML = viewAssistant(); nav(); }
    } catch (e) {}
  });
  window.addEventListener("hashchange", function () {
    try { setTimeout(nav, 120); } catch (e) {}
    try { [80, 350, 900].forEach(function (d) { setTimeout(assertRoute, d); }); } catch (e) {}
  });
})();

/* CAPS_PAGE_V1 */

/* ---- patch50.js ---- */
/* PromoBot patch50 — الخصم والإضافة صاروا عند البوت
   ---------------------------------------------------------------------------------------------
   كل عملية بالدايموند (شراء أو استلام) صارت مهمة للبوت. لو رد بسرعة، السيرفر يرجّع النتيجة كما هي.
   لو ما رد، السيرفر يرجّع 202 {pending:true, ref}: نعرض "جاري التأكيد" ونسأل /api/spend/state
   كل ثانيتين لين يوصل الرد. ما نغيّر أي رصيد محلياً، وما نعتبر العملية تمت قبل رد البوت.
   ونضيف rid لكل طلب POST حتى لو انعاد نفس الضغط ما ينخصم مرتين.
*/
(function () {
  if (window.__pbSpend50) return;
  window.__pbSpend50 = 1;

  var PB_API = (function () { try { if (window.PB_API) return String(window.PB_API); } catch (e) {} return "https://promobot.mohammed3032011q.workers.dev"; })();

  function pbApiFetch(path) {
    var opt = {};
    try { var t = localStorage.getItem("promobot_token"); if (t) opt.headers = { authorization: "Bearer " + t }; } catch (e) {}
    return fetch(PB_API + path, opt);
  }

  function lang() {
    try { if (typeof LANG !== "undefined" && LANG) return String(LANG) === "en" ? "en" : "ar"; } catch (e) {}
    try { var m = location.pathname.match(/^\/(en|ar)(\/|$)/); if (m) return m[1]; } catch (e) {}
    try { var v = localStorage.getItem("promobot_lang"); if (v === "en" || v === "ar") return v; } catch (e) {}
    return "ar";
  }
  function T(a, b) { return lang() === "en" ? b : a; }

  function box() {
    var el = document.getElementById("pbToast50");
    if (el) return el;
    el = document.createElement("div");
    el.id = "pbToast50";
    el.style.cssText = "position:fixed;z-index:99999;inset-inline:0;bottom:22px;margin:auto;max-width:min(92vw,520px);" +
      "background:#08130d;border:1px solid rgba(0,255,94,.42);border-radius:14px;padding:12px 16px;" +
      "color:#e9fff1;font-size:13px;line-height:1.9;text-align:center;box-shadow:0 10px 34px rgba(0,0,0,.55);display:none";
    document.body.appendChild(el);
    return el;
  }
  var hideT = null;
  function say(msg, ms) {
    try {
      var el = box();
      el.textContent = msg;
      el.style.display = "block";
      if (hideT) clearTimeout(hideT);
      hideT = setTimeout(function () { try { el.style.display = "none"; } catch (e) {} }, ms || 4500);
    } catch (e) {}
  }

  var MSG = {
    pending: function () { return T("جاري تأكيد العملية مع البوت…", "Confirming the operation with the bot…"); },
    done: function () { return T("تمت العملية.", "Done."); },
    poor: function () { return T("ما يكفي رصيدك من الدايموند لهذه العملية.", "You do not have enough diamonds for this."); },
    failed: function () { return T("ما تم الخصم، والعملية ما صارت. جرّب مرة ثانية بعد شوي.", "The payment did not go through, so nothing happened. Try again in a bit."); },
    payout: function () { return T("ما تم تأكيد الاستلام بعد. ما انخصم ولا انضاف لك شيء، وتقدر تجرّب بعد شوي.", "The payout is not confirmed yet. Nothing was charged or added, and you can try again in a bit."); },
    slow: function () { return T("العملية لسه قيد التأكيد. لو ما وصل التأكيد، ما ينخصم منك شيء، وتقدر تجرّب بعد شوي.", "The operation is still being confirmed. If it does not confirm, nothing is charged, and you can try again in a bit."); }
  };

  function poll(ref, tries) {
    var n = typeof tries === "number" ? tries : 0;
    if (n > 20) { say(MSG.slow(), 8000); return; }
    setTimeout(function () {
      pbApiFetch("/api/spend/state?ref=" + encodeURIComponent(ref))
        .then(function (r) { return r.json(); })
        .then(function (b) {
          var st = b && b.status;
          if (st === "done") {
            say(MSG.done(), 3500);
            try { if (typeof window.render === "function") window.render(); } catch (e) {}
            return;
          }
          if (st === "refused") {
            say(b.error === "insufficient" ? MSG.poor() : MSG.failed(), 6000);
            try { if (typeof window.render === "function") window.render(); } catch (e) {}
            return;
          }
          poll(ref, n + 1);
        })
        .catch(function () { poll(ref, n + 1); });
    }, n === 0 ? 900 : 2000);
  }

  function jsonResponse(obj, status) {
    try {
      return new Response(JSON.stringify(obj), { status: status || 200, headers: { "content-type": "application/json" } });
    } catch (e) { return null; }
  }

  function newRid() {
    try { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); } catch (e) { return String(Date.now()); }
  }

  var origFetch = window.fetch;
  if (typeof origFetch === "function") {
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : ((input && input.url) || "");
      var method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
      if (url.indexOf("/api/") >= 0 && method !== "GET" && method !== "HEAD" && init && typeof init.body === "string" && init.body.charAt(0) === "{") {
        try {
          var b = JSON.parse(init.body);
          if (!b.rid) {
            b.rid = newRid();
            init = Object.assign({}, init, { body: JSON.stringify(b) });
          }
        } catch (e) {}
      }
      var p = origFetch.call(this, input, init);
      if (url.indexOf("/api/") < 0) return p;
      return p.then(function (res) {
        return res.clone().json().then(function (body) {
          if (res.status === 202 && body && body.pending && body.ref) {
            say(MSG.pending(), 4000);
            poll(body.ref);
            var fake = jsonResponse(Object.assign({}, body, { ok: true, pending: true }), 200);
            return fake || res;
          }
          if (res.status === 402 && body) {
            if (body.error === "not_enough" || body.error === "insufficient") say(MSG.poor(), 6000);
            else if (body.error === "payout_failed") say(MSG.payout(), 6000);
            else if (body.error === "debit_failed") say(MSG.failed(), 6000);
          }
          return res;
        }).catch(function () { return res; });
      });
    };
  }
})();

/* ---- patch51.js ---- */
/* PromoBot patch51 — إزالة صندوق الحظ من الموقع
   ---------------------------------------------------------------------------------------------
   الصندوق انحذف من البوت والوركر (ما بقى له مسار). أي كرت أو زر يذكره في الصفحة يُزال من DOM
   بعد كل رسم، عشان ما يبقى عنصر ميت يضغط عليه العضو ويطلع له خطأ.
*/
(function () {
  if (window.__pbNoBox51) return;
  window.__pbNoBox51 = 1;

  function stripBox() {
    try {
      var hits = document.querySelectorAll("[data-box], #bxBuy, #boxMsg");
      for (var i = 0; i < hits.length; i++) {
        var el = hits[i];
        var card = el.closest ? el.closest("section, .card") : null;
        var victim = card || el;
        if (victim && victim.parentNode) victim.parentNode.removeChild(victim);
      }
      // أي زر باقي يذكر الصندوق: إزالته
      var btns = document.querySelectorAll("[data-box]");
      for (var j = 0; j < btns.length; j++) {
        if (btns[j].parentNode) btns[j].parentNode.removeChild(btns[j]);
      }
    } catch (e) {}
  }

  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      var r = origRender.apply(this, arguments);
      try { setTimeout(stripBox, 0); setTimeout(stripBox, 400); } catch (e) {}
      return r;
    };
  }
  try { setTimeout(stripBox, 600); setTimeout(stripBox, 1800); } catch (e) {}
  window.addEventListener("hashchange", function () { try { setTimeout(stripBox, 200); } catch (e) {} });
})();

/* ---- patch52.js ---- */
/* PromoBot patch52 — مبدّل اللغة يبيّن اللغة الحالية
   ---------------------------------------------------------------------------------------------
   المشكلة: زر اللغة في الشريط العلوي كان يطبع اسم اللغة الثانية (في صفحة عربية يقول
     «English» وفي الإنجليزية يقول «عربي»)، فالعضو ما يعرف بأي لغة هو الآن.
   الحل: الزر يصير مقطعین — اللغة الحالية مضاءة بالأخضر، والثانية باهتة. الضغط يبدّل مثل
     قبل (نفس معالج التطبيق على #langBtn)، فالسلوك ما تغيّر، بس الشكل صار واضح.
   التطبيق يعيد كتابة الزر مع كل رسم، فنراقب الزر ونعيد الشكل.
*/
(function () {
  if (window.__pbLang52) return;
  window.__pbLang52 = 1;

  var NAME = { ar: "عربي", en: "English" };
  var CSS_ID = "pbLangCss52";

  function injectCss() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.textContent =
      "#langBtn.pbLangSeg{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:5px 6px}" +
      "#langBtn.pbLangSeg .pbLSeg{padding:4px 10px;border-radius:9px;font-size:13px;font-weight:700;" +
      "line-height:1.25;white-space:nowrap;color:inherit;opacity:.42}" +
      "#langBtn.pbLangSeg .pbLSeg.on{opacity:1;color:#00ff5e;background:rgba(0,255,94,.13);" +
      "box-shadow:inset 0 0 0 1px rgba(0,255,94,.35)}";
    (document.head || document.documentElement).appendChild(st);
  }

  function cur() {
    try { if (typeof LANG !== "undefined" && LANG) return LANG === "en" ? "en" : "ar"; } catch (e) {}
    try {
      var h = document.documentElement.getAttribute("lang");
      if (h) return String(h).indexOf("en") === 0 ? "en" : "ar";
    } catch (e) {}
    return "ar";
  }

  function paint() {
    var b = document.getElementById("langBtn");
    if (!b) return;
    var c = cur();
    var segs = b.getElementsByClassName("pbLSeg");
    if (segs.length === 2 && b.getAttribute("data-pbc") === c) return;
    injectCss();
    b.classList.add("pbLangSeg");
    b.setAttribute("data-pbc", c);
    b.innerHTML =
      '<span class="pbLSeg' + (c === "ar" ? " on" : "") + '">' + NAME.ar + "</span>" +
      '<span class="pbLSeg' + (c === "en" ? " on" : "") + '">' + NAME.en + "</span>";
    var label = c === "ar"
      ? "اللغة الحالية: العربية — اضغط للتبديل إلى English"
      : "Current language: English — tap to switch to العربية";
    b.setAttribute("aria-label", label);
    b.setAttribute("title", label);
  }

  function watch() {
    var b = document.getElementById("langBtn");
    if (!b) return false;
    if (b.__pbWatch52) return true;
    b.__pbWatch52 = 1;
    try {
      new MutationObserver(function () { paint(); })
        .observe(b, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
    return true;
  }

  function watchBody() {
    if (document.__pbWatch52b) return;
    document.__pbWatch52b = 1;
    try {
      new MutationObserver(function () {
        var b = document.getElementById("langBtn");
        if (b && !b.getElementsByClassName("pbLSeg").length) paint();
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  function boot() {
    try { paint(); watch(); watchBody(); } catch (e) {}
  }

  [0, 150, 400, 900, 1600, 2600, 4000].forEach(function (d) { setTimeout(boot, d); });
  window.addEventListener("hashchange", function () { setTimeout(boot, 60); });
  document.addEventListener("click", function (ev) {
    try {
      if (ev.target && ev.target.closest && ev.target.closest("#langBtn")) setTimeout(boot, 60);
    } catch (e) {}
  });
})();

/* ---- patch53v5.js ---- */
/* PromoBot patch53 — لوحة شراء باقات المساعد
   ---------------------------------------------------------------------------------------------
   البطاقة نفسها هي مدخل الشراء: الضغط عليها يفتح لوحة فيها الباقة والمدة والسعر ورصيدك،
   وزر تأكيد واحد. التأكيد ينزل صف pending في الـworker، والبوت يسحبه ويخصم في سجله،
   والصفحة تنتظر النتيجة وتعرضها في نفس اللوحة — بجملة عربية واضحة، مو كود.
   ما فيه نداء للبوت من المتصفح، والسعر المعروض هو نفس اللي في الصفحة.
*/
(function () {
  if (window.__pbBuy53) return;
  window.__pbBuy53 = 1;

  var PRICES = { plus: { m: 199, y: 1999 }, premium: { m: 549, y: 5499 } };
  var GUILDS = null, PICK = null, GPLAN = null;
  var NAMES = { plus: { ar: "بلس", en: "Plus" }, premium: { ar: "بريميوم", en: "Premium" } };
  var CSS_ID = "pbBuyCss53";

  function lang() {
    try {
      var h = document.documentElement.getAttribute("lang");
      if (h) return String(h).indexOf("en") === 0 ? "en" : "ar";
    } catch (e) {}
    return "ar";
  }
  function L(ar, en) { return lang() === "en" ? en : ar; }
  function num(n) {
    var s = String(n);
    if (lang() === "en") return s;
    var d = "٠١٢٣٤٥٦٧٨٩";
    return s.replace(/[0-9]/g, function (c) { return d[+c]; });
  }
  function dateStr(ms) {
    try {
      var d = new Date(Number(ms));
      var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
      return lang() === "en" ? (y + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day)) : (num(day) + "/" + num(m) + "/" + num(y));
    } catch (e) { return ""; }
  }
  function period() {
    try {
      var on = document.querySelector(".pbPeriod .pbSeg.on");
      if (on && on.getAttribute("data-pkgp") === "y") return "y";
    } catch (e) {}
    return "m";
  }
  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function token() {
    try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; }
  }

  function injectCss() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.textContent =
      "#modal.pbPlanModal .kv b .diamond{width:11px;height:11px;margin-inline-start:4px}" +
      "#modal.pbPlanModal .sub{color:var(--muted);font-size:12px;margin:2px 0 14px;line-height:1.9}" +
      "#modal.pbPlanModal h3{font-size:17px;font-weight:900;margin:0}" +
      "#modal.pbPlanModal .kv{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;" +
      "border-top:1px solid rgba(0,255,94,.12);font-size:12.5px}" +
      "#modal.pbPlanModal .kv span{color:var(--muted)}" +
      "#modal.pbPlanModal .kv b{font-weight:800}" +
      "#modal.pbPlanModal .actions{display:flex;gap:10px;margin-top:18px}" +
      "#modal.pbPlanModal .actions .btn{flex:1}" +
      "#modal.pbPlanModal .pbMsg{margin-top:14px;padding:12px 14px;border-radius:14px;font-size:12px;line-height:1.95;display:none}" +
      "#modal.pbPlanModal .pbMsg.show{display:block}" +
      "#modal.pbPlanModal .pbMsg.err{border:1px solid rgba(255,93,93,.28);background:rgba(255,93,93,.07);color:#ffb3b3}" +
      "#modal.pbPlanModal .pbMsg.ok{border:1px solid rgba(0,255,94,.28);background:rgba(0,255,94,.07);color:#bfffd6}" +
      "#modal.pbPlanModal .pbMsg.wait{border:1px solid rgba(0,255,94,.18);background:rgba(0,255,94,.04);color:var(--muted)}" +
      "#modal.pbPlanModal .pbGl{font-size:11px;color:var(--muted);font-weight:700;margin:0 0 8px}" +
      "#modal.pbPlanModal .pbGrows{display:flex;flex-direction:column;gap:8px;max-height:186px;overflow:auto;margin:0 0 6px}" +
      "#modal.pbPlanModal .pbGrow{display:flex;align-items:center;gap:10px;width:100%;text-align:start;padding:9px 11px;border-radius:14px;cursor:pointer;" +
      "border:1px solid rgba(0,255,94,.14);background:rgba(255,255,255,.02);color:inherit;font:inherit}" +
      "#modal.pbPlanModal .pbGrow.on{border-color:rgba(0,255,94,.55);background:rgba(0,255,94,.10)}" +
      "#modal.pbPlanModal .pbGrow img{width:26px;height:26px;border-radius:9px;flex:0 0 26px;object-fit:cover}" +
      "#modal.pbPlanModal .pbGph{width:26px;height:26px;border-radius:9px;flex:0 0 26px;background:rgba(0,255,94,.16)}" +
      "#modal.pbPlanModal .pbGrow b{font-size:12.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
      "#modal.pbPlanModal .pbGnone{font-size:12px;line-height:1.95;color:#ffb3b3;border:1px solid rgba(255,93,93,.28);background:rgba(255,93,93,.07);border-radius:14px;padding:11px 13px}" +
      "#modal.pbPlanModal .pbGplan{font-size:11.5px;color:#bfffd6;margin:8px 0 0}" +
      "#modal.pbPlanModal .btn[disabled]{opacity:.45;cursor:not-allowed}";
    (document.head || document.documentElement).appendChild(st);
  }

  var box = null;

  function close() {
    var w = document.getElementById("modalWrap");
    var m = document.getElementById("modal");
    if (w) w.classList.remove("on");
    if (m) { m.classList.remove("pbPlanModal"); m.innerHTML = ""; }
  }

  function msg(text, kind) {
    var m = document.querySelector("#modal .pbMsg");
    if (!m) return;
    m.className = "pbMsg show " + (kind || "wait");
    m.textContent = text;
  }

  function open(tier) {
    injectCss();
    var p = period();
    var price = PRICES[tier][p === "y" ? "y" : "m"];
    var planName = lang() === "en" ? NAMES[tier].en : NAMES[tier].ar;
    var wrap = document.getElementById("modalWrap");
    var modal = document.getElementById("modal");
    if (!wrap || !modal) return;

    modal.className = "modal card pbPlanModal";
    modal.innerHTML =
      "<h3>" + L("تأكيد الشراء", "Confirm purchase") + "</h3>" +
      '<div class="sub">' + L("اختر السيرفر بعدين راجع التفاصيل.", "Pick the server, then review the details.") + "</div>" +
      '<div class="pbGl">' + L("السيرفر", "Server") + "</div>" +
      '<div class="pbGrows"></div>' +
      '<div class="pbGplan" style="display:none"></div>' +
      '<div class="kv"><span>' + L("الباقة", "Package") + "</span><b>" + planName + " · " + (p === "y" ? L("سنوي", "yearly") : L("شهري", "monthly")) + "</b></div>" +
      '<div class="kv"><span>' + L("السعر", "Price") + '</span><b>' + num(price) + '<span class="diamond"></span></b></div>' +
      '<div class="kv"><span>' + L("رصيدك بعد الشراء", "Balance after") + '</span><b class="pbAfter">…</b></div>' +
      '<div class="kv"><span>' + L("المدة", "Period") + "</span><b>" + (p === "y" ? L("سنة كاملة (365 يوم)", "A full year (365 days)") : L("شهر (30 يوم)", "One month (30 days)")) + "</b></div>" +
      '<div class="kv" style="display:none"><span style="color:var(--danger)">' + L("رصيدك ما يكفي", "Not enough balance") + "</span><b></b></div>" +
      '<div class="pbMsg"></div>' +
      '<div class="actions">' +
      '<button class="btn btn-ghost" type="button" data-pbcancel="1">' + L("إلغاء", "Cancel") + "</button>" +
      '<button class="btn btn-primary" type="button" data-pbbuy="1" data-label="' + L("تأكيد الشراء", "Confirm purchase") + '">' + L("تأكيد الشراء", "Confirm purchase") + "</button>" +
      "</div>";
    wrap.classList.add("on");

    modal.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("[data-pbcancel]")) { close(); return; }
      var gr = ev.target && ev.target.closest ? ev.target.closest("[data-pbg]") : null;
      if (gr) {
        var id = gr.getAttribute("data-pbg");
        for (var i = 0; i < (GUILDS || []).length; i++) {
          if (String(GUILDS[i].id) === String(id)) { PICK = GUILDS[i]; break; }
        }
        paintGuilds();
        if (PICK) guildPlan(PICK.id);
        return;
      }
      if (ev.target && ev.target.closest && ev.target.closest("[data-pbbuy]")) { confirmBuy(tier, p); }
    });

    loadGuilds();
    loadBalance(price);
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function lockConfirm(off) {
    var b = document.querySelector("#modal [data-pbbuy]");
    if (!b) return;
    b.disabled = !!off;
    b.style.opacity = off ? ".45" : "";
    b.style.cursor = off ? "not-allowed" : "";
  }
  function currentGuildId() {
    try {
      var S = window.S || {};
      var c = S.guildId || S.gid || S.current || S.guild;
      if (c && typeof c === "object") c = c.id;
      if (c) return String(c);
    } catch (e) {}
    try {
      var m = String(location.hash || "").match(/#\/servers?\/(\d{5,25})/);
      if (m) return m[1];
    } catch (e) {}
    try {
      var h = String(location.hash || "");
      if (h.indexOf("guild=") > 0) {
        var m2 = h.match(/guild=(\d{5,25})/);
        if (m2) return m2[1];
      }
    } catch (e) {}
    return "";
  }
  function paintGuilds() {
    var box = document.querySelector("#modal .pbGrows");
    if (!box) return;
    if (!GUILDS || !GUILDS.length) {
      box.innerHTML = '<div class="pbGnone">' + L("ما عندك سيرفر أنت أدمن فيه. صرت أدمن في سيرفر بعدها ارجع.", "You are not an admin of any server yet. Become one, then come back.") + "</div>";
      lockConfirm(true);
      return;
    }
    box.innerHTML = GUILDS.map(function (g) {
      var on = PICK && String(PICK.id) === String(g.id) ? " on" : "";
      return '<button type="button" class="pbGrow' + on + '" data-pbg="' + esc(g.id) + '">' +
        (g.icon ? '<img src="' + esc(g.icon) + '" alt="">' : '<span class="pbGph"></span>') +
        "<b>" + esc(g.name || "—") + "</b></button>";
    }).join("");
    lockConfirm(!PICK);
  }
  function guildPlan(id) {
    var row = document.querySelector("#modal .pbGplan");
    if (!row) return;
    row.style.display = "none";
    row.textContent = "";
    GPLAN = null;
    var tk = token();
    if (!tk || !id) return;
    fetch(api() + "/api/plans/state?guild=" + encodeURIComponent(id), { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var gp = d && d.guild_plan;
        if (!gp || !gp.tier) return;
        GPLAN = gp;
        var nm = gp.tier === "premium" ? NAMES.premium : NAMES.plus;
        row.textContent = L("هذا السيرفر عليه " + (lang() === "en" ? nm.en : nm.ar) + " حتى " + dateStr(gp.until) + ".",
                            "This server has " + nm.en + " until " + dateStr(gp.until) + ".");
        row.style.display = "block";
      })
      .catch(function () {});
  }
  function loadGuilds() {
    var tk = token();
    if (!tk) {
      GUILDS = [];
      paintGuilds();
      return;
    }
    var cached = null;
    try { cached = (window.S && window.S.guilds) || null; } catch (e) {}
    if (cached && cached.length) {
      GUILDS = cached;
      var pre = currentGuildId();
      PICK = null;
      for (var i = 0; i < GUILDS.length; i++) {
        if (pre && String(GUILDS[i].id) === String(pre)) { PICK = GUILDS[i]; break; }
      }
      if (!PICK && GUILDS.length === 1) PICK = GUILDS[0];
      paintGuilds();
      if (PICK) guildPlan(PICK.id);
      return;
    }
    fetch(api() + "/api/guilds", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var list = (d && (d.guilds || d.list)) || [];
        GUILDS = list.filter(function (g) { return g && (g.admin || g.manage); });
        var pre = currentGuildId();
        PICK = null;
        for (var i = 0; i < GUILDS.length; i++) {
          if (pre && String(GUILDS[i].id) === String(pre)) { PICK = GUILDS[i]; break; }
        }
        if (!PICK && GUILDS.length === 1) PICK = GUILDS[0];
        paintGuilds();
        if (PICK) guildPlan(PICK.id);
      })
      .catch(function () {
        GUILDS = [];
        paintGuilds();
      });
  }

  function loadBalance(price) {
    var tk = token();
    if (!tk) return;
    fetch(api() + "/api/plans/state", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var b = document.querySelector("#modal .pbAfter");
        if (!b || !d) return;
        var bal = Number(d.balance) || 0;
        var after = bal - price;
        b.textContent = num(after);
        var dia = document.createElement("span"); dia.className = "diamond"; b.appendChild(dia);
        if (after < 0) b.style.color = "var(--danger)";
        var row = document.querySelector("#modal .kv[style*=\"display:none\"]");
        if (row && after < 0) row.style.display = "flex";
      })
      .catch(function () {});
  }

  function confirmBuy(tier, p) {
    var tk = token();
    if (!tk) { msg(L("سجّل دخولك أول، بعدها تكمّل الشراء.", "Sign in first, then complete the purchase."), "err"); return; }
    if (!PICK) {
      msg(L("اختر السيرفر أول — الباقة تنزل على سيرفر واحد.", "Pick the server first — the plan goes to one server."), "err");
      return;
    }
    var btn = document.querySelector("#modal [data-pbbuy]");
    if (btn) { btn.disabled = true; btn.textContent = L("جاري التنفيذ…", "Working…"); }
    msg(L("أرسلنا طلبك. البوت يخصم ويؤكد خلال ثوانٍ.", "Request sent. The bot charges and confirms within seconds."), "wait");

    fetch(api() + "/api/plans/buy", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + tk },
      body: JSON.stringify({ tier: tier, period: p === "y" ? "yearly" : "monthly", guild_id: String(PICK.id) })
    })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (res) {
        if (res.s === 404) { done(L("الشراء مو موصول بالبوت بعد.", "Buying is not connected to the bot yet."), "err", btn); return; }
        if (res.j && res.j.error === "not_manager") { done(L("ما تقدر تشتري لهذا السيرفر — لازم تكون أدمن فيه.", "You cannot buy for this server — you must be an admin there."), "err", btn); return; }
        if (res.j && res.j.error === "no_guild") { done(L("اختر السيرفر أول.", "Pick the server first."), "err", btn); return; }
        if (res.s === 401) { done(L("جلستك انتهت. سجّل دخولك من جديد.", "Your session expired. Please sign in again."), "err", btn); return; }
        if (res.s >= 500) { done(L("صار خطأ عندنا. ما انخصم منك شيء، جرّب بعد شوي.", "Something failed on our side. Nothing was charged, try again shortly."), "err", btn); return; }
        if (res.j && res.j.error === "bad_tier") { done(L("الباقة غير معروفة.", "Unknown package."), "err", btn); return; }
        poll(0, btn);
      })
      .catch(function () { done(L("ما وصلنا رد. تأكد من اتصالك وجرّب.", "No response. Check your connection and try again."), "err", btn); });
  }

  function poll(n, btn) {
    if (!document.querySelector("#modal .pbMsg")) return;
    if (n > 15) { done(L("الطلب ما تأكد بعد. رصيدك ما تغيّر، وتراجع صفحة الباقات بعد شوي.", "The request has not confirmed yet. Your balance is unchanged; check the packages page shortly."), "err", btn); return; }
    var tk = token();
    var q = PICK ? ("?guild=" + encodeURIComponent(PICK.id)) : "";
    fetch(api() + "/api/plans/state" + q, { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var b = document.querySelector("#modal .pbAfter");
        if (b && d && d.balance !== undefined) { b.textContent = num(d.balance); var _d=document.createElement("span"); _d.className="diamond"; b.appendChild(_d); }
        if (d && d.pending) { setTimeout(function () { poll(n + 1, btn); }, 2000); return; }
        var last = d && d.last;
        if (!last) { setTimeout(function () { poll(n + 1, btn); }, 2000); return; }
        if (last.status === "done") {
          done(L("تم. سيرفر «" + (PICK ? PICK.name : "") + "» عليه الباقة حتى " + dateStr(last.until) + "، ورصيدك الآن " + num(d.balance) + " دايموند.",
                 "Done. «" + (PICK ? PICK.name : "") + "» has the plan until " + dateStr(last.until) + ", and your balance is now " + num(d.balance) + " diamonds."), "ok", btn, true);
          return;
        }
        var why = String(last.error || "");
        if (why === "poor") {
          var need = Number(last.price) || 0;
          var have = Number(d.balance) || 0;
          var short = Math.max(0, need - have);
          done(L("رصيدك ما يكفي: تحتاج " + num(need) + " وعندك " + num(have) + ". ينقصك " + num(short) + " دايموند — تزيده من متجر الدايموند. سيرفر «" + (PICK ? PICK.name : "") + "» ما عليه شيء وما انخصم منك.",
                 "Not enough diamonds: you need " + num(need) + " and have " + num(have) + ". You are " + num(short) + " short — top up from the diamond shop. «" + (PICK ? PICK.name : "") + "» got nothing and nothing was charged."), "err", btn);
        } else if (why === "already_active") {
          done(L("عندك باقة فعّالة بالفعل. تمديدها يصير بعد ما تنتهي أو من صفحة الإدارة.", "You already have an active package. It can be extended when it ends or from the management page."), "err", btn);
        } else if (why === "price_mismatch") {
          done(L("تغيّر سعر الباقة قبل التنفيذ، وما انخصم منك شيء. جرّب مرة ثانية.", "The price changed before it went through and nothing was charged. Try again."), "err", btn);
        } else if (why === "bad_user") {
          done(L("ما قدرنا نتحقق من حسابك. سجّل دخولك من جديد.", "We could not verify your account. Please sign in again."), "err", btn);
        } else {
          done(L("ما تم الشراء، وما انخصم منك شيء. جرّب بعد شوي.", "The purchase did not go through and nothing was charged. Try again shortly."), "err", btn);
        }
      })
      .catch(function () { setTimeout(function () { poll(n + 1, btn); }, 2500); });
  }

  function done(text, kind, btn, refresh) {
    msg(text, kind);
    if (btn) { btn.disabled = false; btn.textContent = kind === "ok" ? L("تم", "Done") : (btn.getAttribute("data-label") || L("تأكيد الشراء", "Confirm purchase")); }
    if (refresh) setTimeout(function () { close(); try { window.location.reload(); } catch (e) {} }, 2200);
  }

  document.addEventListener("click", function (ev) {
    try {
      var card = ev.target && ev.target.closest ? ev.target.closest("[data-plan]") : null;
      if (!card) return;
      open(card.getAttribute("data-plan"));
    } catch (e) {}
  });
  document.addEventListener("keydown", function (ev) {
    try {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      var card = ev.target && ev.target.closest ? ev.target.closest("[data-plan]") : null;
      if (!card) return;
      ev.preventDefault();
      open(card.getAttribute("data-plan"));
    } catch (e) {}
  });
})();

/* ---- patch56.js ---- */
/* PromoBot patch56 — باقات السيرفر: شِعار كل سيرفر من باقته، ونصوص تتكلم عن السيرفر
   ---------------------------------------------------------------------------------------------
   يقرأ /api/plans/guilds مرة واحدة، ويضبط شِعار كل صف في صفحة السيرفرات على باقة ذلك السيرفر
   (بلس أو بريميوم)، ويخفي الشِعار وشرح «البريميوم على حسابك يغطي هذا السيرفر» عن أي سيرفر ما عليه
   باقة. ويصلّح جملتين تقولان إن الباقة تغطي كل السيرفرات.
   لا يلمس لوحة الشراء ولا أي نداء كتابة.
*/
(function () {
  if (window.__pbGuild56) return;
  window.__pbGuild56 = 1;

  var PLANS = null, ASKED = 0, WALKED = 0;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function token() {
    try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; }
  }
  function dstr(ms) {
    try {
      var d = new Date(Number(ms));
      var m = d.getMonth() + 1, day = d.getDate();
      return day + "/" + m + "/" + d.getFullYear();
    } catch (e) { return ""; }
  }

  function swapText(from, to) {
    if (!from || document.body.innerText.indexOf(from) < 0) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeValue && n.nodeValue.indexOf(from) >= 0) n.nodeValue = n.nodeValue.split(from).join(to);
    }
  }

  function copyFixes() {
    swapText("المزايا مفتوحة في كل سيرفر تملكه", "على حسابك");
    swapText("اختر كم رد مساعد ياخذ كل سيرفر تملكه في اليوم",
             "اختر الباقة والسيرفر — كل باقة تنزل على سيرفر واحد تديره");
  }

  function gidOf(card) {
    var b = card.querySelector("[data-manage]");
    if (b) {
      var v = String(b.getAttribute("data-manage") || "");
      if (/^\d{5,25}$/.test(v)) return v;
    }
    var img = card.querySelector("img.gicon");
    var m = img ? String(img.getAttribute("src") || "").match(/\/icons\/(\d{5,25})\//) : null;
    return m ? m[1] : "";
  }

  function setBadge(badge, txt) {
    if (!badge) return;
    if (!badge.__pbOrig) badge.__pbOrig = badge.innerHTML;
    badge.innerHTML = badge.__pbOrig.replace(/بريميوم|بلس/g, txt);
    badge.style.display = "";
  }

  function paint() {
    copyFixes();
    var cards = document.querySelectorAll("#view .card.guild");
    if (!cards.length) return;
    if (!PLANS) {
      if (!ASKED || Date.now() - ASKED > 60000) loadPlans();
      return;
    }
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i], id = gidOf(card);
      if (!id) continue;
      var plan = PLANS[id] || null;
      var badge = card.querySelector(".gname .tag.bot");
      var chip = card.querySelector(".gsub .p2-chip");
      if (plan && plan.tier) {
        setBadge(badge, plan.tier === "plus" ? "بلس" : "بريميوم");
        if (chip) {
          chip.style.display = "";
          chip.setAttribute("title", "باقة هذا السيرفر حتى " + dstr(plan.until));
        }
      } else {
        if (badge) badge.style.display = "none";
        if (chip) chip.style.display = "none";
      }
    }
  }

  function loadPlans() {
    var tk = token();
    if (!tk) return;
    ASKED = Date.now();
    fetch(api() + "/api/plans/guilds", { headers: { authorization: "Bearer " + tk } })
      .then(function (r) { return r.json(); })
      .then(function (d) { PLANS = (d && d.plans) || {}; paint(); })
      .catch(function () {});
  }

  var LAST = 0, T = null;
  function soon() {
    var now = Date.now(), gap = 400;
    if (now - LAST >= gap) { LAST = now; paint(); return; }
    if (T) return;
    T = setTimeout(function () { T = null; LAST = Date.now(); paint(); }, gap - (now - LAST));
  }
  var ticks = 0;
  var iv = setInterval(function () { soon(); if (++ticks > 30) clearInterval(iv); }, 400);

  var root = document.getElementById("view") || document.body;
  try {
    new MutationObserver(soon).observe(root, { childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener("click", soon);
  window.addEventListener("hashchange", function () { PLANS = null; ASKED = 0; soon(); });
  soon();
})();

/* ---- admin2.js ---- */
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

/* ---- admin3.js ---- */
/* PromoBot admin3 — يجمّع لوحة الأدمن الطويلة في تابات، ويوحّد الأرقام والأزرار.
   ما يغيّر أي بيانات: يعيد ترتيب ما رسمه الموقع فقط، ويشتغل مرة وحدة لكل رسم. */
(function () {
  if (window.__pbAdm3) return;
  window.__pbAdm3 = 1;
  var BAR = "pbAdm3Bar";
  var KEY = "promobot_admin_tab";
  var GROUPS = [
    { id: "plans", label: "الباقات", match: ["البريميوم", "باقة المساعد"] },
    { id: "general", label: "عام", match: ["شارات خاصة", "رسالة للشراكات"] },
    { id: "economy", label: "اقتصادي", match: ["أدوات المشاريع", "المتجر"] },
    { id: "tools", label: "أدوات", match: ["الأكواد", "نقاط الخبرة", "إرسال بريد"] },
    { id: "log", label: "السجل", match: ["آخر العمليات"] }
  ];

  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  var ARD = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function toAr(s) { return en() ? s : String(s).replace(/[0-9]/g, function (c) { return ARD[Number(c)]; }); }

  function css() {
    if (document.getElementById("pbAdm3Css")) return;
    var st = document.createElement("style");
    st.id = "pbAdm3Css";
    st.textContent =
      "#" + BAR + "{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 16px;position:sticky;top:0;z-index:5;background:linear-gradient(180deg,rgba(10,15,12,.98),rgba(10,15,12,.86));padding:10px 0;border-bottom:1px solid rgba(60,220,120,.14)}" +
      "#" + BAR + " button{border:1px solid rgba(60,220,120,.22);background:rgba(20,28,23,.9);color:#cfe8d8;border-radius:11px;padding:9px 18px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}" +
      "#" + BAR + " button.on{background:#22e06a;color:#04140a;border-color:#22e06a}" +
      ".ad3-danger{background:rgba(255,90,90,.16)!important;color:#ffb3b3!important;border:1px solid rgba(255,90,90,.45)!important}" +
      ".ad3-primary{background:#22e06a!important;color:#04140a!important;border:0!important;font-weight:800!important}" +
      ".ad3-hidden{display:none!important}";
    document.head.appendChild(st);
  }

  function headText(el) { return String(el.textContent || "").replace(/\s+/g, " ").trim(); }

  function groupOf(el) {
    var t = headText(el).slice(0, 60);
    for (var i = 0; i < GROUPS.length; i++) {
      for (var j = 0; j < GROUPS[i].match.length; j++) {
        if (t.indexOf(GROUPS[i].match[j]) === 0 || t.indexOf(GROUPS[i].match[j]) >= 0 && t.indexOf(GROUPS[i].match[j]) < 12) return GROUPS[i].id;
      }
    }
    return null;
  }

  function styleButtons(root) {
    var btns = root.querySelectorAll("button");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.getAttribute("data-ad3")) continue;
      var t = String(b.textContent || "").trim();
      if (!t) continue;
      if (/^(إزالة|حذف|إلغاء|سحب|رفض)/.test(t)) b.classList.add("ad3-danger");
      else if (/^(منح|تطبيق|إضافة|تنفيذ|إرسال|تعيين|اعتماد|زيادة)/.test(t)) b.classList.add("ad3-primary");
      b.setAttribute("data-ad3", "1");
    }
  }

  // أرقام عربية داخل النصوص الظاهرة فقط (ما نلمس الحقول ولا القيم)
  function arabicDigits(root) {
    if (en()) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (/^(INPUT|TEXTAREA|OPTION|SCRIPT|STYLE)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest("bdi")) return NodeFilter.FILTER_REJECT;
        return /[0-9]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) { n.nodeValue = toAr(n.nodeValue); });
  }

  // المعرّفات الرقمية الطويلة تُعزل اتجاهيًا
  function isolateIds(root) {
    var els = root.querySelectorAll("td, span, div, small, p");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length) continue;
      var t = String(el.textContent || "").trim();
      if (!/^\d{15,25}$/.test(t)) continue;
      el.setAttribute("dir", "ltr");
      el.style.unicodeBidi = "isolate";
    }
  }


  // أي شريط فاضي أعلى الصفحة (هيرو ما رسم) يحمل اسم اللوحة وعدد السيرفرات
  function fillEmpty(view) {
    try {
      var kids = Array.prototype.slice.call(view.children);
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (el.id === BAR) continue;
        if (el.getAttribute("data-ad3-hero")) continue;
        var t = headText(el);
        if (t) continue;
        if (el.querySelector("input,select,textarea,button")) continue;
        var servers = document.querySelectorAll("#pbAdm2RootBox option").length;
        el.setAttribute("data-ad3-hero", "1");
        el.classList.add("ad3-hero");
        el.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">' +
          '<div><div style="font-size:16px;font-weight:800;color:#e6f7ec">' + (en() ? "Admin dashboard" : "لوحة الأدمن") + "</div>" +
          '<div style="font-size:12px;color:#8fa898;margin-top:4px">' + (en() ? "Every owner tool in one place" : "كل أدوات المالك في مكان واحد") + "</div></div>" +
          (servers ? '<div style="font-size:12px;color:#7ff0a8;background:rgba(34,224,106,.14);border-radius:999px;padding:5px 12px">' + toAr(servers) + (en() ? " servers" : " سيرفر") + "</div>" : "") +
          "</div>";
        break;
      }
    } catch (e) {}
  }

  function build(view) {
    var kids = Array.prototype.slice.call(view.children);
    var title = null, panels = [];
    kids.forEach(function (el) {
      if (el.id === BAR) return;
      var t = headText(el);
      if (!title && /لوحة الأدمن/.test(t) && (el.className || "").indexOf("head") >= 0) { title = el; return; }
      var g = groupOf(el);
      if (g) panels.push({ el: el, group: g });
    });
    if (!panels.length) return false;

    var bar = document.getElementById(BAR);
    if (!bar) {
      bar = document.createElement("div");
      bar.id = BAR;
    }
    var wanted = {};
    GROUPS.forEach(function (g) { wanted[g.id] = 0; });
    panels.forEach(function (p) { wanted[p.group] += 1; });
    bar.innerHTML = GROUPS.filter(function (g) { return wanted[g.id]; }).map(function (g) {
      return '<button type="button" data-tab="' + g.id + '">' + g.label + "</button>";
    }).join("");

    var active = "";
    try { active = localStorage.getItem(KEY) || ""; } catch (e) {}
    if (!wanted[active]) active = GROUPS.filter(function (g) { return wanted[g.id]; })[0].id;

    function show(id) {
      panels.forEach(function (p) { p.el.classList.toggle("ad3-hidden", p.group !== id); });
      Array.prototype.forEach.call(bar.querySelectorAll("button"), function (b) {
        b.classList.toggle("on", b.getAttribute("data-tab") === id);
      });
      try { localStorage.setItem(KEY, id); } catch (e) {}
    }
    Array.prototype.forEach.call(bar.querySelectorAll("button"), function (b) {
      b.onclick = function () { show(b.getAttribute("data-tab")); };
    });

    // العنوان أول، والتابات تحته مباشرة
    if (title) {
      if (view.firstChild !== title) view.insertBefore(title, view.firstChild);
      if (title.nextSibling !== bar) view.insertBefore(bar, title.nextSibling);
    } else if (view.firstChild !== bar) {
      view.insertBefore(bar, view.firstChild);
    }
    show(active);
    return true;
  }

  function run() {
    try {
      if (String(location.hash || "").indexOf("#/admin") !== 0) return;
      var view = document.getElementById("view");
      if (!view) return;
      css();
      if (!build(view)) return;
      fillEmpty(view);
      styleButtons(view);
      arabicDigits(view);
      isolateIds(view);
    } catch (e) {}
  }

  try {
    var viewEl = document.getElementById("view");
    if (viewEl && window.MutationObserver) new MutationObserver(function () { setTimeout(run, 60); }).observe(viewEl, { childList: true });
  } catch (e) {}
  window.addEventListener("hashchange", function () { setTimeout(run, 120); });
  try { [200, 600, 1200, 2400, 4000].forEach(function (t) { setTimeout(run, t); }); } catch (e) {}
  try { setInterval(run, 1500); } catch (e) {}
})();

/* ---- patch54.js ---- */
/* PromoBot patch54 — طبقة الشكل الموحّد (نفس هوية صفحة الباقات)
   ---------------------------------------------------------------------------------------------
   ما تعيد بناء أي صفحة: تضبط الشكل فقط عبر CSS على العناصر الموجودة أصلًا في التطبيق
   (.card، .head، .grid، .stat، .list، .btn …). الصفحات تحتفظ ببياناتها ووظائفها،
   والبصمة تصير واحدة: نفس الأخضر، نفس الاستدارة، نفس المسافات، نفس عنوان القسم بالبار.
   كل قاعدة هنا بلا !important إلا لمواضع لازم تغلب ستايل التطبيق.
*/
(function () {
  if (window.__pbTheme54) return;
  window.__pbTheme54 = 1;

  var CSS = [
    /* ---------- عنوان القسم: بار أخضر + عنوان أكبر + سطر فرعي ---------- */
    "#view .head{display:flex;flex-direction:column;align-items:stretch;gap:6px;margin:6px 2px 18px;position:relative}",
    "#view .head>div{width:100%;max-width:none;text-align:start}",
    "#view .head h2,#view .head p,#view .head .chip{margin-inline:0}",
    "#view .head>*:not(:first-child){margin-inline-start:0;align-self:flex-start}",
    "#view .head .count{align-self:flex-start;margin-inline:0;order:3}",
    "#view .head h2{font-size:19px;font-weight:900;letter-spacing:-.2px;margin:0;line-height:1.35}",
    "#view .head p{font-size:12px;color:var(--muted);line-height:1.95;margin:0;max-width:560px}",
    "#view .head .count{font-size:11px;color:var(--muted);font-weight:700}",

    /* ---------- البطاقات: نفس استدارة صفحة الباقات وحدودها وتدرّجها ---------- */
    "#view .card{border-radius:22px;border:1px solid rgba(0,255,94,.20);",
    "background:linear-gradient(165deg,rgba(0,255,94,.055),rgba(255,255,255,.012) 42%,rgba(0,0,0,0) 74%),#0a1510;",
    "box-shadow:0 14px 34px rgba(0,0,0,.45);padding:20px}",
    "#view .card.pad{padding:20px}",
    "#view .card + .card{margin-top:16px}",

    /* ---------- بطاقة الهيرو في الرئيسية ---------- */
    "#view .card.hero{padding:24px 22px 20px;border-radius:24px;position:relative;overflow:hidden;",
    "background:linear-gradient(160deg,rgba(0,255,94,.10),rgba(0,255,94,.02) 46%,rgba(0,0,0,0) 78%),#08130d}",
    "#view .card.hero:after{content:'';position:absolute;inset:auto -25% -70% -25%;height:190px;",
    "background:radial-gradient(closest-side,rgba(0,255,94,.16),transparent);pointer-events:none}",
    "#view .balance-label{font-size:10.5px;letter-spacing:.5px;font-weight:800;text-transform:uppercase;color:var(--neon);opacity:.9}",
    "#view .balance{font-size:clamp(40px,12vw,58px);font-weight:900;letter-spacing:-1.5px;line-height:1.1}",

    /* ---------- شبكة الإحصاءات: خانات أوسع وأنظف ---------- */
    "#view .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}",
    "@media(min-width:880px){#view .grid{grid-template-columns:repeat(4,minmax(0,1fr))}}",
    "#view .card.stat{padding:18px 16px;border-radius:20px;display:flex;flex-direction:column;gap:6px;min-height:96px;justify-content:center}",
    "#view .card.stat .k{font-size:11px;color:var(--muted);line-height:1.7}",
    "#view .card.stat .v{font-size:24px;font-weight:900;line-height:1.1;letter-spacing:-.5px}",
    "#view .card.stat .s{font-size:10.5px;color:var(--muted);line-height:1.6}",

    /* ---------- القوائم (السيرفرات، المتجر، التذاكر): صفوف بمسافة حقيقية ---------- */
    "#view .list{display:flex;flex-direction:column;gap:14px}",
    /* #/top: نفس الصف ونفس الاستدارة، المسافة بين الصفوف فقط أضيق */
    "html[data-pbtop] #view .list{gap:8px}",
    "html[data-pbtop] #view .list .card{margin-block:0}",
    "html[data-pbtop] #view .grid{gap:10px}",
    "#view .card.guild{padding:16px 18px;border-radius:20px;display:flex;align-items:center;gap:14px}",
    "#view .gname{font-size:14.5px;font-weight:800}",

    /* ---------- بطاقة الحالة ---------- */
    "#view .pv-status{border-radius:22px;border:1px solid rgba(0,255,94,.20);padding:18px;",
    "background:linear-gradient(165deg,rgba(0,255,94,.06),rgba(0,0,0,0) 70%),#0a1510;margin-bottom:16px}",
    "#view .pv-badge{border-radius:20px;font-weight:800}",

    /* ---------- الأزرار ---------- */
    "#view .btn{border-radius:14px;font-weight:800;padding:12px 18px;border:1px solid rgba(0,255,94,.22)}",
    "#view .btn.btn-primary{background:var(--neon);color:#04170c;border-color:transparent;box-shadow:0 10px 26px rgba(0,255,94,.26)}",
    "#view .btn.btn-ghost{background:rgba(255,255,255,.03)}",

    /* ---------- فواصل داخل البطاقات ---------- */
    "#view .card .divider,#view .card hr{border-color:rgba(0,255,94,.12)}",

    /* ---------- الجوال ---------- */
    "@media(max-width:560px){#view .head h2{font-size:17px}#view .card{padding:18px}#view .card.stat{min-height:88px}",
    "#view .grid{gap:12px}#view .card.hero{padding:20px 18px 17px}}"
  ].join("");

  function inject() {
    if (document.getElementById("pbThemeCss54")) return;
    var st = document.createElement("style");
    st.id = "pbThemeCss54";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* #/top: الشكل الجديد يبقى، وتضيق المسافة بين الصفوف فقط */
  var TOP = /^#\/top(\/|$|\?)/i;
  function scope() {
    var st = document.getElementById("pbThemeCss54");
    if (st) st.disabled = false;
    var top = TOP.test(String(location.hash || ""));
    document.documentElement.setAttribute("data-pbtheme", "on");
    if (top) document.documentElement.setAttribute("data-pbtop", "1");
    else document.documentElement.removeAttribute("data-pbtop");
  }
  function apply() { inject(); scope(); }

  apply();
  window.addEventListener("hashchange", function () { setTimeout(apply, 40); setTimeout(apply, 300); });
  setInterval(scope, 700);
  [200, 900, 2000, 4000].forEach(function (d) { setTimeout(apply, d); });
})();
