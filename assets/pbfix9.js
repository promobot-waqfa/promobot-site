/* pbfix9: the forms page writes through forms_save (one type per call) instead of the dead `forms` key
   in feat_save, and reads real state from forms_list. Held until the bot deploy.
   Only the selected type is sent. `panelMsgId` is never written. `web` is sent when known. */
(function () {
  var FIFTEEN = ['on', 'title', 'questions', 'channel', 'review', 'role', 'rolePending', 'reviewersRole',
    'acceptMsg', 'rejectMsg', 'threads', 'voting', 'web', 'panelMsgId', 'cond'];

  function cut(s, n) { return String(s == null ? '' : s).slice(0, n); }
  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }

  function selectedType() {
    try { return (window.S && window.S.fmType) || 'application'; } catch (e) { return 'application'; }
  }

  // page object -> forms_save patch: only the fifteen keys, panelMsgId never written
  function toPatch(form) {
    var src = isObj(form) ? form : {};
    var p = {};
    if (typeof src.on === 'boolean') p.on = src.on;
    if (src.title !== undefined) p.title = cut(String(src.title || '').trim(), 45);
    if (Array.isArray(src.questions)) {
      p.questions = src.questions.slice(0, 25).map(function (q) {
        if (typeof q === 'string') return cut(q.trim(), 200);
        if (isObj(q)) return { q: cut(String(q.q || q.text || '').trim(), 200), t: q.t || 'text', opts: Array.isArray(q.opts) ? q.opts.slice(0, 24) : [], req: !!q.req };
        return '';
      }).filter(function (q) { return q && (typeof q === 'string' ? q : q.q); });
    }
    ['channel', 'review', 'role', 'rolePending', 'reviewersRole'].forEach(function (k) {
      if (src[k] !== undefined) p[k] = String(src[k] || '').trim();
    });
    if (src.acceptMsg !== undefined) p.acceptMsg = cut(String(src.acceptMsg || ''), 1800);
    if (src.rejectMsg !== undefined) p.rejectMsg = cut(String(src.rejectMsg || ''), 1800);
    if (typeof src.threads === 'boolean') p.threads = src.threads;
    if (typeof src.voting === 'boolean') p.voting = src.voting;
    if (typeof src.web === 'boolean') p.web = src.web;
    if (isObj(src.cond)) {
      var c = src.cond, out = {};
      ['minAgeDays', 'minMemberDays', 'cooldownHours', 'maxOpen'].forEach(function (k) {
        if (c[k] !== undefined) out[k] = Math.max(0, Math.trunc(Number(c[k]) || 0));
      });
      ['reqRoles', 'blockRoles'].forEach(function (k) {
        if (Array.isArray(c[k])) out[k] = c[k].map(String).filter(function (x) { return /^\d{5,25}$/.test(x); });
      });
      ['openAt', 'closeAt'].forEach(function (k) { if (c[k] !== undefined) out[k] = String(c[k] || '').trim(); });
      p.cond = out;
    }
    return p;
  }

  function job(kind, payload) {
    var api = window.api;
    var gid = '';
    try { gid = String((window.S || {}).protGuild || ''); } catch (e) {}
    return api('/api/feat/job', { method: 'POST', body: JSON.stringify({ kind: kind, guild: gid, payload: payload }) })
      .then(function (r) {
        var id = r && r.data && r.data.id;
        if (!id) return { ok: false, error: (r && r.data && r.data.error) || 'request_failed' };
        var tries = 0;
        return new Promise(function (resolve) {
          (function poll() {
            tries++;
            api('/api/job/' + id).then(function (st) {
              var d = (st && st.data) || {};
              if (d.status && d.status !== 'pending' && d.status !== 'running') {
                var res = d.result || null;
                var bad = d.error || (res && res.ok === false ? (res.error || 'failed') : null);
                return resolve({ ok: !bad, error: bad, result: res });
              }
              if (tries > 14) return resolve({ ok: false, error: 'timeout' });
              setTimeout(poll, 1200);
            }).catch(function () { if (tries > 14) return resolve({ ok: false, error: 'network' }); setTimeout(poll, 1200); });
          })();
        });
      }).catch(function () { return { ok: false, error: 'network' }; });
  }

  var api0 = window.api;
  if (typeof api0 === 'function' && !api0.__pbFix9) {
    var wrapped = function (path, opts) {
      var p = String(path || '');
      var isPost = opts && String(opts.method || '').toUpperCase() === 'POST';
      // save: strip forms out of feat_save and send forms_save for the selected type
      if (isPost && p.indexOf('/api/feat/save') === 0 && typeof opts.body === 'string') {
        try {
          var body = JSON.parse(opts.body);
          if (body && isObj(body.patch) && isObj(body.patch.forms)) {
            var type = selectedType();
            var form = body.patch.forms[type];
            delete body.patch.forms;
            var patch = toPatch(form);
            var hasOther = Object.keys(body.patch).length > 0;
            var rest = hasOther ? api0.call(this, p, Object.assign({}, opts, { body: JSON.stringify(body) })) : Promise.resolve({ ok: true, data: {} });
            return rest.then(function (base) {
              if (patch.on === true && !patch.channel) {
                return { ok: false, data: { error: 'channel_required' } };
              }
              return job('forms_save', { guildId: String((window.S || {}).protGuild || ''), type: type, patch: patch }).then(function (r) {
                if (!r.ok) return { ok: false, data: { error: r.error || 'forms_save_failed' } };
                if (r.result && r.result.config) {
                  try {
                    window.S.feat = window.S.feat || {};
                    window.S.feat.settings = window.S.feat.settings || {};
                    window.S.feat.settings.forms = window.S.feat.settings.forms || {};
                    window.S.feat.settings.forms[type] = r.result.config;
                  } catch (e) {}
                }
                return { ok: true, data: { ok: true, id: null, forms: r.result } };
              });
            });
          }
        } catch (e) {}
      }
      // read: fill settings.forms from forms_list when the store has none
      if (p.indexOf('/api/feat/settings') === 0) {
        return api0.apply(this, arguments).then(function (r) {
          try {
            var st = r && r.data && r.data.settings;
            if (st && (!isObj(st.forms) || !Object.keys(st.forms).length)) {
              job('forms_list', {}).then(function (lr) {
                if (lr && lr.ok && lr.result && isObj(lr.result.forms)) {
                  st.forms = lr.result.forms;
                  try { window.S.feat = { settings: st }; } catch (e) {}
                }
              });
            }
          } catch (e) {}
          return r;
        });
      }
      return api0.apply(this, arguments.length > 1 ? [path, opts] : [path]);
    };
    wrapped.__pbFix9 = 1;
    window.api = wrapped;
  }

  window.__pbFix9ToPatch = toPatch;
})();
