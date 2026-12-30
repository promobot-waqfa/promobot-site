/* PromoBot — server tab strip (stage 2)
   One row of tabs for the selected server, on every server page.
   Adds nothing for guests and nothing outside server routes. */
(function () {
  if (window.__pbTabs) return;
  window.__pbTabs = 1;

  var ICON = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5a2.5 2.5 0 0 0 0-5z"/></svg>',
    forms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v5.5c0 4.4-3 7.6-7 9.5-4-1.9-7-5.1-7-9.5V6z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    cmd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 2.5 3L7 15M13 15h4"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V5M4 19h16"/><path d="M8 15l3-4 3 2 4-6"/></svg>'
  };

  var TABS = [
    { id: 'general', label: 'عام', href: '#/control', icon: ICON.home, match: ['/control'] },
    { id: 'tickets', label: 'التذاكر', href: '#/admin/tickets', icon: ICON.ticket, match: ['/admin/tickets'] },
    { id: 'forms', label: 'الاستمارات', href: '#/forms', icon: ICON.forms, match: ['/forms'] },
    { id: 'mod', label: 'الإشراف', href: '#/mod', icon: ICON.shield, match: ['/mod'] },
    { id: 'protection', label: 'الحماية', href: '#/protection', icon: ICON.lock, match: ['/protection'] },
    { id: 'cmds', label: 'الأوامر', href: '#/cmds', icon: ICON.cmd, match: ['/cmds'] },
    { id: 'analytics', label: 'التحليلات', href: '#/analytics', icon: ICON.chart, match: ['/analytics'] }
  ];

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function signedIn() {
    var b = document.getElementById('logoutBtn');
    return !!(b && !b.classList.contains('hidden'));
  }
  function st() { try { return typeof S !== 'undefined' ? S : null; } catch (e) { return null; } }
  function route() {
    var h = String(location.hash || '#/').replace(/^#/, '');
    return h.split('?')[0];
  }
  function activeTab(r) {
    for (var i = 0; i < TABS.length; i++) {
      var m = TABS[i].match;
      for (var j = 0; j < m.length; j++) {
        if (r === m[j] || r.indexOf(m[j] + '/') === 0) return TABS[i].id;
      }
    }
    return '';
  }
  function guildName() {
    var s = st();
    if (!s || !s.protGuild) return '';
    var list = s.guilds || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(s.protGuild)) return list[i].name || '';
    return '';
  }

  function ensure() {
    var view = document.getElementById('view');
    if (!view) return null;
    var el = document.getElementById('pbTabs');
    if (!el) {
      el = document.createElement('nav');
      el.id = 'pbTabs';
      el.className = 'pb-tabs';
      el.setAttribute('aria-label', 'تبويبات السيرفر');
      el.innerHTML = TABS.map(function (t) {
        return '<a href="' + t.href + '" data-tab="' + t.id + '">' + t.icon + '<span>' + esc(t.label) + '</span></a>';
      }).join('') + '<span class="pb-tabs-srv"><i></i><b id="pbTabsSrv"></b></span>';
      view.parentNode.insertBefore(el, view);
    }
    return el;
  }

  function paint() {
    var el = document.getElementById('pbTabs');
    var r = route();
    var show = signedIn() && !!(st() && st().protGuild) && !!activeTab(r);
    if (!show) { if (el) el.classList.remove('on'); return; }
    el = ensure();
    if (!el) return;
    el.classList.add('on');
    var act = activeTab(r);
    Array.prototype.forEach.call(el.querySelectorAll('[data-tab]'), function (a) {
      a.classList.toggle('on', a.getAttribute('data-tab') === act);
    });
    var nm = document.getElementById('pbTabsSrv');
    if (nm) nm.textContent = guildName();
  }

  var n = 0;
  var iv = setInterval(function () { n++; paint(); if (n > 40) clearInterval(iv); }, 250);
  document.addEventListener('DOMContentLoaded', paint);
  window.addEventListener('hashchange', function () { setTimeout(paint, 90); });
  window.addEventListener('load', paint);
  setTimeout(paint, 1500);
})();
