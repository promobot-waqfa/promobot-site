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
