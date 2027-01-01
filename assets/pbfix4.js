/* pbfix4: welcome designer inside the existing welcome card on the controls page.
   Fields: welcomeImage (card). Saves through the same control_save request the page already sends.
   No font selector (the bot stores `font` but no renderer reads it). Preview/test stay disabled until the bot deploy. */
(function () {
  function en() { try { return (document.documentElement.lang || '').indexOf('en') === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cur() { try { return ((window.S || {}).ctl || {}).welcomeImage || {}; } catch (e) { return {}; } }

  var LBL = 'display:block;font-size:11.5px;color:var(--muted);margin:8px 0 3px';
  var INP = 'width:100%;font-family:inherit;box-sizing:border-box';

  function sel(id, opts, v) {
    return '<select class="inp" id="' + id + '" style="' + INP + '">' + opts.map(function (o) {
      return '<option value="' + o[0] + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('') + '</select>';
  }

  function cardHTML() {
    var c = cur();
    var style = c.style || 'aurora';
    var shape = c.shape || 'circle';
    var align = c.align || 'center';
    var pos = c.avatarPos || 'center';
    return '<div class="card pad fade" id="pbWlCard" style="margin-bottom:12px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'
      + '<b style="font-size:14px">' + T('بطاقة الترحيب (صورة)', 'Welcome card (image)') + '</b>'
      + '<label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)"><input type="checkbox" id="pbWlOn"' + (c.on ? ' checked' : '') + '> ' + T('تفعيل البطاقة', 'Enable the card') + '</label>'
      + '</div>'
      + '<div style="font-size:11.5px;color:var(--muted);margin-top:4px">' + T('إذا كانت مطفية، البوت يرسل الإمبد أعلاه.', 'When off, the bot sends the embed above.') + '</div>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap">'
      + '<div style="flex:1;min-width:140px"><span style="' + LBL + '">' + T('النمط', 'Style') + '</span>'
      + sel('pbWlStyle', [['aurora', 'Aurora'], ['emerald', 'Emerald'], ['night', 'Night'], ['custom', T('مخصص', 'Custom')]], style) + '</div>'
      + '<div style="flex:1;min-width:140px"><span style="' + LBL + '">' + T('شكل الأفتار', 'Avatar shape') + '</span>'
      + sel('pbWlShape', [['circle', T('دائرة', 'Circle')], ['squircle', T('مربع بحواف', 'Squircle')], ['hex', T('سداسي', 'Hex')]], shape) + '</div>'
      + '<div style="flex:1;min-width:120px"><span style="' + LBL + '">' + T('اللون', 'Accent') + '</span>'
      + '<input class="inp" id="pbWlAccent" type="color" value="' + esc(c.accent || '#00ff5e') + '" style="width:100%;height:42px;padding:4px;font-family:inherit;box-sizing:border-box"></div>'
      + '</div>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap">'
      + '<div style="flex:1;min-width:140px"><span style="' + LBL + '">' + T('محاذاة النص', 'Text align') + '</span>'
      + sel('pbWlAlign', [['left', T('يسار', 'Left')], ['center', T('وسط', 'Center')], ['right', T('يمين', 'Right')]], align) + '</div>'
      + '<div style="flex:1;min-width:140px"><span style="' + LBL + '">' + T('مكان الأفتار', 'Avatar position') + '</span>'
      + sel('pbWlPos', [['left', T('يسار', 'Left')], ['center', T('وسط', 'Center')], ['right', T('يمين', 'Right')]], pos) + '</div>'
      + '<div style="flex:0 0 130px"><span style="' + LBL + '">' + T('حجم الاسم', 'Name size') + '</span>'
      + '<input class="inp" id="pbWlSize" type="number" min="40" max="160" value="' + (Number(c.size) || 96) + '" style="' + INP + '"></div>'
      + '</div>'
      + '<span style="' + LBL + '">' + T('خلفية البطاقة (رابط)', 'Card background (URL)') + '</span>'
      + '<input class="inp" id="pbWlBg" dir="ltr" placeholder="https://…" value="' + esc(c.bg || '') + '" style="' + INP + '">'
      + '<span style="' + LBL + '">' + T('صورة إضافية تُرسل مع البطاقة (رابط)', 'Extra image sent with the card (URL)') + '</span>'
      + '<input class="inp" id="pbWlExtra" dir="ltr" placeholder="https://…" value="' + esc(c.extraImage || '') + '" style="' + INP + '">'
      + '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px">'
      + '<label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)"><input type="checkbox" id="pbWlNum"' + (c.numberOn !== false ? ' checked' : '') + '> ' + T('رقم العضو على البطاقة', 'Member number on the card') + '</label>'
      + '<label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)"><input type="checkbox" id="pbWlAttach"' + (c.asAttachment !== false ? ' checked' : '') + '> ' + T('البطاقة كصورة داخل الإمبد', 'Card as the embed image') + '</label>'
      + '</div>'
      + '<div style="display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap">'
      + '<button class="btn" type="button" id="pbWlPrev" disabled title="' + T('تتفعّل مع تحديث البوت القادم', 'Activates with the next bot update') + '">' + T('معاينة', 'Preview') + '</button>'
      + '<button class="btn" type="button" id="pbWlTest" disabled title="' + T('تتفعّل مع تحديث البوت القادم', 'Activates with the next bot update') + '">' + T('إرسال تجربة', 'Send a test') + '</button>'
      + '<span style="font-size:11.5px;color:var(--muted)">' + T('المعاينة والتجربة تتفعّلان مع تحديث البوت القادم.', 'Preview and test activate with the next bot update.') + '</span>'
      + '</div>'
      + '</div>';
  }

  function inject() {
    if (!document.getElementById('ctlSave')) return;
    var w = document.getElementById('ctlWEnabled');
    if (!w || document.getElementById('pbWlCard')) return;
    var host = w.closest ? w.closest('.card') : null;
    if (!host || !host.parentNode) return;
    var box = document.createElement('div');
    box.innerHTML = cardHTML();
    var node = box.firstChild;
    if (node) host.parentNode.insertBefore(node, host.nextSibling);
  }

  function num(id, def) { var e = document.getElementById(id); var n = Number(e && e.value); return Number.isFinite(n) ? n : def; }
  function val(id) { var e = document.getElementById(id); return e ? String(e.value || '') : ''; }
  function chk(id) { var e = document.getElementById(id); return !!(e && e.checked); }

  function read() {
    if (!document.getElementById('pbWlCard')) return null;
    var size = Math.max(40, Math.min(160, Math.trunc(num('pbWlSize', 96))));
    var accent = val('pbWlAccent');
    if (!/^#[0-9a-fA-F]{6}$/.test(accent)) accent = '#00ff5e';
    // merge into the stored object so keys the page does not show (imageUrl and any future one) survive
    var out = {};
    var base = cur();
    Object.keys(base || {}).forEach(function (k) { out[k] = base[k]; });
    out.on = chk('pbWlOn');
    out.style = val('pbWlStyle') || 'aurora';
    out.shape = val('pbWlShape') || 'circle';
    out.accent = accent;
    out.numberOn = chk('pbWlNum');
    out.bg = val('pbWlBg').trim() || null;
    out.size = size;
    out.align = val('pbWlAlign') || 'center';
    out.avatarPos = val('pbWlPos') || 'center';
    out.extraImage = val('pbWlExtra').trim() || null;
    out.asAttachment = chk('pbWlAttach');
    return out;
  }

  var api0 = window.api;
  if (typeof api0 === 'function' && !api0.__pbFix4) {
    var wrapped = function (path, opts) {
      try {
        if (String(path || '').indexOf('/api/control') === 0 && opts && String(opts.method || '').toUpperCase() === 'POST' && typeof opts.body === 'string') {
          var body = JSON.parse(opts.body);
          if (body && (body.kind || 'control_save') === 'control_save' && body.payload) {
            var img = read();
            if (img) {
              body.payload.config = body.payload.config || {};
              body.payload.config.welcomeImage = img;
              opts = Object.assign({}, opts, { body: JSON.stringify(body) });
            }
          }
        }
      } catch (e) {}
      return api0.apply(this, arguments.length > 1 ? [path, opts] : [path]);
    };
    wrapped.__pbFix4 = 1;
    window.api = wrapped;
  }

  function tick() { inject(); }
  try {
    document.addEventListener('DOMContentLoaded', tick);
    window.addEventListener('load', tick);
    window.addEventListener('hashchange', function () { setTimeout(tick, 120); setTimeout(tick, 500); });
    setInterval(tick, 1200);
    tick();
  } catch (e) {}
})();
