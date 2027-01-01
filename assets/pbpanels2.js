/* PromoBot - panels editor injected after the "إرسال إيمبد" card on the dashboard features page (#/feat).
   Storage: settings.panels (object keyed by panel key). Jobs: feat_save, panel_post, panel_sync, panel_delete. */
(function () {
  if (window.__pbPanels) return;
  window.__pbPanels = 1;
  var G = '#00E356';
  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6"/><path d="M15.5 17.5l2 2 3-3.5"/></svg>';
  var X = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var PLUS = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';

  var T = {
    title: ['البانات', 'Panels'],
    newtag: ['جديد', 'New'],
    sub: ['بانلات جاهزة: إيمبد وأزرار، تنشرها في أي قناة بأمر واحد.', 'Ready-made panels: an embed with buttons, posted to any channel.'],
    create: ['بانل جديد', 'New panel'],
    none: ['ما فيه بانلات بعد — أنشئ أول بانل.', 'No panels yet — create your first one.'],
    key: ['المفتاح (حروف إنجليزية وأرقام و- _)', 'Key (a-z, 0-9, - and _)'],
    channel: ['القناة (آيدي)', 'Channel (ID)'],
    embed: ['الإيمبد', 'Embed'],
    author: ['المؤلف', 'Author'],
    etitle: ['العنوان', 'Title'],
    desc: ['الوصف', 'Description'],
    color: ['اللون', 'Color'],
    image: ['الصورة (رابط)', 'Image (URL)'],
    thumb: ['المصغّرة (رابط)', 'Thumbnail (URL)'],
    footer: ['الأسفل', 'Footer'],
    fields: ['الحقول', 'Fields'],
    fname: ['الاسم', 'Name'],
    fvalue: ['القيمة', 'Value'],
    finline: ['بجانب بعض', 'Inline'],
    addfield: ['أضف حقل', 'Add field'],
    buttons: ['الأزرار', 'Buttons'],
    label: ['النص', 'Label'],
    emoji: ['إيموجي', 'Emoji'],
    style: ['اللون', 'Style'],
    btext: ['رد نصي', 'Text reply'],
    bembed: ['رد بإيمبد — عنوان', 'Embed reply — title'],
    bdesc: ['رد بإيمبد — وصف', 'Embed reply — description'],
    addbtn: ['أضف زر', 'Add button'],
    save: ['حفظ', 'Save'],
    saving: ['جارٍ الحفظ…', 'Saving…'],
    saved: ['انحفظ', 'Saved'],
    publish: ['انشر', 'Publish'],
    publishing: ['جارٍ النشر…', 'Publishing…'],
    published: ['اننشر', 'Published'],
    del: ['حذف', 'Delete'],
    delmsg: ['احذف الرسالة المنشورة بعدين', 'Also delete the posted message'],
    confirm: ['متأكد؟ اضغط حذف مرة ثانية.', 'Sure? Press delete again.'],
    edit: ['تعديل', 'Edit'],
    cancel: ['إلغاء', 'Cancel'],
    posted: ['منشور', 'Posted'],
    notposted: ['مو منشور', 'Not posted'],
    syncnow: ['حدّث الرسالة', 'Update the message'],
    needkey: ['المفتاح لازم 2-24 حرف إنجليزي صغير أو رقم أو - _', 'The key must be 2-24 lowercase letters, digits, - or _'],
    needbtn: ['لازم زر واحد على الأقل', 'At least one button'],
    err: ['صار خطأ', 'Something went wrong'],
    soon: ['اللوحات تتفعل مع تحديث البوت القادم', 'Panels switch on with the next bot update'],
    checking: ['جارٍ التحقق من دعم البوت…', 'Checking bot support…'],
    delTitle: ['تأكيد حذف البانل', 'Confirm panel delete'],
    delYes: ['احذف', 'Delete'],
    delNo: ['إلغاء', 'Cancel'],
    delAlso: ['احذف الرسالة المنشورة أيضاً', 'Also delete the posted message']
  };
  function en() { return document.documentElement.lang === 'en'; }
  function t(k) { return T[k] ? T[k][en() ? 1 : 0] : k; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ERR = {
    bad_guild: ['السيرفر غير محدد أو غير صحيح — اختر السيرفر من «السيرفرات».', 'No valid server selected — pick one under Servers.'],
    bad_key: ['المفتاح غير صالح (2-24 حرف إنجليزي صغير أو رقم أو - _).', 'Invalid key (2-24 lowercase letters, digits, - or _).'],
    guild_not_found: ['البوت مو موجود في هذا السيرفر.', 'The bot is not in this server.'],
    panel_not_found: ['ما لقيت هذا البانل — حدّث الصفحة.', 'Panel not found — reload the page.'],
    no_buttons: ['البانل بلا أزرار — أضف زر واحد على الأقل.', 'The panel has no buttons — add at least one.'],
    channel_not_found: ['القناة غير موجودة أو البوت ما يقدر يكتب فيها.', 'Channel not found, or the bot cannot post there.'],
    forbidden: ['ما عندك صلاحية في هذا السيرفر.', 'You do not have permission in this server.'],
    no_session: ['انتهت الجلسة — سجّل دخول من جديد.', 'Session ended — sign in again.']
  };
  function errText(code) {
    var e = ERR[code];
    return e ? e[en() ? 1 : 0] : (t('err') + (code ? ' (' + code + ')' : ''));
  }

  var CSS = ''
    + '#pbPanels{margin-bottom:12px}'
    + '#pbPanels .pbp-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 4px}'
    + '#pbPanels .pbp-h b{font-size:14px}'
    + '#pbPanels .pbp-tag{font-size:10.5px;font-weight:900;color:#04170b;background:' + G + ';border-radius:999px;padding:2px 9px}'
    + '#pbPanels .pbp-sub{font-size:11.5px;color:var(--muted);margin:0 0 10px;line-height:1.8}'
    + '#pbPanels .pbp-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;border:1px solid rgba(255,255,255,.09);border-radius:12px;padding:10px;margin-bottom:8px;background:rgba(255,255,255,.02)}'
    + '#pbPanels .pbp-row .k{font-weight:900;font-size:13px}'
    + '#pbPanels .pbp-row .m{font-size:11px;color:var(--muted)}'
    + '#pbPanels .pbp-dot{width:7px;height:7px;border-radius:50%;background:' + G + ';display:inline-block;margin-inline-end:5px}'
    + '#pbPanels .pbp-grid{display:grid;gap:8px;grid-template-columns:1fr}'
    + '@media(min-width:640px){#pbPanels .pbp-grid{grid-template-columns:1fr 1fr}}'
    + '#pbPanels .pbp-box{border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px;background:rgba(255,255,255,.02)}'
    + '#pbPanels .pbp-box h4{margin:0 0 8px;font-size:12.5px;font-weight:900;color:' + G + '}'
    + '#pbPanels .pbp-f{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-end;margin-bottom:6px}'
    + '#pbPanels .pbp-f>div{flex:1 1 140px;min-width:110px}'
    + '#pbPanels .pbp-lbl{font-size:10.5px;font-weight:800;color:var(--muted);margin-bottom:3px}'
    + '#pbPanels input,#pbPanels textarea,#pbPanels select{width:100%;box-sizing:border-box;font-family:inherit;font-size:12.5px;color:#eef3f8;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:9px;padding:8px 10px;outline:none}'
    + '#pbPanels textarea{min-height:64px;resize:vertical}'
    + '#pbPanels .pbp-b{display:inline-flex;align-items:center;gap:6px;font-family:inherit;font-size:12px;font-weight:900;border-radius:10px;padding:8px 12px;border:1px solid rgba(0,227,86,.35);background:rgba(0,227,86,.14);color:#d9ffe7;cursor:pointer}'
    + '#pbPanels .pbp-b.gh{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.14);color:#e9e9ef}'
    + '#pbPanels .pbp-b.dg{border-color:rgba(255,90,90,.4);background:rgba(255,90,90,.12);color:#ffd7d7}'
    + '#pbPanels .pbp-b:disabled{opacity:.55;cursor:default}'
    + '#pbPanels .pbp-note{font-size:11.5px;margin-top:8px;line-height:1.8}'
    + '#pbPanels .pbp-note.ok{color:#8dffd0}'
    + '#pbPanels .pbp-note.bad{color:#ffb4b4}'
    + '#pbPanels input,#pbPanels select,#pbPanels textarea,#pbPanels button,#pbPanels option,#pbPanels label{font-family:inherit}'
    + '#pbPanels ::placeholder{font-family:inherit;opacity:.75}'
    + '#pbPanels input[type="color"],#pbPanels input[type="checkbox"]{font-family:inherit}'
    + '#pbPanels .pbp-ltr{direction:ltr;unicode-bidi:isolate}'
    + '#pbPanels .pbp-conf{flex:1 1 100%;border:1px solid rgba(255,90,90,.35);background:rgba(255,90,90,.08);border-radius:10px;padding:8px 10px}'
    + '#pbPanels .pbp-soon{display:flex;gap:8px;align-items:center;border:1px solid rgba(255,211,92,.35);background:rgba(255,211,92,.10);color:#ffe9a8;border-radius:10px;padding:8px 10px;font-size:12px;font-weight:800;margin:0 0 10px}';

  function css() {
    var s = document.getElementById('pbPanelsCss');
    if (!s || !s.parentNode) { s = document.createElement('style'); s.id = 'pbPanelsCss'; (document.head || document.documentElement).appendChild(s); }
    if (s.textContent !== CSS) s.textContent = CSS;
  }
  function gid() {
    try {
      var S = window.S || {};
      var c = S.protGuild || S.guildId || S.gid;
      if (c && typeof c === 'object') c = c.id;
      if (c && /^\d{5,25}$/.test(String(c))) return String(c);
      var st = localStorage.getItem('promobot_guild');
      if (st && /^\d{5,25}$/.test(st)) return String(st);
    } catch (e) {}
    return '';
  }
  function callApi(path, opts) {
    if (typeof window.api === 'function') return window.api(path, opts);
    return Promise.resolve({ ok: false, data: { error: 'no_api' } });
  }
  function job(kind, payload) {
    if (typeof window.featJob === 'function') return window.featJob(kind, payload);
    return Promise.resolve({ ok: false, error: 'no_job_runner' });
  }
  function hexToInt(h) {
    var m = String(h || '').trim().match(/^#?([0-9a-fA-F]{6})$/);
    return m ? parseInt(m[1], 16) : 65278;
  }
  function intToHex(n) {
    var v = Number(n);
    if (!isFinite(v) || v < 0) v = 65278;
    return '#' + ('000000' + (v >>> 0).toString(16)).slice(-6);
  }

  var state = { list: null, editing: null, busy: false, note: null, noteOk: true, deleteArm: null, support: null };

  function panelList() {
    var p = state.list || {};
    return Object.keys(p).map(function (k) { return p[k] || {}; }).filter(function (x) { return x && x.key; });
  }

  function blank() {
    return {
      key: '', embed: { author: '', title: '', description: '', color: 65278, image: '', thumbnail: '', footer: '', fields: [] },
      buttons: [{ label: '', emoji: '', style: 3, content: { text: '', embed: {} } }],
      channel: '', messageId: '', updatedAt: 0
    };
  }

  function listHTML() {
    var rows = panelList();
    if (!rows.length) return '<div class="pbp-sub">' + esc(t('none')) + '</div>';
    return rows.map(function (p) {
      var posted = p.messageId ? '<span class="pbp-dot"></span>' + esc(t('posted')) : esc(t('notposted'));
      var btns = (p.buttons || []).length;
      return '<div class="pbp-row" data-key="' + esc(p.key) + '">'
        + '<div style="flex:1;min-width:130px"><div class="k">' + esc((p.embed && p.embed.title) || p.key) + '</div>'
        + '<div class="m"><span class="pbp-ltr">' + esc(p.key) + '</span> · ' + btns + ' · ' + posted + '</div></div>'
        + '<button class="pbp-b gh" data-act="edit" data-key="' + esc(p.key) + '">' + esc(t('edit')) + '</button>'
        + '<button class="pbp-b dg" data-act="del" data-key="' + esc(p.key) + '"' + (state.support === false ? ' disabled' : '') + '>' + esc(t('del')) + '</button>'
        + (state.deleteArm === p.key
          ? '<div class="pbp-conf">'
            + '<div class="pbp-lbl" style="margin:0 0 4px">' + esc(t('delTitle')) + ' · <span class="pbp-ltr">' + esc(p.key) + '</span></div>'
            + '<label class="pbp-lbl" style="display:flex;gap:6px;align-items:center;margin:0 0 6px"><input type="checkbox" id="pbpDelMsg" style="width:auto"> ' + esc(t('delAlso')) + '</label>'
            + '<button class="pbp-b dg" data-act="delYes" data-key="' + esc(p.key) + '" type="button">' + esc(t('delYes')) + '</button> '
            + '<button class="pbp-b gh" data-act="delNo" data-key="' + esc(p.key) + '" type="button">' + esc(t('delNo')) + '</button>'
          + '</div>'
          : '')
        + '</div>';
    }).join('');
  }

  function fieldsHTML(e) {
    var fs = (e.fields || []);
    var h = fs.map(function (f, i) {
      return '<div class="pbp-f" data-fi="' + i + '">'
        + '<div><div class="pbp-lbl">' + esc(t('fname')) + '</div><input data-f="name" value="' + esc(f.name || '') + '"></div>'
        + '<div style="flex:2 1 200px"><div class="pbp-lbl">' + esc(t('fvalue')) + '</div><input data-f="value" value="' + esc(f.value || '') + '"></div>'
        + '<div style="flex:0 0 auto;min-width:0"><label class="pbp-lbl"><input type="checkbox" data-f="inline" style="width:auto" ' + (f.inline ? 'checked' : '') + '> ' + esc(t('finline')) + '</label></div>'
        + '<button class="pbp-b dg" data-act="rmfield" data-fi="' + i + '" type="button">' + X + '</button>'
        + '</div>';
    }).join('');
    return h + '<button class="pbp-b gh" data-act="addfield" type="button">' + PLUS + ' ' + esc(t('addfield')) + '</button>';
  }

  function buttonsHTML(p) {
    return (p.buttons || []).map(function (b, i) {
      var c = b.content || {};
      return '<div class="pbp-box" data-bi="' + i + '" style="margin-bottom:8px">'
        + '<div class="pbp-f">'
        + '<div><div class="pbp-lbl">' + esc(t('label')) + '</div><input data-b="label" maxlength="80" value="' + esc(b.label || '') + '"></div>'
        + '<div style="flex:0 0 110px"><div class="pbp-lbl">' + esc(t('emoji')) + '</div><input data-b="emoji" value="' + esc(b.emoji || '') + '"></div>'
        + '<div style="flex:0 0 120px"><div class="pbp-lbl">' + esc(t('style')) + '</div><select data-b="style">'
        + [1, 2, 3, 4].map(function (s) { return '<option value="' + s + '"' + (Number(b.style) === s ? ' selected' : '') + '>' + s + ' · ' + ({ 1: en() ? 'blue' : 'أزرق', 2: en() ? 'grey' : 'رمادي', 3: en() ? 'green' : 'أخضر', 4: en() ? 'red' : 'أحمر' }[s]) + '</option>'; }).join('')
        + '</select></div>'
        + '<button class="pbp-b dg" data-act="rmbtn" data-bi="' + i + '" type="button">' + X + '</button>'
        + '</div>'
        + '<div class="pbp-f"><div><div class="pbp-lbl">' + esc(t('btext')) + '</div><textarea data-c="text" maxlength="1900">' + esc(c.text || '') + '</textarea></div></div>'
        + '<div class="pbp-f">'
        + '<div><div class="pbp-lbl">' + esc(t('bembed')) + '</div><input data-ce="title" maxlength="256" value="' + esc((c.embed && c.embed.title) || '') + '"></div>'
        + '<div><div class="pbp-lbl">' + esc(t('bdesc')) + '</div><input data-ce="description" maxlength="4000" value="' + esc((c.embed && c.embed.description) || '') + '"></div>'
        + '</div></div>';
    }).join('');
  }

  function editorHTML(p) {
    var e = p.embed || {};
    return '<div class="pbp-box" id="pbpEdit">'
      + '<div class="pbp-f">'
      + '<div><div class="pbp-lbl">' + esc(t('key')) + '</div><input id="pbpKey" maxlength="24" value="' + esc(p.key || '') + '" ' + (state.editing === 'new' ? '' : 'disabled') + ' class="pbp-ltr"></div>'
      + '<div><div class="pbp-lbl">' + esc(t('channel')) + '</div><input id="pbpChan" value="' + esc(p.channel || '') + '" class="pbp-ltr"></div>'
      + '</div>'
      + '<div class="pbp-grid">'
      + '<div class="pbp-box"><h4>' + esc(t('embed')) + '</h4>'
      + '<div class="pbp-f"><div><div class="pbp-lbl">' + esc(t('author')) + '</div><input id="pbpAuthor" maxlength="256" value="' + esc(e.author || '') + '"></div>'
      + '<div><div class="pbp-lbl">' + esc(t('etitle')) + '</div><input id="pbpTitle" maxlength="256" value="' + esc(e.title || '') + '"></div></div>'
      + '<div class="pbp-f"><div><div class="pbp-lbl">' + esc(t('desc')) + '</div><textarea id="pbpDesc" maxlength="4000">' + esc(e.description || '') + '</textarea></div></div>'
      + '<div class="pbp-f"><div style="flex:0 0 90px"><div class="pbp-lbl">' + esc(t('color')) + '</div><input id="pbpColor" type="color" value="' + intToHex(e.color) + '" style="height:38px;padding:3px"></div>'
      + '<div><div class="pbp-lbl">' + esc(t('image')) + '</div><input id="pbpImage" value="' + esc(e.image || '') + '" class="pbp-ltr"></div></div>'
      + '<div class="pbp-f"><div><div class="pbp-lbl">' + esc(t('thumb')) + '</div><input id="pbpThumb" value="' + esc(e.thumbnail || '') + '" class="pbp-ltr"></div>'
      + '<div><div class="pbp-lbl">' + esc(t('footer')) + '</div><input id="pbpFooter" maxlength="256" value="' + esc(e.footer || '') + '"></div></div>'
      + '<div style="margin-top:6px"><h4>' + esc(t('fields')) + '</h4><div id="pbpFields">' + fieldsHTML(e) + '</div></div>'
      + '</div>'
      + '<div class="pbp-box"><h4>' + esc(t('buttons')) + '</h4><div id="pbpBtns">' + buttonsHTML(p) + '</div>'
      + '<button class="pbp-b gh" data-act="addbtn" type="button">' + PLUS + ' ' + esc(t('addbtn')) + '</button></div>'
      + '</div>'
      + '<div class="pbp-f" style="margin-top:10px">'
      + '<button class="pbp-b" data-act="save" type="button"' + (state.support === false ? ' disabled' : '') + '>' + esc(t('save')) + '</button>'
      + '<button class="pbp-b" data-act="publish" type="button"' + (state.support === false ? ' disabled' : '') + '>' + esc(t('publish')) + '</button>'
      + (p.messageId ? '<button class="pbp-b gh" data-act="sync" type="button">' + esc(t('syncnow')) + '</button>' : '')
      + '<button class="pbp-b gh" data-act="cancel" type="button">' + esc(t('cancel')) + '</button>'
      + '</div>'
      + '<div class="pbp-note' + (state.noteOk ? ' ok' : ' bad') + '" id="pbpNote">' + esc(state.note || '') + '</div>'
      + '</div>';
  }

  function bodyHTML() {
    var h = '<section class="card pad" id="pbPanels">'
      + '<div class="pbp-h"><span style="color:' + G + '">' + ICON + '</span><b>' + esc(t('title')) + '</b><span class="pbp-tag">' + esc(t('newtag')) + '</span>'
      + '<span style="flex:1"></span><button class="pbp-b gh" data-act="new" type="button">' + PLUS + ' ' + esc(t('create')) + '</button></div>'
      + '<p class="pbp-sub">' + esc(t('sub')) + '</p>'
      + (state.support === false ? '<div class="pbp-soon">' + esc(t('soon')) + '</div>' : '')
      + (state.support === null ? '<div class="pbp-sub">' + esc(t('checking')) + '</div>' : '');
    if (state.list === null) h += '<div class="pbp-sub">…</div>';
    else h += listHTML();
    if (state.editing) h += editorHTML(state.editing === 'new' ? blank() : (state.list && state.list[state.editing]) || blank());
    h += '</section>';
    return h;
  }

  function mount() {
    var host = document.getElementById('view') || document.body;
    if (!host) return;
    var anchor = document.getElementById('secEmbed');
    var cur = document.getElementById('pbPanels');
    if (!anchor) { if (cur) cur.remove(); return; }
    if (cur && cur.previousElementSibling === anchor) return;
    var box = document.createElement('div');
    box.innerHTML = bodyHTML();
    var node = box.firstChild;
    if (cur) cur.replaceWith(node); else anchor.parentNode.insertBefore(node, anchor.nextSibling);
    bind(node);
    css();
  }

  function rerender() {
    var cur = document.getElementById('pbPanels');
    if (!cur) return;
    var box = document.createElement('div');
    box.innerHTML = bodyHTML();
    var node = box.firstChild;
    cur.replaceWith(node);
    bind(node);
  }

  function readEditor() {
    var p = state.editing === 'new' ? blank() : JSON.parse(JSON.stringify((state.list && state.list[state.editing]) || blank()));
    var q = function (id) { return document.getElementById(id); };
    if (state.editing === 'new') p.key = (q('pbpKey') ? q('pbpKey').value : '').trim().toLowerCase();
    p.channel = (q('pbpChan') ? q('pbpChan').value : '').trim();
    p.embed = p.embed || {};
    p.embed.author = q('pbpAuthor') ? q('pbpAuthor').value : '';
    p.embed.title = q('pbpTitle') ? q('pbpTitle').value : '';
    p.embed.description = q('pbpDesc') ? q('pbpDesc').value : '';
    p.embed.color = hexToInt(q('pbpColor') ? q('pbpColor').value : '#00ff5e');
    p.embed.image = q('pbpImage') ? q('pbpImage').value : '';
    p.embed.thumbnail = q('pbpThumb') ? q('pbpThumb').value : '';
    p.embed.footer = q('pbpFooter') ? q('pbpFooter').value : '';
    var fwrap = document.getElementById('pbpFields');
    if (fwrap) {
      var fields = [];
      [].forEach.call(fwrap.querySelectorAll('[data-fi]'), function (row) {
        var name = row.querySelector('[data-f="name"]');
        var value = row.querySelector('[data-f="value"]');
        var inline = row.querySelector('[data-f="inline"]');
        if (!name) return;
        fields.push({ name: name.value, value: value ? value.value : '', inline: !!(inline && inline.checked) });
      });
      p.embed.fields = fields.slice(0, 25);
    }
    var bwrap = document.getElementById('pbpBtns');
    if (bwrap) {
      var btns = [];
      [].forEach.call(bwrap.querySelectorAll('[data-bi]'), function (row) {
        var label = row.querySelector('[data-b="label"]');
        if (!label) return;
        var emoji = row.querySelector('[data-b="emoji"]');
        var style = row.querySelector('[data-b="style"]');
        var txt = row.querySelector('[data-c="text"]');
        var et = row.querySelector('[data-ce="title"]');
        var ed = row.querySelector('[data-ce="description"]');
        var emb = {};
        if (et && et.value) emb.title = et.value;
        if (ed && ed.value) emb.description = ed.value;
        btns.push({
          label: label.value.slice(0, 80),
          emoji: emoji ? emoji.value.trim() : '',
          style: Number(style ? style.value : 3) || 3,
          content: { text: txt ? txt.value.slice(0, 1900) : '', embed: emb }
        });
      });
      p.buttons = btns.slice(0, 25);
    }
    p.updatedAt = Date.now();
    return p;
  }

  function note(msg, ok) { state.note = msg; state.noteOk = ok !== false; var n = document.getElementById('pbpNote'); if (n) { n.textContent = msg; n.className = 'pbp-note ' + (state.noteOk ? 'ok' : ' bad'); } }

  function savePanel(p, andSync) {
    var g = gid();
    if (!g) { note(errText('bad_guild'), false); return Promise.resolve(false); }
    if (!/^[a-z0-9_-]{2,24}$/.test(p.key)) { note(t('needkey'), false); return Promise.resolve(false); }
    if (!(p.buttons || []).length) { note(t('needbtn'), false); return Promise.resolve(false); }
    var patch = {}; patch[p.key] = p;
    note(t('saving'), true);
    return job('feat_save', { guildId: g, patch: { panels: patch } }).then(function (r) {
      if (!r || !r.ok) { note(errText(r && r.error), false); return false; }
      state.list = state.list || {}; state.list[p.key] = p;
      if (andSync && p.messageId) {
        return job('panel_sync', { guildId: g, key: p.key }).then(function (s) {
          if (s && s.ok) { note(t('saved') + ' · ' + t('syncnow'), true); }
          else if (s && s.skipped) { note(t('saved') + ' · ' + t('notposted'), true); }
          else { note(t('saved') + ' · ' + errText(s && s.error), false); }
          return true;
        });
      }
      note(t('saved'), true);
      return true;
    });
  }

  function bind(root) {
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'new') { state.editing = 'new'; state.note = ''; rerender(); return; }
      if (act === 'edit') { state.editing = b.getAttribute('data-key'); state.note = ''; rerender(); return; }
      if (act === 'cancel') { state.editing = null; state.note = ''; rerender(); return; }
      if (act === 'addfield') {
        var p0 = readEditor();
        (p0.embed.fields = p0.embed.fields || []).push({ name: '', value: '', inline: false });
        state.editing = state.editing === 'new' ? 'new' : state.editing;
        var host0 = document.getElementById('pbpFields');
        if (host0) { host0.innerHTML = fieldsHTML(p0.embed); }
        return;
      }
      if (act === 'rmfield') {
        var p1 = readEditor();
        var i1 = Number(b.getAttribute('data-fi'));
        p1.embed.fields = (p1.embed.fields || []).filter(function (_, i) { return i !== i1; });
        document.getElementById('pbpFields').innerHTML = fieldsHTML(p1.embed);
        return;
      }
      if (act === 'addbtn') {
        var p2 = readEditor();
        (p2.buttons = p2.buttons || []).push({ label: '', emoji: '', style: 3, content: { text: '', embed: {} } });
        document.getElementById('pbpBtns').innerHTML = buttonsHTML(p2);
        return;
      }
      if (act === 'rmbtn') {
        var p3 = readEditor();
        var i3 = Number(b.getAttribute('data-bi'));
        p3.buttons = (p3.buttons || []).filter(function (_, i) { return i !== i3; });
        document.getElementById('pbpBtns').innerHTML = buttonsHTML(p3);
        return;
      }
      if (act === 'save' || act === 'publish' || act === 'sync') {
        var p = readEditor();
        b.disabled = true;
        if (act === 'save') {
          savePanel(p, true).then(function (ok) { b.disabled = false; if (ok) rerender(); });
          return;
        }
        if (act === 'sync') {
          var g = gid();
          note(t('publishing'), true);
          job('panel_sync', { guildId: g, key: p.key }).then(function (s) {
            b.disabled = false;
            note(s && s.ok ? t('saved') : errText(s && (s.error || (s.skipped ? 'panel_not_found' : ''))), !!(s && s.ok));
          });
          return;
        }
        var g2 = gid();
        note(t('publishing'), true);
        job('panel_post', { guildId: g2, key: p.key, channelId: p.channel || undefined }).then(function (r) {
          if (r && r.ok) {
            p.channel = (r.channelId || p.channel || '');
            p.messageId = r.messageId || '';
            state.list = state.list || {}; state.list[p.key] = p;
            note(t('published'), true);
          } else { note(errText(r && r.error), false); }
          b.disabled = false;
          rerender();
        });
        return;
      }
      if (act === 'del') {
        var key = b.getAttribute('data-key');
        state.deleteArm = key;
        rerender();
        return;
      }
      if (act === 'delYes' || act === 'delNo') {
        var key2 = b.getAttribute('data-key');
        if (act === 'delNo') { state.deleteArm = null; rerender(); return; }
        var cb = document.getElementById('pbpDelMsg');
        var g3 = gid();
        b.disabled = true;
        job('panel_delete', { guildId: g3, key: key2, deleteMessage: !!(cb && cb.checked) }).then(function (r) {
          b.disabled = false;
          state.deleteArm = null;
          if (r && r.deleted) { if (state.list) delete state.list[key2]; note(t('saved'), true); }
          else note(errText(r && r.error), false);
          rerender();
        });
        return;
      }
    });
  }

  function probeSupport() {
    return callApi('/api/public/features?cb=' + Date.now()).then(function (r) {
      var list = (r && r.data && r.data.features) || [];
      var has = list.some(function (f) { return String(f && f.key || '').toLowerCase() === 'panels'; });
      state.support = has;
    }).catch(function () { state.support = null; });
  }
  function load() {
    var g = gid();
    if (!g) { state.list = {}; return Promise.resolve(); }
    return callApi('/api/feat/settings?guild=' + encodeURIComponent(g)).then(function (r) {
      var st = (r && r.data && r.data.settings) || null;
      state.list = (st && st.panels && typeof st.panels === 'object') ? st.panels : {};
    }).catch(function () { state.list = state.list || {}; });
  }

  function onFeat() {
    var p = (location.pathname || '').replace(/\/+$/, '');
    if (/^#\/?feat\b/.test(location.hash || '')) return true;
    return /feat$/.test(p);
  }

  function tick() {
    css();
    if (!onFeat()) { var c = document.getElementById('pbPanels'); if (c) c.remove(); return; }
    if (!document.getElementById('secEmbed')) return;
    if (!document.getElementById('pbPanels')) {
      if (state.list === null) { Promise.all([probeSupport(), load()]).then(function () { mount(); }); return; }
      mount();
    }
  }

  window.__pbPanelsDemo = function (data) {
    state.list = data || {};
    state.editing = null;
    probeSupport();
    var host = document.getElementById('view');
    if (!host) { host = document.createElement('div'); host.id = 'view'; document.body.appendChild(host); }
    host.innerHTML = '';
    host.innerHTML = '<section class="card pad" id="secEmbed"></section>';
    document.body.appendChild(host);
    mount();
  };

  css();
  tick();
  document.addEventListener('DOMContentLoaded', tick);
  window.addEventListener('load', tick);
  window.addEventListener('hashchange', function () { state.list = null; state.editing = null; setTimeout(tick, 60); setTimeout(tick, 400); });
  setInterval(tick, 900);
})();
