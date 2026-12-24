/* PromoBot patch31 — صلاحيات الأوامر: رتب وقنوات لكل أمر ولكل قسم + تعطيل،
   مع مزامنة صلاحيات أوامر ديسكورد (slash) حتى ما يشوف العضو إلا اللي يقدر يستخدمه.
   الواجهة فقط تكمّل محرّر الأوامر الحالي ولا تغيّر فيه شي. */
(function () {
  if (window.__pbCmdPerms31) return;
  window.__pbCmdPerms31 = 1;

  var ST = { gid: null, list: [], perms: null, assets: null, busy: false, loading: false, failed: false, err: '' };

  function EN() {
    try { if (typeof LANG !== 'undefined' && LANG) return LANG === 'en'; } catch (e) {}
    try { return document.documentElement.lang === 'en'; } catch (e) { return false; }
  }
  function T(a, b) { return EN() ? b : a; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function gid() { try { return String(S.protGuild || ''); } catch (e) { return ''; } }

  function norm(k) { return String(k || '').trim().toLowerCase(); }

  function permsFor(scope) {
    var p = (ST.perms && typeof ST.perms === 'object') ? ST.perms : { bypassRoles: [], categories: {}, commands: {} };
    p.categories = p.categories || {};
    p.commands = p.commands || {};
    var parts = String(scope || '').split(':');
    var bucket = parts[0] === 'cat' ? p.categories : p.commands;
    return bucket[norm(parts[1])] || {};
  }

  function chips(kind, scope, ids, list) {
    if (!list || !list.length) {
      return '<div style="font-size:11.5px;color:var(--muted)">' + T('ما فيه خيارات متاحة', 'No options available') + '</div>';
    }
    var set = {};
    (ids || []).forEach(function (x) { set[String(x)] = 1; });
    return '<div class="cp-chips">' + list.map(function (o) {
      var on = !!set[String(o.id)];
      return '<label class="cp-chip' + (on ? ' on' : '') + '">'
        + '<input type="checkbox" data-cp="' + kind + '" data-scope="' + esc(scope) + '" value="' + esc(o.id) + '"' + (on ? ' checked' : '') + ' />'
        + '<span>' + esc(o.name) + '</span></label>';
    }).join('') + '</div>';
  }

  function editor(scope, entry) {
    var e = entry || {};
    var roles = (ST.assets && ST.assets.roles) || [];
    var chans = (ST.assets && ST.assets.channels) || [];
    return '<div class="cp-editor">'
      + '<div class="cp-field"><div class="cp-lbl">' + T('الرتب المسموحة', 'Allowed roles') + '<span class="cp-mini">' + T('فاضي = الكل', 'empty = everyone') + '</span></div>'
      + chips('role', scope, e.allowRoles, roles) + '</div>'
      + '<div class="cp-field"><div class="cp-lbl">' + T('القنوات المسموحة', 'Allowed channels') + '<span class="cp-mini">' + T('فاضي = كل القنوات', 'empty = all channels') + '</span></div>'
      + chips('chan', scope, e.allowChannels, chans) + '</div>'
      + '</div>';
  }

  function cmdRow(cmd) {
    var key = norm(cmd.original || cmd.name);
    var e = permsFor('cmd:' + key);
    var on = e.enabled !== false;
    return '<details class="cp-cmd">'
      + '<summary>'
      +   '<span class="cp-cmd-name">/' + esc(cmd.name) + '</span>'
      +   '<span class="cp-cmd-cat">' + esc(cmd.category || '') + '</span>'
      +   '<label class="cp-en" onclick="event.stopPropagation()"><input type="checkbox" data-cp="en" data-scope="cmd:' + esc(key) + '"' + (on ? ' checked' : '') + ' /> ' + T('مفعّل', 'Enabled') + '</label>'
      + '</summary>'
      + editor('cmd:' + key, e)
      + '</details>';
  }

  function cardHTML() {
    if (!gid()) return '';
    if (ST.failed && !ST.perms) {
      return '<section class="card pad fade" id="cpCard" style="margin-bottom:12px">'
        + '<b style="font-size:14px">' + T('صلاحيات الأوامر', 'Command permissions') + '</b>'
        + '<p style="color:var(--gold);font-size:12px;margin:8px 0 0">' + T('تعذّر تحميل الصلاحيات.', 'Could not load permissions.') + ' <span style="opacity:.7">' + esc(ST.err || '') + '</span></p>'
        + '<button class="btn" id="cpRetry" style="margin-top:10px">' + T('إعادة المحاولة', 'Retry') + '</button>'
        + '</section>';
    }
    if (ST.loading || !ST.perms) {
      return '<section class="card pad fade" id="cpCard" style="margin-bottom:12px"><b style="font-size:14px">' + T('صلاحيات الأوامر', 'Command permissions') + '</b>'
        + '<div class="skel" style="height:90px;margin-top:10px"></div></section>';
    }
    var cats = {};
    (ST.list || []).forEach(function (c) {
      var k = String(c.category || 'General');
      (cats[k] = cats[k] || []).push(c);
    });
    var order = ['General', 'Currency', 'Modarator', 'Premium'];
    var keys = Object.keys(cats).sort(function (a, b) {
      var ia = order.indexOf(a), ib = order.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
    var restricted = 0;
    (ST.list || []).forEach(function (c) {
      var e = permsFor('cmd:' + norm(c.original || c.name));
      if ((e.allowRoles && e.allowRoles.length) || (e.allowChannels && e.allowChannels.length) || e.enabled === false) restricted++;
    });
    var body = keys.map(function (k) {
      var ce = permsFor('cat:' + norm(k));
      var on = ce.enabled !== false;
      return '<details class="cp-cat">'
        + '<summary>'
        +   '<span class="cp-cat-name">' + esc(k) + '</span>'
        +   '<span class="cp-count">' + cats[k].length + '</span>'
        +   '<label class="cp-en" onclick="event.stopPropagation()"><input type="checkbox" data-cp="en" data-scope="cat:' + esc(norm(k)) + '"' + (on ? ' checked' : '') + ' /> ' + T('القسم مفعّل', 'Category on') + '</label>'
        + '</summary>'
        + editor('cat:' + norm(k), ce)
        + cats[k].map(cmdRow).join('')
        + '</details>';
    }).join('');

    return '<section class="card pad fade" id="cpCard" style="margin-bottom:12px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'
      +   '<b style="font-size:14px">' + T('صلاحيات الأوامر', 'Command permissions') + '</b>'
      +   '<span id="cpCount" style="font-size:11.5px;color:var(--muted)">' + T('مقيّد: ', 'restricted: ') + restricted + ' / ' + (ST.list || []).length + '</span>'
      + '</div>'
      + '<p style="color:var(--muted);font-size:11.5px;line-height:1.8;margin:8px 0 0">'
      +   T('اختر لكل أمر أو قسم مين يقدر يستخدمه: رتب وقنوات. البوت يرفض الأمر على الأعضاء اللي ما عندهم رتبة مسموحة أو اللي في قناة ممنوعة. ملاحظة مهمة: أوامر البوت مسجّلة عالمياً، وديسكورد ما يسمح للبوت يخفيها عن عضو معيّن، فالأمر يظهر للكل لكن ما ينفّذ إلا للي مسموح له. الإدارة الكاملة تتخطى القيود.',
          'Pick who may use each command or category: roles and channels. The bot refuses the command for members without an allowed role, or in a blocked channel. Important: bot commands are registered globally and Discord does not let a bot hide them per member, so everyone still sees the command, but only allowed members can run it. Administrators bypass every rule.')
      + '</p>'
      + '<div class="cp-cats">' + (body || '<div style="font-size:12px;color:var(--muted)">' + T('لا توجد أوامر بعد', 'No commands yet') + '</div>') + '</div>'
      + '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px">'
      +   '<button class="btn btn-primary" id="cpSave">' + T('حفظ الصلاحيات', 'Save permissions') + '</button>'
      +   '<span id="cpState" style="font-size:11.5px;color:var(--muted)"></span>'
      + '</div>'
      + '</section>';
  }

  function style() {
    if (document.getElementById('cpStyle')) return;
    var s = document.createElement('style');
    s.id = 'cpStyle';
    s.textContent = ''
      + '#cpCard .cp-cats{margin-top:10px;display:flex;flex-direction:column;gap:8px}'
      + '#cpCard details.cp-cat{border:1px solid var(--line);border-radius:12px;background:rgba(0,255,94,.03)}'
      + '#cpCard details.cp-cat>summary,#cpCard details.cp-cmd>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:9px 12px}'
      + '#cpCard details.cp-cat>summary::-webkit-details-marker,#cpCard details.cp-cmd>summary::-webkit-details-marker{display:none}'
      + '#cpCard .cp-cat-name{font-weight:700;font-size:13px}'
      + '#cpCard .cp-count{font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:20px;padding:1px 8px}'
      + '#cpCard .cp-en{margin-inline-start:auto;display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--muted)}'
      + '#cpCard .cp-editor{padding:4px 12px 12px;display:flex;flex-direction:column;gap:10px}'
      + '#cpCard .cp-lbl{font-size:11.5px;color:var(--muted);display:flex;gap:8px;align-items:center;margin-bottom:6px}'
      + '#cpCard .cp-mini{font-size:10.5px;opacity:.75}'
      + '#cpCard .cp-chips{display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow:auto}'
      + '#cpCard .cp-chip{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:20px;padding:4px 10px;font-size:11.5px;cursor:pointer;color:var(--text,#eaf7ee)}'
      + '#cpCard .cp-chip.on{border-color:var(--neon);background:rgba(0,255,94,.1);color:var(--neon)}'
      + '#cpCard .cp-chip input{display:none}'
      + '#cpCard details.cp-cmd{border-top:1px solid var(--line)}'
      + '#cpCard .cp-cmd-name{font-size:12px;color:var(--neon);direction:ltr}'
      + '#cpCard .cp-cmd-cat{font-size:10.5px;color:var(--muted)}'
      + '#cpCard .cp-cmd .cp-en{font-size:11px}';
    document.head.appendChild(s);
  }

  async function load(force) {
    var g = gid();
    if (!g) return;
    if (ST.loading) return;
    if (!force && ST.gid === g && ST.perms) return;
    if (!force && ST.failed && ST.gid === g) return;
    ST.loading = true;
    ST.failed = false;
    ST.err = '';
    ST.gid = g;
    ST.perms = null;
    ST.list = [];
    repaint();
    try {
      var r1 = await api('/api/cmdperms?guildId=' + encodeURIComponent(g) + '&_=' + Date.now());
      if (!r1.ok) throw new Error((r1.data && r1.data.error) || ('HTTP ' + r1.status));
      if (r1.ok && r1.data) {
        ST.perms = r1.data.perms || { bypassRoles: [], categories: {}, commands: {} };
        ST.list = Array.isArray(r1.data.list) ? r1.data.list : [];
      }
      var r2 = await api('/api/control?guildId=' + encodeURIComponent(g) + '&assets=1');
      if (r2.ok && r2.data && r2.data.assets) ST.assets = r2.data.assets;
    } catch (e) {
      ST.failed = true;
      ST.err = (e && e.message) || '';
      try { toast(T('تعذّر تحميل الصلاحيات', 'Could not load permissions'), true); } catch (_) {}
    } finally {
      ST.loading = false;
      repaint();
    }
  }

  function repaint() {
    try {
      if (typeof currentRoute !== 'undefined' && currentRoute === 'cmds' && typeof viewCmds === 'function') {
        var v = document.getElementById('view');
        if (v) { v.innerHTML = viewCmds(); if (typeof bindCmds === 'function') bindCmds(); }
      }
    } catch (e) {}
  }

  function setState(msg, bad) {
    var el = document.getElementById('cpState');
    if (!el) return;
    el.textContent = msg || '';
    el.style.color = bad ? 'var(--gold)' : 'var(--muted)';
  }

  function collect() {
    var p = JSON.parse(JSON.stringify((ST.perms && typeof ST.perms === 'object') ? ST.perms : { bypassRoles: [], categories: {}, commands: {} }));
    p.categories = p.categories || {};
    p.commands = p.commands || {};
    var nodes = document.querySelectorAll('#cpCard [data-cp]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var kind = el.getAttribute('data-cp');
      var scope = String(el.getAttribute('data-scope') || '');
      var parts = scope.split(':');
      if (parts.length < 2) continue;
      var isCat = parts[0] === 'cat';
      var key = norm(parts[1]);
      if (!key) continue;
      var bucket = isCat ? p.categories : p.commands;
      if (!bucket[key]) bucket[key] = { enabled: true, allowRoles: [], denyRoles: [], allowChannels: [], denyChannels: [] };
      var e = bucket[key];
      if (kind === 'en') { e.enabled = !!el.checked; continue; }
      var field = kind === 'role' ? 'allowRoles' : 'allowChannels';
      if (!Array.isArray(e[field])) e[field] = [];
      var id = String(el.value || '');
      if (!id) continue;
      if (el.checked) { if (e[field].indexOf(id) < 0) e[field].push(id); }
      else e[field] = e[field].filter(function (x) { return String(x) !== id; });
    }
    return p;
  }

  function restrictedCount(perms) {
    var p = perms || { categories: {}, commands: {} };
    var cmds = p.commands || {};
    var n = 0;
    (ST.list || []).forEach(function (c) {
      var key = norm(c.original || c.name);
      var e = cmds[key] || {};
      if ((e.allowRoles && e.allowRoles.length) || (e.allowChannels && e.allowChannels.length) || e.enabled === false) n++;
    });
    return n;
  }

  function updateCount() {
    var el = document.getElementById('cpCount');
    if (!el) return;
    el.textContent = T('مقيّد: ', 'restricted: ') + restrictedCount(ST.perms) + ' / ' + (ST.list || []).length;
  }

  // الحفظ فوري في الواجهة: نطبّق التغيير محلياً ونقول «محفوظ · يتطبّق خلال ثوانٍ»،
  // ثم نتأكد بهدوء من نتيجة المهمة على البوت. إذا فشل الإرسال نرجع للحالة السابقة.
  async function save() {
    var g = gid();
    if (!g || ST.busy) return;
    var perms = collect();
    var before = ST.perms ? JSON.parse(JSON.stringify(ST.perms)) : null;
    ST.perms = perms;
    updateCount();
    setState(T('محفوظ · يتطبّق خلال ثوانٍ', 'Saved · applying in seconds'));
    ST.busy = true;
    var btn = document.getElementById('cpSave');
    if (btn) btn.disabled = true;
    try {
      var r = await api('/api/cmdperms?guildId=' + encodeURIComponent(g) + '&_=' + Date.now(), { method: 'POST', body: JSON.stringify({ perms: perms }) });
      if (!r.ok) {
        ST.perms = before;
        updateCount();
        setState(T('لم يُحفظ — أعد المحاولة', 'Not saved — retry') + ': ' + ((r.data && r.data.error) || r.status), true);
        return;
      }
      if (btn) btn.disabled = false;
      var jobId = r.data && (r.data.job || r.data.id);
      if (jobId && typeof waitJob === 'function') {
        waitJob(jobId, 45000).then(function (j) {
          var st = (j && j.status) || '';
          if (st === 'done') setState(T('محفوظ · تم التطبيق ✓', 'Saved · applied ✓'));
          else if (st && st !== 'pending' && st !== 'running') setState(T('حُفظت القواعد لكن البوت ما طبّقها — أعد المحاولة', 'Rules saved but the bot did not apply them — retry'), true);
          else setState(T('محفوظ · لسا يتطبّق', 'Saved · still applying'));
        }).catch(function () {});
      } else {
        setState(T('محفوظ', 'Saved'));
      }
    } catch (e) {
      ST.perms = before;
      updateCount();
      setState(T('تعذّر الحفظ', 'Save failed') + ': ' + (e && e.message), true);
    } finally {
      ST.busy = false;
      if (btn) btn.disabled = false;
    }
  }

  // حقن البطاقة داخل صفحة الأوامر
  try {
    var orig = window.viewCmds;
    if (typeof orig === 'function' && !orig.__cpWrapped) {
      var wrapped = function () {
        var html = orig.apply(this, arguments);
        if (typeof html !== 'string') return html;
        try { style(); } catch (e) {}
        try {
          var g = gid();
          if (g && (ST.gid !== g || (!ST.perms && !ST.failed)) && !ST.loading) setTimeout(function () { load(true); }, 30);
        } catch (e) {}
        var head = '<div class="head"';
        var i = html.indexOf(head);
        if (i < 0) return html + cardHTML();
        var j = html.indexOf('</div>', i);
        if (j < 0) return html + cardHTML();
        var cut = html.indexOf('</div>', html.indexOf('</div>', j + 6) + 6);
        if (cut < 0) return html + cardHTML();
        var at = cut + 6;
        return html.slice(0, at) + cardHTML() + html.slice(at);
      };
      wrapped.__cpWrapped = 1;
      window.viewCmds = wrapped;
    }
  } catch (e) {}

  // أحداث مفوّضة: تشتغل بعد كل إعادة رسم
  document.addEventListener('change', function (e) {
    var t = e && e.target;
    if (!t || !t.getAttribute) return;
    var kind = t.getAttribute('data-cp');
    if (!kind) return;
    if (kind === 'role' || kind === 'chan') {
      var lab = t.closest ? t.closest('.cp-chip') : null;
      if (lab) lab.className = 'cp-chip' + (t.checked ? ' on' : '');
    }
  }, true);

  document.addEventListener('click', function (e) {
    var t = e && e.target;
    if (!t) return;
    if (t.id === 'cpSave' || (t.closest && t.closest('#cpSave'))) { e.preventDefault(); save(); return; }
    if (t.id === 'cpRetry' || (t.closest && t.closest('#cpRetry'))) { e.preventDefault(); ST.failed = false; ST.gid = null; load(true); return; }
  }, true);

  try {
    window.addEventListener('hashchange', function () {
      setTimeout(function () {
        var g = gid();
        if (g && (ST.gid !== g || !ST.perms)) load(true);
      }, 120);
    });
  } catch (e) {}
})();
