/* PromoBot — صفحة بطاقة البروفايل: الأغراض (خلفية/إطار/سيارة) + الشارات + الوصف
   مع معاينة حيّة وحفظ واحد عبر /api/profile/card/save. عربي/إنجليزي. */
(function () {
  if (window.__pbCardUI) return;
  window.__pbCardUI = 1;

  var STORE = "#/shop";
  var MAXB = 4;
  var S = {
    me: null, shop: null, premium: false,
    eq: {}, badges: {}, bio: "", color: "#FFD700",
    busy: false, err: "", ok: "", real: null, realBusy: false, dirty: false
  };

  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function onProfile() { return String(location.hash || "").indexOf("#/profile") === 0 || window.__pbForceProfile === 1; }

  function call(path, opts) {
    if (typeof window.api === "function") return window.api(path, opts);
    var tok = "";
    try { tok = localStorage.getItem("promobot_token") || ""; } catch (e) {}
    var h = { "content-type": "application/json" };
    if (tok) h.authorization = "Bearer " + tok;
    return fetch("https://promobot.mohammed3032011q.workers.dev" + path, {
      method: (opts && opts.method) || "GET", headers: h, body: opts && opts.body, credentials: "include", cache: "no-store"
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, data: j }; }); });
  }

  var TIER_COLOR = { common: "#9aa4b2", uncommon: "#4ade80", rare: "#60a5fa", epic: "#c084fc", legend: "#fbbf24" };
  var TIER_BG = {
    common: "linear-gradient(135deg,#1a2530,#0d1418)",
    uncommon: "linear-gradient(135deg,#122a24,#0b1a16)",
    rare: "linear-gradient(135deg,#16233f,#0b1220)",
    epic: "linear-gradient(135deg,#2a1638,#140a1c)",
    legend: "linear-gradient(135deg,#33260a,#1a1205)"
  };
  var CAR_SVG = '<svg viewBox="0 0 64 28" width="64" height="28" fill="currentColor"><path d="M6 20h52c1 0 2-1 2-2v-4c0-2-2-3-3-3l-6-1-6-5c-1-1-2-1-3-1H24c-1 0-2 0-3 1l-6 5-6 1c-2 0-3 1-3 3v4c0 1 1 2 2 2zm6-2a4 4 0 110-8 4 4 0 010 8zm40 0a4 4 0 110-8 4 4 0 010 8z"/></svg>';
  var SHIELD = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/></svg>';
  var LOCK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>';


  var NAME_EN = {
    car_v1: "Pulse", car_v2: "Arrow", car_v3: "Cloud", car_v4: "Meteor", car_v5: "Cheetah", car_v6: "Crown",
    "classic-coupe": "Classic", convertible: "Convertible", "electric-coupe": "Bolt", "luxury-sedan": "Limo",
    "luxury-coupe": "Ruby", suv: "Mountain", "electric-gt": "Thunder", "track-hypercar": "Track", supercar: "Legend",
    frame_1: "Copper frame", frame_2: "Silver frame", frame_3: "Gold frame", frame_4: "Neon frame", frame_5: "Royal frame",
    bg_1: "Sunset", bg_2: "City", bg_3: "Space", bg_4: "Storm",
    fx_1: "Shine", fx_2: "Particles", fx_3: "Halo",
    badge_1: "Founder member", badge_2: "Legend", badge_3: "Star",
    partner: "Partner", developer: "Developer", founder: "Founder", verified: "Verified", staff: "Staff", premium: "Premium"
  };
  function nm(o) { return AR() ? (o.name || "") : (NAME_EN[o.id] || o.nameEn || o.name || ""); }

  function itemById(id) {
    var list = (S.shop && S.shop.items) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function owned(id) { return ((S.shop && S.shop.owned) || []).indexOf(id) > -1; }

  function host() {
    var sw = document.getElementById("pbSw");
    if (!sw) return null;
    var sec = sw.closest ? sw.closest("section") : null;
    return sec && sec.parentElement ? sec.parentElement : null;
  }

  function chip(it, slot) {
    var have = owned(it.id);
    var on = S.eq[slot] === it.id;
    var c = TIER_COLOR[it.tier] || "#9aa4b2";
    var label = nm(it);
    return '<button type="button" data-act="eq" data-slot="' + esc(slot) + '" data-id="' + esc(it.id) + '"' + (have ? "" : ' data-locked="1"')
      + ' style="position:relative;display:flex;align-items:center;gap:6px;padding:7px 10px;border-radius:10px;font-size:12px;cursor:pointer;'
      + 'border:1px solid ' + (on ? c : "rgba(255,255,255,.12)") + ';background:' + (on ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.03)") + ';'
      + 'color:' + (have ? "#e7edf3" : "#7b8695") + '">'
      + (have ? "" : '<span style="opacity:.8;display:flex">' + LOCK + "</span>")
      + esc(label)
      + (on ? '<span style="color:' + c + ';font-size:10px">●</span>' : "")
      + "</button>";
  }

  function section(title, sub, body) {
    return '<section class="card pad" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:8px"><b style="font-size:13.5px">' + esc(title) + "</b></div>"
      + (sub ? '<div style="font-size:11.5px;color:var(--muted,#9aa4b2);margin-top:3px">' + esc(sub) + "</div>" : "")
      + '<div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:10px">' + body + "</div></section>";
  }

  function badgeRow(b) {
    var on = !!S.badges[b.id];
    var shown = 0;
    for (var k in S.badges) if (S.badges[k]) shown++;
    var locked = !on && shown >= MAXB;
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid rgba(255,255,255,.07)' + (locked ? ";opacity:.5" : "") + '">'
      + '<span style="color:' + (on ? "var(--neon,#00E356)" : "#6f7a88") + ';display:flex">' + SHIELD + "</span>"
      + '<b style="font-size:12.5px">' + esc(nm(b)) + "</b>"
      + '<button type="button" data-act="badge" data-id="' + esc(b.id) + '" aria-pressed="' + (on ? "true" : "false") + '"' + (locked ? " disabled" : "")
      + ' aria-label="' + esc(b.name) + '" style="margin-inline-start:auto;position:relative;width:40px;height:23px;border-radius:999px;border:1px solid '
      + (on ? "rgba(0,227,86,.6)" : "rgba(255,255,255,.18)") + ";background:" + (on ? "rgba(0,227,86,.35)" : "rgba(255,255,255,.08)")
      + ";cursor:" + (locked ? "not-allowed" : "pointer") + '">'
      + '<i style="position:absolute;top:2px;' + (on ? "inset-inline-start:19px" : "inset-inline-start:2px") + ';width:17px;height:17px;border-radius:50%;background:' + (on ? "#00E356" : "#9aa4b2") + '"></i></button></div>';
  }

  function previewCard() {
    var bg = itemById(S.eq.bg), fr = itemById(S.eq.frame), car = itemById(S.eq.car);
    var bgc = bg ? (TIER_BG[bg.tier] || TIER_BG.common) : "linear-gradient(135deg,#151c24,#0b1016)";
    var frc = fr ? (TIER_COLOR[fr.tier] || "#2a3542") : "rgba(255,255,255,.14)";
    var glow = fr && (fr.tier === "epic" || fr.tier === "legend") ? "box-shadow:0 0 18px " + frc + "55;" : "";
    var badges = [];
    for (var id in S.badges) if (S.badges[id]) badges.push(id);
    var bicons = badges.map(function (x) { return '<span style="color:var(--neon,#00E356);display:flex">' + SHIELD + "</span>"; }).join("");
    return '<div style="position:relative;border-radius:16px;overflow:hidden;border:2px solid ' + frc + ";" + glow + "background:" + bgc + '">'
      + '<div style="padding:18px 18px 14px">'
      + '<div style="display:flex;align-items:center;gap:10px">'
      + '<div style="width:44px;height:44px;border-radius:50%;border:2px solid ' + esc(S.color) + ';background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;color:' + esc(S.color) + '">' + SHIELD + "</div>"
      + '<div><div style="font-size:14px;font-weight:700;color:' + esc(S.color) + '">' + esc(T("اسمك", "Your name")) + "</div>"
      + '<div style="font-size:11px;color:#9aa4b2">' + esc(T("بطاقة البروفايل", "Profile card")) + "</div></div>"
      + '<div style="margin-inline-start:auto;display:flex;gap:4px">' + bicons + "</div></div>"
      + '<div style="margin-top:12px;font-size:12.5px;color:#dbe3ec;min-height:18px">' + (S.bio ? esc(S.bio) : '<span style="color:#6f7a88">' + esc(T("الوصف يظهر هنا", "Your description shows here")) + "</span>") + "</div>"
      + '<div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:14px">'
      + '<div style="font-size:11px;color:#9aa4b2">' + esc(bg ? nm(bg) : "") + "</div>"
      + '<div style="color:' + (car ? (TIER_COLOR[car.tier] || "#00E356") : "#3a4653") + '">' + CAR_SVG + "</div>"
      + "</div></div></div>";
  }

  function paint() {
    if (!onProfile()) { var old = document.getElementById("pbCardPage"); if (old) old.remove(); return; }
    if (!S.me) return;
    var h = host();
    if (!h) return;
    ["pbBio", "pbHex"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var sec = el.closest ? el.closest("section") : null;
      if (sec && sec.style.display !== "none") sec.style.display = "none";
    });

    var root = document.getElementById("pbCardPage");
    if (!root) {
      root = document.createElement("div");
      root.id = "pbCardPage";
      h.parentElement.insertBefore(root, h);
    }
    var shown = 0; for (var k in S.badges) if (S.badges[k]) shown++;
    var sig = JSON.stringify({ eq: S.eq, b: S.badges, bio: S.bio, c: S.color, d: S.dirty, e: S.err, o: S.ok, r: !!S.real, lang: AR() ? "ar" : "en" });
    if (root.getAttribute("data-sig") === sig) return;
    root.setAttribute("data-sig", sig);

    var items = (S.shop && S.shop.items) || [];
    function cat(c) { return items.filter(function (x) { return x.cat === c; }).map(function (x) { return chip(x, c); }).join(""); }

    var controls = ''
      + section(T("الخلفية", "Background"), T("من متجر التحسينات", "From the upgrade shop"), cat("bg"))
      + section(T("الإطار", "Frame"), T("يحيط ببطاقتك", "Around your card"), cat("frame"))
      + section(T("السيارة", "Car"), T("تظهر أسفل البطاقة", "Shown at the bottom of your card"), cat("car"))
      + section(T("لون الاسم", "Name colour"), T("لون اسمك على البطاقة", "The colour of your name on the card"),
        ((S.me && S.me.presets) || []).map(function (c) {
          var on = String(S.color).toUpperCase() === String(c).toUpperCase();
          return '<button type="button" data-act="color" data-c="' + esc(c) + '" title="' + esc(c) + '" style="width:26px;height:26px;border-radius:8px;cursor:pointer;background:' + esc(c) + ";border:2px solid " + (on ? "#fff" : "rgba(255,255,255,.15)") + '"></button>';
        }).join(""))
      + '<section class="card pad" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:8px"><span style="color:var(--neon,#00E356);display:flex">' + SHIELD + '</span><b style="font-size:13.5px">' + esc(T("الشارات على البطاقة", "Badges on your card")) + "</b>"
      + '<span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted,#9aa4b2)"><bdi dir="ltr">' + shown + " / " + MAXB + "</bdi></span></div>"
      + '<div style="margin-top:6px">' + ((S.me.badges || []).map(badgeRow).join("")) + "</div></section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:8px"><b style="font-size:13.5px">' + esc(T("الوصف", "Description")) + "</b>"
      + '<span id="pbBioCount" style="margin-inline-start:auto;font-size:11.5px;color:var(--muted,#9aa4b2)"><bdi dir="ltr">' + S.bio.length + " / " + (S.me.maxBio || 40) + "</bdi></span></div>"
      + '<textarea data-act="bio" maxlength="' + (S.me.maxBio || 40) + '" rows="2" style="width:100%;margin-top:8px;resize:vertical;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px" placeholder="' + esc(T("اكتب وصف قصير يظهر على بطاقتك", "Write a short description for your card")) + '">' + esc(S.bio) + "</textarea></section>";

    var preview = '<div style="position:sticky;top:16px"><div id="pbCardPrev">' + previewCard() + '</div>'
      + '<div style="display:flex;gap:8px;margin-top:10px">'
      + '<button type="button" data-act="real" style="flex:1;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#e7edf3;font-size:12px;cursor:pointer">' + esc(S.realBusy ? T("جاري الجلب…", "Loading…") : T("شوف الكرت الحقيقي", "See the real card")) + "</button>"
      + "</div>"
      + (S.real ? '<img src="' + S.real + '" alt="card" style="width:100%;border-radius:12px;margin-top:10px;border:1px solid rgba(255,255,255,.1)">' : "")
      + '<div style="font-size:11px;color:var(--muted,#9aa4b2);margin-top:8px">' + esc(T("المعاينة تقريب سريع — زر الكرت الحقيقي يجيب الصورة من البوت.", "The preview is a quick approximation — the real-card button loads the bot's image.")) + "</div>"
      + "</div>";

    root.innerHTML = '<div class="head" style="margin-bottom:10px"><h2 style="font-size:18px">' + esc(T("بطاقة البروفايل", "Profile card")) + "</h2>"
      + '<p style="color:var(--muted,#9aa4b2);font-size:12px;margin-top:4px">' + esc(T("كل شي يظهر على بطاقتك في مكان واحد.", "Everything on your bot card, in one place.")) + "</p></div>"
      + '<div style="display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:14px;align-items:start">'
      + "<div>" + controls + "</div><div>" + preview + "</div></div>"
      + (S.err ? '<div style="margin-top:10px;font-size:12px;color:#ff8080">' + esc(S.err) + "</div>" : "")
      + (S.ok ? '<div style="margin-top:10px;font-size:12px;color:#7ee787">' + esc(S.ok) + "</div>" : "")
      + '<div id="pbBar" style="display:' + (S.dirty ? "flex" : "none") + ';position:fixed;inset-inline:0;bottom:0;z-index:60;gap:10px;align-items:center;padding:12px 16px;background:#101820;border-top:1px solid rgba(255,255,255,.12)">'
        + '<span style="font-size:12.5px">' + esc(T("فيه تغييرات ما انحفظت.", "You have unsaved changes.")) + "</span>"
        + '<button type="button" data-act="save" id="pbSaveBtn" style="margin-inline-start:auto;padding:9px 18px;border-radius:10px;border:0;background:var(--neon,#00E356);color:#04140a;font-weight:700;font-size:12.5px;cursor:pointer">' + esc(T("حفظ", "Save")) + "</button>"
        + '<button type="button" data-act="revert" style="padding:9px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#e7edf3;font-size:12.5px;cursor:pointer">' + esc(T("تراجع", "Discard")) + "</button></div>";
  }

  function load() {
    if (!onProfile()) return;
    call("/api/profile/me").then(function (res) {
      var d = (res && res.data) || {};
      if (!d.badges) return;
      S.me = d;
      S.premium = !!d.premium;
      S.bio = (d.profile && d.profile.bio) || "";
      S.color = (d.profile && d.profile.color) || "#FFD700";
      S.badges = {};
      (d.badges || []).forEach(function (b) { S.badges[b.id] = !!b.visible; });
      return call("/api/pshop").then(function (r2) {
        var s = (r2 && r2.data) || {};
        S.shop = s;
        S.eq = {};
        for (var k in (s.equipped || {})) S.eq[k] = s.equipped[k];
        paint();
      });
    }).catch(function () {});
  }

  function markDirty() { S.dirty = true; S.ok = ""; paint(); }

  function save() {
    if (S.busy) return;
    S.busy = true; S.err = ""; S.ok = ""; var sb = document.getElementById("pbSaveBtn"); if (sb) sb.textContent = T("جاري الحفظ…", "Saving…"); paint();
    var payload = { bio: S.bio, color: S.color, equipped: {}, badges: {} };
    for (var slot in S.eq) payload.equipped[slot] = S.eq[slot] || null;
    for (var b in S.badges) payload.badges[b] = !!S.badges[b];
    call("/api/profile/card/save", { method: "POST", body: JSON.stringify(payload) }).then(function (res) {
      S.busy = false;
      var d = (res && res.data) || {};
      if (!res || !res.ok || d.error) {
        S.err = d.error === "max_badges" ? T("الحد " + MAXB + " شارات ظاهرة.", "Limit is " + MAXB + " visible badges.")
          : d.error === "not_owned" ? T("غرض ما تملكه — حدّث الصفحة.", "An item you don't own — refresh the page.")
            : T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again.");
        paint();
        return;
      }
      S.dirty = false; S.ok = T("انحفظ ✓", "Saved ✓");
      if (d.badges) { S.badges = {}; d.badges.forEach(function (x) { S.badges[x.id] = !!x.visible; }); }
      if (d.profile) { S.bio = d.profile.bio || ""; S.color = d.profile.color || S.color; }
      paint();
    }).catch(function () { S.busy = false; S.err = T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); });
  }

  function realCard() {
    if (S.realBusy) return;
    S.realBusy = true; paint();
    var url = window.PB_CARD_IMG || "/api/profile/card.png";
    fetch(url, { credentials: "include", cache: "no-store", headers: (function () {
      var t = ""; try { t = localStorage.getItem("promobot_token") || ""; } catch (e) {}
      return t ? { authorization: "Bearer " + t } : {};
    })() }).then(function (r) {
      if (!r.ok) throw new Error("bad");
      return r.blob();
    }).then(function (b) {
      if (S.real) URL.revokeObjectURL(S.real);
      S.real = URL.createObjectURL(b); S.realBusy = false; paint();
    }).catch(function () { S.realBusy = false; S.err = T("ما وصلت صورة الكرت.", "Could not load the card image."); paint(); });
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!el || !el.closest("#pbCardPage")) return;
    var act = el.getAttribute("data-act");
    if (act === "eq") {
      if (el.getAttribute("data-locked") === "1") { location.hash = STORE; return; }
      var slot = el.getAttribute("data-slot"), id = el.getAttribute("data-id");
      S.eq[slot] = S.eq[slot] === id ? null : id;
      markDirty();
    } else if (act === "badge") {
      if (el.disabled) return;
      var bid = el.getAttribute("data-id");
      S.badges[bid] = !S.badges[bid];
      markDirty();
    } else if (act === "color") {
      S.color = el.getAttribute("data-c");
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
      var c = root.querySelector("#pbBioCount");
      if (c) c.innerHTML = '<bdi dir="ltr">' + S.bio.length + " / " + ((S.me && S.me.maxBio) || 40) + "</bdi>";
      var bar = root.querySelector("#pbBar");
      if (bar && bar.style.display === "none") { bar.style.display = "flex"; }
      S.dirty = true;
    }
  });

  var t2 = null;
  function soon() { clearTimeout(t2); t2 = setTimeout(function () { load(); paint(); }, 250); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon); else soon();
  window.addEventListener("hashchange", soon);
  try {
    var vw = document.getElementById("view") || document.body;
    new MutationObserver(function () { if (onProfile()) paint(); }).observe(vw, { childList: true });
  } catch (e) {}

  var n = 0;
  var iv = setInterval(function () {
    if (S.me || ++n > 8) { clearInterval(iv); return; }
    if (onProfile()) load();
  }, 1200);
})();
