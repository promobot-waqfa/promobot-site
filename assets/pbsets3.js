/* PromoBot - shells for the new settings units on the dashboard features page (#/feat).
   Nothing is wired to the bot yet: every control is disabled behind the "next bot update" gate. */
(function () {
  if (window.__pbNewSets) return;
  window.__pbNewSets = 1;
  var G = '#00E356';
  var IC = {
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
      k: 'prayer', ic: IC.prayer, store: 'prayer',
      ar: 'مواقيت الصلاة', en: 'Prayer times',
      desc_ar: 'مدينة من قائمة البوت أو إحداثيات يدوية، طريقة الحساب، مذهب العصر، قناة اللوحة، والتنبيهات.',
      desc_en: 'A city from the bot list or manual coordinates, the calculation method, the Asr school, the board channel and reminders.',
      fields: [
        { l_ar: 'المدينة', l_en: 'City', t: 'select', o_ar: 'من قائمة البوت (38 مدينة)', o_en: 'From the bot list (38 cities)' },
        { l_ar: 'خط العرض', l_en: 'Latitude', t: 'text', ph: '24.7136' },
        { l_ar: 'خط الطول', l_en: 'Longitude', t: 'text', ph: '46.6753' },
        { l_ar: 'المنطقة الزمنية', l_en: 'Timezone', t: 'select', o_ar: 'Asia/Riyadh', o_en: 'Asia/Riyadh' },
        { l_ar: 'طريقة الحساب', l_en: 'Calculation method', t: 'select', o_ar: 'أم القرى · رابطة العالم الإسلامي · الهيئة المصرية · كراتشي · ISNA · دبي', o_en: 'Umm al-Qura · MWL · Egyptian · Karachi · ISNA · Dubai' },
        { l_ar: 'مذهب العصر', l_en: 'Asr school', t: 'select', o_ar: 'الشافعي (الافتراضي) · الحنفي', o_en: 'Shafi (default) · Hanafi' },
        { l_ar: 'قناة اللوحة', l_en: 'Board channel', t: 'text', ph: '#' },
        { l_ar: 'التنبيهات', l_en: 'Reminders', t: 'checks', o_ar: 'الفجر · الظهر · العصر · المغرب · العشاء', o_en: 'Fajr · Dhuhr · Asr · Maghrib · Isha' }
      ]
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
      k: 'tickets', ic: IC.tickets, store: '',
      ar: 'التذاكر — إعداد متقدم', en: 'Tickets — advanced setup',
      desc_ar: 'ساعات العمل، إعداد كل قسم (فريق، كاتيجوري، سجل، إيموجي، لون، صورة خلفية)، وصلاحيات منفصلة للفريق ولصاحب التذكرة.',
      desc_en: 'Working hours, per-section setup (team, category, log, emoji, color, background), and separate permissions for the team and the ticket owner.',
      fields: [
        { l_ar: 'من', l_en: 'From', t: 'text', ph: '09:00' },
        { l_ar: 'إلى', l_en: 'To', t: 'text', ph: '17:00' },
        { l_ar: 'أيام العمل', l_en: 'Working days', t: 'checks', o_ar: 'الأحد · الاثنين · الثلاثاء · الأربعاء · الخميس · الجمعة · السبت', o_en: 'Sun · Mon · Tue · Wed · Thu · Fri · Sat' },
        { l_ar: 'رتبة الفريق', l_en: 'Team role', t: 'text', ph: '@' },
        { l_ar: 'الكاتيجوري', l_en: 'Category', t: 'text', ph: 'ID' },
        { l_ar: 'قناة السجل', l_en: 'Log channel', t: 'text', ph: '#' },
        { l_ar: 'الإيموجي', l_en: 'Emoji', t: 'text', ph: '<:name:id>' },
        { l_ar: 'اللون', l_en: 'Color', t: 'color' },
        { l_ar: 'صورة الخلفية', l_en: 'Background image', t: 'text', ph: 'https://…' },
        { l_ar: 'صلاحيات الفريق', l_en: 'Team permissions', t: 'checks', o_ar: 'استلام · إغلاق · إضافة عضو · تقييم', o_en: 'Claim · Close · Add member · Rate' },
        { l_ar: 'صلاحيات صاحب التذكرة', l_en: 'Owner permissions', t: 'checks', o_ar: 'إغلاق · إضافة عضو', o_en: 'Close · Add member' }
      ]
    },
    {
      k: 'welcome', ic: IC.welcome, store: 'welcome',
      ar: 'الترحيب — مصمّم الصورة', en: 'Welcome — image designer',
      desc_ar: 'الخلفية، شكل الأفتار ومكانه، الخط، اللون، المحاذاة، صورة إضافية، والمتغيرات.',
      desc_en: 'Background, avatar shape and position, font, color, alignment, an extra image, and the variables.',
      fields: [
        { l_ar: 'الخلفية', l_en: 'Background', t: 'text', ph: 'https://…' },
        { l_ar: 'شكل الأفتار', l_en: 'Avatar shape', t: 'select', o_ar: 'دائرة · مربع · مربع بحواف', o_en: 'Circle · Square · Rounded' },
        { l_ar: 'مكان الأفتار', l_en: 'Avatar position', t: 'select', o_ar: 'يمين · وسط · يسار', o_en: 'Right · Center · Left' },
        { l_ar: 'الخط', l_en: 'Font', t: 'select', o_ar: 'Changa · Cairo · Almarai', o_en: 'Changa · Cairo · Almarai' },
        { l_ar: 'اللون', l_en: 'Color', t: 'color' },
        { l_ar: 'المحاذاة', l_en: 'Alignment', t: 'select', o_ar: 'يمين · وسط · يسار', o_en: 'Right · Center · Left' },
        { l_ar: 'صورة إضافية', l_en: 'Extra image', t: 'text', ph: 'https://…' },
        { l_ar: 'المتغيرات', l_en: 'Variables', t: 'chips', o_ar: '[user] [username] [server] [membercount] [inviter] [invitername] [invites]', o_en: '[user] [username] [server] [membercount] [inviter] [invitername] [invites]' },
        { l_ar: 'نص الترحيب', l_en: 'Welcome text', t: 'area', ph: 'أهلاً [user] في [server]' }
      ]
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
    {
      k: 'quran', ic: IC.quran, store: '',
      ar: 'القرآن والأذكار — إعدادات', en: 'Quran & azkar — settings',
      desc_ar: 'صفحة إعدادات فقط؛ القرآن والأذكار في البوت.',
      desc_en: 'A settings page only; the Quran and azkar live in the bot.',
      fields: [
        { l_ar: 'قناة الأذكار', l_en: 'Azkar channel', t: 'text', ph: '#' },
        { l_ar: 'قناة الورد', l_en: 'Daily wird channel', t: 'text', ph: '#' },
        { l_ar: 'التنبيهات', l_en: 'Reminders', t: 'checks', o_ar: 'أذكار الصباح · أذكار المساء · ورد يومي', o_en: 'Morning · Evening · Daily wird' }
      ]
    }
  ];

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
    var run = (typeof window.featJob === 'function')
      ? window.featJob('feat_save', { guildId: g, patch: patch })
      : Promise.resolve({ ok: false, error: 'no_job_runner' });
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

  function bind(root) {
    root.addEventListener('click', function (ev) {
      var sb = ev.target.closest ? ev.target.closest('[data-save]') : null;
      if (sb) { ev.stopPropagation(); saveSection(sb.getAttribute('data-save')); return; }
      var top = ev.target.closest ? ev.target.closest('.pbn-top') : null;
      if (!top) return;
      var sec = top.parentNode;
      sec.classList.toggle('on');
    });
  }

  function mount() {
    var anchor = document.getElementById('pbPanels') || document.getElementById('secEmbed');
    var cur = document.getElementById('pbNewSets');
    if (!anchor) { if (cur) cur.remove(); return; }
    if (cur) return;
    var box = document.createElement('div');
    box.innerHTML = bodyHTML();
    var node = box.firstChild;
    anchor.parentNode.insertBefore(node, anchor.nextSibling);
    bind(node);
    refreshSaveButtons();
    css();
  }

  function onFeat() { return /^#\/?feat\b/.test(location.hash || ''); }

  function tick() {
    css();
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
