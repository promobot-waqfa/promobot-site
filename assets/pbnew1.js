/* PromoBot - «الجديد في PromoBot» card on the dashboard features page (#/feat).
   Reads and writes the bot's per-server settings (st.db "features", key set_<guildId>) through the
   site's existing settings API and feat_save job, one feature key per section patch.
   Field names, types and defaults follow the build agent's settings contract (2027-01-01, build c4ce3a3).
   Bot state (count, best, lastUser, until, startedAt, used, day, panels) is never written. */
(function () {
  if (window.__pbNewFeat) return;
  window.__pbNewFeat = 1;

  var IC = {
    pass: '<path d="M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M12 7v12" stroke-dasharray="2 3"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z"/><path d="M12 8v4M12 15h.01"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    game: '<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 12h2M9 11v2M15 12h.01M17 14h.01"/>',
    bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1.4"/><circle cx="15" cy="9" r="1.4"/><circle cx="9.5" cy="15" r="1.4"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/>',
    form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'
  };

  function icon(n) {
    var p = IC[n] || IC.bolt;
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  }
  function en() { try { return document.documentElement.lang === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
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
  function num(v) { var t = String(v == null ? '' : v).trim(); if (!t) return null; var n = Number(t); return isFinite(n) ? n : null; }
  function list(v) { return String(v || '').split(/[,\s]+/).map(function (x) { return x.trim(); }).filter(function (x) { return x; }); }
  function lines(v) { return String(v || '').split('\n').map(function (x) { return x.trim(); }).filter(function (x) { return x; }); }
  function tsToDate(ms) {
    var n = Number(ms) || 0;
    if (!n) return '';
    try { var d = new Date(n); return d.toISOString().slice(0, 10); } catch (e) { return ''; }
  }
  function dateToTs(v) {
    var t = String(v || '').trim();
    if (!t) return 0;
    var p = t.split('-');
    if (p.length !== 3) return 0;
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 0, 0, 0);
    return isNaN(d.getTime()) ? 0 : d.getTime();
  }

  var state = { s: null, busy: {} };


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
    if (document.getElementById('pbnfCSS')) return;
    var s = document.createElement('style');
    s.id = 'pbnfCSS';
    s.textContent = [
      '#pbNewFeat{font-family:inherit;margin:14px 0}',
      '#pbNewFeat *{font-family:inherit;box-sizing:border-box}',
      '#pbNewFeat .nf-h{display:flex;align-items:center;gap:8px;margin:0 0 6px}',
      '#pbNewFeat .nf-h b{font-size:15px}',
      '#pbNewFeat .nf-sub{margin:0 0 12px;font-size:12px;opacity:.72;line-height:1.6}',
      '#pbNewFeat .nf-sec{border:1px solid rgba(255,255,255,.12);border-radius:14px;margin:0 0 10px;background:rgba(255,255,255,.02);overflow:hidden}',
      '#pbNewFeat .nf-top{display:flex;align-items:center;gap:8px;padding:11px 12px;cursor:pointer}',
      '#pbNewFeat .nf-ic{display:inline-flex;color:#00E356}',
      '#pbNewFeat .nf-tt{font-weight:900;font-size:13px;flex:1}',
      '#pbNewFeat .nf-cv{opacity:.55;font-size:12px}',
      '#pbNewFeat .nf-body{display:none;padding:0 12px 12px}',
      '#pbNewFeat .nf-sec.on .nf-body{display:block}',
      '#pbNewFeat .nf-ds{font-size:12px;line-height:1.65;opacity:.75;margin:0 0 10px}',
      '#pbNewFeat .nf-row{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 10px}',
      '#pbNewFeat .nf-f{display:flex;flex-direction:column;gap:4px;min-width:140px;flex:1 1 140px}',
      '#pbNewFeat .nf-lbl{font-size:11px;font-weight:800;opacity:.75}',
      '#pbNewFeat input[type=text],#pbNewFeat input[type=number],#pbNewFeat input[type=date],#pbNewFeat textarea,#pbNewFeat select{font-family:inherit;font-size:13px;padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:inherit;width:100%}',
      '#pbNewFeat textarea{min-height:70px;resize:vertical;line-height:1.6}',
      '#pbNewFeat .nf-chk{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:700;padding:7px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.03)}',
      '#pbNewFeat .nf-b{font-family:inherit;font-size:13px;font-weight:900;padding:8px 16px;border-radius:10px;border:0;background:#00E356;color:#04220f;cursor:pointer}',
      '#pbNewFeat .nf-b[disabled]{opacity:.5;cursor:not-allowed}',
      '#pbNewFeat .nf-b2{font-family:inherit;font-size:12px;font-weight:800;padding:6px 11px;border-radius:9px;border:1px dashed rgba(255,255,255,.22);background:transparent;color:inherit;cursor:pointer}',
      '#pbNewFeat .nf-x{font-family:inherit;font-size:12px;font-weight:900;padding:5px 9px;border-radius:8px;border:1px solid rgba(255,93,93,.4);background:rgba(255,93,93,.1);color:#ff9b9b;cursor:pointer}',
      '#pbNewFeat .nf-note{font-size:12px;font-weight:800;margin-inline-start:10px}',
      '#pbNewFeat .nf-note.ok{color:#5ff29a}',
      '#pbNewFeat .nf-note.bad{color:#ff9b9b}',
      '#pbNewFeat .nf-acts{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:8px}',
      '#pbNewFeat .nf-fixed{font-size:11px;opacity:.7;margin-top:6px;line-height:1.6}',
      '#pbNewFeat .nf-tier{display:grid;grid-template-columns:56px 72px 1fr 84px 1fr 84px 40px;gap:6px;align-items:center;margin:0 0 6px}',
      '#pbNewFeat .nf-tier input,#pbNewFeat .nf-tier select{font-size:12px;padding:5px 7px}',
      '@media(max-width:560px){#pbNewFeat .nf-tier{grid-template-columns:1fr 1fr;grid-auto-rows:auto}}'
    ].join('');
    document.head.appendChild(s);
  }

  function field(label, inner) {
    return '<div class="nf-f"><div class="nf-lbl">' + esc(label) + '</div>' + inner + '</div>';
  }
  function txt(id, val, ph, extra) { return '<input type="text" id="' + id + '" value="' + esc(val == null ? '' : val) + '" placeholder="' + esc(ph || '') + '" ' + (extra || '') + '>'; }
  function nbr(id, val, ph, min) { return '<input type="number" id="' + id + '" value="' + esc(val == null ? '' : val) + '" placeholder="' + esc(ph || '') + '"' + (min != null ? ' min="' + min + '"' : '') + '>'; }
  function dat(id, ms) { return '<input type="date" id="' + id + '" value="' + esc(tsToDate(ms)) + '">'; }
  function chk(id, on, label) { return '<label class="nf-chk"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '> ' + esc(label) + '</label>'; }
  function sel(id, opts, cur) {
    return '<select id="' + id + '">' + opts.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('') + '</select>';
  }

  var SECTIONS = [
    {
      k: 'battlepass', icon: 'pass',
      ar: 'Battle Pass', en: 'Battle Pass',
      ds_ar: 'موسم بنقاط خبرة، مسار من ١٢ مستوى، ولكل مستوى جائزة مجانية وأخرى مدفوعة. المهام والشارات ثابتة في البوت وتُعرض فقط.',
      ds_en: 'A season of XP with a 12-tier track; every tier carries a free and a premium reward. Missions and badges are fixed in the bot and shown only.',
      fields: function (d) {
        return '<div class="nf-row">'
          + chk('nf_bp_on', d.on, T('تشغيل الموسم', 'Season on'))
          + field(T('رقم الموسم', 'Season'), nbr('nf_bp_season', d.season, '1', 1))
          + field(T('خبرة لكل رسالة', 'XP per message'), nbr('nf_bp_xp', d.xpPerMsg, '1', 0))
          + field(T('تبريد لكل عضو (ثانية)', 'Per-user cooldown (sec)'), nbr('nf_bp_cd', d.cooldownSec, '30', 0))
          + '</div><div class="nf-row">'
          + field(T('بداية الموسم', 'Season start'), dat('nf_bp_start', d.start))
          + field(T('نهاية الموسم', 'Season end'), dat('nf_bp_end', d.end))
          + '</div>'
          + '<div class="nf-lbl">' + esc(T('المسار المخصص (فارغ = مسار البوت الافتراضي)', 'Custom track (empty = the bot default track)')) + '</div>'
          + '<div id="nf_bpTiers">' + tierRows(d.tiers || []) + '</div>'
          + '<div class="nf-acts"><button class="nf-b2" type="button" data-addtier="1">+ ' + esc(T('أضف مستوى', 'Add tier')) + '</button></div>'
          + '<div class="nf-fixed">' + esc(T('الشارات: starter · climber · veteran · legend · night · voice · helper · founder. المهام: 3 يومية و3 أسبوعية، كلها من كود البوت.',
            'Badges: starter · climber · veteran · legend · night · voice · helper · founder. Missions: three daily and three weekly, all fixed in the bot.')) + '</div>';
      },
      collect: function () {
        var tiers = [];
        var rows = document.querySelectorAll('#nf_bpTiers .nf-tier');
        for (var i = 0; i < rows.length; i++) {
          var r = rows[i];
          var n = num(r.querySelector('[data-t="n"]').value);
          var xp = num(r.querySelector('[data-t="xp"]').value);
          if (n == null && xp == null) continue;
          var ft = r.querySelector('[data-t="ft"]').value;
          var fv = r.querySelector('[data-t="fv"]').value;
          var pt = r.querySelector('[data-t="pt"]').value;
          var pv = r.querySelector('[data-t="pv"]').value;
          tiers.push({
            n: n == null ? 0 : n,
            xp: xp == null ? 0 : xp,
            free: { type: ft, value: (ft === 'xp' || ft === 'diamonds') ? (num(fv) == null ? 0 : num(fv)) : String(fv || '') },
            premium: { type: pt, value: (pt === 'diamonds') ? (num(pv) == null ? 0 : num(pv)) : String(pv || '') }
          });
        }
        return {
          on: !!document.getElementById('nf_bp_on').checked,
          season: num(document.getElementById('nf_bp_season').value) || 1,
          xpPerMsg: num(document.getElementById('nf_bp_xp').value) || 0,
          cooldownSec: num(document.getElementById('nf_bp_cd').value) || 0,
          start: dateToTs(document.getElementById('nf_bp_start').value),
          end: dateToTs(document.getElementById('nf_bp_end').value),
          tiers: tiers
        };
      }
    },
    {
      k: 'antiNuke', icon: 'shield',
      ar: 'الحزمة الأمنية', en: 'Security suite',
      ds_ar: 'حماية من التخريب والغزو، مع سجل. العقوبة تحدد ما يفعله البوت عند التجاوز.',
      ds_en: 'Anti-nuke and anti-raid protection with a log. The punishment decides what the bot does on a breach.',
      fields: function (d) {
        return '<div class="nf-row">'
          + chk('nf_an_on', d.on, T('تشغيل الحماية', 'Protection on'))
          + field(T('قناة السجل', 'Log channel'), txt('nf_an_log', d.log, '123456789012345678'))
          + '</div><div class="nf-row">'
          + field(T('أقصى حظر', 'Max bans'), nbr('nf_an_bans', d.maxBans, '5', 0))
          + field(T('أقصى حذف', 'Max deletes'), nbr('nf_an_dels', d.maxDeletes, '3', 0))
          + field(T('انضمامات الغزو', 'Raid joins'), nbr('nf_an_joins', d.raidJoins, '8', 0))
          + field(T('العقوبة', 'Punishment'), sel('nf_an_punish', [['log', T('تسجيل فقط', 'Log only')], ['kick', T('طرد', 'Kick')], ['ban', T('حظر', 'Ban')]], d.punish || 'log'))
          + '</div><div class="nf-row">'
          + chk('nf_an_admins', d.punishAdmins, T('تطبيق العقوبة على الإداريين أيضاً', 'Apply the punishment to admins too'))
          + '</div>';
      },
      collect: function () {
        return {
          on: !!document.getElementById('nf_an_on').checked,
          log: String(document.getElementById('nf_an_log').value || '').trim(),
          maxBans: num(document.getElementById('nf_an_bans').value) || 0,
          maxDeletes: num(document.getElementById('nf_an_dels').value) || 0,
          raidJoins: num(document.getElementById('nf_an_joins').value) || 0,
          punish: document.getElementById('nf_an_punish').value,
          punishAdmins: !!document.getElementById('nf_an_admins').checked
        };
      }
    },
    {
      k: 'logs', icon: 'chart',
      ar: 'سجل الأحداث', en: 'Audit logs',
      ds_ar: 'قناة واحدة لكل ما يستحق التسجيل، وتشغيل أو إيقاف كل نوع على حدة.',
      ds_en: 'One channel for everything worth logging, with each type switched on or off on its own.',
      fields: function (d) {
        return '<div class="nf-row">'
          + chk('nf_lg_on', d.on, T('تشغيل السجل', 'Logs on'))
          + field(T('القناة', 'Channel'), txt('nf_lg_ch', d.channel, '123456789012345678'))
          + '</div><div class="nf-row">'
          + chk('nf_lg_edit', d.msgEdit, T('تعديل الرسائل', 'Message edits'))
          + chk('nf_lg_del', d.msgDelete, T('حذف الرسائل', 'Message deletes'))
          + chk('nf_lg_roles', d.roles, T('الرتب', 'Roles'))
          + chk('nf_lg_voice', d.voice, T('الصوت', 'Voice'))
          + '</div>';
      },
      collect: function () {
        return {
          on: !!document.getElementById('nf_lg_on').checked,
          channel: String(document.getElementById('nf_lg_ch').value || '').trim(),
          msgEdit: !!document.getElementById('nf_lg_edit').checked,
          msgDelete: !!document.getElementById('nf_lg_del').checked,
          roles: !!document.getElementById('nf_lg_roles').checked,
          voice: !!document.getElementById('nf_lg_voice').checked
        };
      }
    },
    {
      k: 'honeypot', icon: 'shield',
      ar: 'قناة الطُعم', en: 'Honeypot',
      ds_ar: 'قناة فاضية، وأي عضو يكتب فيها يُعاقب. فعّالة ضد الحسابات المسروقة.',
      ds_en: 'An empty channel; anyone who writes in it is punished. Catches stolen accounts.',
      fields: function (d) {
        return '<div class="nf-row">'
          + chk('nf_hp_on', d.on, T('تشغيل الطُعم', 'Honeypot on'))
          + field(T('القناة', 'Channel'), txt('nf_hp_ch', d.channel, '123456789012345678'))
          + field(T('الإجراء', 'Action'), txt('nf_hp_act', d.action, 'ban'))
          + field(T('قناة السجل', 'Log channel'), txt('nf_hp_log', d.log, '123456789012345678'))
          + '</div><div class="nf-fixed">' + esc(T('الإجراء يتحقق منه البوت؛ القيمة الافتراضية ban.', 'The bot validates the action; the default is ban.')) + '</div>';
      },
      collect: function () {
        return {
          on: !!document.getElementById('nf_hp_on').checked,
          channel: String(document.getElementById('nf_hp_ch').value || '').trim(),
          action: String(document.getElementById('nf_hp_act').value || '').trim() || 'ban',
          log: String(document.getElementById('nf_hp_log').value || '').trim()
        };
      }
    },
    {
      k: 'joinGate', icon: 'shield',
      ar: 'بوابة الانضمام', en: 'Join gate',
      ds_ar: 'يمنع الحسابات الجديدة من الدخول مباشرة أثناء الغزو.',
      ds_en: 'Keeps brand-new accounts out during a raid.',
      fields: function (d) {
        return '<div class="nf-row">'
          + chk('nf_jg_on', d.on, T('تشغيل البوابة', 'Gate on'))
          + field(T('أقل عمر حساب (يوم)', 'Min account age (days)'), nbr('nf_jg_age', d.minAgeDays, '7', 0))
          + field(T('مهلة (دقيقة)', 'Timeout (minutes)'), nbr('nf_jg_to', d.timeoutMinutes, '10', 0))
          + field(T('قناة السجل', 'Log channel'), txt('nf_jg_log', d.log, '123456789012345678'))
          + '</div>';
      },
      collect: function () {
        return {
          on: !!document.getElementById('nf_jg_on').checked,
          minAgeDays: num(document.getElementById('nf_jg_age').value) || 0,
          timeoutMinutes: num(document.getElementById('nf_jg_to').value) || 0,
          log: String(document.getElementById('nf_jg_log').value || '').trim()
        };
      }
    },
    {
      k: 'beast', icon: 'bolt',
      ar: 'وضع الوحش', en: 'Beast mode',
      ds_ar: 'مفتاح واحد يشدّد كل الحدود دفعة واحدة.',
      ds_en: 'One switch that tightens every limit at once.',
      fields: function (d) { return '<div class="nf-row">' + chk('nf_bs_on', d.on, T('تشغيل وضع الوحش', 'Beast mode on')) + '</div>'; },
      collect: function () { return { on: !!document.getElementById('nf_bs_on').checked }; }
    },
    {
      k: 'counting', icon: 'game',
      ar: 'العدّ التلقائي', en: 'Counting',
      ds_ar: 'لعبة العدّ في قناة واحدة. العدد الحالي وأفضل رقم يكتبهما البوت ولا يُعدّلان من الموقع.',
      ds_en: 'The counting game in one channel. The current count and best are written by the bot and are not editable here.',
      fields: function (d) {
        return '<div class="nf-row">'
          + chk('nf_ct_on', d.on, T('تشغيل العدّ', 'Counting on'))
          + field(T('القناة', 'Channel'), txt('nf_ct_ch', d.channel, '123456789012345678'))
          + field(T('العدد الحالي (من البوت)', 'Current count (bot)'), txt('nf_ct_count', d.count, '', 'disabled'))
          + field(T('أفضل رقم (من البوت)', 'Best (bot)'), txt('nf_ct_best', d.best, '', 'disabled'))
          + '</div>';
      },
      collect: function () {
        return { on: !!document.getElementById('nf_ct_on').checked, channel: String(document.getElementById('nf_ct_ch').value || '').trim() };
      }
    },
    {
      k: 'xpEvent', icon: 'bolt',
      ar: 'أحداث الخبرة', en: 'XP events',
      ds_ar: 'مضاعف خبرة لمدة محددة. البوت يكتب وقت البداية والنهاية.',
      ds_en: 'An XP multiplier for a set number of hours. The bot writes the start and end times.',
      fields: function (d) {
        return '<div class="nf-row">'
          + chk('nf_xe_on', d.on, T('تشغيل الحدث', 'Event on'))
          + field(T('المضاعف', 'Multiplier'), nbr('nf_xe_mult', d.mult, '2', 1))
          + field(T('المدة (ساعة)', 'Hours'), nbr('nf_xe_hours', d.hours, '0', 0))
          + field(T('ينتهي (من البوت)', 'Ends (bot)'), txt('nf_xe_until', d.until ? new Date(Number(d.until)).toISOString().slice(0, 16).replace('T', ' ') : '', '', 'disabled'))
          + '</div>';
      },
      collect: function () {
        return {
          on: !!document.getElementById('nf_xe_on').checked,
          mult: num(document.getElementById('nf_xe_mult').value) || 1,
          hours: num(document.getElementById('nf_xe_hours').value) || 0
        };
      }
    },
    {
      k: 'colors', icon: 'palette',
      ar: 'رتب الألوان', en: 'Color roles',
      ds_ar: 'الأعضاء يختارون لونهم من قائمة، وبحد أقصى تحدده أنت.',
      ds_en: 'Members pick their own color from a list, up to a cap you set.',
      fields: function (d) {
        return '<div class="nf-row">'
          + chk('nf_cl_on', d.on, T('تشغيل رتب الألوان', 'Color roles on'))
          + field(T('الحد الأقصى', 'Max roles'), nbr('nf_cl_max', d.max, '40', 0))
          + '</div>';
      },
      collect: function () {
        return { on: !!document.getElementById('nf_cl_on').checked, max: num(document.getElementById('nf_cl_max').value) || 0 };
      }
    },
    {
      k: 'verify', icon: 'check',
      ar: 'التحقق', en: 'Verification',
      ds_ar: 'بوابة تحقق بأكواد وسماح مسبق ورسالة وبانر ورتبة تمنح عند النجاح. لا مفتاح تشغيل لها: تشتغل بوجود لوحة في قناة.',
      ds_en: 'A verification gate with codes, an allowlist, panel text, a banner and the role granted on success. No on/off flag: it runs when a panel exists.',
      fields: function (d) {
        return '<div class="nf-row">'
          + field(T('الرتبة الممنوحة', 'Role granted'), txt('nf_vf_role', d.role, '123456789012345678'))
          + field(T('البانر (رابط)', 'Banner (URL)'), txt('nf_vf_banner', d.banner, 'https://'))
          + '</div><div class="nf-row">'
          + field(T('أكواد التحقق (فاصلة)', 'Verification codes (comma)'), txt('nf_vf_codes', (d.codes || []).join(', '), 'code1, code2'))
          + field(T('المسموح لهم (فاصلة)', 'Allowlist (comma)'), txt('nf_vf_allow', (d.allowlist || []).join(', '), 'userId, roleId'))
          + '</div><div class="nf-row">'
          + field(T('نص اللوحة', 'Panel text'), '<textarea id="nf_vf_msg">' + esc(d.message || '') + '</textarea>')
          + '</div>';
      },
      collect: function () {
        return {
          role: String(document.getElementById('nf_vf_role').value || '').trim(),
          banner: String(document.getElementById('nf_vf_banner').value || '').trim(),
          codes: list(document.getElementById('nf_vf_codes').value),
          allowlist: list(document.getElementById('nf_vf_allow').value),
          message: String(document.getElementById('nf_vf_msg').value || '')
        };
      }
    },
    {
      k: 'applications', icon: 'form',
      ar: 'الاستمارات', en: 'Applications',
      ds_ar: 'استمارة تقديم بأسئلة ونصاب تصويت للفريق وقناة مراجعة.',
      ds_en: 'An application form with questions, a staff vote quorum and a review channel.',
      fields: function (d) {
        var qs = (d.questions || []).map(function (q) { return typeof q === 'string' ? q : (q && (q.q || q.text)) || ''; });
        return '<div class="nf-row">'
          + chk('nf_ap_on', d.on, T('تشغيل الاستمارات', 'Applications on'))
          + field(T('قناة المراجعة', 'Review channel'), txt('nf_ap_rev', d.review, '123456789012345678'))
          + field(T('نصاب التصويت', 'Vote quorum'), nbr('nf_ap_q', d.quorum, '2', 1))
          + '</div><div class="nf-row">'
          + field(T('العنوان', 'Title'), txt('nf_ap_title', d.title, T('استمارة تقديم', 'Application')))
          + '</div><div class="nf-row">'
          + field(T('الأسئلة (سؤال في كل سطر)', 'Questions (one per line)'), '<textarea id="nf_ap_qs">' + esc(qs.join('\n')) + '</textarea>')
          + '</div>';
      },
      collect: function () {
        return {
          on: !!document.getElementById('nf_ap_on').checked,
          review: String(document.getElementById('nf_ap_rev').value || '').trim(),
          quorum: num(document.getElementById('nf_ap_q').value) || 1,
          title: String(document.getElementById('nf_ap_title').value || ''),
          questions: lines(document.getElementById('nf_ap_qs').value)
        };
      }
    },
    {
      k: 'giveaway', icon: 'gift', readOnly: true,
      ar: 'السحوبات', en: 'Giveaways',
      ds_ar: 'السحوبات مرتبطة برسالة حيّة في السيرفر، فتُنشأ من الأمر أو من اللوحة داخل ديسكورد، مو من الموقع. من هنا تشوف الأمر فقط.',
      ds_en: 'Giveaways are tied to a live message, so they are created from the command or the in-Discord panel, not from the site. This is the command to use.',
      fields: function () { return '<div class="nf-fixed">/giveaway</div>'; }
    },
    {
      k: 'insights', icon: 'chart', readOnly: true,
      ar: 'الأرقام والتقارير', en: 'Insights',
      ds_ar: 'الإحصاءات والنمو والاحتفاظ والتقرير الأسبوعي يحسبها البوت ولا تُعدّل. اطلبها من أوامرها: /stats /audit /growth /retention /weekly /top /leaderboard',
      ds_en: 'Stats, growth, retention and the weekly report are computed by the bot and are not editable. Ask for them with their commands: /stats /audit /growth /retention /weekly /top /leaderboard',
      fields: function () { return '<div class="nf-fixed">/stats · /audit · /growth · /retention · /weekly · /top · /leaderboard</div>'; }
    }
  ];

  function tierRows(tiers) {
    if (!tiers.length) return '';
    return tiers.map(function (t) {
      return tierRow(t);
    }).join('');
  }
  function tierRow(t) {
    t = t || {};
    var f = t.free || {}, p = t.premium || {};
    var types = [['xp', 'XP'], ['diamonds', 'Diamonds'], ['role', 'Role'], ['badge', 'Badge']];
    var ptypes = [['diamonds', 'Diamonds'], ['badge', 'Badge'], ['role', 'Role']];
    return '<div class="nf-tier">'
      + '<input type="number" data-t="n" value="' + esc(t.n == null ? '' : t.n) + '" placeholder="n" min="1">'
      + '<input type="number" data-t="xp" value="' + esc(t.xp == null ? '' : t.xp) + '" placeholder="xp" min="0">'
      + sel('', types, f.type || 'xp').replace('<select', '<select data-t="ft"')
      + '<input type="text" data-t="fv" value="' + esc(f.value == null ? '' : f.value) + '" placeholder="free">'
      + sel('', ptypes, p.type || 'diamonds').replace('<select', '<select data-t="pt"')
      + '<input type="text" data-t="pv" value="' + esc(p.value == null ? '' : p.value) + '" placeholder="premium">'
      + '<button class="nf-x" type="button" data-deltier="1">×</button>'
      + '</div>';
  }

  function secHTML(s) {
    var d = (state.s && state.s[s.k]) || {};
    var E = en();
    return '<section class="nf-sec" data-k="' + s.k + '">'
      + '<div class="nf-top"><span class="nf-ic">' + icon(s.icon) + '</span>'
      + '<div class="nf-tt">' + esc(E ? s.en : s.ar) + '</div><span class="nf-cv">▾</span></div>'
      + '<div class="nf-body"><p class="nf-ds">' + esc(E ? s.ds_en : s.ds_ar) + '</p>'
      + s.fields(d)
      + (s.readOnly ? '' : '<div class="nf-acts"><button class="nf-b" type="button" data-nfsave="' + s.k + '">' + esc(T('حفظ', 'Save')) + '</button>'
        + '<span class="nf-note" id="nfNote_' + s.k + '"></span></div>')
      + '</div></section>';
  }

  function bodyHTML() {
    return '<div class="card pad" id="pbNewFeat">'
      + '<div class="nf-h"><b>' + esc(T('الجديد في PromoBot', 'New in PromoBot')) + '</b></div>'
      + '<p class="nf-sub">' + esc(T('ميزات يشغّلها البوت الآن على سيرفرك. كل قسم يُحفظ في إعدادات السيرفر، وما يُكتب فيه شيء من حالة البوت نفسه.',
        'Features the bot now runs on your server. Each section saves into the server settings, and nothing from the bot state is written here.')) + '</p>'
      + SECTIONS.map(secHTML).join('')
      + '</div>';
  }

  function note(k, msg, kind) {
    var el = document.getElementById('nfNote_' + k);
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'nf-note' + (kind ? ' ' + kind : '');
  }

  function norm(v) {
    if (v == null) return null;
    if (typeof v === 'number') return v;
    if (typeof v === 'boolean') return v;
    if (typeof v === 'string') { var t = v.trim(); if (t && isFinite(Number(t))) return Number(t); return t; }
    if (Array.isArray(v)) return v.map(norm);
    if (typeof v === 'object') { var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = norm(v[k]); }); return o; }
    return v;
  }
  function same(a, b) { return JSON.stringify(norm(a)) === JSON.stringify(norm(b)); }

  function save(k) {
    if (state.busy[k]) return;
    var sec = null;
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].k === k) sec = SECTIONS[i];
    if (!sec || sec.readOnly) return;
    var g = guildId();
    if (!g) { note(k, T('ما قدرت أحدد السيرفر (bad_guild)', 'Could not resolve the guild (bad_guild)'), 'bad'); return; }
    if (typeof window.api !== 'function') { note(k, T('ما في اتصال بالـAPI (no_api)', 'No API available (no_api)'), 'bad'); return; }
    var data;
    try { data = sec.collect(); } catch (e) { note(k, T('خطأ في القراءة', 'Read error') + ' (' + e.message + ')', 'bad'); return; }
    var patch = {};
    patch[k] = data;
    state.busy[k] = true;
    var btn = document.querySelector('[data-nfsave="' + k + '"]');
    if (btn) btn.disabled = true;
    note(k, T('جاري الحفظ…', 'Saving…'), '');
    featSave(g, patch).then(function (r) {
      if (!r || !r.ok) {
        state.busy[k] = false; if (btn) btn.disabled = false;
        note(k, T('فشل الحفظ', 'Save failed') + ' (' + ((r && r.error) || '?') + ')', 'bad');
        return;
      }
      return api('/api/feat/settings?guild=' + encodeURIComponent(g)).then(function (rr) {
        var st = (rr && rr.data && rr.data.settings) || {};
        var stored = st[k];
        state.busy[k] = false; if (btn) btn.disabled = false;
        if (!stored) { note(k, T('البوت ما رجّع هذا القسم بعد الحفظ', 'The bot did not return this section after the save'), 'bad'); return; }
        var diff = [];
        Object.keys(data).forEach(function (f) {
          if (!same(stored[f], data[f])) diff.push(f);
        });
        if (!diff.length) {
          state.s[k] = stored;
          note(k, T('تم الحفظ وتحقّقنا من الإعدادات', 'Saved and verified against the settings'), 'ok');
        } else {
          note(k, T('البوت رجّع نجاح لكن القيم ما وصلت: ', 'The bot reported success but these did not land: ') + diff.join(', '), 'bad');
        }
      }).catch(function () {
        state.busy[k] = false; if (btn) btn.disabled = false;
        note(k, T('حفظ ربما نجح، لكن ما قدرنا نتحقق', 'Save may have landed but could not be verified'), 'bad');
      });
    }).catch(function () {
      state.busy[k] = false; if (btn) btn.disabled = false;
      note(k, T('فشل الحفظ', 'Save failed') + ' (network)', 'bad');
    });
  }

  function bind(root) {
    root.addEventListener('click', function (ev) {
      var t = ev.target;
      var top = t.closest ? t.closest('.nf-top') : null;
      if (top) { top.parentNode.classList.toggle('on'); return; }
      var sv = t.closest ? t.closest('[data-nfsave]') : null;
      if (sv) { ev.preventDefault(); save(sv.getAttribute('data-nfsave')); return; }
      var at = t.closest ? t.closest('[data-addtier]') : null;
      if (at) {
        ev.preventDefault();
        var box = document.getElementById('nf_bpTiers');
        if (!box) return;
        var d = document.createElement('div');
        d.innerHTML = tierRow({});
        box.appendChild(d.firstChild);
        return;
      }
      var dt = t.closest ? t.closest('[data-deltier]') : null;
      if (dt) {
        ev.preventDefault();
        var row = dt.closest('.nf-tier');
        if (row && row.parentNode) row.parentNode.removeChild(row);
      }
    });
  }

  function render() {
    css();
    var cur = document.getElementById('pbNewFeat');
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

  function load() {
    var g = guildId();
    if (!g) { state.s = {}; return Promise.resolve(); }
    return api('/api/feat/settings?guild=' + encodeURIComponent(g)).then(function (r) {
      state.s = (r && r.data && r.data.settings) || {};
    }).catch(function () { state.s = state.s || {}; });
  }

  function mount() {
    var anchor = hostEl();
    if (!anchor) { var c = document.getElementById('pbNewFeat'); if (c) c.remove(); return; }
    if (document.getElementById('pbNewFeat')) return;
    if (state.s === null) { load().then(render); return; }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setInterval(mount, 1500);
})();
