/* PromoBot — dashboard rail + server switcher (stage 1)
   Loads after the app bundles. Touches nothing on public pages:
   all layout changes are gated behind html.pb-dash, which is only set
   when the app shows a signed-in session (the logout button is visible). */
(function () {
  if (window.__pbNavRail) return;
  window.__pbNavRail = 1;

  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var LIST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>';

  function $(sel, root) { return (root || document).querySelector(sel); }

  function signedIn() {
    var b = document.getElementById('logoutBtn');
    if (!b) return false;
    return !b.classList.contains('hidden');
  }

  function fmt(n) {
    n = Number(n || 0);
    try { return n.toLocaleString('en-US'); } catch (e) { return String(n); }
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function initial(name) {
    var t = String(name || 'P').trim();
    return t ? t.charAt(0) : 'P';
  }

  function avatar(g, cls) {
    var c = 'pb-srv-av' + (cls ? ' ' + cls : '');
    if (g && g.icon) {
      return '<span class="' + c + '"><img src="' + esc(g.icon) + '" alt="" loading="lazy"></span>';
    }
    return '<span class="' + c + '">' + esc(initial(g && g.name)) + '</span>';
  }

  /* ---------------- state ---------------- */

  function state() {
    try {
      if (typeof S === 'undefined' || !S) return null;
      return S;
    } catch (e) { return null; }
  }

  function currentGuild() {
    var s = state();
    if (!s || !s.protGuild) return null;
    var list = s.guilds || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(s.protGuild)) return list[i];
    return { id: s.protGuild, name: 'سيرفر مختار', members: 0 };
  }

  /* ---------------- switcher ---------------- */

  function buildSwitcher() {
    var drawer = document.getElementById('drawer');
    if (!drawer) return;
    if ($('#pbSrv', drawer)) { paintSwitcher(); return; }

    var wrap = document.createElement('div');
    wrap.className = 'pb-srvwrap';
    wrap.innerHTML =
      '<button type="button" class="pb-srv" id="pbSrv" aria-haspopup="listbox" aria-expanded="false">' +
        avatar(null) +
        '<span class="pb-srv-tx"><b id="pbSrvNm">اختر سيرفر</b><small id="pbSrvSub">سيرفراتك في PromoBot</small></span>' +
        CHEV +
      '</button>' +
      '<div class="pb-srv-menu" id="pbSrvMenu" role="listbox"></div>';

    var head = $('.drawer-head', drawer);
    if (head && head.nextSibling) drawer.insertBefore(wrap, head.nextSibling);
    else drawer.insertBefore(wrap, drawer.firstChild);

    $('#pbSrv', drawer).addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var menu = $('#pbSrvMenu');
      var open = menu.classList.contains('on');
      if (open) { closeMenu(); } else { paintSwitcher(); menu.classList.add('on'); this.setAttribute('aria-expanded', 'true'); }
    });
    document.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

    paintSwitcher();
  }

  function closeMenu() {
    var menu = $('#pbSrvMenu'); var btn = $('#pbSrv');
    if (menu) menu.classList.remove('on');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function paintSwitcher() {
    var btn = $('#pbSrv'), menu = $('#pbSrvMenu');
    if (!btn || !menu) return;
    var s = state();
    var cur = currentGuild();

    var nm = $('#pbSrvNm'), sub = $('#pbSrvSub');
    var av = btn.querySelector('.pb-srv-av');

    if (cur) {
      nm.textContent = cur.name || 'سيرفر';
      sub.textContent = (cur.members ? fmt(cur.members) + ' عضو' : 'مُدار من لوحة PromoBot');
      if (av) av.outerHTML = avatar(cur);
    } else {
      nm.textContent = 'اختر سيرفر';
      sub.textContent = 'تبدأ الإعدادات من هنا';
      if (av) av.outerHTML = avatar(null);
    }

    var list = (s && s.guilds) || [];
    var html = '';
    if (!list.length) {
      html = '<div class="pb-srv-it" style="cursor:default;color:var(--muted)">' +
             (s && s.guilds === null ? 'جارٍ تحميل سيرفراتك…' : 'ما لقيت سيرفراتك — سجّل دخول من جديد') + '</div>';
    } else {
      var managed = list.filter(function (g) { return g.manage !== false; });
      var rest = list.filter(function (g) { return g.manage === false; });
      var curId = cur ? String(cur.id) : '';
      managed.forEach(function (g) {
        html += '<button type="button" class="pb-srv-it' + (String(g.id) === curId ? ' cur' : '') + '" data-gid="' + esc(g.id) + '">' +
                avatar(g) + '<b>' + esc(g.name) + '</b>' +
                (g.members ? '<small>' + fmt(g.members) + '</small>' : '') +
                '</button>';
      });
      if (rest.length) {
        html += '<div class="pb-srv-sep"></div>';
        rest.forEach(function (g) {
          html += '<button type="button" class="pb-srv-it" data-gid="' + esc(g.id) + '" data-readonly="1">' +
                  avatar(g) + '<b style="color:var(--muted)">' + esc(g.name) + '</b><small>عضو</small>' +
                  '</button>';
        });
      }
    }
    html += '<div class="pb-srv-sep"></div>' +
            '<a class="pb-srv-all" href="#/servers">' + LIST + ' كل السيرفرات وإدارتها</a>';
    menu.innerHTML = html;

    Array.prototype.forEach.call(menu.querySelectorAll('[data-gid]'), function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (el.getAttribute('data-readonly')) {
          closeMenu();
          location.hash = '#/servers';
          return;
        }
        pick(el.getAttribute('data-gid'));
      });
    });
  }

  function pick(id) {
    closeMenu();
    var s = state();
    if (s && String(s.protGuild || '') === String(id)) return;
    try { saveGuild(id); } catch (e) {}
    try {
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    } catch (e) {
      try { window.dispatchEvent(new Event('hashchange')); } catch (e2) { location.reload(); }
    }
    setTimeout(function () {
      try { if (typeof paintDrawerGuild === 'function') paintDrawerGuild(); } catch (e) {}
      paintSwitcher();
    }, 120);
  }

  /* ---------------- boot ---------------- */

  var ticks = 0;
  function tick() {
    ticks++;
    var on = signedIn();
    document.documentElement.classList.toggle('pb-dash', on);
    if (on) buildSwitcher();
    if (ticks > 40) clearInterval(timer);
  }
  var timer = setInterval(tick, 250);
  if (document.readyState !== 'loading') tick();
  document.addEventListener('DOMContentLoaded', tick);
  window.addEventListener('hashchange', function () { setTimeout(tick, 80); });
  window.addEventListener('load', tick);

  /* keep the switcher fresh when guilds finish loading */
  setTimeout(function () { if (signedIn()) paintSwitcher(); }, 1500);
  setTimeout(function () { if (signedIn()) paintSwitcher(); }, 3500);
})();
