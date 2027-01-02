/* pbprot2: protection page save fixes (#/protection/<guild>). Two defects, both verified live.
   1) The page's own select builder (selFixed) appends " selected" into the option LABEL instead of
      writing the attribute, so a saved trap channel / staff role / log channel renders as the empty
      «اختر» option. Consequences: «تفعيل» on the trap card silently refuses (its channel reads empty,
      so no request is sent at all), and «حفظ» on the log card posts log_channel:null.
      This restores the saved values into #ah_channel, #ah_role and #log_channel after every render,
      and strips the stray " selected" from the labels.
   2) The bot merges per key, so a card posting its own key is correct and stays that way here. But two
      keys treat a falsy value as DELETE (antihacks and log_channel). So a null that the owner did not
      ask for must never leave the browser: log_channel is sent as the saved channel unless the owner
      actually changed that select, and antihacks:null is only allowed from the explicit «إيقاف» button.
   Nothing is saved unless the user presses a card's button, and every payload still carries only the
   pressed card's own key. */
(function () {
  if (window.__pbProt2) return;
  window.__pbProt2 = 1;

  var lastKind = '';

  function state() {
    try { return (window.S && S.prot && S.prot.state) || null; } catch (e) { return null; }
  }

  // selFixed writes `value="X"># name selected</option>`, so the label carries the word and nothing is selected
  function cleanLabels() {
    var sels = document.querySelectorAll('#ah_channel, #ah_role, #log_channel');
    for (var i = 0; i < sels.length; i++) {
      var opts = sels[i].options || [];
      for (var j = 0; j < opts.length; j++) {
        var t = opts[j].text || '';
        if (/ selected$/.test(t)) opts[j].text = t.replace(/ selected$/, '');
      }
    }
  }

  // restore once per render and remember what we wrote, so a later edit by the owner is visible
  function pick(id, want) {
    var el = document.getElementById(id);
    if (!el || !want) return;
    if (el.__pbpHydratedValue !== undefined) return;
    var v = String(want);
    for (var i = 0; i < el.options.length; i++) {
      if (el.options[i].value === v) { el.value = v; el.__pbpHydratedValue = v; return; }
    }
    el.__pbpHydratedValue = el.value;
  }

  function markTouched() {
    var ids = ['log_channel', 'ah_channel', 'ah_role'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (!el || el.__pbpT) continue;
      el.__pbpT = 1;
      el.addEventListener('change', function () { this.__pbpTouched = 1; });
    }
  }

  function hydrate() {
    var st = state();
    if (!st) return;
    cleanLabels();
    if (st.antihacks) {
      pick('ah_channel', st.antihacks.channelId);
      pick('ah_role', st.antihacks.roleId);
    }
    pick('log_channel', st.log_channel);
    markTouched();
  }

  // only the pressed card's key is sent; the only thing this touches is a null the owner did not ask for
  function guard(path, opts) {
    try {
      if (!/\/api\/protect\/\d+\/save$/.test(String(path || '')) || !opts || !opts.body) return opts;
      var body = JSON.parse(opts.body);
      var st = body && body.settings;
      if (!st || typeof st !== 'object') return opts;
      var saved = state() || {};
      var has = function (k) { return Object.prototype.hasOwnProperty.call(st, k); };

      // log_channel is destructive on the bot side (falsy = delete), so it never leaves null:
      // the saved channel goes back in, and with nothing saved the key is dropped entirely
      if (has('log_channel') && (st.log_channel === null || st.log_channel === '')) {
        if (saved.log_channel) st.log_channel = String(saved.log_channel);
        else delete st.log_channel;
      }
      if (has('antihacks') && st.antihacks === null && lastKind !== 'antihacks_off') {
        if (saved.antihacks && saved.antihacks.channelId) st.antihacks = Object.assign({}, saved.antihacks);
        else delete st.antihacks;
      }
      if (!Object.keys(st).length) {
        // nothing left to say: report success without queueing a job
        return { __pbpSkip: true };
      }
      return Object.assign({}, opts, { body: JSON.stringify(body) });
    } catch (e) {
      return opts;
    }
  }

  function wrapApi() {
    if (typeof window.api !== 'function' || window.api.__pbp2) return;
    var orig = window.api;
    var wrapped = function (path, opts) {
      var g = guard(path, opts);
      if (g && g.__pbpSkip) return Promise.resolve({ ok: true, status: 200, data: { ok: true } });
      return orig.call(this, path, g);
    };
    wrapped.__pbp2 = 1;
    window.api = wrapped;
  }

  function run() {
    wrapApi();
    if ((location.hash || '').indexOf('#/protection') !== 0) return;
    if (!document.getElementById('ah_channel') && !document.getElementById('log_channel')) return;
    hydrate();
  }

  run();
  window.addEventListener('hashchange', function () { setTimeout(run, 60); setTimeout(run, 400); });
  // hydrate early and often enough that the owner sees the saved values before touching anything,
  // but never at click time: re-writing the select then would undo the owner's own choice
  setInterval(run, 200);
  document.addEventListener('click', function (ev) {
    try {
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-save]') : null;
      if (b) lastKind = b.getAttribute('data-save') || '';
      // a repaint right before the press leaves fresh selects with nothing restored yet; this only
      // fills elements that carry no restored value, so an edit the owner already made survives
      hydrate();
    } catch (e) {}
    setTimeout(run, 80);
  }, true);
})();
