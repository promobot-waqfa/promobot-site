/* PromoBot - shells for the new settings units on the dashboard features page (#/feat).
   Nothing is wired to the bot yet: every control is disabled behind the "next bot update" gate. */
(function () {
  if (window.__pbNewSets) return;
  window.__pbNewSets = 1;
  var G = '#00E356';
  var IC = {
    ramadan: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3v3M15.5 4.5h3"/></svg>',
    khatmah: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/><path d="M8 10h2M14 10h2"/></svg>',
    prayer: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/></svg>',
    guard: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z"/><path d="M12 8v4M12 15h.01"/></svg>',
    tickets: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 3"/></svg>',
    welcome: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M5 17c1.5-2 4-3 6-1M15 10h4M15 14h3"/></svg>',
    automod: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h10M4 18h7"/><circle cx="17" cy="16" r="4"/><path d="M15.5 16l1.2 1.2 2-2.2"/></svg>',
    logs: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    rules: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7"/></svg>',
    selfroles: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><path d="M17 8l2 2 3-3"/></svg>',
    levels: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    apps: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    quran: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/></svg>'
  };

  var SECTIONS = [
    {
      k: 'prayer', ic: IC.prayer, custom: 'prayer'
    },
    {
      k: 'staffGuard', ic: IC.guard, store: 'staffGuard',
      ar: 'حماية الطاقم', en: 'Staff guard',
      desc_ar: 'جدول رتب الطاقم × أربع عمليات، ولكل صف حد ونافذة وإجراء، مع بوتات موثوقة وتنبيه للمالك.',
      desc_en: 'A table of staff roles against four operations, each with a limit, a window and an action, plus trusted bots and an owner alert.',
      fields: [
        { l_ar: 'الرتبة', l_en: 'Staff role', t: 'text', ph: '@' },
        { l_ar: 'العملية', l_en: 'Operation', t: 'select', o_ar: 'حظر · طرد · تعديل رتب · تعديل قنوات', o_en: 'Ban · Kick · Role edit · Channel edit' },
        { l_ar: 'الحد', l_en: 'Limit', t: 'number', ph: '5' },
        { l_ar: 'النافذة (دقائق)', l_en: 'Window (minutes)', t: 'number', ph: '10' },
        { l_ar: 'الإجراء', l_en: 'Action', t: 'select', o_ar: 'تنبيه · سحب الرتب · طرد · حظر', o_en: 'Alert · Strip roles · Kick · Ban' },
        { l_ar: 'بوتات موثوقة', l_en: 'Trusted bots', t: 'text', ph: 'ID, ID' },
        { l_ar: 'تنبيه المالك', l_en: 'Owner alert', t: 'check', o_ar: 'أرسل للمالك عند التجاوز', o_en: 'Message the owner on a breach' }
      ]
    },
    {
      k: 'tickets', ic: IC.tickets, custom: 'tickets'
    },
    {
      k: 'ramadan', ic: IC.ramadan, custom: 'ramadan'
    },
    {
      k: 'khatmah', ic: IC.khatmah, custom: 'khatmah'
    },

    {
      k: 'automod', ic: IC.automod, store: 'automod',
      ar: 'الأوتومود — استثناءات', en: 'Automod — exclusions',
      desc_ar: 'لكل قاعدة: قنوات ورتب مستثناة، والإجراء (حجب · تنبيه · تايم أوت).',
      desc_en: 'Per rule: excluded channels and roles, and the action (block, alert, timeout).',
      fields: [
        { l_ar: 'القاعدة', l_en: 'Rule', t: 'select', o_ar: 'سبام · روابط · دعوات · منشن جماعي · كابس · تكرار · كلمات محظورة · احتيال · محتوى', o_en: 'Spam · Links · Invites · Mass mentions · Caps · Repeat · Blocked words · Scam · Mature' },
        { l_ar: 'قنوات مستثناة', l_en: 'Excluded channels', t: 'text', ph: '# , #' },
        { l_ar: 'رتب مستثناة', l_en: 'Excluded roles', t: 'text', ph: '@ , @' },
        { l_ar: 'الإجراء', l_en: 'Action', t: 'select', o_ar: 'حجب · تنبيه · تايم أوت', o_en: 'Block · Alert · Timeout' }
      ]
    },
    {
      k: 'logGroups', ic: IC.logs, store: 'logGroups',
      ar: 'مجموعات السجلات', en: 'Log groups',
      desc_ar: 'سبع مجموعات أحداث، ولكل حدث قناته ولونه.',
      desc_en: 'Seven event groups, each event with its own channel and color.',
      fields: [
        { l_ar: 'المجموعة', l_en: 'Group', t: 'select', o_ar: 'الأعضاء · الرسائل · الإشراف · الرتب · القنوات · الصوت · السيرفر', o_en: 'Members · Messages · Moderation · Roles · Channels · Voice · Server' },
        { l_ar: 'الحدث', l_en: 'Event', t: 'text', ph: 'memberJoin' },
        { l_ar: 'القناة', l_en: 'Channel', t: 'text', ph: '#' },
        { l_ar: 'اللون', l_en: 'Color', t: 'color' }
      ]
    },
    {
      k: 'rules', ic: IC.rules, store: 'rules',
      ar: 'القوانين', en: 'Rules',
      desc_ar: 'حتى 25 قانون، نص عادي أو إيمبد، مع نشر وتحديث.',
      desc_en: 'Up to 25 rules, plain or embed, with post and update.',
      fields: [
        { l_ar: 'الشكل', l_en: 'Format', t: 'select', o_ar: 'نص عادي · إيمبد', o_en: 'Plain · Embed' },
        { l_ar: 'القناة', l_en: 'Channel', t: 'text', ph: '#' },
        { l_ar: 'القوانين', l_en: 'Rules', t: 'area', ph: '1. …\n2. …' }
      ]
    },
    {
      k: 'selfRoles', ic: IC.selfroles, store: 'selfRoles',
      ar: 'الرتب الذاتية', en: 'Self roles',
      desc_ar: 'حد لكل عضو، خيار واحد يمنح حتى 10 رتب، تأكيد خاص، وإعطاء فقط أو سحب فقط.',
      desc_en: 'A per-member cap, one option granting up to 10 roles, a private confirmation, and give-only or take-only.',
      fields: [
        { l_ar: 'حد كل عضو', l_en: 'Per-member cap', t: 'number', ph: '3' },
        { l_ar: 'الرتب في الخيار', l_en: 'Roles per option', t: 'text', ph: '@ , @ , @ (حتى 10)' },
        { l_ar: 'الوضع', l_en: 'Mode', t: 'select', o_ar: 'إعطاء فقط · سحب فقط · الاثنين', o_en: 'Give only · Take only · Both' },
        { l_ar: 'تأكيد خاص', l_en: 'Private confirmation', t: 'check', o_ar: 'أكّد للعضو في الخاص', o_en: 'Confirm to the member in DM' }
      ]
    },
    {
      k: 'levels', ic: IC.levels, store: 'levels',
      ar: 'المستويات — المضاعفات', en: 'Levels — multipliers',
      desc_ar: 'مضاعفات لكل رتبة وقناة، مستوى صوت منفصل، تصفير عند الخروج، ورسالة خاصة عند الترقية.',
      desc_en: 'Multipliers per role and channel, a separate voice level, reset on leave, and a DM on level-up.',
      fields: [
        { l_ar: 'مضاعف رتبة', l_en: 'Role multiplier', t: 'text', ph: '@ = 2' },
        { l_ar: 'مضاعف قناة', l_en: 'Channel multiplier', t: 'text', ph: '# = 1.5' },
        { l_ar: 'مستوى الصوت', l_en: 'Voice level', t: 'check', o_ar: 'خبرة من الوقت في الصوت', o_en: 'XP from time in voice' },
        { l_ar: 'تصفير عند الخروج', l_en: 'Reset on leave', t: 'check', o_ar: 'يرجع المستوى صفر لو خرج', o_en: 'Reset the level when the member leaves' },
        { l_ar: 'رسالة ترقية', l_en: 'Level-up DM', t: 'check', o_ar: 'أرسل له في الخاص', o_en: 'Send it in DM' }
      ]
    },
    {
      k: 'applications', ic: IC.apps, store: 'applications',
      ar: 'الاستمارات — متقدم', en: 'Applications — advanced',
      desc_ar: 'كولداون لكل استمارة، أكثر من استمارة، ومراجعون منفصلون.',
      desc_en: 'A cooldown per form, several forms, and separate reviewers.',
      fields: [
        { l_ar: 'الاستمارة', l_en: 'Form', t: 'select', o_ar: 'تقديم · فيد باك · شكوى · شراكة · طلب رتبة', o_en: 'Apply · Feedback · Complaint · Partnership · Role request' },
        { l_ar: 'الكولداون (ساعات)', l_en: 'Cooldown (hours)', t: 'number', ph: '24' },
        { l_ar: 'المراجعون', l_en: 'Reviewers', t: 'text', ph: '@ , @' }
      ]
    },
    ];


  var state = { prayer: null, ticket: null, ramadan: null, khatmah: null };
  var CITIES = [
    ['muscat','مسقط',23.5859,58.4059,4,'Asia/Muscat'],
    ['salalah','صلالة',17.0151,54.0924,4,'Asia/Muscat'],
    ['sohar','صحار',24.3473,56.709,4,'Asia/Muscat'],
    ['mecca','مكة المكرمة',21.4225,39.8262,3,'Asia/Riyadh'],
    ['medina','المدينة المنورة',24.4672,39.6111,3,'Asia/Riyadh'],
    ['riyadh','الرياض',24.7136,46.6753,3,'Asia/Riyadh'],
    ['jeddah','جدة',21.4858,39.1925,3,'Asia/Riyadh'],
    ['dubai','دبي',25.2048,55.2708,4,'Asia/Dubai'],
    ['abudhabi','أبوظبي',24.4539,54.3773,4,'Asia/Dubai'],
    ['sharjah','الشارقة',25.3463,55.4209,4,'Asia/Dubai'],
    ['doha','الدوحة',25.2854,51.531,3,'Asia/Qatar'],
    ['kuwait','الكويت',29.3759,47.9774,3,'Asia/Kuwait'],
    ['manama','المنامة',26.2285,50.586,3,'Asia/Bahrain'],
    ['cairo','القاهرة',30.0444,31.2357,2,'Africa/Cairo'],
    ['alexandria','الإسكندرية',31.2001,29.9187,2,'Africa/Cairo'],
    ['amman','عمّان',31.9539,35.9106,3,'Asia/Amman'],
    ['beirut','بيروت',33.8938,35.5018,3,'Asia/Beirut'],
    ['baghdad','بغداد',33.3152,44.3661,3,'Asia/Baghdad'],
    ['khartoum','الخرطوم',15.5007,32.5599,2,'Africa/Khartoum'],
    ['casablanca','الدار البيضاء',33.5731,-7.5898,1,'Africa/Casablanca'],
    ['algiers','الجزائر',36.7538,3.0588,1,'Africa/Algiers'],
    ['tunis','تونس',36.8065,10.1815,1,'Africa/Tunis'],
    ['tripoli','طرابلس',32.8872,13.1913,2,'Africa/Tripoli'],
    ['istanbul','إسطنبول',41.0082,28.9784,3,'Europe/Istanbul'],
    ['london','لندن',51.5074,-0.1278,0,'Europe/London'],
    ['paris','باريس',48.8566,2.3522,1,'Europe/Paris'],
    ['berlin','برلين',52.52,13.405,1,'Europe/Berlin'],
    ['newyork','نيويورك',40.7128,-74.006,-5,'America/New_York'],
    ['toronto','تورونتو',43.6532,-79.3832,-5,'America/Toronto'],
    ['chicago','شيكاغو',41.8781,-87.6298,-6,'America/Chicago'],
    ['losangeles','لوس أنجلوس',34.0522,-118.2437,-8,'America/Los_Angeles'],
    ['jakarta','جاكرتا',-6.2088,106.8456,7,'Asia/Jakarta'],
    ['kualalumpur','كوالالمبور',3.139,101.6869,8,'Asia/Kuala_Lumpur'],
    ['karachi','كراتشي',24.8607,67.0011,5,'Asia/Karachi'],
    ['delhi','دلهي',28.6139,77.209,5.5,'Asia/Kolkata'],
    ['dhaka','دكا',23.8103,90.4125,6,'Asia/Dhaka'],
    ['mogadishu','مقديشو',2.0469,45.3182,3,'Africa/Mogadishu']
  ];
  var METHODS = [['MWL','رابطة العالم الإسلامي'],['ISNA','ISNA أمريكا الشمالية'],['EGYPT','الهيئة المصرية'],['MAKKAH','أم القرى'],['KARACHI','كراتشي'],['DUBAI','دبي'],['KUWAIT','الكويت'],['QATAR','قطر'],['SINGAPORE','سنغافورة'],['TURKEY','تركيا'],['TEHRAN','طهران'],['JAFARI','الجعفري']];
  var ASRS = [['standard','الجمهور (شافعي/مالكي/حنبلي)'],['hanafi','الحنفي']];
  var DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  function offText(tz) {
    var v = Number(tz); if (!isFinite(v)) return 'UTC';
    var sign = v < 0 ? '-' : '+'; var a = Math.abs(v);
    var h = Math.floor(a); var m = Math.round((a - h) * 60);
    return 'UTC' + sign + h + (m ? ':' + (m < 10 ? '0' + m : m) : '');
  }
  function cityByKey(k) { for (var i = 0; i < CITIES.length; i++) if (CITIES[i][0] === k) return CITIES[i]; return null; }

  function en() { return document.documentElement.lang === 'en'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var T = {
    head: ['إعدادات قادمة', 'Coming settings'],
    sub: ['أقسام المميزات الجديدة — جاهزة للربط، تتفعل مع تحديث البوت القادم.', 'Sections for the new features — laid out and ready to wire, switching on with the next bot update.'],
    soon: ['تتفعل مع تحديث البوت القادم', 'Switches on with the next bot update'],
    open: ['فتح', 'Open'], close: ['إغلاق', 'Close'],
    save: ['حفظ', 'Save'], saving: ['جارٍ الحفظ…', 'Saving…'], saved: ['انحفظ', 'Saved'],
    needwire: ['الحقول تحتاج عقد البوت قبل الحفظ', 'Fields need the bot contract before saving'],
    nosave: ['هذي الصفحة إعدادات فقط', 'This page is settings only'],
    err: ['صار خطأ', 'Something went wrong']
  };
  function t(k) { return T[k] ? T[k][en() ? 1 : 0] : k; }

  var CSS = ''
    + '#pbNewSets{margin:14px 0 6px;display:flex;flex-direction:column;gap:10px}'
    + '#pbNewSets .pbn-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
    + '#pbNewSets .pbn-h b{font-size:14px}'
    + '#pbNewSets .pbn-tag{font-size:10.5px;font-weight:900;color:#04170b;background:' + G + ';border-radius:999px;padding:2px 9px}'
    + '#pbNewSets .pbn-sub{font-size:11.5px;color:var(--muted);line-height:1.8;margin:0}'
    + '#pbNewSets .pbn-sec{border:1px solid rgba(0,227,86,.20);border-radius:14px;background:rgba(0,227,86,.04);overflow:hidden}'
    + '#pbNewSets .pbn-top{display:flex;align-items:center;gap:9px;padding:10px 12px;cursor:pointer;user-select:none;flex-wrap:wrap}'
    + '#pbNewSets .pbn-txt{flex:1 1 auto;min-width:0}'
    + '@media(max-width:560px){#pbNewSets .pbn-top>.pbn-txt{flex:1 1 calc(100% - 40px)}'
    + '#pbNewSets .pbn-soon{margin-inline-start:0;order:3;flex:1 1 100%;text-align:center;white-space:normal;margin-top:6px}}'
    + '#pbNewSets .pbn-ic{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9px;color:' + G + ';background:rgba(0,227,86,.12);border:1px solid rgba(0,227,86,.28);flex:0 0 auto}'
    + '#pbNewSets .pbn-tt{font-size:13px;font-weight:900}'
    + '#pbNewSets .pbn-ds{font-size:11px;color:var(--muted);line-height:1.7}'
    + '#pbNewSets .pbn-soon{font-size:10px;font-weight:900;color:#ffe9a8;border:1px solid rgba(255,211,92,.35);background:rgba(255,211,92,.10);border-radius:999px;padding:2px 8px;margin-inline-start:auto;white-space:nowrap}'
    + '#pbNewSets .pbn-body{display:none;padding:0 12px 12px}'
    + '#pbNewSets .pbn-sec.on .pbn-body{display:block}'
    + '#pbNewSets .pbn-grid{display:grid;gap:8px;grid-template-columns:1fr}'
    + '@media(min-width:700px){#pbNewSets .pbn-grid{grid-template-columns:1fr 1fr}}'
    + '#pbNewSets .pbn-f{min-width:0}'
    + '#pbNewSets .pbn-lbl{font-size:10.5px;font-weight:800;color:var(--muted);margin-bottom:3px}'
    + '#pbNewSets input,#pbNewSets select,#pbNewSets textarea,#pbNewSets button,#pbNewSets option,#pbNewSets label{font-family:inherit}'
    + '#pbNewSets ::placeholder{font-family:inherit;opacity:.75}'
    + '#pbNewSets input,#pbNewSets select,#pbNewSets textarea{width:100%;box-sizing:border-box;font-size:12.5px;color:#eef3f8;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:9px;padding:8px 10px}'
    + '#pbNewSets textarea{min-height:70px;resize:vertical}'
    + '#pbNewSets input:disabled,#pbNewSets select:disabled,#pbNewSets textarea:disabled{opacity:.62;cursor:not-allowed}'
    + '#pbNewSets .pbn-chips{display:flex;gap:6px;flex-wrap:wrap}'
    + '#pbNewSets .pbn-chip{font-size:11px;font-weight:800;color:#c9d0da;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);border-radius:999px;padding:4px 9px;direction:ltr;unicode-bidi:isolate}'
    + '#pbNewSets .pbn-chk{display:flex;gap:6px;align-items:center;font-size:12px;margin:2px 0}'
    + '#pbNewSets .pbn-acts{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px}'
    + '#pbNewSets .pbn-b{font-family:inherit;font-size:12px;font-weight:900;border-radius:10px;padding:8px 14px;border:1px solid rgba(0,227,86,.35);background:rgba(0,227,86,.14);color:#d9ffe7;cursor:pointer}'
    + '#pbNewSets .pbn-b:disabled{opacity:.55;cursor:not-allowed}'
    + '#pbNewSets .pbn-note{font-size:11px;color:var(--muted)}'
    + '#pbNewSets .pbn-note.ok{color:#8dffd0}'
    + '#pbNewSets .pbn-note.bad{color:#ffb4b4}';

  function css() {
    var s = document.getElementById('pbNewSetsCss');
    if (!s || !s.parentNode) { s = document.createElement('style'); s.id = 'pbNewSetsCss'; (document.head || document.documentElement).appendChild(s); }
    if (s.textContent !== CSS) s.textContent = CSS;
  }

  function fieldHTML(f, i, key) {
    var E = en();
    var label = E ? f.l_en : f.l_ar;
    var id = 'pbn_' + key + '_' + i;
    var h = '<div class="pbn-f"><div class="pbn-lbl">' + esc(label) + '</div>';
    if (f.t === 'select') h += '<select id="' + id + '" disabled><option>' + esc(E ? f.o_en : f.o_ar) + '</option></select>';
    else if (f.t === 'area') h += '<textarea id="' + id + '" disabled placeholder="' + esc(f.ph || '') + '"></textarea>';
    else if (f.t === 'color') h += '<input id="' + id + '" type="color" value="#00E356" disabled style="height:36px;padding:3px">';
    else if (f.t === 'number') h += '<input id="' + id + '" type="number" value="' + esc(f.ph || '') + '" disabled>';
    else if (f.t === 'check') h += '<label class="pbn-chk"><input type="checkbox" disabled> ' + esc(E ? f.o_en : f.o_ar) + '</label>';
    else if (f.t === 'checks') {
      var items = String(E ? f.o_en : f.o_ar).split('·');
      h += '<div class="pbn-chips">' + items.map(function (x) { return '<label class="pbn-chk"><input type="checkbox" disabled> ' + esc(x.trim()) + '</label>'; }).join('') + '</div>';
    } else if (f.t === 'chips') {
      h += '<div class="pbn-chips">' + String(E ? f.o_en : f.o_ar).split(' ').map(function (x) { return '<span class="pbn-chip">' + esc(x) + '</span>'; }).join('') + '</div>';
    } else h += '<input id="' + id + '" type="text" placeholder="' + esc(f.ph || '') + '" disabled>';
    return h + '</div>';
  }

  function sectionHTML(s) {
    var E = en();
    if (s.custom) {
      var TITLES = { prayer: ['مواقيت الصلاة', 'Prayer times'], tickets: ['التذاكر — إعداد متقدم', 'Tickets — advanced setup'], ramadan: ['رمضان', 'Ramadan'], khatmah: ['الختمة', 'Khatmah'] };
      var tt = TITLES[s.custom] || ['', ''];
      var title = E ? tt[1] : tt[0];
      return '<section class="pbn-sec" data-k="' + s.k + '">'
        + '<div class="pbn-top"><span class="pbn-ic">' + s.ic + '</span>'
        + '<div class="pbn-txt"><div class="pbn-tt">' + esc(title) + '</div></div></div>'
        + (s.custom === 'prayer' ? prayerHTML() : s.custom === 'tickets' ? ticketHTML() : s.custom === 'ramadan' ? ramadanHTML() : khatmahHTML())
        + '</section>';
    }
    return '<section class="pbn-sec" data-k="' + s.k + '">'
      + '<div class="pbn-top"><span class="pbn-ic">' + s.ic + '</span>'
      + '<div class="pbn-txt"><div class="pbn-tt">' + esc(E ? s.en : s.ar) + '</div><div class="pbn-ds">' + esc(E ? s.desc_en : s.desc_ar) + '</div></div>'
      + '<span class="pbn-soon">' + esc(t('soon')) + '</span></div>'
      + '<div class="pbn-body"><div class="pbn-grid">'
      + s.fields.map(function (f, i) { return fieldHTML(f, i, s.k); }).join('')
      + '</div>'
      + '<div class="pbn-acts"><button class="pbn-b" type="button" data-save="' + s.k + '" disabled>' + esc(t('save')) + '</button>'
      + '<span class="pbn-note" id="pbnNote_' + s.k + '">' + esc(s.store ? t('needwire') : t('nosave')) + '</span></div>'
      + '</div></section>';
  }

  function bodyHTML() {
    return '<div class="card pad" id="pbNewSets">'
      + '<div class="pbn-h"><b>' + esc(t('head')) + '</b><span class="pbn-tag">' + SECTIONS.length + '</span></div>'
      + '<p class="pbn-sub">' + esc(t('sub')) + '</p>'
      + SECTIONS.map(sectionHTML).join('')
      + '</div>';
  }

  function setPath(obj, path, val) {
    var parts = String(path).split('.');
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = val;
  }
  function collect(s) {
    var out = {};
    var any = false;
    for (var i = 0; i < s.fields.length; i++) {
      var f = s.fields[i];
      if (!f.path) continue;
      var el = document.getElementById('pbn_' + s.k + '_' + i);
      if (!el) continue;
      var v = (f.t === 'check' || f.t === 'checks') ? !!el.checked : el.value;
      setPath(out, f.path, v);
      any = true;
    }
    return any ? out : null;
  }
  function saveSection(key) {
    var s = null;
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].k === key) s = SECTIONS[i];
    if (!s || !s.store) return;
    var note = document.getElementById('pbnNote_' + key);
    var data = collect(s);
    if (!data) { if (note) { note.textContent = t('needwire'); note.className = 'pbn-note bad'; } return; }
    var g = '';
    try { var S = window.S || {}; g = String(S.protGuild || S.guildId || ''); } catch (e) {}
    if (!g) { if (note) { note.textContent = t('err') + ' (bad_guild)'; note.className = 'pbn-note bad'; } return; }
    if (note) { note.textContent = t('saving'); note.className = 'pbn-note'; }
    var patch = {}; patch[s.store] = data;
    var run = featSave(patch);
    run.then(function (r) {
      if (note) {
        if (r && r.ok) { note.textContent = t('saved'); note.className = 'pbn-note ok'; }
        else { note.textContent = t('err') + ' (' + ((r && r.error) || '?') + ')'; note.className = 'pbn-note bad'; }
      }
    });
  }
  function refreshSaveButtons() {
    for (var i = 0; i < SECTIONS.length; i++) {
      var s = SECTIONS[i];
      var b = document.querySelector('[data-save="' + s.k + '"]');
      if (!s.fields) { if (b) b.disabled = !s.store; continue; }
      var wired = false;
      for (var j = 0; j < s.fields.length; j++) {
        var f = s.fields[j];
        var el = document.getElementById('pbn_' + s.k + '_' + j);
        if (el) el.disabled = !f.path;
        if (f.path) wired = true;
      }
      if (b) b.disabled = !(s.store && wired);
    }
  }


  function inp(id, val, attrs) {
    return '<input id="' + id + '" value="' + esc(val == null ? '' : val) + '" ' + (attrs || '') + '>';
  }
  function sel(id, opts, cur) {
    return '<select id="' + id + '">' + opts.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(cur) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('') + '</select>';
  }
  function wrap(label, inner) { return '<div class="pbn-f"><div class="pbn-lbl">' + esc(label) + '</div>' + inner + '</div>'; }

  function prayerHTML() {
    var E = en();
    var p = state.prayer || { city: '', lat: '', lon: '', zone: '', tz: '', method: 'MWL', asr: 'standard', channel: '', board: false, role: '' };
    var cityOpts = [['', E ? '— pick a city —' : '— اختر المدينة —']].concat(CITIES.map(function (c) { return [c[0], c[1] + ' · ' + offText(c[4])]; }));
    cityOpts.push(['custom', E ? 'Manual location' : 'موقع مخصص']);
    return '<div class="pbn-body"><div class="pbn-grid">'
      + wrap(E ? 'City (37)' : 'المدينة (37)', sel('pbnP_city', cityOpts, p.city))
      + wrap(E ? 'UTC offset' : 'فرق التوقيت', '<div class="pbn-ro" id="pbnP_off">' + esc(offText(p.tz)) + '</div>')
      + wrap(E ? 'Zone (IANA)' : 'المنطقة الزمنية (IANA)', '<div class="pbn-ro pbn-ltr" id="pbnP_zone">' + esc(p.zone || '') + '</div>')
      + wrap(E ? 'Latitude' : 'خط العرض', inp('pbnP_lat', p.lat, 'type="number" step="0.0001"'))
      + wrap(E ? 'Longitude' : 'خط الطول', inp('pbnP_lon', p.lon, 'type="number" step="0.0001"'))
      + wrap(E ? 'UTC offset (hours)' : 'فرق التوقيت بالساعات', inp('pbnP_tz', p.tz, 'type="number" step="0.5"'))
      + wrap(E ? 'Calculation method' : 'طريقة الحساب', sel('pbnP_method', METHODS, p.method))
      + wrap(E ? 'Asr school' : 'مذهب العصر', sel('pbnP_asr', ASRS, p.asr))
      + wrap(E ? 'Board channel id' : 'آيدي قناة اللوحة', inp('pbnP_channel', p.channel, 'placeholder="123456789012345678"'))
      + wrap(E ? 'Mention role id' : 'آيدي رتبة المنشن', inp('pbnP_role', p.role, 'placeholder="123456789012345678"'))
      + wrap(E ? 'Daily board' : 'اللوحة اليومية', '<label class="pbn-chk"><input type="checkbox" id="pbnP_board"' + (p.board ? ' checked' : '') + '> ' + esc(E ? 'post and refresh it daily' : 'ينشرها ويحدّثها يومياً') + '</label>')
      + '</div>'
      + '<div class="pbn-acts"><button class="pbn-b" type="button" data-save="prayer">' + esc(t('save')) + '</button>'
      + '<span class="pbn-note" id="pbnNote_prayer"></span></div></div>';
  }

  function ticketHTML() {
    var E = en();
    var c = state.ticket;
    if (!c) return '<div class="pbn-body"><div class="pbn-note">' + esc(E ? 'Loading the current config…' : 'جارٍ تحميل الإعداد الحالي…') + '</div></div>';
    var wh = c.workingHours || { on: false, tz: 'Asia/Riyadh', days: [], offlineNote: '' };
    var days = [];
    for (var d = 0; d < 7; d++) {
      var row = (wh.days || []).filter(function (x) { return Number(x.d) === d; })[0] || { d: d, on: d !== 5, from: '09:00', to: '18:00' };
      days.push(row);
    }
    var types = (c.types || []);
    return '<div class="pbn-body"><div class="pbn-grid">'
      + wrap(E ? 'Category id' : 'آيدي الكاتيجوري', inp('pbnT_cat', c.categoryId, ''))
      + wrap(E ? 'Staff role id' : 'آيدي رتبة الفريق', inp('pbnT_staff', c.staffRoleId, ''))
      + wrap(E ? 'Log channel id' : 'آيدي قناة السجل', inp('pbnT_log', c.logChannelId, ''))
      + wrap(E ? 'Ratings channel id' : 'آيدي قناة التقييمات', inp('pbnT_rating', c.ratingsChannelId, ''))
      + wrap(E ? 'Archive channel id' : 'آيدي قناة الأرشيف', inp('pbnT_archive', c.archiveChannelId, ''))
      + wrap(E ? 'Panel mode' : 'شكل اللوحة', sel('pbnT_pmode', [['buttons', E ? 'Buttons' : 'أزرار'], ['select', E ? 'Dropdown' : 'قائمة']], c.panelMode))
      + wrap(E ? 'Panel style' : 'نمط اللوحة', sel('pbnT_pstyle', [['embed', E ? 'Embed' : 'إيمبد'], ['plain', E ? 'Plain' : 'نص']], c.panelStyle))
      + wrap(E ? 'Panel color' : 'لون اللوحة', inp('pbnT_pcolor', c.panelColor || '#00ff5e', 'placeholder="#00ff5e" class="pbn-ltr"'))
      + wrap(E ? 'Panel title' : 'عنوان اللوحة', inp('pbnT_ptitle', c.panelTitle, 'maxlength="120"'))
      + wrap(E ? 'Panel description' : 'وصف اللوحة', '<textarea id="pbnT_pdesc" maxlength="1500">' + esc(c.panelDesc || '') + '</textarea>')
      + wrap(E ? 'Panel footer' : 'أسفل اللوحة', inp('pbnT_pfooter', c.panelFooter, 'maxlength="120"'))
      + wrap(E ? 'Max open per member' : 'أقصى تذاكر مفتوحة للعضو', inp('pbnT_maxopen', c.maxOpen == null ? 3 : c.maxOpen, 'type="number" min="1" max="20"'))
      + wrap(E ? 'Cooldown (seconds)' : 'الكولداون (ثانية)', inp('pbnT_cool', c.cooldownSec == null ? 60 : c.cooldownSec, 'type="number" min="0" max="86400"'))
      + wrap(E ? 'Auto-close (hours)' : 'إغلاق تلقائي (ساعات)', inp('pbnT_auto', c.autoCloseHours == null ? 0 : c.autoCloseHours, 'type="number" min="0" max="720"'))
      + wrap(E ? 'Retention (days)' : 'الاحتفاظ (أيام)', inp('pbnT_ret', c.retentionDays == null ? 0 : c.retentionDays, 'type="number" min="0" max="90"'))
      + '</div>'
      + '<div class="pbn-box"><h4>' + esc(E ? 'Working hours' : 'ساعات العمل') + '</h4><div class="pbn-grid">'
      + wrap(E ? 'On' : 'مفعّلة', '<label class="pbn-chk"><input type="checkbox" id="pbnT_whon"' + (wh.on ? ' checked' : '') + '> ' + esc(E ? 'apply working hours' : 'طبّق ساعات العمل') + '</label>')
      + wrap(E ? 'Timezone (IANA)' : 'المنطقة الزمنية (IANA)', inp('pbnT_whtz', wh.tz || 'Asia/Riyadh', 'class="pbn-ltr" placeholder="Asia/Riyadh"'))
      + '</div><div class="pbn-days">'
      + days.map(function (r) {
          return '<div class="pbn-day"><label class="pbn-chk"><input type="checkbox" data-day="' + r.d + '" data-k="on"' + (r.on ? ' checked' : '') + '> ' + esc(DAYS[r.d]) + '</label>'
            + '<input data-day="' + r.d + '" data-k="from" value="' + esc(r.from || '09:00') + '" class="pbn-ltr" style="max-width:96px">'
            + '<input data-day="' + r.d + '" data-k="to" value="' + esc(r.to || '18:00') + '" class="pbn-ltr" style="max-width:96px"></div>';
        }).join('')
      + '</div>' + wrap(E ? 'Offline note' : 'رسالة خارج الدوام', '<input id="pbnT_whnote" maxlength="300" value="' + esc(wh.offlineNote || '') + '">')
      + '</div>'
      + '<div class="pbn-box"><h4>' + esc(E ? 'Sections' : 'الأقسام') + ' (' + types.length + ')</h4><div id="pbnT_types">'
      + types.map(function (t2, i) {
          return '<div class="pbn-type" data-ti="' + i + '"><div class="pbn-grid">'
            + wrap(E ? 'Id (fixed)' : 'المعرّف (ثابت)', '<input value="' + esc(t2.id || '') + '" disabled class="pbn-ltr">')
            + wrap(E ? 'Name' : 'الاسم', '<input data-t="name" maxlength="60" value="' + esc(t2.name || '') + '">')
            + wrap(E ? 'Panel label' : 'نص الزر', '<input data-t="panelLabel" maxlength="80" value="' + esc(t2.panelLabel || '') + '">')
            + wrap(E ? 'Emoji (custom)' : 'إيموجي (مخصص)', '<input data-t="panelEmoji" maxlength="64" class="pbn-ltr" value="' + esc(t2.panelEmoji || '') + '">')
            + wrap(E ? 'Description' : 'الوصف', '<input data-t="panelDesc" maxlength="120" value="' + esc(t2.panelDesc || '') + '">')
            + wrap(E ? 'Category id' : 'آيدي الكاتيجوري', '<input data-t="categoryId" value="' + esc(t2.categoryId || '') + '">')
            + wrap(E ? 'Staff roles (ids, comma)' : 'رتب الفريق (آيديات بفاصلة)', '<input data-t="staffRoleIds" value="' + esc((t2.staffRoleIds || []).join(',')) + '">')
            + wrap(E ? 'Enabled' : 'مفعّل', '<label class="pbn-chk"><input type="checkbox" data-t="enabled"' + (t2.enabled !== false ? ' checked' : '') + '></label>')
            + '</div></div>';
        }).join('')
      + '</div><div class="pbn-acts"><button class="pbn-b gh" type="button" data-tact="addtype">+ ' + esc(E ? 'Add section' : 'أضف قسم') + '</button></div></div>'
      + '<div class="pbn-acts"><button class="pbn-b" type="button" data-save="tickets">' + esc(t('save')) + '</button>'
      + '<span class="pbn-note" id="pbnNote_tickets"></span></div></div>';
  }

  function ramadanHTML() {
    var E = en();
    var r = state.ramadan;
    if (!r) return '<div class="pbn-body"><div class="pbn-note">' + esc(E ? 'Loading…' : 'جارٍ التحميل…') + '</div></div>';
    var p = state.prayer || {};
    var hasLoc = !!(p.city || (p.lat && p.lon));
    var note = hasLoc
      ? (E ? 'Imsak and iftar come from the saved prayer location. The hijri date is an estimate (±1 day); the real start depends on the official sighting.'
           : 'الإمساك والإفطار يُحسبان من موقع الصلاة المحفوظ. التاريخ الهجري تقديري (±يوم)، والبداية الفعلية تعتمد على الرؤية الرسمية.')
      : (E ? 'No prayer location is saved, so no imsak or iftar times are shown. Set the location in the prayer section above first.'
           : 'ما فيه موقع صلاة محفوظ، فما نعرض وقت إمساك أو إفطار. اضبط الموقع في قسم الصلاة فوق أول.');
    return '<div class="pbn-body"><div class="pbn-grid">'
      + wrap(E ? 'On' : 'مفعّل', '<label class="pbn-chk"><input type="checkbox" id="pbnR_on"' + (r.on ? ' checked' : '') + '> ' + esc(E ? 'enable Ramadan' : 'شغّل رمضان') + '</label>')
      + wrap(E ? 'Channel id' : 'آيدي القناة', inp('pbnR_ch', r.channel || '', 'class="pbn-ltr" placeholder="000000000000000000"'))
      + wrap(E ? 'Role id (optional)' : 'آيدي الرتبة (اختياري)', inp('pbnR_role', r.role || '', 'class="pbn-ltr" placeholder="000000000000000000"'))
      + '</div><div class="pbn-note' + (hasLoc ? '' : ' bad') + '" style="margin-top:10px">' + esc(note) + '</div>'
      + '<div class="pbn-acts"><button class="pbn-b" type="button" data-save="ramadan">' + esc(t('save')) + '</button>'
      + '<span class="pbn-note" id="pbnNote_ramadan"></span></div></div>';
  }

  function planRow(pl, i) {
    var E = en();
    var parts = Math.max(1, Math.min(60, Number(pl.parts) || 1));
    var claims = pl.claims || {};
    var taken = Object.keys(claims).length;
    var pct = Math.round((taken / parts) * 100);
    var who = Object.keys(claims).slice(0, 6).map(function (k) { return '#' + k + ' ' + esc((claims[k] && claims[k].name) || ''); }).join(' · ');
    return '<div class="pbn-type" data-pi="' + i + '">'
      + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="font-size:13px">' + esc(pl.name || '') + '</b>'
      + '<span class="pbn-tag">' + taken + '/' + parts + '</span>'
      + '<span class="pbn-note">' + pct + '%</span></div>'
      + '<div style="height:6px;border-radius:999px;background:rgba(255,255,255,.08);margin:8px 0"><div style="height:6px;border-radius:999px;width:' + pct + '%;background:var(--neon,#00e356)"></div></div>'
      + (who ? '<div class="pbn-note">' + who + '</div>' : '')
      + '<div class="pbn-acts" style="margin-top:8px"><button class="pbn-b gh" type="button" data-endplan="' + i + '">' + esc(E ? 'End plan' : 'أنهِ الختمة') + '</button>'
      + '<span class="pbn-note" data-endnote="' + i + '"></span></div></div>';
  }

  function khatmahHTML() {
    var E = en();
    var k = state.khatmah;
    if (!k) return '<div class="pbn-body"><div class="pbn-note">' + esc(E ? 'Loading…' : 'جارٍ التحميل…') + '</div></div>';
    var plans = (k.plans || []).slice(0, 10);
    return '<div class="pbn-body"><div class="pbn-grid">'
      + wrap(E ? 'On' : 'مفعّل', '<label class="pbn-chk"><input type="checkbox" id="pbnK_on"' + (k.on ? ' checked' : '') + '> ' + esc(E ? 'enable khatmah' : 'شغّل الختمة') + '</label>')
      + wrap(E ? 'Channel id' : 'آيدي القناة', inp('pbnK_ch', k.channel || '', 'class="pbn-ltr" placeholder="000000000000000000"'))
      + '</div>'
      + '<div class="pbn-box"><h4>' + esc(E ? 'Plans' : 'الخطط') + ' (' + plans.length + '/10)</h4>'
      + (plans.length ? plans.map(planRow).join('') : '<div class="pbn-note">' + esc(E ? 'No plan yet.' : 'ما فيه ختمة بعد.') + '</div>')
      + '<div class="pbn-grid" style="margin-top:10px">'
      + wrap(E ? 'New plan name' : 'اسم الختمة', inp('pbnK_name', '', 'maxlength="60"'))
      + wrap(E ? 'Parts (1-60)' : 'عدد الأجزاء (1-60)', inp('pbnK_parts', 30, 'type="number" min="1" max="60"'))
      + '</div><div class="pbn-acts"><button class="pbn-b gh" type="button" data-startplan="1">+ ' + esc(E ? 'Start a plan' : 'ابدأ ختمة') + '</button>'
      + '<span class="pbn-note" id="pbnK_msg"></span></div>'
      + '<div class="pbn-note" style="margin-top:8px">' + esc(E ? 'Claims are made in Discord and shown here read-only.' : 'الحجوزات تصير في ديسكورد وتظهر هنا للقراءة فقط.') + '</div></div>'
      + '<div class="pbn-acts"><button class="pbn-b" type="button" data-save="khatmah">' + esc(t('save')) + '</button>'
      + '<span class="pbn-note" id="pbnNote_khatmah"></span></div></div>';
  }

  function saveRamadan() {
    var note = document.getElementById('pbnNote_ramadan');
    var g = guildId();
    if (!g) { if (note) { note.textContent = t('err') + ' (bad_guild)'; note.className = 'pbn-note bad'; } return; }
    var ch = (document.getElementById('pbnR_ch').value || '').trim();
    var role = (document.getElementById('pbnR_role').value || '').trim();
    if (ch && !isSnow(ch)) { note.textContent = t('err') + ' (bad_channel)'; note.className = 'pbn-note bad'; return; }
    if (role && !isSnow(role)) { note.textContent = t('err') + ' (bad_role)'; note.className = 'pbn-note bad'; return; }
    var data = { on: !!document.getElementById('pbnR_on').checked, channel: ch, role: role };
    note.textContent = t('saving'); note.className = 'pbn-note';
    var run = featSave({ ramadan: data });
    run.then(function (r) {
      if (r && r.ok) { state.ramadan = data; note.textContent = t('saved'); note.className = 'pbn-note ok'; }
      else { note.textContent = t('err') + ' (' + ((r && r.error) || '?') + ')'; note.className = 'pbn-note bad'; }
    });
  }

  function saveKhatmah(plans, noteText) {
    var g = guildId();
    var note = document.getElementById('pbnNote_khatmah');
    if (!g) { if (note) { note.textContent = t('err') + ' (bad_guild)'; note.className = 'pbn-note bad'; } return; }
    var ch = (document.getElementById('pbnK_ch').value || '').trim();
    if (ch && !isSnow(ch)) { note.textContent = t('err') + ' (bad_channel)'; note.className = 'pbn-note bad'; return; }
    var data = { on: !!document.getElementById('pbnK_on').checked, channel: ch, plans: plans.slice(0, 10) };
    note.textContent = t('saving'); note.className = 'pbn-note';
    var run = featSave({ khatmah: data });
    run.then(function (r) {
      if (r && r.ok) { state.khatmah = data; rerender(); var n2 = document.getElementById('pbnNote_khatmah'); if (n2) { n2.textContent = noteText || t('saved'); n2.className = 'pbn-note ok'; } }
      else { note.textContent = t('err') + ' (' + ((r && r.error) || '?') + ')'; note.className = 'pbn-note bad'; }
    });
  }

  function bindRamadanKhatmah(root) {
    var startBtn = root.querySelector('[data-startplan]');
    if (startBtn) startBtn.addEventListener('click', function () {
      var msg = document.getElementById('pbnK_msg');
      var name = (document.getElementById('pbnK_name').value || '').trim();
      var parts = Math.trunc(Number(document.getElementById('pbnK_parts').value) || 0);
      var cur = (state.khatmah && state.khatmah.plans) || [];
      if (!name) { if (msg) { msg.textContent = en() ? 'A name is required.' : 'الاسم مطلوب.'; msg.className = 'pbn-note bad'; } return; }
      if (!(parts >= 1 && parts <= 60)) { if (msg) { msg.textContent = en() ? 'Parts must be 1 to 60.' : 'عدد الأجزاء من 1 إلى 60.'; msg.className = 'pbn-note bad'; } return; }
      if (cur.length >= 10) { if (msg) { msg.textContent = en() ? 'Ten plans is the maximum.' : 'الحد الأقصى عشر خطط.'; msg.className = 'pbn-note bad'; } return; }
      var id = 'p' + Date.now().toString(36);
      var next = cur.concat([{ id: id, name: name.slice(0, 60), parts: parts, createdAt: Date.now(), claims: {} }]);
      saveKhatmah(next, en() ? 'Plan started.' : 'بدأت الختمة.');
    });
    [].forEach.call(root.querySelectorAll('[data-endplan]'), function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.getAttribute('data-endplan'));
        var cur = (state.khatmah && state.khatmah.plans) || [];
        var pl = cur[i];
        if (!pl) return;
        var n = btn.parentNode.querySelector('[data-endnote]');
        if (btn.getAttribute('data-armed') !== '1') {
          btn.setAttribute('data-armed', '1');
          btn.textContent = en() ? 'Tap again to end' : 'اضغط مرة ثانية للتأكيد';
          if (n) { n.textContent = en() ? 'This clears the plan and everyone\'s claims.' : 'هذا يمسح الختمة وحجوزات الأعضاء.'; n.className = 'pbn-note bad'; }
          return;
        }
        var next = cur.filter(function (x, j) { return j !== i; });
        var data = { on: next.length ? !!(state.khatmah && state.khatmah.on) : false, channel: (state.khatmah && state.khatmah.channel) || '', plans: next };
        saveKhatmah(next, en() ? 'Plan ended.' : 'انتهت الختمة.');
        state.khatmah = Object.assign({}, state.khatmah || {}, { on: data.on });
      });
    });
    var sb = root.querySelector('[data-save="ramadan"]');
    if (sb) sb.addEventListener('click', saveRamadan);
    var kb = root.querySelector('[data-save="khatmah"]');
    if (kb) kb.addEventListener('click', function () {
      var cur = (state.khatmah && state.khatmah.plans) || [];
      saveKhatmah(cur, null);
    });
  }

  function isHex(v) { return /^#[0-9a-fA-F]{6}$/.test(String(v || '')); }
  function isSnow(v) { return v === '' || /^\d{5,25}$/.test(String(v)); }

  function savePrayer() {
    var note = document.getElementById('pbnNote_prayer');
    var g = guildId();
    var say = function (m, ok) { if (note) { note.textContent = m; note.className = 'pbn-note ' + (ok ? 'ok' : 'bad'); } };
    if (!g) return say(t('err') + ' (bad_guild)', false);
    var city = document.getElementById('pbnP_city').value;
    var method = document.getElementById('pbnP_method').value;
    var asr = document.getElementById('pbnP_asr').value;
    var channel = document.getElementById('pbnP_channel').value.trim();
    var role = document.getElementById('pbnP_role').value.trim();
    var board = document.getElementById('pbnP_board').checked;
    if (METHODS.map(function (m) { return m[0]; }).indexOf(method) < 0) return say(t('err') + ' (bad_method)', false);
    if (['standard', 'hanafi'].indexOf(asr) < 0) return say(t('err') + ' (bad_asr)', false);
    if (!isSnow(channel) || !isSnow(role)) return say(t('err') + ' (bad_id)', false);
    var payload = { method: method, asr: asr, channel: channel, role: role, board: !!board };
    if (city && city !== 'custom') {
      var c = cityByKey(city);
      if (!c) return say(t('err') + ' (bad_city)', false);
      payload.city = c[0]; payload.cityAr = c[1]; payload.lat = c[2]; payload.lon = c[3]; payload.tz = c[4]; payload.zone = c[5];
    } else if (city === 'custom') {
      var la = Number(document.getElementById('pbnP_lat').value);
      var lo = Number(document.getElementById('pbnP_lon').value);
      var tzN = Number(document.getElementById('pbnP_tz').value);
      if (!isFinite(la) || la < -90 || la > 90) return say(t('err') + ' (bad_lat)', false);
      if (!isFinite(lo) || lo < -180 || lo > 180) return say(t('err') + ' (bad_lon)', false);
      if (!isFinite(tzN) || tzN < -12 || tzN > 14) return say(t('err') + ' (bad_tz)', false);
      payload.city = 'custom';
      payload.cityAr = (state.prayer && state.prayer.cityAr) || 'موقع مخصص';
      payload.lat = la; payload.lon = lo; payload.tz = tzN; payload.zone = '';
    } else {
      return say(t('err') + ' (bad_city)', false);
    }
    say(t('saving'), true);
    var run = featSave({ prayer: payload });
    run.then(function (r) {
      if (r && r.ok) { state.prayer = Object.assign({}, state.prayer || {}, payload); say(t('saved'), true); }
      else say(t('err') + ' (' + ((r && r.error) || '?') + ')', false);
    });
  }

  function saveTickets() {
    var note = document.getElementById('pbnNote_tickets');
    var g = guildId();
    var say = function (m, ok) { if (note) { note.textContent = m; note.className = 'pbn-note ' + (ok ? 'ok' : 'bad'); } };
    if (!g) return say(t('err') + ' (bad_guild)', false);
    var c = JSON.parse(JSON.stringify(state.ticket || {}));
    c.categoryId = document.getElementById('pbnT_cat').value.trim() || null;
    c.staffRoleId = document.getElementById('pbnT_staff').value.trim() || null;
    c.logChannelId = document.getElementById('pbnT_log').value.trim() || null;
    c.ratingsChannelId = document.getElementById('pbnT_rating').value.trim() || null;
    c.archiveChannelId = document.getElementById('pbnT_archive').value.trim() || null;
    c.panelMode = document.getElementById('pbnT_pmode').value;
    c.panelStyle = document.getElementById('pbnT_pstyle').value;
    var color = document.getElementById('pbnT_pcolor').value.trim();
    if (!isHex(color)) return say(t('err') + ' (bad_color: #rrggbb)', false);
    c.panelColor = color;
    c.panelTitle = document.getElementById('pbnT_ptitle').value.slice(0, 120);
    c.panelDesc = document.getElementById('pbnT_pdesc').value.slice(0, 1500);
    c.panelFooter = document.getElementById('pbnT_pfooter').value.slice(0, 120);
    c.maxOpen = Math.max(1, Math.min(20, Number(document.getElementById('pbnT_maxopen').value) || 3));
    c.cooldownSec = Math.max(0, Math.min(86400, Number(document.getElementById('pbnT_cool').value) || 0));
    c.autoCloseHours = Math.max(0, Math.min(720, Number(document.getElementById('pbnT_auto').value) || 0));
    c.retentionDays = Math.max(0, Math.min(90, Number(document.getElementById('pbnT_ret').value) || 0));
    var wh = c.workingHours || {};
    wh.on = document.getElementById('pbnT_whon').checked;
    wh.tz = document.getElementById('pbnT_whtz').value.trim() || 'Asia/Riyadh';
    if (!/^[A-Za-z]+\/[A-Za-z_]+$/.test(wh.tz)) return say(t('err') + ' (bad_tz)', false);
    var days = [];
    for (var d = 0; d < 7; d++) {
      var onEl = document.querySelector('[data-day="' + d + '"][data-k="on"]');
      var fromEl = document.querySelector('[data-day="' + d + '"][data-k="from"]');
      var toEl = document.querySelector('[data-day="' + d + '"][data-k="to"]');
      var from = ((fromEl && fromEl.value) || '09:00').trim();
      var to = ((toEl && toEl.value) || '18:00').trim();
      if (!/^\d{2}:\d{2}$/.test(from) || !/^\d{2}:\d{2}$/.test(to)) return say(t('err') + ' (bad_hours)', false);
      days.push({ d: d, on: !!(onEl && onEl.checked), from: from, to: to });
    }
    wh.days = days;
    wh.offlineNote = document.getElementById('pbnT_whnote').value.slice(0, 300);
    c.workingHours = wh;
    var types = [];
    [].forEach.call(document.querySelectorAll('#pbnT_types .pbn-type'), function (row, i) {
      var base = (state.ticket.types || [])[i] || {};
      var get = function (k) { var el = row.querySelector('[data-t="' + k + '"]'); return el ? el.value : ''; };
      var enEl = row.querySelector('[data-t="enabled"]');
      var ids = String(get('staffRoleIds') || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 20);
      types.push(Object.assign({}, base, {
        id: base.id,
        name: get('name').slice(0, 60),
        panelLabel: get('panelLabel').slice(0, 80),
        panelEmoji: get('panelEmoji').trim(),
        panelDesc: get('panelDesc').slice(0, 120),
        categoryId: get('categoryId').trim() || null,
        staffRoleIds: ids,
        staffRoleId: ids[0] || null,
        enabled: !!(enEl && enEl.checked)
      }));
    });
    if (!types.length) return say(t('err') + ' (no_sections)', false);
    c.types = types;
    delete c.panelChannelId;
    delete c.panelMessageId;
    say(t('saving'), true);
    var run = (typeof window.featJob === 'function')
      ? window.featJob('ticket_config', { guildId: g, config: c })
      : Promise.resolve({ ok: false, error: 'no_job_runner' });
    run.then(function (r) {
      if (r && r.ok) { state.ticket = c; say(t('saved'), true); rerender(); }
      else say(t('err') + ' (' + ((r && r.error) || '?') + ')', false);
    });
  }


  // /api/feat/job rejects the kind feat_save (bad_kind); the site's own endpoint queues it server-side.
  function featSave(patch) {
    var g = guildId();
    return callApi('/api/feat/save', { method: 'POST', body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
      if (!r || !r.ok || !r.data || !r.data.id) return { ok: false, error: (r && r.data && r.data.error) || 'request_failed' };
      var id = r.data.id, tries = 0;
      return new Promise(function (resolve) {
        (function poll() {
          callApi('/api/job/' + id).then(function (st) {
            var d = (st && st.data) || {};
            if (d.status && d.status !== 'pending' && d.status !== 'running') {
              var res = d.result || null;
              var bad = d.error || (res && res.ok === false ? (res.error || 'failed') : null);
              resolve({ ok: !bad, error: bad, result: res });
            } else if (++tries > 14) resolve({ ok: false, error: 'timeout' });
            else setTimeout(poll, 1200);
          }).catch(function () { if (++tries > 14) resolve({ ok: false, error: 'network' }); else setTimeout(poll, 1200); });
        })();
      });
    }).catch(function () { return { ok: false, error: 'network' }; });
  }

  function callApi(path, opts) {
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
  function loadPrayer() {
    var g = guildId();
    if (!g) { state.prayer = {}; return Promise.resolve(); }
    return callApi('/api/feat/settings?guild=' + encodeURIComponent(g)).then(function (r) {
      var st = (r && r.data && r.data.settings) || {};
      state.prayer = st.prayer || {};
      state.ramadan = st.ramadan || {};
      state.khatmah = st.khatmah || {};
    }).catch(function () { state.prayer = state.prayer || {}; });
  }
  function loadTickets() {
    var g = guildId();
    if (!g) { state.ticket = {}; return Promise.resolve(); }
    return callApi('/api/feat/ticket-config?guild=' + encodeURIComponent(g)).then(function (r) {
      state.ticket = (r && r.data && r.data.config) || {};
    }).catch(function () { state.ticket = state.ticket || {}; });
  }

  function bindCustom(root) {
    var city = root.querySelector('#pbnP_city');
    if (!city) return;
    city.addEventListener('change', function () {
      var v = city.value;
      var lat = root.querySelector('#pbnP_lat'), lon = root.querySelector('#pbnP_lon'), tz = root.querySelector('#pbnP_tz');
      var off = root.querySelector('#pbnP_off'), zn = root.querySelector('#pbnP_zone');
      if (v && v !== 'custom') {
        var c = cityByKey(v);
        if (c) {
          if (lat) lat.value = c[2];
          if (lon) lon.value = c[3];
          if (tz) tz.value = c[4];
          if (off) off.textContent = offText(c[4]);
          if (zn) zn.textContent = c[5] || '';
        }
      } else if (v === 'custom') {
        if (off) off.textContent = offText(tz ? tz.value : '');
        if (zn) zn.textContent = '';
      } else {
        if (lat) lat.value = ''; if (lon) lon.value = ''; if (tz) tz.value = '';
        if (off) off.textContent = 'UTC'; if (zn) zn.textContent = '';
      }
    });
    var tzEl = root.querySelector('#pbnP_tz');
    if (tzEl) tzEl.addEventListener('input', function () {
      var off = root.querySelector('#pbnP_off');
      if (off && city.value === 'custom') off.textContent = offText(tzEl.value);
    });
  }

  function bind(root) {
    bindCustom(root);
    bindRamadanKhatmah(root);
    root.addEventListener('click', function (ev) {
      var sb = ev.target.closest ? ev.target.closest('[data-save]') : null;
      if (sb) {
        ev.stopPropagation();
        var sk = sb.getAttribute('data-save');
        if (sk === 'prayer') return savePrayer();
        if (sk === 'tickets') return saveTickets();
        return saveSection(sk);
      }
      var at = ev.target.closest ? ev.target.closest('[data-tact="addtype"]') : null;
      if (at) {
        var c0 = state.ticket || {};
        c0.types = (c0.types || []).concat([{ id: 'sec' + ((c0.types || []).length + 1) + '_' + Date.now().toString(36).slice(-4), name: '', panelLabel: '', panelEmoji: '', panelDesc: '', categoryId: null, staffRoleIds: [], enabled: true }]);
        state.ticket = c0;
        rerender();
        return;
      }
      var top = ev.target.closest ? ev.target.closest('.pbn-top') : null;
      if (!top) return;
      var sec = top.parentNode;
      sec.classList.toggle('on');
    });
  }

  function rerender() {
    var cur = document.getElementById('pbNewSets');
    if (!cur) return;
    var box = document.createElement('div');
    box.innerHTML = bodyHTML();
    var node = box.firstChild;
    if (!node) return;
    cur.parentNode.replaceChild(node, cur);
    bind(node);
    refreshSaveButtons();
  }

  function mount() {
    var anchor = document.getElementById('pbPanels') || document.getElementById('secEmbed');
    var cur = document.getElementById('pbNewSets');
    if (!anchor) { if (cur) cur.remove(); return; }
    if (cur) {
      if (state.prayer === null) loadPrayer().then(function () { rerender(); });
      if (state.ticket === null) loadTickets().then(function () { rerender(); });
      return;
    }
    var box = document.createElement('div');
    box.innerHTML = bodyHTML();
    var node = box.firstChild;
    anchor.parentNode.insertBefore(node, anchor.nextSibling);
    bind(node);
    refreshSaveButtons();
    if (state.prayer === null) loadPrayer().then(function () { rerender(); });
    if (state.ticket === null) loadTickets().then(function () { rerender(); });
    css();
  }

  function onFeat() { return /^#\/?feat\b/.test(location.hash || ''); }

  function tick() {
    css();
    if (guildId()) {
      if (state.prayer && !Object.keys(state.prayer).length) state.prayer = null;
      if (state.ticket && !Object.keys(state.ticket).length) state.ticket = null;
    }
    if (!onFeat()) { var c = document.getElementById('pbNewSets'); if (c) c.remove(); return; }
    mount();
  }

  window.__pbNewSetsContract = function (key, paths) {
    for (var i = 0; i < SECTIONS.length; i++) {
      if (SECTIONS[i].k !== key) continue;
      for (var j = 0; j < SECTIONS[i].fields.length && j < paths.length; j++) SECTIONS[i].fields[j].path = paths[j];
    }
    refreshSaveButtons();
  };
  window.__pbNewSetsDemo = function () {
    var host = document.createElement('div');
    host.className = 'card pad';
    host.id = 'pbPanels';
    host.style.minHeight = '2px';
    (document.getElementById('view') || document.body).appendChild(host);
    mount();
    var first = document.querySelector('#pbNewSets .pbn-sec');
    if (first) first.classList.add('on');
  };

  css();
  tick();
  document.addEventListener('DOMContentLoaded', tick);
  window.addEventListener('load', tick);
  window.addEventListener('hashchange', function () { setTimeout(tick, 60); setTimeout(tick, 400); });
  setInterval(tick, 900);
})();
