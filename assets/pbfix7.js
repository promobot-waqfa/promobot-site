/* pbfix7: the warning-action selects on the controls page must offer the values the bot accepts
   (warn, timeout, kick, ban, none). The page offered delete/warn/timeout/kick and no ban/none,
   so a stored value could not be shown and a chosen value could be rejected.
   Text and options only; nothing else on the card changes. */
(function () {
  function en() { try { return (document.documentElement.lang || '').indexOf('en') === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  var OPTS = [
    ['warn', T('تحذير', 'Warn')],
    ['timeout', T('تايم أوت', 'Timeout')],
    ['kick', T('كيك', 'Kick')],
    ['ban', T('بان', 'Ban')],
    ['none', T('بلا', 'None')]
  ];

  function fix(id) {
    var sel = document.getElementById(id);
    if (!sel || sel.getAttribute('data-pb7') === '1') return;
    var cur = String(sel.value || '');
    // stored value the bot does not accept (delete) has no equivalent: show none, say so
    var replaced = '';
    if (cur && OPTS.map(function (o) { return o[0]; }).indexOf(cur) === -1) { replaced = cur; cur = 'none'; }
    sel.innerHTML = OPTS.map(function (o) {
      return '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('');
    sel.setAttribute('data-pb7', '1');
    if (replaced) {
      var note = document.createElement('div');
      note.style.cssText = 'font-size:11px;color:#ff9b9b;margin-top:4px';
      note.textContent = T('القيمة المحفوظة «' + replaced + '» ما يقبلها البوت، فالعرض على «بلا» — اختر إجراءً واحفظ.',
                           'The stored value "' + replaced + '" is not accepted by the bot, so this shows None — pick an action and save.');
      sel.parentNode.appendChild(note);
    }
  }

  function run() { try { fix('modAt3'); fix('modAt5'); } catch (e) {} }
  try {
    document.addEventListener('DOMContentLoaded', run);
    window.addEventListener('load', run);
    window.addEventListener('hashchange', function () { setTimeout(run, 120); setTimeout(run, 500); });
    setInterval(run, 1200);
    run();
  } catch (e) {}
})();
