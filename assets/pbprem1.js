/* PromoBot - «مقفولة على البريميوم» section on the premium page (#/premium).
   Content from the bot's own premium checks: six locked commands and the diamond transfer tax.
   Nothing here is a new claim; it lists what the code already gates. */
(function () {
  if (window.__pbPrem) return;
  window.__pbPrem = 1;

  var LOCKED_SERVER = [
    ['/givewaybox', 'صندوق القيف أواي', 'Giveaway box'],
    ['/tags', 'التاقات', 'Tags'],
    ['/createrolemenu', 'إنشاء قائمة رتب', 'Create a role menu']
  ];
  var LOCKED_USER = [
    ['/give-rep', 'نقل السمعة', 'Give reputation'],
    ['/temp-channel', 'قناة مؤقتة', 'Temporary channel'],
    ['/temprank', 'رتبة مؤقتة', 'Temporary rank']
  ];

  function en() { try { return document.documentElement.lang === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function css() {
    if (document.getElementById('pbPremCSS')) return;
    var s = document.createElement('style');
    s.id = 'pbPremCSS';
    s.textContent = [
      '#pbPrem{font-family:inherit;margin:18px 0}',
      '#pbPrem *{font-family:inherit;box-sizing:border-box}',
      '#pbPrem .pp-h{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-weight:900;font-size:16px}',
      '#pbPrem .pp-ic{display:inline-flex;color:#00E356}',
      '#pbPrem .pp-sub{margin:0 0 12px;font-size:13px;opacity:.75;line-height:1.7}',
      '#pbPrem .pp-g{margin:0 0 12px}',
      '#pbPrem .pp-gt{font-size:12px;font-weight:900;opacity:.8;margin:0 0 6px}',
      '#pbPrem .pp-rows{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}',
      '#pbPrem .pp-r{display:flex;align-items:center;gap:8px;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:9px 11px;background:rgba(255,255,255,.02)}',
      '#pbPrem .pp-cmd{font-size:12px;font-weight:900;direction:ltr;color:#9df5bd;background:rgba(0,227,86,.08);border:1px solid rgba(0,227,86,.3);border-radius:999px;padding:2px 8px}',
      '#pbPrem .pp-l{font-size:12px;opacity:.85}',
      '#pbPrem .pp-note{font-size:12px;line-height:1.7;opacity:.75;border-top:1px solid rgba(255,255,255,.1);padding-top:10px;margin-top:4px}',
      '#pbPrem .pp-note b{font-weight:900}'
    ].join('');
    document.head.appendChild(s);
  }

  function rows(list) {
    return list.map(function (x) {
      return '<div class="pp-r"><span class="pp-cmd">' + esc(x[0]) + '</span><span class="pp-l">' + esc(T(x[1], x[2])) + '</span></div>';
    }).join('');
  }

  function body() {
    return '<div class="pp-h"><span class="pp-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>'
      + esc(T('مقفولة على البريميوم', 'Locked behind premium')) + '</div>'
      + '<p class="pp-sub">' + esc(T('أوامر تفتح بالبريميوم، وضريبة التحويل بين الحسابات. الباقي — Battle Pass، رتب الألوان، الحزمة الأمنية، الأرقام، العدّ، أحداث الخبرة، التحقق، الاستمارات — مفتوح للكل.',
        'Commands premium opens, plus the transfer tax between accounts. Everything else — Battle Pass, color roles, the security suite, insights, counting, XP events, verification, applications — is open to everyone.')) + '</p>'
      + '<div class="pp-g"><div class="pp-gt">' + esc(T('باقة السيرفر أو المالك', 'Server or owner premium')) + '</div>'
      + '<div class="pp-rows">' + rows(LOCKED_SERVER) + '</div></div>'
      + '<div class="pp-g"><div class="pp-gt">' + esc(T('بريميوم حسابك', 'Your account premium')) + '</div>'
      + '<div class="pp-rows">' + rows(LOCKED_USER) + '</div></div>'
      + '<div class="pp-note">' + esc(T('ضريبة التحويل بين الحسابات: ', 'Transfer tax between accounts: '))
      + '<b>' + esc(T('٥٪ في المجاني · ٢٪ في البريميوم', '5% on free · 2% on premium')) + '</b>. '
      + esc(T('حصص المساعد اليومية (١٠ / ٣٠ / ٧٠ رداً، وقنوات شات ١ / ٣ / ١٠) لها صفحة الباقات.', 'The assistant daily quotas (10 / 30 / 70 replies, chat channels 1 / 3 / 10) live on the plans page.')) + '</div>';
  }

  function mount() {
    var onPremium = (location.hash || '').indexOf('#/premium') === 0;
    var host = document.querySelector('#view .p2');
    var cur = document.getElementById('pbPrem');
    if (!onPremium || !host) { if (cur) cur.remove(); return; }
    if (cur && host.contains(cur)) return;
    css();
    var box = document.createElement('div');
    box.innerHTML = '<div id="pbPrem">' + body() + '</div>';
    var node = box.firstChild;
    if (!node) return;
    if (cur && cur.parentNode) cur.parentNode.removeChild(cur);
    host.appendChild(node);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setInterval(mount, 1200);
  window.addEventListener('hashchange', mount);
})();
