/* PromoBot — command palette (stage 3, v2: shortcut live from load)
   Ctrl/⌘+K opens a search over every dashboard page. Signed-in users only. */
(function () {
  if (window.__pbCmdk) return;
  window.__pbCmdk = 1;

  var I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.5a2.5 2.5 0 0 0 0-5z"/></svg>',
    forms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v5.5c0 4.4-3 7.6-7 9.5-4-1.9-7-5.1-7-9.5V6z"/></svg>',
    cmd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 2.5 3L7 15M13 15h4"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V5M4 19h16"/><path d="M8 15l3-4 3 2 4-6"/></svg>',
    gem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6.5 4h11L21 9l-9 11L3 9z"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h16l-1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.9-3.6 3.7-5.4 7-5.4s6.1 1.8 7 5.4"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 4 2.4 5 5.6.7-4 3.8 1 5.5-5-2.7-5 2.7 1-5.5-4-3.8 5.6-.7z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h8l4 4v14H6z"/><path d="M9 13h6M9 17h4"/></svg>'
  };

  var PAGES = [
    { t: 'نظرة عامة', s: 'لوحة اليوم', h: '#/', i: I.home, k: 'الرئيسية home dashboard' },
    { t: 'السيرفرات', s: 'سيرفراتك وإدارتها', h: '#/servers', i: I.server, k: 'servers سيرفر' },
    { t: 'التحكم بالسيرفر', s: 'عام · الترحيب · الرتب التلقائية', h: '#/control', i: I.server, k: 'control welcome ترحيب مغادرة رتب تلقائية اعدادات' },
    { t: 'التذاكر', s: 'إدارة تذاكر السيرفر', h: '#/admin/tickets', i: I.ticket, k: 'tickets تذاكر دعم' },
    { t: 'تذاكري', s: 'تذاكرك أنت', h: '#/tickets', i: I.ticket, k: 'my tickets تذاكري' },
    { t: 'الاستمارات', s: 'النماذج والطلبات', h: '#/forms', i: I.forms, k: 'forms استمارة تقديم طلب' },
    { t: 'أسئلة الاستمارة', s: 'تحرير الأسئلة', h: '#/forms/questions', i: I.forms, k: 'questions أسئلة' },
    { t: 'قوالب الاستمارة', s: 'قوالب جاهزة', h: '#/forms/templates', i: I.forms, k: 'templates قوالب' },
    { t: 'شروط الاستمارة', s: 'الشروط قبل الإرسال', h: '#/forms/conditions', i: I.forms, k: 'conditions شروط' },
    { t: 'ردود الاستمارات', s: 'الردود الواردة', h: '#/forms/responses', i: I.forms, k: 'responses ردود' },
    { t: 'تصدير الاستمارات', s: 'CSV', h: '#/forms/export', i: I.forms, k: 'export تصدير csv' },
    { t: 'الإشراف', s: 'أوامر الإشراف والسجل', h: '#/mod', i: I.shield, k: 'mod moderation إشراف' },
    { t: 'الحماية', s: 'Anti-Nuke وسجل الحماية', h: '#/protection', i: I.shield, k: 'protection حماية أمن' },
    { t: 'الأوامر', s: 'تعديل الأوامر والبريفكس', h: '#/cmds', i: I.cmd, k: 'commands أوامر بريفكس' },
    { t: 'الإمبدات', s: 'إرسال إمبد', h: '#/embed', i: I.cmd, k: 'embed إمبد رسالة' },
    { t: 'التحليلات', s: 'نمو السيرفر والرسائل', h: '#/analytics', i: I.chart, k: 'analytics تحليلات إحصاء' },
    { t: 'سلّم الرتب', s: 'المستويات ومكافآت الرتب', h: '#/ranks', i: I.star, k: 'ranks levels مستويات رتب' },
    { t: 'المتصدرون', s: 'أغنى اللاعبين', h: '#/top', i: I.star, k: 'top متصدرين' },
    { t: 'متجر التحسينات', s: 'معروضات البروفايل', h: '#/shop', i: I.store, k: 'shop تحسينات' },
    { t: 'المتجر', s: 'منتجات السيرفر', h: '#/store', i: I.store, k: 'store متجر منتجات' },
    { t: 'مشترياتي', s: 'طلباتك', h: '#/store/purchases', i: I.store, k: 'purchases مشتريات' },
    { t: 'منتجاتي', s: 'منتجاتك كبائع', h: '#/store/my', i: I.store, k: 'my products منتجاتي بائع' },
    { t: 'طلب بائع', s: 'انضم كبائع معتمد', h: '#/store/apply', i: I.store, k: 'seller بائع طلب' },
    { t: 'متجر الدايموند', s: 'الدايموند والتحويلات', h: '#/shopd', i: I.gem, k: 'diamond دايموند' },
    { t: 'الديسكفري', s: 'سيرفرات PromoBot', h: '#/discovery', i: I.server, k: 'discovery ديسكفري' },
    { t: 'بريميوم', s: 'باقات الاشتراك', h: '#/premium', i: I.gem, k: 'premium بريميوم اشتراك' },
    { t: 'إدارة البريميوم', s: 'اشتراكك وإهداؤه', h: '#/manage', i: I.gem, k: 'manage إدارة بريميوم هدية' },
    { t: 'التحويلات', s: 'آخر التحويلات', h: '#/transfers', i: I.gem, k: 'transfers تحويلات' },
    { t: 'استرداد كود', s: 'أكوادك', h: '#/redeem', i: I.gem, k: 'redeem كود استرداد' },
    { t: 'البروفايل', s: 'تعديل بطاقتك', h: '#/profile', i: I.user, k: 'profile بروفايل' },
    { t: 'الأدمن', s: 'لوحة الأدمن', h: '#/admin', i: I.shield, k: 'admin أدمن' },
    { t: 'المستندات', s: 'شرح الأوامر', h: '#/docs', i: I.doc, k: 'docs مستندات شرح' },
    { t: 'المقارنة', s: 'مجاني وبريميوم', h: '#/compare', i: I.doc, k: 'compare مقارنة' },
    { t: 'سجل التحديثات', s: 'آخر التحديثات', h: '#/changelog', i: I.doc, k: 'changelog تحديثات' }
  ];

  function $(s, r) { return (r || document).querySelector(s); }
  function signedIn() { var b = document.getElementById('logoutBtn'); return !!(b && !b.classList.contains('hidden')); }
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .toLowerCase().trim();
  }

  var mask, input, list, sel = 0, rows = [];

  function build() {
    if (mask) return;
    mask = document.createElement('div');
    mask.className = 'pb-cmdk-mask';
    mask.innerHTML =
      '<div class="pb-cmdk" role="dialog" aria-label="بحث">' +
        '<div class="pb-cmdk-in">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>' +
          '<input id="pbCmdkInput" type="text" placeholder="ابحث عن صفحة أو إعداد…" autocomplete="off" spellcheck="false">' +
          '<kbd>ESC</kbd>' +
        '</div>' +
        '<div class="pb-cmdk-list" id="pbCmdkList"></div>' +
        '<div class="pb-cmdk-foot"><span><b>↑↓</b> تنقّل</span><span><b>Enter</b> افتح</span><span style="margin-inline-start:auto">PromoBot</span></div>' +
      '</div>';
    document.body.appendChild(mask);
    input = $('#pbCmdkInput', mask);
    list = $('#pbCmdkList', mask);

    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); go(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
  }

  function render(q) {
    var n = norm(q);
    rows = PAGES.filter(function (p) {
      if (!n) return true;
      return norm(p.t + ' ' + p.s + ' ' + p.k).indexOf(n) > -1;
    }).slice(0, 40);
    sel = 0;
    if (!rows.length) {
      list.innerHTML = '<div class="pb-cmdk-empty">ما لقيت شي بهذا الاسم</div>';
      return;
    }
    list.innerHTML = rows.map(function (p, idx) {
      return '<a class="pb-cmdk-it' + (idx === 0 ? ' sel' : '') + '" href="' + p.h + '" data-idx="' + idx + '">' +
             '<span class="ic">' + p.i + '</span>' +
             '<span class="tx"><b>' + p.t + '</b><small>' + p.s + '</small></span>' +
             '<span class="go">Enter</span></a>';
    }).join('');
    Array.prototype.forEach.call(list.querySelectorAll('[data-idx]'), function (el) {
      el.addEventListener('mouseenter', function () { setSel(Number(el.getAttribute('data-idx'))); });
      el.addEventListener('click', function () { close(); });
    });
  }

  function setSel(i) {
    var items = list.querySelectorAll('.pb-cmdk-it');
    if (!items.length) return;
    sel = (i + items.length) % items.length;
    Array.prototype.forEach.call(items, function (el, k) { el.classList.toggle('sel', k === sel); });
    var cur = items[sel];
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  }

  function move(d) { setSel(sel + d); }

  function go() {
    var p = rows[sel];
    if (!p) return;
    close();
    if (location.hash === p.h) {
      try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
    } else {
      location.hash = p.h;
    }
  }

  function open() {
    build();
    mask.classList.add('on');
    input.value = '';
    render('');
    setTimeout(function () { input.focus(); }, 30);
  }
  function close() { if (mask) mask.classList.remove('on'); }

  function addButton() {
    var bar = document.querySelector('.topbar');
    if (!bar || document.getElementById('pbCmdkBtn')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'pbCmdkBtn';
    b.className = 'pb-cmdk-btn';
    b.setAttribute('aria-label', 'بحث');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="width:15px;height:15px"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg><span>بحث</span><kbd>⌘K</kbd>';
    b.addEventListener('click', open);
    var anchor = document.getElementById('langWrap') || bar.lastElementChild;
    if (anchor && anchor.parentNode === bar) bar.insertBefore(b, anchor);
    else bar.appendChild(b);
  }

  // shortcut works before the palette is ever built
  document.addEventListener('keydown', function (e) {
    var k = e.key && e.key.toLowerCase();
    if ((e.metaKey || e.ctrlKey) && k === 'k') {
      e.preventDefault();
      if (signedIn()) open();
    } else if (e.key === 'Escape' && mask && mask.classList.contains('on')) {
      close();
    }
  });

  var n = 0;
  var iv = setInterval(function () { n++; if (signedIn()) addButton(); if (n > 40) clearInterval(iv); }, 300);
  document.addEventListener('DOMContentLoaded', function () { if (signedIn()) addButton(); });
  window.addEventListener('hashchange', function () { setTimeout(function () { if (signedIn()) addButton(); }, 120); });
})();
