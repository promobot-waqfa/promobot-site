/* PromoBot - staff guard card (real storage).
   Reads and writes the features settings record `set_<guildId>`, field `staffGuard`:
   { on, log, ownerDM, trustedBots[], roles: { roleId: { bans, kicks, roleEdits, channelEdits: { limit, windowSec, action } } } }
   Only the staffGuard field is patched; every other settings field is left untouched.
   Save is verified by re-reading the settings record and comparing what the bot actually stored. */
(function () {
  if (window.__pbGuard) return;
  window.__pbGuard = 1;

  var OPS = [
    ['bans', 'حظر', 'Bans'],
    ['kicks', 'طرد', 'Kicks'],
    ['roleEdits', 'تعديل رتب', 'Role edits'],
    ['channelEdits', 'تعديل قنوات', 'Channel edits']
  ];
  // exactly the values the bot accepts; anything else it silently treats as no action
  var ACTS = [
    ['none', 'بلا إجراء', 'No action'],
    ['warn', 'تحذير', 'Warn'],
    ['notify', 'تنبيه المالك', 'Notify owner'],
    ['strip', 'سحب الرتب', 'Strip roles'],
    ['kick', 'طرد', 'Kick'],
    ['ban', 'حظر', 'Ban']
  ];
  var ACT_KEYS = ACTS.map(function (a) { return a[0]; });
  // legacy/unknown values (e.g. the old 'alert') map to a real value instead of silently doing nothing
  function actKey(v) {
    var t = String(v == null ? '' : v).trim();
    if (t === 'alert') return 'notify';
    return ACT_KEYS.indexOf(t) >= 0 ? t : 'notify';
  }

  function en() { try { return document.documentElement.lang === 'en'; } catch (e) { return false; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function T(ar, e) { return en() ? e : ar; }
  function api(path, opts) {
    if (typeof window.api === 'function') return window.api(path, opts);
    return Promise.resolve({ ok: false, data: {} });
  }
  function guildId() {
    try {
      var S = window.S || {};
      var c = S.protGuild || S.guildId;
      if (c && /^\d{5,25}$/.test(String(c))) return String(c);
      var st = localStorage.getItem('promobot_guild');
      if (st && /^\d{5,25}$/.test(st)) return st;
    } catch (e) {}
    return '';
  }

  // write path held until the build agent confirms the roles value shape
  var WRITE_LOCKED = false;
  var state = { sg: null, busy: false };


  // Where the card lives: the settings card's slot if it is on the page, else the features view itself.
  function hostEl() {
    var a = document.getElementById('pbNewSets') || document.getElementById('secEmbed') || document.getElementById('pbPanels');
    if (a) return a;
    try {
      if ((location.hash || '').indexOf('#/feat') === 0) {
        return document.querySelector('#view .p2') || document.getElementById('view');
      }
    } catch (e) {}
    return null;
  }


  // The site's own settings write path: POST /api/feat/save queues the job server-side.
  // /api/feat/job rejects the kind "feat_save" (bad_kind), so the job is queued through /api/feat/save instead.
  function featSave(g, patch) {
    return api('/api/feat/save', { method: 'POST', body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
      if (!r || !r.ok || !r.data || !r.data.id) return { ok: false, error: (r && r.data && r.data.error) || 'request_failed' };
      var id = r.data.id;
      var tries = 0;
      return new Promise(function (resolve) {
        (function poll() {
          api('/api/job/' + id).then(function (st) {
            var d = (st && st.data) || {};
            if (d.status && d.status !== 'pending' && d.status !== 'running') {
              var res = d.result || null;
              var bad = d.error || (res && res.ok === false ? (res.error || 'failed') : null);
              resolve({ ok: !bad, error: bad, result: res });
            } else if (++tries > 14) resolve({ ok: false, error: 'timeout' });
            else setTimeout(poll, 1200);
          }).catch(function () {
            if (++tries > 14) resolve({ ok: false, error: 'network' });
            else setTimeout(poll, 1200);
          });
        })();
      });
    }).catch(function () { return { ok: false, error: 'network' }; });
  }

  function css() {
    if (document.getElementById('pbgCSS')) return;
    var s = document.createElement('style');
    s.id = 'pbgCSS';
    s.textContent = [
      '#pbNewSets section[data-k="staffGuard"]{display:none!important}',
      '#pbGuard{font-family:inherit;margin:14px 0}',
      '#pbGuard *{font-family:inherit;box-sizing:border-box}',
      '#pbGuard .pbg-h{display:flex;align-items:center;gap:8px;margin:0 0 6px}',
      '#pbGuard .pbg-h b{font-size:15px}',
      '#pbGuard .pbg-ic{display:inline-flex;color:#00E356}',
      '#pbGuard .pbg-sub{margin:0 0 12px;font-size:12px;opacity:.72;line-height:1.6}',
      '#pbGuard .pbg-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 10px}',
      '#pbGuard .pbg-f{display:flex;flex-direction:column;gap:4px;min-width:150px;flex:1 1 150px}',
      '#pbGuard .pbg-lbl{font-size:11px;font-weight:800;opacity:.75}',
      '#pbGuard input[type=text],#pbGuard input[type=number],#pbGuard select{font-family:inherit;font-size:13px;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:inherit;width:100%}',
      '#pbGuard .pbg-chk{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:700;padding:7px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.03)}',
      '#pbGuard .pbg-roles{display:flex;flex-direction:column;gap:10px;margin:6px 0 0}',
      '#pbGuard .pbg-role{border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px}',
      '#pbGuard .pbg-rh{display:flex;gap:8px;align-items:center;margin:0 0 8px}',
      '#pbGuard .pbg-rh .pbg-f{min-width:0}',
      '#pbGuard .pbg-op{display:grid;grid-template-columns:92px 1fr 1fr 1.2fr;gap:6px;align-items:center;margin:0 0 6px}',
      '#pbGuard .pbg-op .pbg-on{font-size:12px;font-weight:800;opacity:.8}',
      '#pbGuard .pbg-op input,#pbGuard .pbg-op select{font-size:12px;padding:5px 7px}',
      '@media(max-width:520px){#pbGuard .pbg-op{grid-template-columns:1fr 1fr;grid-auto-rows:auto}#pbGuard .pbg-op .pbg-on{grid-column:1/-1}}',
      '#pbGuard .pbg-b{font-family:inherit;font-size:13px;font-weight:900;padding:8px 16px;border-radius:10px;border:0;background:#00E356;color:#04220f;cursor:pointer}',
      '#pbGuard .pbg-b[disabled]{opacity:.5;cursor:not-allowed}',
      '#pbGuard .pbg-b2{font-family:inherit;font-size:12px;font-weight:800;padding:6px 11px;border-radius:9px;border:1px dashed rgba(255,255,255,.22);background:transparent;color:inherit;cursor:pointer}',
      '#pbGuard .pbg-x{font-family:inherit;font-size:12px;font-weight:900;padding:5px 9px;border-radius:8px;border:1px solid rgba(255,93,93,.4);background:rgba(255,93,93,.1);color:#ff9b9b;cursor:pointer}',
      '#pbGuard .pbg-note{font-size:12px;font-weight:800;margin-inline-start:10px}',
      '#pbGuard .pbg-note.ok{color:#5ff29a}',
      '#pbGuard .pbg-note.bad{color:#ff9b9b}',
      '#pbGuard .pbg-acts{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px}'
    ].join('');
    document.head.appendChild(s);
  }

  function num(v) {
    var t = String(v == null ? '' : v).trim();
    if (!t) return null;
    var n = Number(t);
    return isFinite(n) ? n : null;
  }

  function actionSelect(id, cur) {
    var k = actKey(cur);
    return '<select' + (id ? ' id="' + id + '"' : '') + '>' + ACTS.map(function (a) {
      return '<option value="' + a[0] + '"' + (k === a[0] ? ' selected' : '') + '>' + esc(en() ? a[2] : a[1]) + '</option>';
    }).join('') + '</select>';
  }

  function roleBlock(rid, cfg, idx) {
    cfg = cfg || {};
    var h = '<div class="pbg-role" data-role="' + esc(rid) + '">'
      + '<div class="pbg-rh">'
      + '<div class="pbg-f"><div class="pbg-lbl">' + esc(T('معرّف الرتبة', 'Role ID')) + '</div>'
      + '<input type="text" inputmode="numeric" data-r="id" value="' + esc(rid) + '" placeholder="123456789012345678"></div>'
      + '<button class="pbg-x" type="button" data-del="' + idx + '">' + esc(T('حذف', 'Remove')) + '</button>'
      + '</div>';
    for (var i = 0; i < OPS.length; i++) {
      var k = OPS[i][0];
      var o = cfg[k] || {};
      h += '<div class="pbg-op" data-op="' + k + '">'
        + '<span class="pbg-on">' + esc(en() ? OPS[i][2] : OPS[i][1]) + '</span>'
        + '<input type="number" min="0" max="1000" data-f="limit" value="' + esc(o.limit == null ? '' : o.limit) + '" placeholder="' + esc(T('الحد', 'Limit')) + '">'
        + '<input type="number" min="10" max="86400" data-f="windowSec" value="' + esc(o.windowSec == null ? '' : o.windowSec) + '" placeholder="' + esc(T('النافذة (ثانية)', 'Window (sec)')) + '">'
        + actionSelect('', o.action)
        + '</div>';
    }
    return h + '</div>';
  }

  function bodyHTML() {
    var sg = state.sg || {};
    var roles = sg.roles && typeof sg.roles === 'object' ? sg.roles : {};
    var ids = Object.keys(roles);
    var h = '<div class="card pad" id="pbGuard">'
      + '<div class="pbg-h"><span class="pbg-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z"/><path d="M12 8v4M12 15h.01"/></svg></span>'
      + '<b>' + esc(T('حماية الطاقم', 'Staff guard')) + '</b></div>'
      + '<p class="pbg-sub">' + esc(T('حدود لكل رتبة على أربع عمليات، ولكل عملية حد ونافذة وإجراء. يُحفظ في إعدادات السيرفر (staffGuard) مع بقاء بقية الإعدادات كما هي.',
        'Limits per staff role across four operations, each with a limit, a window and an action. Saved into the guild settings field staffGuard; every other settings field is left as it is.')) + '</p>'
      + '<div class="pbg-row">'
      + '<label class="pbg-chk"><input type="checkbox" id="pbgOn"' + (sg.on ? ' checked' : '') + '> ' + esc(T('تشغيل الحماية', 'Guard on')) + '</label>'
      + '<label class="pbg-chk"><input type="checkbox" id="pbgDM"' + (sg.ownerDM ? ' checked' : '') + '> ' + esc(T('تنبيه المالك عند التجاوز', 'Message the owner on a breach')) + '</label>'
      + '</div>'
      + '<div class="pbg-row">'
      + '<div class="pbg-f"><div class="pbg-lbl">' + esc(T('قناة السجل', 'Log channel ID')) + '</div>'
      + '<input type="text" id="pbgLog" inputmode="numeric" value="' + esc(sg.log || '') + '" placeholder="123456789012345678"></div>'
      + '<div class="pbg-f"><div class="pbg-lbl">' + esc(T('بوتات موثوقة (معرّفات مفصولة بفاصلة)', 'Trusted bots (IDs, comma separated)')) + '</div>'
      + '<input type="text" id="pbgBots" value="' + esc((sg.trustedBots || []).join(', ')) + '" placeholder="111111111111111111, 222222222222222222"></div>'
      + '</div>'
      + '<div class="pbg-lbl" style="margin-top:8px">' + esc(T('رتب الطاقم', 'Staff roles')) + '</div>'
      + '<div class="pbg-roles" id="pbgRoles">' + (ids.length ? ids.map(function (rid, i) { return roleBlock(rid, roles[rid], i); }).join('') : '') + '</div>'
      + '<div class="pbg-acts"><button class="pbg-b2" type="button" id="pbgAdd">+ ' + esc(T('أضف رتبة', 'Add role')) + '</button></div>'
      + '<div class="pbg-acts"><button class="pbg-b" type="button" id="pbgSave" disabled>' + esc(T('حفظ', 'Save')) + '</button>'
      + '<span class="pbg-note" id="pbgNote"></span></div>'
      + '</div>';
    return h;
  }

  function note(msg, kind) {
    var el = document.getElementById('pbgNote');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'pbg-note' + (kind ? ' ' + kind : '');
  }

  function readRoles() {
    var out = {};
    var blocks = document.querySelectorAll('#pbgRoles .pbg-role');
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      var idEl = b.querySelector('input[data-r="id"]');
      var rid = idEl ? String(idEl.value || '').trim() : '';
      if (!rid) continue;
      var cfg = {};
      var ops = b.querySelectorAll('.pbg-op');
      for (var j = 0; j < ops.length; j++) {
        var op = ops[j];
        var k = op.getAttribute('data-op');
        var lim = op.querySelector('input[data-f="limit"]');
        var win = op.querySelector('input[data-f="windowSec"]');
        var act = op.querySelector('select');
        var L = num(lim && lim.value);
        var W = num(win && win.value);
        if (L == null || L < 0) L = 0;
        if (L > 1000) L = 1000;
        if (W == null) W = 600;
        if (W < 10) W = 10;
        if (W > 86400) W = 86400;
        cfg[k] = { limit: L, windowSec: W, action: actKey(act ? act.value : 'notify') };
      }
      out[rid] = cfg;
    }
    return out;
  }

  function collect() {
    var botsEl = document.getElementById('pbgBots');
    var logEl = document.getElementById('pbgLog');
    var onEl = document.getElementById('pbgOn');
    var dmEl = document.getElementById('pbgDM');
    var bots = String(botsEl ? botsEl.value : '').split(/[,\s]+/).map(function (x) { return x.trim(); }).filter(function (x) { return x; });
    return {
      on: !!(onEl && onEl.checked),
      log: String(logEl ? logEl.value : '').trim(),
      ownerDM: !!(dmEl && dmEl.checked),
      trustedBots: bots,
      roles: readRoles()
    };
  }

  // keep any staffGuard keys this card does not render
  function merge(base, next) {
    var out = {};
    var k;
    base = base && typeof base === 'object' ? base : {};
    for (k in base) if (Object.prototype.hasOwnProperty.call(base, k)) out[k] = base[k];
    for (k in next) if (Object.prototype.hasOwnProperty.call(next, k)) out[k] = next[k];
    return out;
  }

  function norm(v) {
    if (v == null) return null;
    if (typeof v === 'number') return v;
    if (typeof v === 'string') { var t = v.trim(); if (t && isFinite(Number(t))) return Number(t); return t; }
    if (Array.isArray(v)) return v.map(norm);
    if (typeof v === 'object') {
      var o = {};
      Object.keys(v).sort().forEach(function (k) { o[k] = norm(v[k]); });
      return o;
    }
    return v;
  }
  function same(a, b) { return JSON.stringify(norm(a)) === JSON.stringify(norm(b)); }

  function load() {
    var g = guildId();
    if (!g) { state.sg = {}; return Promise.resolve(); }
    return api('/api/feat/settings?guild=' + encodeURIComponent(g)).then(function (r) {
      var st = (r && r.data && r.data.settings) || {};
      state.sg = st.staffGuard && typeof st.staffGuard === 'object' ? st.staffGuard : {};
    }).catch(function () { state.sg = state.sg || {}; });
  }

  function save() {
    if (WRITE_LOCKED) return;
    if (state.busy) return;
    var g = guildId();
    if (!g) { note(T('ما قدرت أحدد السيرفر (bad_guild)', 'Could not resolve the guild (bad_guild)'), 'bad'); return; }
    var payload = merge(state.sg || {}, collect());
    if (typeof window.api !== 'function') { note(T('ما في اتصال بالـAPI (no_api)', 'No API available (no_api)'), 'bad'); return; }
    state.busy = true;
    var btn = document.getElementById('pbgSave');
    if (btn) btn.disabled = true;
    note(T('جاري الحفظ…', 'Saving…'), '');
    featSave(g, { staffGuard: payload }).then(function (r) {
      if (!r || !r.ok) {
        state.busy = false;
        if (btn) btn.disabled = false;
        note(T('فشل الحفظ', 'Save failed') + ' (' + ((r && r.error) || '?') + ')', 'bad');
        return;
      }
      // the bot said ok - now prove it by reading the record back
      return api('/api/feat/settings?guild=' + encodeURIComponent(g)).then(function (rr) {
        var st = (rr && rr.data && rr.data.settings) || {};
        var stored = st.staffGuard;
        state.busy = false;
        if (btn) btn.disabled = false;
        if (stored && same(stored, payload)) {
          state.sg = stored;
          note(T('تم الحفظ وتحقّقنا من الإعدادات', 'Saved and verified against the settings record'), 'ok');
        } else {
          note(T('البوت رجّع نجاح لكن القيم ما وصلت — ما تحفظ', 'The bot reported success but the values did not land'), 'bad');
        }
      }).catch(function () {
        state.busy = false;
        if (btn) btn.disabled = false;
        note(T('حفظ ربما نجح، لكن ما قدرنا نتحقق', 'Save may have landed but could not be verified'), 'bad');
      });
    }).catch(function () {
      state.busy = false;
      if (btn) btn.disabled = false;
      note(T('فشل الحفظ', 'Save failed') + ' (network)', 'bad');
    });
  }

  function bind(root) {
    var btn = root.querySelector('#pbgSave');
    if (btn) {
      if (WRITE_LOCKED) {
        btn.disabled = true;
        note(T('الحفظ موقوف مؤقتاً: بانتظار تأكيد شكل حقل الرتب من البوت. العرض للقراءة فقط.', 'Saving is paused: waiting for the bot side to confirm the roles field shape. Read only for now.'), '');
      } else {
        btn.disabled = false;
        btn.addEventListener('click', function (e) { e.preventDefault(); save(); });
      }
    }
    var add = root.querySelector('#pbgAdd');
    if (add) add.addEventListener('click', function (e) {
      e.preventDefault();
      var box = root.querySelector('#pbgRoles');
      if (!box) return;
      var i = box.children.length;
      var d = document.createElement('div');
      d.innerHTML = roleBlock('', {}, i);
      box.appendChild(d.firstChild);
    });
    root.addEventListener('click', function (e) {
      var del = e.target.closest ? e.target.closest('[data-del]') : null;
      if (del) {
        e.preventDefault();
        var r = del.closest('.pbg-role');
        if (r && r.parentNode) r.parentNode.removeChild(r);
      }
    });
  }

  function render() {
    css();
    var cur = document.getElementById('pbGuard');
    var anchor = hostEl();
    if (!anchor) { if (cur) cur.remove(); return; }
    var box = document.createElement('div');
    box.innerHTML = bodyHTML();
    var node = box.firstChild;
    if (!node) return;
    if (cur) cur.parentNode.replaceChild(node, cur);
    else if (!anchor.id) anchor.appendChild(node);
    else if (anchor.nextSibling) anchor.parentNode.insertBefore(node, anchor.nextSibling);
    else anchor.parentNode.appendChild(node);
    bind(node);
  }

  function mount() {
    var anchor = hostEl();
    if (!anchor) { var c = document.getElementById('pbGuard'); if (c) c.remove(); return; }
    if (document.getElementById('pbGuard')) return;
    if (state.sg === null) { load().then(render); return; }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setInterval(mount, 1200);
})();
