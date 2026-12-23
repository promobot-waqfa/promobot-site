/* PromoBot: رسالة الترحيب بالخاص داخل صفحة التحكم (#/control) — تعديل مباشر على قسم الترحيب */
(function(){
  if (window.__pbWelcomeDm) return;
  window.__pbWelcomeDm = 1;

  var DM_DEFAULT = 'أهلًا {user.displayname} 👋\nنوّرت {server}! إذا احتجت أي شي، فريقنا موجود.';

  function EN(){ try { return document.documentElement.lang === 'en'; } catch(e){ return false; } }
  function T(a,b){ return EN() ? b : a; }
  function esc2(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c];
    });
  }
  function guild(){
    try {
      var g = (S && S.guilds || []).filter(function(x){ return String(x.id) === String(S.protGuild); })[0] || {};
      return { name: g.name || T('سيرفرك','your server'), count: g.member_count || g.members || 0 };
    } catch(e){ return { name: T('سيرفرك','your server'), count: 0 }; }
  }
  function cfgDm(){
    var c = null;
    try { c = (S && S.ctl && S.ctl.welcomeDm) || null; } catch(e){ c = null; }
    var text = (c && typeof c.text === 'string') ? c.text : DM_DEFAULT;
    return { on: !!(c && c.on === true), text: text };
  }
  function fill(sample){
    var g = guild();
    return String(sample || '')
      .replace(/\{user\.displayname\}|\{user\.name\}|\{user\}/gi, T('محمد','Mohammed'))
      .replace(/\{server\.name\}|\{server\}/gi, g.name)
      .replace(/\{membercount\}|\{count\}/gi, g.count ? String(g.count) : '1,349')
      .replace(/\{date\}/gi, new Date().toLocaleDateString('en-GB'))
      .replace(/\{time\}/gi, new Date().toLocaleTimeString('en-GB').slice(0,5));
  }

  function cardHTML(){
    var d = cfgDm();
    var vars = ['{user}','{user.name}','{user.displayname}','{server}','{server.id}','{membercount}','{date}','{time}'];
    return '<div class="card pad fade" id="ctlDmCard" style="margin-bottom:12px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">'
      +   '<b style="font-size:14px">' + T('رسالة ترحيب بالخاص','Welcome direct message') + '</b>'
      +   '<label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)"><input type="checkbox" id="ctlDmOn" ' + (d.on ? 'checked' : '') + ' />' + T('مفعّل','Enabled') + '</label>'
      + '</div>'
      + '<p style="color:var(--muted);font-size:11.5px;line-height:1.8;margin:8px 0 0">'
      +   T('رسالة خاصة تنرسل للعضو أول ما يدخل السيرفر، غير رسالة القناة فوق. الأعضاء اللي مقفّلين الخاص ما توصلهم، ودخولهم ما يتأثر.',
          'A private message sent the moment a member joins, separate from the channel welcome above. Members with DMs closed will not get it, and their join is never affected.')
      + '</p>'
      + '<label class="lbl">' + T('نص الرسالة','Message text') + '</label>'
      + '<textarea class="inp" id="ctlDmText" rows="4" maxlength="1500" placeholder="' + T('اكتب رسالة الترحيب…','Write the welcome message…') + '">' + esc2(d.text) + '</textarea>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">'
      +   '<span style="font-size:11px;color:var(--muted)">' + T('تظهر كرسالة خاصة من البوت','Sent as a DM from the bot') + '</span>'
      +   '<span id="ctlDmCount" style="font-size:11px;color:var(--muted)">' + String(d.text || '').length + '/1500</span>'
      + '</div>'
      + '<div style="margin-top:10px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:rgba(0,255,94,.04)">'
      +   '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + T('معاينة','Preview') + '</div>'
      +   '<div id="ctlDmPreview" style="font-size:13px;white-space:pre-wrap;line-height:1.9;color:var(--text,#eaf7ee)">' + esc2(fill(d.text)) + '</div>'
      + '</div>'
      + '<details style="margin-top:10px"><summary style="cursor:pointer;color:var(--neon);font-size:12px">' + T('المتغيرات المتاحة','Available variables') + '</summary>'
      +   '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'
      +     vars.map(function(v){ return '<code style="background:rgba(0,255,94,.08);border:1px solid rgba(0,255,94,.25);border-radius:6px;padding:3px 7px;font-size:11px;color:var(--neon)">' + esc2(v) + '</code>'; }).join('')
      +   '</div>'
      +   '<p style="color:var(--muted);font-size:11.5px;margin:8px 0 0">' + T('{user.name} = اسم العضو، {server} = اسم السيرفر. تنعوّض وقت الإرسال.','{user.name} = member name, {server} = server name. Filled in when sent.') + '</p>'
      + '</details>'
      + '</div>';
  }

  function paint(){
    var ta = document.getElementById('ctlDmText');
    if (!ta) return;
    var v = ta.value;
    var pv = document.getElementById('ctlDmPreview');
    if (pv) pv.textContent = fill(v || DM_DEFAULT);
    var cn = document.getElementById('ctlDmCount');
    if (cn) cn.textContent = String(v.length) + '/1500';
  }

  // إدخال البطاقة قبل بطاقة المغادرة (ctlL) عشان تجي ملاصقة لقسم الترحيب
  try {
    var orig = window.viewControl;
    if (typeof orig === 'function' && !orig.__dmWrapped) {
      var wrapped = function(){
        var html = orig.apply(this, arguments);
        if (typeof html !== 'string') return html;
        var i = html.indexOf('ctlLEnabled');
        if (i > -1) {
          var j = html.lastIndexOf('<div class="card', i);
          if (j > -1) html = html.slice(0, j) + cardHTML() + html.slice(j);
        }
        return html;
      };
      wrapped.__dmWrapped = 1;
      window.viewControl = wrapped;
    }
  } catch(e){}

  // الحفظ: welcomeDm ينضاف لنفس طلب control_save، فما فيه طلب ثاني ولا احتمال يضيع
  try {
    var api0 = window.api;
    if (typeof api0 === 'function' && !api0.__dmWrapped) {
      var apiW = function(path, opts){
        try {
          if (typeof path === 'string' && path.indexOf('/api/control') === 0 && opts && opts.method === 'POST' && typeof opts.body === 'string') {
            var b = JSON.parse(opts.body);
            if (b && (b.kind || 'control_save') === 'control_save' && b.payload) {
              var on = document.getElementById('ctlDmOn');
              var tx = document.getElementById('ctlDmText');
              if (on || tx) {
                b.payload.config = b.payload.config || {};
                b.payload.config.welcomeDm = {
                  on: !!(on && on.checked),
                  text: tx ? String(tx.value).slice(0, 1500) : ''
                };
                opts = Object.assign({}, opts, { body: JSON.stringify(b) });
              }
            }
          }
        } catch(e){}
        return api0.call(this, path, opts);
      };
      apiW.__dmWrapped = 1;
      window.api = apiW;
    }
  } catch(e){}

  // المعاينة تتحدّث مع الكتابة (تفويض أحداث: يشتغل بعد كل إعادة رسم)
  document.addEventListener('input', function(e){
    var t = e && e.target;
    if (t && (t.id === 'ctlDmText' || t.id === 'ctlDmOn')) paint();
  }, true);
  document.addEventListener('change', function(e){
    var t = e && e.target;
    if (t && t.id === 'ctlDmOn') paint();
  }, true);

  try { window.addEventListener('hashchange', function(){ setTimeout(paint, 60); }); } catch(e){}
  setTimeout(paint, 200);
})();
