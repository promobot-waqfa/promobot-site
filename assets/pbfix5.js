/* pbfix5: the «سجلات السيرفر» card, written in the shape the bot actually reads:
   features logs = { on, channel, msgEdit, msgDelete, roles, voice }. Nothing else is sent. */
(function () {
  function en() { try { return (document.documentElement.lang || '').indexOf('en') === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function cfg() {
    try {
      var st = ((window.S || {}).mod || {}).settings || {};
      return st.logs || {};
    } catch (e) { return {}; }
  }
  var LBL = 'display:block;font-size:11.5px;color:var(--muted);margin:0 0 4px';

  function row(id, label, on) {
    return '<label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)">'
      + '<input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '> ' + label + '</label>';
  }

  function inject() {
    var ch = document.getElementById('logChannel');
    if (!ch || document.getElementById('pbLogBox')) return;
    var card = ch.closest ? ch.closest('.card') : ch.parentNode;
    if (!card) return;
    var c = cfg();
    var box = document.createElement('div');
    box.id = 'pbLogBox';
    box.style.cssText = 'margin-top:10px';
    box.innerHTML = '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-bottom:8px">'
      + row('pbLogOn', T('تشغيل السجل', 'Turn logging on'), !!c.on)
      + '</div>'
      + '<span style="' + LBL + '">' + T('أنواع تُسجَّل هنا', 'Events logged here') + '</span>'
      + '<div style="display:flex;gap:14px;flex-wrap:wrap">'
      + row('pbLogMsgDel', T('حذف رسالة', 'Message deleted'), !!c.msgDelete)
      + row('pbLogMsgEdit', T('تعديل رسالة', 'Message edited'), !!c.msgEdit)
      + row('pbLogRoles', T('تغيير الرتب', 'Role changes'), !!c.roles)
      + row('pbLogVoice', T('الحالة الصوتية', 'Voice state'), !!c.voice)
      + '</div>'
      + '<div style="font-size:11.5px;color:var(--muted);margin-top:8px">'
      + T('بقية الأحداث (دخول وخروج، إجراءات إشراف، تعديل قنوات) في أمر /logs داخل ديسكورد.',
          'The remaining events (joins and leaves, moderation actions, channel edits) are in the /logs command in Discord.')
      + '</div>';
    card.appendChild(box);
  }

  function chk(id) { var e = document.getElementById(id); return !!(e && e.checked); }

  function read() {
    if (!document.getElementById('pbLogBox')) return null;
    var ch = document.getElementById('logChannel');
    return {
      on: chk('pbLogOn'),
      channel: ch ? String(ch.value || '') : '',
      msgEdit: chk('pbLogMsgEdit'),
      msgDelete: chk('pbLogMsgDel'),
      roles: chk('pbLogRoles'),
      voice: chk('pbLogVoice')
    };
  }

  var api0 = window.api;
  if (typeof api0 === 'function' && !api0.__pbFix5) {
    var wrapped = function (path, opts) {
      try {
        if (String(path || '').indexOf('/api/mod/save') === 0 && opts && String(opts.method || '').toUpperCase() === 'POST' && typeof opts.body === 'string') {
          var body = JSON.parse(opts.body);
          var patch = body && body.patch;
          var v = read();
          if (patch && v && patch.logs) {
            patch.logs = v;
            opts = Object.assign({}, opts, { body: JSON.stringify(body) });
          }
        }
      } catch (e) {}
      return api0.apply(this, arguments.length > 1 ? [path, opts] : [path]);
    };
    wrapped.__pbFix5 = 1;
    window.api = wrapped;
  }

  try {
    document.addEventListener('DOMContentLoaded', inject);
    window.addEventListener('load', inject);
    window.addEventListener('hashchange', function () { setTimeout(inject, 120); setTimeout(inject, 500); });
    setInterval(inject, 1200);
    inject();
  } catch (e) {}
})();
