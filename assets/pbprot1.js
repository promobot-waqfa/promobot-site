/* pbprot1: the protection page's honeypot card ("Anti Hacks — قناة الفخ") saves the wrong feature.
   Its save button is a mirror wrapper (#ubMirror_card) that posts an antiNuke patch, so the card's
   own channel/action are never written and the badge stays «متوقف» however many times it is saved.
   This replaces that one button with a real save of `honeypot: {on, channel, action}`, then re-reads
   the settings and drives the badge from what the bot actually stored. */
(function () {
  if (window.__pbProt1) return;
  window.__pbProt1 = 1;

  var GUILD = '';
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
  function en() { try { return document.documentElement.lang === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }

  function card() {
    var list = [].slice.call(document.querySelectorAll('section.card'));
    for (var i = 0; i < list.length; i++) {
      if (/ah_channel/.test(list[i].innerHTML) && /الفخ|Honeypot|Anti Hacks/i.test(list[i].textContent || '')) return list[i];
    }
    return null;
  }

  function setBadge(c, on) {
    var nodes = [].slice.call(c.querySelectorAll('b,span,em,div')).filter(function (e) {
      return e.children.length === 0 && /^(متوقف|مفعّل|مفعل|Off|On|OFF|ON)$/.test((e.textContent || '').trim());
    });
    nodes.forEach(function (n) {
      n.textContent = on ? T('مفعّل', 'On') : T('متوقف', 'Off');
      n.style.color = on ? '#00E356' : '';
    });
  }

  function currentAction(c) {
    var hidden = c.querySelector('#ah_action');
    var v = hidden ? String(hidden.value || '').trim() : '';
    if (v) return v;
    var pill = [].slice.call(c.querySelectorAll('button.chip')).filter(function (b) {
      return /(^|\s)(on|active|sel|selected)(\s|$)/.test(b.className || '');
    })[0];
    if (pill) return (pill.textContent || '').trim();
    return 'ban';
  }

  function toast(msg, ok) {
    try {
      var t = document.getElementById('toast');
      if (!t) return;
      t.textContent = msg;
      t.className = 'toast show' + (ok ? '' : ' bad');
      setTimeout(function () { t.className = 'toast'; }, 3200);
    } catch (e) {}
  }

  function applyState(c) {
    var g = guildId();
    if (!g) return;
    api('/api/feat/settings?guild=' + encodeURIComponent(g)).then(function (r) {
      var st = (r && r.data && r.data.settings) || {};
      var hp = st.honeypot;
      if (!hp || typeof hp !== 'object') return;
      setBadge(c, !!hp.on);
    }).catch(function () {});
  }

  function save(c) {
    var g = guildId();
    if (!g) { toast(T('ما قدرت أحدد السيرفر', 'Could not resolve the guild'), false); return; }
    var sel = c.querySelector('#ah_channel');
    var channel = sel ? String(sel.value || '').trim() : '';
    var btn = c.querySelector('#ubMirror_card');
    var on = /مفعّل|مفعل|\bOn\b/.test((c.textContent || ''));
    var patch = { honeypot: { on: on, channel: channel, action: currentAction(c) } };
    if (btn) btn.disabled = true;
    toast(T('جاري الحفظ…', 'Saving…'), true);
    api('/api/feat/save', { method: 'POST', body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
      if (!r || !r.ok || !r.data || !r.data.id) {
        if (btn) btn.disabled = false;
        toast(T('فشل الحفظ', 'Save failed') + ' (' + ((r && r.data && r.data.error) || '?') + ')', false);
        return;
      }
      var id = r.data.id, tries = 0;
      (function poll() {
        api('/api/job/' + id).then(function (st) {
          var d = (st && st.data) || {};
          if (d.status && d.status !== 'pending' && d.status !== 'running') {
            var bad = d.error || ((d.result && d.result.ok === false) ? (d.result.error || 'failed') : null);
            if (btn) btn.disabled = false;
            if (bad) { toast(T('فشل الحفظ', 'Save failed') + ' (' + bad + ')', false); return; }
            api('/api/feat/settings?guild=' + encodeURIComponent(g)).then(function (rr) {
              var hp = ((rr && rr.data && rr.data.settings) || {}).honeypot || {};
              var good = !!hp.on === !!on && String(hp.channel || '') === channel;
              setBadge(c, !!hp.on);
              toast(good ? T('تم الحفظ وتحقّقنا من البوت', 'Saved and verified with the bot')
                         : T('البوت رجّع نجاح لكن القيم ما وصلت', 'The bot reported success but the values did not land'), good);
            }).catch(function () { toast(T('حفظ ربما نجح، بلا تحقق', 'Save may have landed, unverified'), false); });
          } else if (++tries > 14) { if (btn) btn.disabled = false; toast(T('انتهى وقت الانتظار', 'Timed out'), false); }
          else setTimeout(poll, 1200);
        }).catch(function () { if (++tries > 14) { if (btn) btn.disabled = false; } else setTimeout(poll, 1200); });
      })();
    }).catch(function () { if (btn) btn.disabled = false; toast(T('فشل الحفظ', 'Save failed') + ' (network)', false); });
  }

  function bind(c) {
    if (c.__pbProt) return;
    c.__pbProt = 1;
    var btn = c.querySelector('#ubMirror_card');
    if (btn) {
      btn.textContent = T('حفظ هذا القسم', 'Save this section');
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        save(c);
      }, true);
    }
    var onBtn = [].slice.call(c.querySelectorAll('button')).filter(function (b) { return /^(تفعيل|Enable)$/.test((b.textContent || '').trim()); })[0];
    var offBtn = [].slice.call(c.querySelectorAll('button')).filter(function (b) { return /^(إيقاف|Disable)$/.test((b.textContent || '').trim()); })[0];
    if (onBtn) onBtn.addEventListener('click', function (e) { e.preventDefault(); setBadge(c, true); }, true);
    if (offBtn) offBtn.addEventListener('click', function (e) { e.preventDefault(); setBadge(c, false); }, true);
    applyState(c);
  }

  function mount() {
    var c = card();
    if (c) bind(c);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setInterval(mount, 1500);
  window.addEventListener('hashchange', mount);
})();
