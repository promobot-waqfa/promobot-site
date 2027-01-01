/* pbfix3: per-rule automod extras (timeoutMin, ignoreRoles, ignoreChannels) inside the existing
   automod block on the controls page. Adds three controls to each rule row and merges them into the
   same /api/mod/save request. Nothing else on the page changes. */
(function () {
  function en() { try { return (document.documentElement.lang || '').indexOf('en') === 0; } catch (e) { return false; } }
  function T(ar, enS) { return en() ? enS : ar; }
  var STYLE = 'width:auto;min-width:96px;font-family:inherit;font-size:12px';
  var LBL = 'font-size:11px;color:var(--muted);display:block;margin-bottom:2px';

  function rules() {
    var st = {};
    try { st = ((window.S || {}).mod || {}).settings || {}; } catch (e) {}
    return (st && st.automod) || {};
  }

  function ids(v) {
    return String(v || '').split(/[,،\s]+/).map(function (x) { return x.trim(); })
      .filter(function (x) { return /^\d{5,25}$/.test(x); }).slice(0, 25);
  }

  function build(row, key) {
    if (row.querySelector('[data-am-x="' + key + '"]')) return;
    var cfg = rules()[key] || {};
    var wrap = document.createElement('div');
    wrap.setAttribute('data-am-x', key);
    wrap.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;width:100%;margin-top:6px';

    var t = document.createElement('div');
    t.innerHTML = '<span style="' + LBL + '">' + T('مدة التايم أوت (دقيقة)', 'Timeout (minutes)') + '</span>'
      + '<input type="number" min="1" max="10080" data-am-timeout="' + key + '" style="' + STYLE + '" value="' + (Number(cfg.timeoutMin) || 10) + '">';

    var r = document.createElement('div');
    r.style.cssText = 'flex:2;min-width:170px';
    r.innerHTML = '<span style="' + LBL + '">' + T('رتب مستثناة (آيديات)', 'Exempt roles (ids)') + '</span>'
      + '<input data-am-iroles="' + key + '" dir="ltr" placeholder="123456789012345678, ..." style="width:100%;font-family:inherit;font-size:12px" value="' + ((cfg.ignoreRoles || []).join(', ')) + '">';

    var c = document.createElement('div');
    c.style.cssText = 'flex:2;min-width:170px';
    c.innerHTML = '<span style="' + LBL + '">' + T('قنوات مستثناة (آيديات)', 'Exempt channels (ids)') + '</span>'
      + '<input data-am-ichannels="' + key + '" dir="ltr" placeholder="123456789012345678, ..." style="width:100%;font-family:inherit;font-size:12px" value="' + ((cfg.ignoreChannels || []).join(', ')) + '">';

    wrap.appendChild(t); wrap.appendChild(r); wrap.appendChild(c);
    wrap.setAttribute('data-hydrated', '1');
    row.appendChild(wrap);
  }

  function paint() {
    var boxes = document.querySelectorAll('[data-am-on]');
    for (var i = 0; i < boxes.length; i++) {
      var key = boxes[i].getAttribute('data-am-on');
      var row = boxes[i].closest ? boxes[i].closest('.card') : boxes[i].parentNode;
      if (row && key) build(row, key);
    }
  }

  function extras() {
    var out = {};
    var els = document.querySelectorAll('[data-am-x][data-hydrated="1"]');
    for (var i = 0; i < els.length; i++) {
      var w = els[i];
      var key = w.getAttribute('data-am-x');
      var tm = w.querySelector('[data-am-timeout]');
      var ir = w.querySelector('[data-am-iroles]');
      var ic = w.querySelector('[data-am-ichannels]');
      var n = Math.trunc(Number(tm && tm.value) || 10);
      if (n < 1) n = 1; if (n > 10080) n = 10080;
      out[key] = { timeoutMin: n, ignoreRoles: ids(ir && ir.value), ignoreChannels: ids(ic && ic.value) };
    }
    return out;
  }


  // --- evlog card: settings now live in the bot's /logs command; disable the card, keep it visible
  function disableEvlog() {
    var on = document.getElementById('elOn');
    if (!on) return;
    var card = on.closest ? on.closest('.card') : on.parentNode;
    if (!card || card.getAttribute('data-pb-off') === '1') return;
    card.setAttribute('data-pb-off', '1');
    var inputs = card.querySelectorAll('input,select,button,textarea');
    for (var i = 0; i < inputs.length; i++) inputs[i].disabled = true;
    var note = document.createElement('div');
    note.style.cssText = 'margin-top:8px;font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:10px;padding:8px 10px';
    note.textContent = T('هذي الإعدادات صارت من أمر /logs في ديسكورد — البوت ما يقرأها من الموقع.', 'These settings are handled by the /logs command in Discord; the bot does not read them from the site.');
    card.appendChild(note);
  }

  // --- antiraid card: no bot home for its fields; hide it and point at the working card
  function hideAntiraid() {
    var on = document.getElementById('arOn');
    if (!on) return;
    var card = on.closest ? on.closest('.card') : on.parentNode;
    if (!card || card.getAttribute('data-pb-off') === '1') return;
    card.setAttribute('data-pb-off', '1');
    card.innerHTML = '<b style="font-size:14px">' + T('مكافحة الغزو', 'Anti-raid') + '</b>'
      + '<div style="margin-top:6px;font-size:12px;color:var(--muted)">'
      + T('إعدادات الحماية كلها في بطاقة «حماية الغزو» فوق — هذي البطاقة ما لها مقابل في البوت.', 'Raid settings live in the «Raid protection» card above; this card has no equivalent on the bot.')
      + '</div>';
  }

  function cards() { disableEvlog(); hideAntiraid(); }

  var api0 = window.api;
  if (typeof api0 === 'function' && !api0.__pbFix2) {
    var wrapped = function (path, opts) {
      try {
        if (String(path || '').indexOf('/api/mod/save') === 0 && opts && String(opts.method || '').toUpperCase() === 'POST' && typeof opts.body === 'string') {
          var body = JSON.parse(opts.body);
          var patch = body && body.patch;
          if (patch && (patch.evlog || patch.antiraid)) { delete patch.evlog; delete patch.antiraid; opts = Object.assign({}, opts, { body: JSON.stringify(body) }); }
          if (patch && patch.automod && typeof patch.automod === 'object') {
            var ex = extras();
            Object.keys(ex).forEach(function (k) {
              if (!patch.automod[k]) return;
              var e = ex[k];
              if (typeof e.timeoutMin === 'number') patch.automod[k].timeoutMin = e.timeoutMin;
              patch.automod[k].ignoreRoles = e.ignoreRoles;
              patch.automod[k].ignoreChannels = e.ignoreChannels;
            });
            opts = Object.assign({}, opts, { body: JSON.stringify(body) });
          }
        }
      } catch (e) {}
      return api0.apply(this, arguments.length > 1 ? [path, opts] : [path]);
    };
    wrapped.__pbFix2 = 1;
    window.api = wrapped;
  }

  try {
    document.addEventListener('DOMContentLoaded', function () { paint(); cards(); });
    window.addEventListener('load', function () { paint(); cards(); });
    window.addEventListener('hashchange', function () { setTimeout(function () { paint(); cards(); }, 100); setTimeout(function () { paint(); cards(); }, 500); });
    setInterval(function () { paint(); cards(); }, 1200);
    paint(); cards();
  } catch (e) {}
})();
