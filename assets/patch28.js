/* PromoBot — نظام البريميوم (نسخة كاملة): باقات، مزايا، مقارنة مع المجاني، وطريق الدايموند
   + ظهور حالة البريميوم على كروت السيرفرات وصفحة السيرفر.
   يقرأ الباقات من /api/premium/plans (نفس أسعار البوت) وحالة الحساب من S.me. */
(function(){
  if (window.__pbPremium28) return;
  window.__pbPremium28 = 1;

  function EN(){ try { return document.documentElement.lang === 'en'; } catch(e){ return false; } }
  function T(ar,en){ return EN() ? en : ar; }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function num(v){ return Number(v||0).toLocaleString('en-US'); }
  function dt(ms){ if(!ms) return '—'; try { return new Date(Number(ms)).toLocaleDateString(EN()?'en-GB':'ar',{year:'numeric',month:'short',day:'numeric'}); } catch(e){ return '—'; } }
  function left(ms){ var d = Math.ceil((Number(ms) - Date.now())/86400000); return d > 0 ? d : 0; }
  /* S في الموقع تعريف lexical مش على window، فنقرأه بالاسم */
  function st(){ try { return (typeof S !== 'undefined' && S) ? S : {}; } catch(e){ return {}; } }
  function me(){ var s=st(); return s.me || null; }
  function premActive(){ var m=me(); return !!(m && m.premium && m.premium.active); }
  function premUntil(){ var m=me(); return (m && m.premium) ? (Number(m.premium.expires_at)||0) : 0; }
  function bal(){ var m=me(); return m ? (Number(m.diamonds)||0) : 0; }

  var FALLBACK = [
    { id:'1w', days:7,   price:699   },
    { id:'1m', days:30,  price:1799  },
    { id:'3m', days:90,  price:4499  },
    { id:'1y', days:365, price:12999 }
  ];
  function plans(){
    var s = st();
    var list = (s.plans && s.plans.length) ? s.plans.slice() : FALLBACK.slice();
    return list.sort(function(a,b){ return a.days - b.days; });
  }
  function basePerDay(){ var p = plans()[0]; return p ? (p.price / p.days) : 0; }
  function savingOf(p){ var b = basePerDay(); if(!b || !p.days) return 0; return Math.max(0, Math.round((1 - (p.price / p.days) / b) * 100)); }
  function couponPct(){ var s = st(); return Number((s.shopData && s.shopData.coupon) || 0); }
  function effPrice(p){ var c = couponPct(); return c > 0 ? Math.max(1, Math.round(Number(p.price) * (100 - c) / 100)) : Number(p.price); }
  function bestId(){
    var best = null, bestSave = -1;
    plans().forEach(function(p){ var s = savingOf(p); if (s > bestSave) { bestSave = s; best = p.id; } });
    return best;
  }

  var CROWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px"><path d="m3 8 4 3 5-6 5 6 4-3-2 11H5L3 8Z"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px"><path d="m5 13 4 4L19 7"/></svg>';

  /* المزايا كما هي في البوت: utils/premium.js و utils/xp.js و utils/tax.js */
  var PERKS = [
    { t:['ضعف الخبرة','Double XP'],            d:['الخبرة تتضاعف، والكولداون بين الرسائل ٥ ثواني بدل الانتظار الطويل.','XP counts double and the cooldown between messages drops to 5 seconds.'], f:['عادي','Normal'], p:['×2','×2'] },
    { t:['ضريبة تحويل أقل','Lower transfer tax'], d:['التحويل بين الأعضاء والشراء من المتجر بضريبة ٢٪ بدل ٥٪.','Transfers and store purchases at 2% tax instead of 5%.'], f:['٥٪','5%'], p:['٢٪','2%'] },
    { t:['أولوية في التذاكر','Ticket priority'], d:['تذكرتك تتعلّم بأولوية عالية، وتنفتح لك ٣ تذاكر إضافية، وتقدر تصعّد للمسؤول.','Your tickets get high priority, 3 extra open slots, and escalation to staff.'], f:['عادي','Standard'], p:['عالية','High'] },
    { t:['قنوات صوت مؤقتة','Temporary voice channels'], d:['قنوات صوت تُنشأ وتنحذف تلقائياً — بدون حد على العدد.','Auto-created voice channels with no limit.'], f:['١','1'], p:['بلا حد','Unlimited'] },
    { t:['قوائم الرتب','Role menus'], d:['قوائم يختار منها الأعضاء رتبهم — بدون حد على العدد.','Members pick their own roles from menus, no limit.'], f:['٥','5'], p:['بلا حد','Unlimited'] },
    { t:['قيف أواي','Giveaways'], d:['عدد أكبر من القيف أواي في نفس الوقت — بدون حد.','More giveaways running at once, no limit.'], f:['٣','3'], p:['بلا حد','Unlimited'] },
    { t:['ردود تلقائية','Auto replies'], d:['ردود تلقائية على كلمات محددة — بدون حد.','Automatic replies on custom words, no limit.'], f:['١٠','10'], p:['بلا حد','Unlimited'] },
    { t:['رسائل مجدولة','Scheduled messages'], d:['رسائل تُرسل بوقت تختاره — بدون حد.','Messages sent at a time you set, no limit.'], f:['١','1'], p:['بلا حد','Unlimited'] },
    { t:['حسابات التواصل','Social feeds'], d:['حسابات تيك توك ويوتيوب وغيرها تُنشر في السيرفر — بدون حد.','TikTok, YouTube and other feeds posted in your server, no limit.'], f:['٣','3'], p:['بلا حد','Unlimited'] },
    { t:['أوامر بريميوم','Premium commands'], d:['‎/give-rep‎ والرتب المؤقتة وقوائم الرتب.','/give-rep, temporary roles and role menus.'], f:['مقفلة','Locked'], p:['متاحة','Unlocked'] }
  ];

  var CMP = [
    [['ضريبة التحويل','Transfer tax'], ['٥٪','5%'], ['٢٪','2%']],
    [['الخبرة','XP'], ['عادية','Normal'], ['ضعف + كولداون ٥ ثواني','Double + 5s cooldown']],
    [['أولوية التذاكر','Ticket priority'], ['—','—'], ['عالية','High']],
    [['تذاكر مفتوحة إضافية','Extra open tickets'], ['—','—'], ['+٣','+3']],
    [['تصعيد التذكرة','Ticket escalation'], ['—','—'], ['متاح','Yes']],
    [['قنوات صوت مؤقتة','Temp voice channels'], ['١','1'], ['بلا حد','Unlimited']],
    [['قوائم الرتب','Role menus'], ['٥','5'], ['بلا حد','Unlimited']],
    [['قيف أواي متزامن','Concurrent giveaways'], ['٣','3'], ['بلا حد','Unlimited']],
    [['ردود تلقائية','Auto replies'], ['١٠','10'], ['بلا حد','Unlimited']],
    [['رسائل مجدولة','Scheduled messages'], ['١','1'], ['بلا حد','Unlimited']],
    [['حسابات التواصل','Social feeds'], ['٣','3'], ['بلا حد','Unlimited']],
    [['‎/give-rep‎ والرتب المؤقتة','/give-rep and temp roles'], ['—','—'], ['متاح','Yes']]
  ];

  function statusCard(){
    var active = premActive(), until = premUntil();
    var m = me();
    var cheapest = plans()[0];
    var need = cheapest ? Math.max(0, Number(cheapest.price) - bal()) : 0;
    var right = m
      ? '<div style="margin-inline-start:auto;text-align:end">'
          + '<div style="color:var(--muted);font-size:11.5px">' + T('رصيدك','Your balance') + '</div>'
          + '<div style="font-weight:800;font-size:22px;margin-top:4px"><span class="diamond"></span>' + num(bal()) + '</div>'
          + (need > 0 && !active ? '<div style="color:var(--muted);font-size:11px;margin-top:4px">' + T('تحتاج ' + num(need) + ' للباقة الأسبوعية','Need ' + num(need) + ' more for the weekly plan') + '</div>' : '')
        + '</div>'
      : '';
    var chip = active
      ? '<span class="tag" style="color:#00190a;background:var(--neon);border-color:transparent">' + CROWN + ' ' + T('بريميوم نشط','Premium active') + '</span>'
      : '<span class="tag muted">' + T('بدون بريميوم','No premium') + '</span>';
    var sub = active
      ? '<div style="color:var(--muted);font-size:12px;margin-top:8px">' + T('ينتهي في','Ends') + ' <b style="color:var(--text)">' + dt(until) + '</b> · ' + T('باقي ' + num(left(until)) + ' يوم','' + num(left(until)) + ' days left') + '</div>'
      : '<div style="color:var(--muted);font-size:12px;margin-top:8px">' + T('البريميوم على حسابك، ويفتح كل سيرفر تملكه.','Premium is on your account and unlocks every server you own.') + '</div>';
    return '<section class="card pad fade" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">'
        + '<div><div style="display:flex;align-items:center;gap:8px">' + chip + '</div>' + sub + '</div>'
        + right
      + '</div>'
      + (active ? '<div style="margin-top:12px;height:6px;border-radius:999px;background:rgba(0,255,94,.12);overflow:hidden"><div style="height:100%;width:' + Math.min(100, Math.max(6, Math.round(left(until) / 365 * 100))) + '%;background:var(--neon)"></div></div>' : '')
      + '</section>';
  }

  function planCards(){
    var c = couponPct(), best = bestId();
    return plans().map(function(p){
      var price = effPrice(p), per = Math.round(price / p.days), save = savingOf(p);
      return '<div class="card plan' + (p.id === best ? ' best' : '') + '" data-plan="' + esc(p.id) + '">'
        + (p.id === best ? '<span class="best-tag">' + T('الأكثر توفيراً','Best value') + '</span>' : '')
        + '<div class="days">' + num(p.days) + ' ' + T('يوم','days') + '</div>'
        + '<div class="price"><span class="diamond"></span>' + num(price) + '</div>'
        + (c > 0 ? '<div class="per" style="color:var(--gold)">' + T('خصم القسيمة ' + c + '٪','Coupon ' + c + '% off') + ' <s style="opacity:.55">' + num(p.price) + '</s></div>' : '')
        + '<div class="per">' + num(per) + ' ' + T('دايموند باليوم','diamonds / day') + '</div>'
        + (save > 0 ? '<div class="save">' + T('توفير ' + save + '٪','Save ' + save + '%') + '</div>' : '')
        + '</div>';
    }).join('');
  }

  function perksGrid(){
    return PERKS.map(function(k){
      return '<div class="card" style="padding:13px">'
        + '<div style="font-weight:800;font-size:13px;display:flex;align-items:center;gap:7px;color:var(--neon)">' + CHECK + '<span style="color:var(--text)">' + esc(k.t[EN()?1:0]) + '</span></div>'
        + '<div style="color:var(--muted);font-size:11.5px;line-height:1.85;margin-top:6px">' + esc(k.d[EN()?1:0]) + '</div>'
        + '<div style="margin-top:9px;display:flex;align-items:center;gap:7px;font-size:11px">'
          + '<span class="tag muted">' + esc(k.f[EN()?1:0]) + '</span>'
          + '<span style="color:var(--muted)">←</span>'
          + '<span class="tag bot">' + esc(k.p[EN()?1:0]) + '</span>'
        + '</div>'
        + '</div>';
    }).join('');
  }

  function compareTable(){
    var rows = CMP.map(function(r){
      return '<tr><td>' + esc(r[0][EN()?1:0]) + '</td><td class="no">' + esc(r[1][EN()?1:0]) + '</td><td class="yes">' + esc(r[2][EN()?1:0]) + '</td></tr>';
    }).join('');
    return '<section class="card pad fade" style="margin-bottom:12px">'
      + '<table class="cmp"><thead><tr><th></th><th>' + T('مجاني','Free') + '</th><th>' + T('بريميوم','Premium') + '</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<div style="color:var(--muted);font-size:11px;margin-top:10px">' + T('الأرقام من إعدادات البوت نفسها.','Numbers come from the bot\'s own settings.') + '</div>'
      + '</section>';
  }

  function diamondsPath(){
    var step = function(n, title, sub, href, cta){
      return '<div class="card" style="padding:13px">'
        + '<div style="display:flex;align-items:center;gap:8px"><span class="tag admin" style="min-width:22px;text-align:center">' + n + '</span><b style="font-size:13px">' + esc(title) + '</b></div>'
        + '<div style="color:var(--muted);font-size:11.5px;line-height:1.85;margin-top:6px">' + esc(sub) + '</div>'
        + (href ? '<a class="btn btn-ghost sm" style="width:auto;margin-top:9px;text-decoration:none" href="' + href + '">' + esc(cta) + '</a>' : '')
        + '</div>';
    };
    return '<section style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">'
        + '<div><b style="font-size:14px">' + T('كيف تجيب الدايموند؟','How to get diamonds') + '</b>'
        + '<div style="color:var(--muted);font-size:11.5px;margin-top:3px">' + T('الدايموند هو الطريقة الوحيدة لشراء البريميوم.','Diamonds are the only way to buy premium.') + '</div></div>'
      + '</div>'
      + '<div class="plans">'
        + step('١', T('الهدية اليومية','Daily reward'), T('استلم من صفحتك كل ٢٤ ساعة.','Claim from your dashboard every 24 hours.'), '#/home', T('استلم الآن','Claim'))
        + step('٢', T('الألعاب','Games'), T('‎/guess‎ و‎/rps‎ و‎/mine‎ تربح منها دايموند.','/guess, /rps and /mine pay out diamonds.'), '', '')
        + step('٣', T('متجر البوت','Bot store'), T('المنتجات والترقيات داخل السيرفر، وكودات المكافأة.','Store items in your server, plus reward codes.'), '#/shop', T('المتجر','Store'))
        + step('٤', T('التحويلات','Transfers'), T('عضو يحوّل لك دايموند من رصيده.','Members can send you diamonds.'), '#/transfers', T('التحويلات','Transfers'))
      + '</div>'
      + '<div style="margin-top:9px"><a class="btn btn-ghost sm" style="width:auto;text-decoration:none" href="#/redeem">' + T('عندك كود مكافأة؟ استرده هنا','Have a reward code? Redeem it') + '</a></div>'
      + '</section>';
  }

  function giftCard(){
    return '<section class="card pad" style="margin-top:14px">'
      + '<div style="font-weight:800;margin-bottom:6px">' + T('أهدِ بريميوم','Gift premium') + '</div>'
      + '<div style="font-size:12px;color:var(--muted);margin-bottom:10px">' + T('الخصم من رصيدك أنت، والبريميوم يروح للحساب المحدد.','It comes out of your balance; premium goes to the account you pick.') + '</div>'
      + '<div class="gift-row"><input id="giftId" type="text" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="' + T('آي دي الحساب','Account ID') + '"><button class="btn btn-primary" id="giftSearch">' + T('بحث','Search') + '</button></div>'
      + '<div id="giftBox" style="margin-top:12px"></div>'
      + '</section>';
  }

  function viewPremium(){
    var head = '<div class="head"><div><h2>' + T('بريميوم PromoBot','PromoBot Premium') + '</h2>'
      + '<p>' + T('باقات بالدايموند تفتح مزايا إضافية على حسابك وكل سيرفر تملكه.','Diamond plans that unlock extra perks on your account and every server you own.') + '</p></div></div>';
    return head
      + statusCard()
      + '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 10px">'
        + '<b style="font-size:14px">' + T('اختر المدة','Pick a duration') + '</b>'
        + '<a href="#/compare" style="color:var(--muted);font-size:11.5px;text-decoration:none">' + T('قارن مع المجاني','Compare with free') + ' ←</a>'
      + '</div>'
      + '<div class="plans">' + planCards() + '</div>'
      + '<div style="color:var(--muted);font-size:11.5px;line-height:1.85;margin:10px 0 18px">' + T('الأسعار بالدايموند. إذا عندك بريميوم نشط، الأيام الجديدة تنضاف على تاريخ الانتهاء الحالي.','Prices are in diamonds. If premium is active, new days are added to the current end date.') + '</div>'
      + '<div style="font-weight:800;font-size:14px;margin-bottom:10px">' + T('شنو يفتح البريميوم','What premium unlocks') + '</div>'
      + '<div class="plans" style="margin-bottom:18px">' + perksGrid() + '</div>'
      + '<div style="font-weight:800;font-size:14px;margin-bottom:10px">' + T('مقارنة سريعة','Side by side') + '</div>'
      + compareTable()
      + diamondsPath()
      + giftCard()
      + '<div style="color:var(--muted);font-size:11.5px;line-height:1.9;margin-top:6px">'
        + T('البريميوم ينتهي تلقائياً ولا يتجدد وحده. الدفع بالدايموند فقط — ما فيه دفع بالبطاقة.', 'Premium ends on its own and never renews automatically. Diamonds only, no card payments.')
        + ' · <a href="#/manage" style="color:var(--muted)">' + T('إدارة الاشتراك','Manage subscription') + '</a>'
      + '</div>';
  }

  function viewPremiumCompare(){
    var head = '<div class="head"><div><h2>' + T('مقارنة: مجاني وبريميوم','Free vs Premium') + '</h2>'
      + '<p>' + T('الفرق بين الحساب المجاني والبريميوم، من إعدادات البوت الفعلية.','The difference between a free account and premium, from the bot\'s own settings.') + '</p></div></div>';
    return head
      + compareTable()
      + '<div style="display:flex;gap:9px;flex-wrap:wrap">'
        + '<a class="btn btn-primary" href="#/premium" style="width:auto;padding:11px 22px;text-decoration:none">' + T('شوف الباقات','See the plans') + '</a>'
        + '<a class="btn btn-ghost" href="#/manage" style="width:auto;padding:11px 22px;text-decoration:none">' + T('إدارة اشتراكي','Manage my subscription') + '</a>'
      + '</div>';
  }

  /* ------- حالة البريميوم على السيرفرات ------- */
  function premTag(){
    return '<span class="tag bot" style="color:var(--neon)">' + CROWN + ' ' + T('بريميوم','Premium') + '</span>';
  }
  function coversGuild(isOwner){
    /* البوت يعتبر السيرفر بريميوم إذا مالكه مشترك — نفس utils/premium.js */
    return !!isOwner && premActive();
  }

  function patchViews(){
    var origServers = window.viewServers;
    if (typeof origServers === 'function' && !origServers.__pb28) {
      var vs = function(){
        var html = origServers.apply(this, arguments);
        try {
          if (!coversGuild(true)) return html;
          var list = (st().guilds || []);
          list.forEach(function(g){
            if (!g || !g.owner) return;
            var name = esc(g.name || '');
            if (!name) return;
            var needle = '<div class="gname">' + name + '</div>';
            var repl = '<div class="gname">' + name + ' ' + premTag() + '</div>';
            if (html.indexOf(needle) > -1) html = html.replace(needle, repl);
          });
        } catch(e){}
        return html;
      };
      vs.__pb28 = 1;
      window.viewServers = vs;
    }

    var origServer = window.viewServer;
    if (typeof origServer === 'function' && !origServer.__pb28) {
      var v1 = function(d){
        var html = origServer.apply(this, arguments);
        try {
          var m = me(); if (!m || !d) return html;
          var ownerId = (d.info && d.info.owner_id) ? String(d.info.owner_id) : '';
          var isOwner = ownerId ? (ownerId === String(m.id)) : false;
          var line;
          if (coversGuild(isOwner)) {
            line = '<div class="tag bot" style="margin-top:9px;display:inline-flex;align-items:center;gap:6px">' + CROWN + ' ' + T('بريميوم نشط حتى ' + dt(premUntil()), 'Premium active until ' + dt(premUntil())) + '</div>';
          } else if (isOwner) {
            line = '<a href="#/premium" class="tag prot" style="margin-top:9px;display:inline-flex;text-decoration:none">' + T('فعّل البريميوم لهذا السيرفر','Unlock premium for this server') + '</a>';
          } else if (ownerId) {
            line = '<div class="tag muted" style="margin-top:9px;display:inline-flex">' + T('البريميوم يتبع حساب مالك السيرفر','Premium follows the server owner\'s account') + '</div>';
          } else {
            line = '';
          }
          if (!line) return html;
          var anchor = '<div class="gsub" style="margin-top:7px">';
          if (html.indexOf(anchor) > -1) html = html.replace(anchor, anchor + line);
        } catch(e){}
        return html;
      };
      v1.__pb28 = 1;
      window.viewServer = v1;
    }
  }

  window.viewPremium = viewPremium;
  window.viewPremiumCompare = viewPremiumCompare;
  patchViews();
  /* الـ bundles تحمّل قبل هذا الملف، وأي إعادة تعريف بعدها تحتاج نفس الشي */
  setTimeout(patchViews, 0);
})();
