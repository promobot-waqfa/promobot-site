/* pbfix8: the per-rule automod action dropdown offers the six actions the bot accepts
   (delete, warn, timeout, kick, ban, none). Options only; nothing else on the row changes.
   Held until the bot bundle that accepts ban and none is live. */
(function () {
  function en() { try { return (document.documentElement.lang || '').indexOf('en') === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  var OPTS = [
    ['delete', T('حذف', 'Delete')],
    ['warn', T('تحذير', 'Warn')],
    ['timeout', T('تايم أوت', 'Timeout')],
    ['kick', T('كيك', 'Kick')],
    ['ban', T('بان', 'Ban')],
    ['none', T('بلا', 'None')]
  ];
  var OK = OPTS.map(function (o) { return o[0]; });

  function fix(sel) {
    if (!sel || sel.getAttribute('data-pb8') === '1') return;
    var cur = String(sel.value || '');
    var unknown = '';
    if (cur && OK.indexOf(cur) === -1) { unknown = cur; cur = 'delete'; }
    sel.innerHTML = OPTS.map(function (o) {
      return '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('');
    sel.setAttribute('data-pb8', '1');
    if (unknown) {
      var note = document.createElement('div');
      note.style.cssText = 'font-size:11px;color:#ff9b9b;margin-top:4px';
      note.textContent = T('القيمة المحفوظة «' + unknown + '» غير معروفة، فالعرض على «حذف» — اختر إجراءً واحفظ.',
                           'The stored value "' + unknown + '" is unknown, so this shows Delete — pick an action and save.');
      sel.parentNode.appendChild(note);
    }
  }

  function run() {
    try {
      var sels = document.querySelectorAll('[data-am-act]');
      for (var i = 0; i < sels.length; i++) fix(sels[i]);
    } catch (e) {}
  }

  try {
    document.addEventListener('DOMContentLoaded', run);
    window.addEventListener('load', run);
    window.addEventListener('hashchange', function () { setTimeout(run, 120); setTimeout(run, 500); });
    setInterval(run, 1200);
    run();
  } catch (e) {}
})();
