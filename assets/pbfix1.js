/* pbfix1: forms -> applications (read + write), and hide the giveaway reroll control.
   - forms  -> applications (feat_save, read + write, questions flattened to <=5 strings of <=45 chars)
   - giveaway reroll control hidden (the bot exposes no reroll to the site)
   No page design changes. */
(function () {
  var T = function (ar, en) { try { return (document.documentElement.lang || '').indexOf('en') === 0 ? en : ar; } catch (e) { return ar; } };

  function cut(s, n) { return String(s == null ? '' : s).slice(0, n); }
  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }

  // page question editor -> bot: plain strings, first five, 45 chars each
  function qs(list) {
    if (!Array.isArray(list)) return [];
    var out = [];
    for (var i = 0; i < list.length && out.length < 5; i++) {
      var q = list[i];
      var s = typeof q === 'string' ? q : (q && (q.q || q.text || q.t)) || '';
      s = cut(String(s).trim(), 45);
      if (s) out.push(s);
    }
    return out;
  }

  // forms[type] (page shape) -> applications (bot shape)
  function toApplications(form, prev) {
    var p = isObj(prev) ? prev : {};
    var src = isObj(form) ? form : {};
    var out = Object.assign({}, p);
    out.on = !!src.on;
    out.review = String(src.review || src.channel || p.review || '').trim();
    out.title = cut(String(src.title || p.title || '').trim(), 45);
    out.questions = qs(src.questions && src.questions.length ? src.questions : p.questions);
    var qn = Number(p.quorum);
    out.quorum = (qn >= 1 && qn <= 10) ? Math.trunc(qn) : (qn === 0 ? 0 : 1);
    return out;
  }

  // applications (bot shape) -> forms.application (page shape), so the page shows what is saved
  function toForm(app) {
    var a = isObj(app) ? app : {};
    return {
      on: !!a.on,
      channel: '',
      review: a.review || '',
      role: '',
      rolePending: '',
      reviewersRole: '',
      title: a.title || '',
      threads: false,
      voting: Number(a.quorum) > 1,
      questions: Array.isArray(a.questions) ? a.questions.slice(0, 5) : [],
      acceptMsg: '',
      rejectMsg: '',
      cond: {}
    };
  }

  var api0 = window.api;
  if (typeof api0 === 'function' && !api0.__pbFix1) {
    var wrapped = function (path, opts) {
      try {
        var p = String(path || '');
        var isPost = opts && String(opts.method || '').toUpperCase() === 'POST';
        if (isPost && typeof opts.body === 'string') {
          var body = JSON.parse(opts.body);
          var patch = body && body.patch;
          if (p.indexOf('/api/feat/save') === 0 && isObj(patch)) {
            var prevApp = null;
            try { prevApp = ((window.S || {}).feat || {}).settings && window.S.feat.settings.applications; } catch (e) {}
            if (isObj(patch.forms)) {
              var type = 'application';
              try { type = window.S && window.S.fmType ? window.S.fmType : 'application'; } catch (e) {}
              var form = patch.forms[type] || patch.forms.application || null;
              if (form) patch.applications = toApplications(form, prevApp || patch.applications);
              delete patch.forms;
              opts = Object.assign({}, opts, { body: JSON.stringify(body) });
            }
          }
        }
      } catch (e) {}
      return api0.apply(this, arguments.length > 1 ? [path, opts] : [path]);
    };
    wrapped.__pbFix1 = 1;
    window.api = wrapped;
  }

  // read side: show the bot's applications config inside the forms page
  function paintForms() {
    try {
      var st = ((window.S || {}).feat || {}).settings;
      if (!st || !isObj(st.applications)) return;
      st.forms = isObj(st.forms) ? st.forms : {};
      if (!isObj(st.forms.application)) st.forms.application = toForm(st.applications);
    } catch (e) {}
  }

  // giveaway reroll: hidden, because the bot exposes no reroll to the site
  function hideReroll() {
    var nodes = document.querySelectorAll('[data-gw-reroll]');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var host = n.closest ? (n.closest('.pbn-acts') || n.parentNode) : n.parentNode;
      if (host && host.parentNode) host.parentNode.removeChild(host);
    }
  }

  function tick() { paintForms(); hideReroll(); }
  try {
    document.addEventListener('DOMContentLoaded', tick);
    window.addEventListener('load', tick);
    window.addEventListener('hashchange', function () { setTimeout(tick, 80); setTimeout(tick, 400); });
    setInterval(tick, 1200);
    tick();
  } catch (e) {}
})();
