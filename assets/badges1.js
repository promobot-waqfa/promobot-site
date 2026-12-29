/* PromoBot — شارات البروفايل: العضو يختار أي شارة تظهر على بطاقته (حد ٤).
   يشتغل جوّا صفحة تعديل البروفايل (#/profile) ويستخدم /api/profile/me + /api/profile/badges/visibility. */
(function () {
  if (window.__pbBadgesUI) return;
  window.__pbBadgesUI = 1;
  var MAXD = 4;
  var STATE = { list: null, max: MAXD, busy: false, err: "" };
  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function onProfile() { return String(location.hash || "").indexOf("#/profile") === 0 || window.__pbForceProfile === 1; }
  var SHIELD = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>';

  function host() {
    var sw = document.getElementById("pbSw");
    if (sw) { var sec = sw.closest ? sw.closest("section") : null; if (sec && sec.parentElement) return sec.parentElement; }
    var h = null, hs = document.querySelectorAll(".head h2");
    for (var i = 0; i < hs.length; i++) if (/بروفايلي|My profile/.test(hs[i].textContent || "")) h = hs[i];
    if (h) { var hd = h.closest ? h.closest(".head") : null; if (hd && hd.parentElement) return hd.parentElement; }
    return null;
  }

  function row(b) {
    var on = !!b.visible;
    return '<div class="pbBadgeRow" data-b="' + esc(b.id) + '" style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid rgba(255,255,255,.07)">'
      + '<span style="color:' + (on ? "var(--neon,#00E356)" : "#6f7a88") + ';display:flex">' + SHIELD + "</span>"
      + '<b style="font-size:13px">' + esc(b.name) + "</b>"
      + '<button type="button" data-t="' + esc(b.id) + '" aria-pressed="' + (on ? "true" : "false") + '"'
      + ' style="margin-inline-start:auto;position:relative;width:42px;height:24px;border-radius:999px;border:1px solid ' + (on ? "rgba(0,227,86,.6)" : "rgba(255,255,255,.18)") + ';background:' + (on ? "rgba(0,227,86,.35)" : "rgba(255,255,255,.08)") + ';cursor:pointer">'
      + '<i style="position:absolute;top:2px;' + (on ? "inset-inline-start:20px" : "inset-inline-start:2px") + ';width:18px;height:18px;border-radius:50%;background:' + (on ? "#00E356" : "#9aa4b2") + '"></i></button></div>';
  }

  function paint() {
    if (!onProfile()) { var old = document.getElementById("pbBadges"); if (old) old.remove(); return; }
    if (!STATE.list) return;
    var h = host();
    if (!h) return;
    var box = document.getElementById("pbBadges");
    if (!box) { box = document.createElement("section"); box.id = "pbBadges"; box.className = "card pad"; box.style.marginBottom = "12px"; h.appendChild(box); }
    var sig = STATE.list.map(function (b) { return b.id + ":" + (b.visible ? 1 : 0); }).join("|") + "#" + STATE.err;
    if (box.getAttribute("data-sig") === sig) return;
    box.setAttribute("data-sig", sig);
    var shown = STATE.list.filter(function (b) { return b.visible; }).length;
    var rows = STATE.list.map(row).join("");
    box.innerHTML = '<div style="display:flex;align-items:center;gap:8px"><span style="color:var(--neon,#00E356);display:flex">' + SHIELD + "</span>"
      + '<b style="font-size:14px">' + esc(T("الشارات على البطاقة", "Badges on your card")) + "</b>"
      + '<span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted,#9aa4b2)"><bdi dir="ltr">' + shown + " / " + STATE.max + "</bdi></span></div>"
      + '<div style="font-size:11.5px;color:var(--muted,#9aa4b2);margin-top:4px">' + esc(T("اختر الشارات اللي تظهر على بطاقتك. الحد " + STATE.max + " شارات.", "Pick the badges shown on your card. Limit " + STATE.max + ".")) + "</div>"
      + (STATE.err ? '<div style="font-size:11.5px;color:#ff8080;margin-top:6px">' + esc(STATE.err) + "</div>" : "")
      + '<div style="margin-top:6px">' + rows + "</div>";
  }

  function load() {
    if (!onProfile()) return;
    fetch("/api/profile/me?cb=" + Date.now(), { cache: "no-store", credentials: "include" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.badges) return;
        STATE.list = j.badges || [];
        STATE.max = Number(j.maxBadges) || MAXD;
        paint();
      })
      .catch(function () {});
  }

  function toggle(id) {
    if (STATE.busy) return;
    var b = (STATE.list || []).filter(function (x) { return x.id === id; })[0];
    if (!b) return;
    STATE.busy = true; STATE.err = "";
    fetch("/api/profile/badges/visibility", {
      method: "POST", credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ badgeId: id, visible: !b.visible })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        STATE.busy = false;
        if (!res.ok) {
          STATE.err = res.j && res.j.error === "max_badges"
            ? T("وصلت الحد: " + STATE.max + " شارات ظاهرة. أخفِ وحدة أول.", "Limit reached: " + STATE.max + " badges visible. Hide one first.")
            : T("ما ضبط الحفظ، جرّب مرة ثانية.", "Could not save, try again.");
          paint();
          return;
        }
        STATE.list = res.j.badges || STATE.list;
        STATE.max = Number(res.j.max) || STATE.max;
        paint();
      })
      .catch(function () { STATE.busy = false; STATE.err = T("ما ضبط الحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-t]") : null;
    if (!b || !b.closest("#pbBadges")) return;
    e.preventDefault();
    toggle(b.getAttribute("data-t"));
  });

  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(function () { load(); paint(); }, 250); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon); else soon();
  window.addEventListener("hashchange", soon);
  try { var vw = document.getElementById("view") || document.body; new MutationObserver(function () { if (onProfile()) paint(); }).observe(vw, { childList: true }); } catch (e) {}
  var n = 0, iv = setInterval(function () { if (onProfile()) { load(); paint(); } if (++n > 20) clearInterval(iv); }, 1200);
})();
