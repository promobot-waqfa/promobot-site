/* PromoBot - new feature sections on the features page (battle pass, security, insights, games, counting, xp events, colors, verify, giveaways, applications). */
(function () {
  if (window.__pbNS) return;
  window.__pbNS = 1;
  var GREEN = '#00E356';
  var CHK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
  var I = {
    pass: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z"/></svg>',
    sec: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z"/><path d="M9.2 12.2l2 2 3.6-3.8"/></svg>',
    ins: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V9M10 19V5M16 19v-6M22 19H2"/><path d="M2 22h20"/></svg>',
    game: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="10" rx="4"/><path d="M7 10.5v3M5.5 12h3M16 11h.01M18.5 13.5h.01"/></svg>',
    count: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10M7 20h10M8 4v3c0 2 4 3 4 5s-4 3-4 5v3M16 4v3c0 2-4 3-4 5s4 3 4 5v3"/></svg>',
    xp: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4.5 13.5H10L9 22l8.5-11.5H12z"/></svg>',
    color: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 100 18h1.5a2.5 2.5 0 000-5H13a2 2 0 010-4h4a4 4 0 000-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>',
    ver: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 1.6 2.7-.3 1 2.6 2.3 1.4-.8 2.6.8 2.6-2.3 1.4-1 2.6-2.7-.3L12 21l-2.2-1.6-2.7.3-1-2.6L3.8 15.7l.8-2.6-.8-2.6 2.3-1.4 1-2.6 2.7.3z"/><path d="M9 12l2 2 4-4"/></svg>',
    gift: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13"/><path d="M12 8S9.5 3.5 7.5 5.2 9 8 12 8zM12 8s2.5-4.5 4.5-2.8S15 8 12 8z"/></svg>',
    app: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>'
  };
  var S = [
    {
      k: 'pass', ic: I.pass,
      ar: {
        t: 'Battle Pass', s: 'موسم نقاط وجوائز من رسائلك — كل مرتبة لها جائزة.',
        l: ['نقطة لكل رسالة، بكولداون 30 ثانية لكل عضو', '10 مراتب افتراضية، وجائزة كل مرتبة: رتبة أو خبرة أو جواهر', 'موسم بتاريخ بداية ونهاية، وترتيب موسم كامل', 'كل مرتبة تُستلم مرة وحدة بس'],
        c: ['/pass progress', '/pass claim tier:', '/pass top', '/pass setup', '/pass reward']
      },
      en: {
        t: 'Battle Pass', s: 'A season of points from messages, with a reward at every tier.',
        l: ['One point per message, 30-second cooldown per member', 'Ten default tiers, each paying a role, XP or diamonds', 'A season with a start and end date, plus a full season leaderboard', 'Each tier is claimed once'],
        c: ['/pass progress', '/pass claim tier:', '/pass top', '/pass setup', '/pass reward']
      }
    },
    {
      k: 'sec', ic: I.sec,
      ar: {
        t: 'الأمان', s: 'هونيبوت · مضاد تخريب يعاقب · Beast Mode · فلاتر احتيال ومحتوى.',
        l: ['هونيبوت: قناة فخ — رسالة العضو تنحذف ويُعاقب: حظر أو طرد أو تايم أوت أو تسجيل بس', 'مضاد التخريب يعاقب مو بس يسجّل: سحب رتب أو طرد أو حظر عند تجاوز الحد في دقيقتين', 'Beast Mode: إعداد صارم بضغطة — حد 3 حظر و2 حذف رومات و5 دخول، وعقوبته سحب الرتب', 'فلتر احتيال (نيترو مجاني · انتحال ستيم · كريبتو) وفلتر محتوى للبالغين داخل الأوتومود', 'حواجز أمان: ما يلمس المالك ولا الإدارة ولا اللي رتبته فوق البوت'],
        c: ['/security status', '/security honeypot', '/security antinuke', '/security beast']
      },
      en: {
        t: 'Security', s: 'Honeypot, an anti-nuke that punishes, Beast Mode, and scam and mature filters.',
        l: ['Honeypot: a trap channel where the message is deleted and the member is punished: ban, kick, timeout or log only', 'Anti-nuke now punishes instead of logging: strip roles, kick or ban once a member crosses the limit inside two minutes', 'Beast Mode: one command sets the strict profile — 3 bans, 2 channel deletes, 5 joins, punished by stripping roles', 'Scam filter (free nitro, Steam impersonation, crypto) and a mature-content filter, both inside automod', 'Safety rails: it never touches the owner, administrators, or anyone ranked above the bot'],
        c: ['/security status', '/security honeypot', '/security antinuke', '/security beast']
      }
    },
    {
      k: 'ins', ic: I.ins,
      ar: {
        t: 'الرؤى والتقارير', s: 'خريطة نشاط، تقرير أسبوعي، وفحص صحي يصلّح.',
        l: ['خريطة نشاط بالساعة: اليوم أو آخر 7 أيام، مع أكثر ساعة وأكثر يوم', 'تقرير أسبوعي في قناة تختارها: الأعضاء، الانضمام والخروج، الرسائل، وأكثر الساعات', 'الفحص الصحي يكشف الصلاحيات الناقصة والقنوات المحذوفة والتركيبات الناقصة', 'وبـ fix:true يصلّح اللي ينصلح، ويعيد إنشاء قناة العداد، ويربط سجل مضاد التخريب بقناة السجلات'],
        c: ['/heatmap', '/weekly setup', '/weekly now', '/health fix:true']
      },
      en: {
        t: 'Insights', s: 'An activity heatmap, a weekly report, and a health check that fixes.',
        l: ['An hourly activity heatmap for today or the last 7 days, with the busiest hour and day', 'A weekly report in a channel you pick: members, joins and leaves, messages, busiest hours', 'The health check finds missing permissions, deleted channels and half-finished setups', 'With fix:true it repairs what can be repaired, recreates the counter channel, and wires the anti-nuke log to your logs channel'],
        c: ['/heatmap', '/weekly setup', '/weekly now', '/health fix:true']
      }
    },
    {
      k: 'game', ic: I.game,
      ar: {
        t: 'الألعاب', s: 'ست ألعاب سريعة جديدة، وكلها بلا رهان.',
        l: ['اكتب الكلمة · اضغط الزر · لاقي الإيموجي', 'خمّن الدولة من العلم · رتّب الأرقام · الكراسي', 'الأمر ~/minigames hub~ يعرض كل الألعاب المتاحة في بطاقة وحدة', 'بلا رسوم ولا رهان — مثل باقي ألعاب البوت', 'باقي الألعاب بأمر واحد: ~/game dice|roulette|xo|connect4|mafia|speed|press~ — والأسماء القديمة لسا تشتغل كاختصارات'],
        c: ['/minigames hub', '/minigames fasttype', '/minigames fastclick', '/minigames findemoji', '/minigames guessflag', '/minigames sortnumbers', '/minigames chairs', '/game']
      },
      en: {
        t: 'Games', s: 'Six new quick games, all with no betting.',
        l: ['Type the word · press the button · find the emoji', 'Guess the country from the flag · sort the numbers · chairs', '~/minigames hub~ shows every game in one card', 'No fees and no bets, like the rest of the bot games', 'The other games sit under one command: ~/game dice|roulette|xo|connect4|mafia|speed|press~ — the old names still work as aliases'],
        c: ['/minigames hub', '/minigames fasttype', '/minigames fastclick', '/minigames findemoji', '/minigames guessflag', '/minigames sortnumbers', '/minigames chairs', '/game']
      }
    },
    {
      k: 'count', ic: I.count,
      ar: {
        t: 'قناة العد', s: 'رقم ورا رقم — والخطأ يصفّر.',
        l: ['رقم ورا رقم بالترتيب؛ أي رقم غلط ينحذف ويصفّر العداد', 'ما يصير نفس العضو يعدّ مرتين ورا بعض — بعدها تصفير', 'أعلى رقم محفوظ ويظهر في الحالة', 'احتفال تلقائي كل 100 رقم، وكل 500، وكل 1000'],
        c: ['/counting setup', '/counting status', '/counting reset']
      },
      en: {
        t: 'Counting channel', s: 'Number after number, and a wrong one resets it.',
        l: ['Numbers in order; a wrong number is deleted and the count resets', 'The same member cannot count twice in a row, or it resets', 'The best number is kept and shown in the status', 'Automatic milestones at 100, 500 and 1,000'],
        c: ['/counting setup', '/counting status', '/counting reset']
      }
    },
    {
      k: 'xp', ic: I.xp,
      ar: {
        t: 'فعاليات الخبرة', s: 'ضاعف خبرة السيرفر لمدة تختارها.',
        l: ['مضاعف 2x أو 3x', 'من ساعة إلى 168 ساعة (7 أيام)', 'الفعالية تنتهي وحدها في وقتها', '/xpevent status يعرض الفعالية الحالية وباقي وقتها'],
        c: ['/xpevent start', '/xpevent stop', '/xpevent status']
      },
      en: {
        t: 'XP events', s: 'Double or triple server XP for the time you choose.',
        l: ['A 2x or 3x multiplier', 'From one hour up to 168 hours (7 days)', 'The event ends by itself at its time', '/xpevent status shows the running event and what is left of it'],
        c: ['/xpevent start', '/xpevent stop', '/xpevent status']
      }
    },
    {
      k: 'color', ic: I.color,
      ar: {
        t: 'ألوان الأسماء', s: 'لكل عضو لونه — رتبة لون خاصة فيه.',
        l: ['العضو يكتب كود اللون مثل #ff0055 والبوت ينشئ الرتبة ويعطيها', 'نفس اللون يتشارك نفس الرتبة — ما تتراكم رتب على السيرفر', 'حد أعلى 40 لون للسيرفر، والإدارة تقدر توقفها', '/color list يعرض لونك و/color remove يشيله'],
        c: ['/color set hex:', '/color list', '/color remove']
      },
      en: {
        t: 'Name colors', s: 'Every member picks a color, as their own role.',
        l: ['A member types a color like #ff0055 and the bot creates the role and gives it', 'The same color shares one role, so roles do not pile up', 'A 40-color cap per server, and staff can switch it off', '/color list shows your color and /color remove takes it off'],
        c: ['/color set hex:', '/color list', '/color remove']
      }
    },
    {
      k: 'ver', ic: I.ver,
      ar: {
        t: 'تحقق أعمق', s: 'أكواد برتب، قائمة سماح، ومسح شامل.',
        l: ['حتى 10 أكواد تحقق، ولكل كود رتبته', 'قائمة سماح: العضو الموثوق يتوثّق لحظة دخوله', 'مسح شامل يعطي رتبة التحقق لكل من ما عنده', 'رسالة وبانر مخصصين للوحة التحقق', 'كابتشا محلية (صورة على السيرفر) بلا خدمة خارجية'],
        c: ['/verify setup', '/verify codes', '/verify code-add', '/verify allow-add', '/verify sweep', '/verify message', '/verify status']
      },
      en: {
        t: 'Deeper verification', s: 'Codes with roles, an allow-list, and a full sweep.',
        l: ['Up to 10 verification codes, each with its own role', 'Allow-list: a trusted member is verified the moment they join', 'A full sweep gives the verified role to everyone missing it', 'A custom message and banner for the verification panel', 'A local captcha image rendered on the server, no outside service'],
        c: ['/verify setup', '/verify codes', '/verify code-add', '/verify allow-add', '/verify sweep', '/verify message', '/verify status']
      }
    },
    {
      k: 'gift', ic: I.gift,
      ar: {
        t: 'قيف أواي أعمق', s: 'شروط مشاركة، وجوائز غير الجائزة الأساسية.',
        l: ['شروط مشاركة: رتبة مطلوبة · عمر الحساب · المستوى', 'جوائز إضافية: رتبة للفائز أو خبرة', 'إرسال خاص للفائزين', 'إنهاء مبكر · إعادة سحب · إلغاء · قائمة المشاركين', 'صندوق الجيفواي: أول من يضغط الزر يفوز'],
        c: ['/giveaway start', '/giveaway end', '/giveaway reroll', '/giveaway list', '/givewaybox']
      },
      en: {
        t: 'Deeper giveaways', s: 'Entry conditions, and rewards beyond the prize.',
        l: ['Entry conditions: a required role, account age, and level', 'Extra rewards: a role for the winner or XP', 'A DM to the winners', 'End early · reroll · cancel · entry list', 'The giveaway box: the first to press the button wins'],
        c: ['/giveaway start', '/giveaway end', '/giveaway reroll', '/giveaway list', '/givewaybox']
      }
    },
    {
      k: 'app', ic: I.app,
      ar: {
        t: 'استمارات أعمق', s: 'تصويت بنصاب، تصدير CSV، ونقاط فريق المراجعة.',
        l: ['/appvote: تصويت فريق المراجعة على الطلب بنصاب', '/appexport: تصدير كل الاستمارات كملف CSV', '/appstats: كم طلب قبّل وكم رفض كل عضو في الفريق', '/appqueue: كل الطلبات المنتظرة في طابور واحد، الأقدم أول', 'القرار يُسجّل باسم صاحبه ويوصل صاحب الطلب'],
        c: ['/apply', '/appqueue', '/appdecide', '/appvote', '/appstats', '/appexport']
      },
      en: {
        t: 'Deeper applications', s: 'Quorum voting, a CSV export, and review-team points.',
        l: ['/appvote: the review team votes on an application to a quorum', '/appexport: every application exported as a CSV file', '/appstats: how many each reviewer accepted and rejected', '/appqueue: every pending application in one queue, oldest first', 'The decision is recorded under the reviewer, and reaches the applicant'],
        c: ['/apply', '/appqueue', '/appdecide', '/appvote', '/appstats', '/appexport']
      }
    }
  ];

  var CSS = ''
    + '#pbNewSec{margin:26px 0 10px;display:flex;flex-direction:column;gap:16px}'
    + '#pbNewSec .pbns-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 2px}'
    + '#pbNewSec .pbns-top h2{margin:0;font-size:19px;line-height:1.5}'
    + '#pbNewSec .pbns-new{font-size:11.5px;font-weight:900;color:#04170b;background:' + GREEN + ';border-radius:999px;padding:3px 10px}'
    + '#pbNewSec .pbns{position:relative;border:1px solid rgba(0,227,86,.22);border-radius:20px;padding:20px;background:radial-gradient(120% 140% at 100% 0%,rgba(0,227,86,.10),rgba(255,255,255,.02) 55%),rgba(255,255,255,.02);overflow:hidden}'
    + '#pbNewSec .pbns-h{display:flex;align-items:flex-start;gap:13px;margin:0 0 12px}'
    + '#pbNewSec .pbns-i{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:14px;color:' + GREEN + ';background:rgba(0,227,86,.12);border:1px solid rgba(0,227,86,.30)}'
    + '#pbNewSec .pbns-t{margin:0;font-size:17px;font-weight:800;line-height:1.5}'
    + '#pbNewSec .pbns-s{margin:2px 0 0;font-size:13.5px;opacity:.8;line-height:1.8}'
    + '#pbNewSec .pbns-b{display:grid;gap:14px;grid-template-columns:1fr}'
    + '@media(min-width:820px){#pbNewSec .pbns-b{grid-template-columns:1.35fr 1fr}}'
    + '#pbNewSec ul.pbns-l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}'
    + '#pbNewSec ul.pbns-l li{display:flex;gap:9px;align-items:flex-start;font-size:13.5px;line-height:1.85}'
    + '#pbNewSec ul.pbns-l li svg{flex:0 0 auto;margin-top:5px;color:' + GREEN + '}'
    + '#pbNewSec .pbns-c{display:flex;flex-wrap:wrap;gap:7px;align-content:flex-start}'
    + '#pbNewSec .pbns-ltr{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;color:#bdf7d2;white-space:normal;overflow-wrap:anywhere;word-break:break-word}'
    + '#pbNewSec .pbns-c code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;direction:ltr;unicode-bidi:isolate;color:#d6ffe5;background:rgba(0,227,86,.10);border:1px solid rgba(0,227,86,.26);border-radius:9px;padding:5px 9px;white-space:nowrap}';

  function css() {
    var s = document.getElementById('pbNSCss');
    if (!s || !s.parentNode) {
      s = document.createElement('style');
      s.id = 'pbNSCss';
      (document.head || document.documentElement).appendChild(s);
    }
    if (s.textContent !== CSS) s.textContent = CSS;
  }
  function en() {
    if (document.documentElement.lang === 'en') return true;
    if (document.documentElement.lang === 'ar') return false;
    return /(?:^|[?&])lang=en(?:&|$)/.test(location.search);
  }
  function dig(x) { return String(x).replace(/(\d+)/g, '<bdi dir="ltr">$1</bdi>'); }
  function mk(x) { return dig(esc(x)).replace(/~([^~]{1,120})~/g, '<bdi dir="ltr" class="pbns-ltr">$1</bdi>'); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function onFeat() {
    var p = (location.pathname || '').replace(/\/+$/, '');
    return /features$/.test(p) || /features\.html$/.test(p) || /^#\/?features/.test(location.hash || '');
  }
  function build() {
    if (!onFeat()) return;
    var m = document.getElementById('pbNewSec');
    if (!m) return;
    var E = en();
    var lang = E ? 'en' : 'ar';
    if (m.getAttribute('data-lang') === lang && m.getAttribute('data-n') === String(S.length)) return;
    var h = '<div class="pbns-top"><h2>' + (E ? 'New in PromoBot' : 'الجديد في PromoBot') + '</h2><span class="pbns-new">' + (E ? 'New' : 'جديد') + '</span></div>';
    for (var i = 0; i < S.length; i++) {
      var d = S[i][E ? 'en' : 'ar'];
      h += '<section class="pbns" id="pbns-' + S[i].k + '">'
        + '<div class="pbns-h"><div class="pbns-i">' + S[i].ic + '</div><div><h3 class="pbns-t">' + esc(d.t) + '</h3><p class="pbns-s">' + esc(d.s) + '</p></div></div>'
        + '<div class="pbns-b"><ul class="pbns-l">';
      for (var j = 0; j < d.l.length; j++) h += '<li>' + CHK + '<span>' + mk(d.l[j]) + '</span></li>';
      h += '</ul><div class="pbns-c">';
      for (var k = 0; k < d.c.length; k++) h += '<code>' + esc(d.c[k]) + '</code>';
      h += '</div></div></section>';
    }
    m.innerHTML = h;
    m.setAttribute('data-lang', lang);
    m.setAttribute('data-n', String(S.length));
    css();
  }
  css(); build();
  document.addEventListener('DOMContentLoaded', build);
  window.addEventListener('load', build);
  setInterval(function () { css(); build(); }, 900);
})();
