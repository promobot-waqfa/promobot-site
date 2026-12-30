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
