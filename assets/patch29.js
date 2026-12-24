/* PromoBot — patch29: premium product page v3, grouped comparison, FAQ,
   landing premium strip + FAQ, servers premium status. Bilingual (AR first).
   Loads after patch28; overrides viewPremium / viewPremiumCompare and wraps
   viewLandingV2 / viewPricingPage / viewServers. */
(function(){
  if (window.__pbPremium29) return;
  window.__pbPremium29 = 1;

  /* ---------- helpers ---------- */
  function EN(){
    try{
      if (typeof LANG !== 'undefined' && LANG) return LANG === 'en';
    }catch(_){}
    try{ return document.documentElement.lang === 'en'; }catch(_){ return false; }
  }
  function T(ar,en){ return EN() ? en : ar; }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function num(v){ return Number(v||0).toLocaleString('en-US'); }
  function dt(ms){ if(!ms) return '—'; try{ return new Date(Number(ms)).toLocaleDateString(EN()?'en-GB':'ar-EG-u-nu-latn',{year:'numeric',month:'short',day:'numeric'}); }catch(_){ return '—'; } }
  function daysLeft(ms){ var d=Math.ceil((Number(ms)-Date.now())/86400000); return d>0?d:0; }
  function st(){ try{ return (typeof S!=='undefined'&&S)?S:{}; }catch(_){ return {}; } }
  function me(){ return st().me || null; }
  function logged(){ return !!me(); }
  function prem(){ var m=me(); return (m&&m.premium)?m.premium:{}; }
  function premActive(){ return !!(prem().active); }
  function premUntil(){ return Number(prem().expires_at)||0; }
  function balance(){ var m=me(); return m?(Number(m.diamonds)||0):0; }

  var FALLBACK=[
    {id:'1w',days:7,price:699},
    {id:'1m',days:30,price:1799},
    {id:'3m',days:90,price:4499},
    {id:'1y',days:365,price:12999}
  ];
  function plans(){
    var s=st(), list=(s.plans&&s.plans.length)?s.plans.slice():FALLBACK.slice();
    return list.sort(function(a,b){ return Number(a.days)-Number(b.days); });
  }
  function planById(id){ var l=plans(); for(var i=0;i<l.length;i++) if(l[i].id===id) return l[i]; return null; }
  function basePlan(){ var l=plans(); for(var i=0;i<l.length;i++) if(Number(l[i].days)===30) return l[i]; return l[0]||null; }
  function perDay(p){ return Number(p.price)/Math.max(1,Number(p.days)); }
  function savingVsBase(p){
    var b=basePlan(); if(!b||!p) return 0;
    var bp=perDay(b); if(!bp) return 0;
    var s=Math.round((1-perDay(p)/bp)*100);
    return s>0?s:0;
  }
  function couponPct(){ var s=st(); return Number((s.shopData&&s.shopData.coupon)||0); }
  function effPrice(p){ var c=couponPct(); return c>0?Math.max(1,Math.round(Number(p.price)*(100-c)/100)):Number(p.price); }
  function bestPlan(){
    var l=plans(), best=null, bestPD=Infinity;
    l.forEach(function(p){ var pd=perDay(p); if(pd<bestPD){ bestPD=pd; best=p; } });
    return best;
  }
  function cheapestPlan(){
    var l=plans(), c=null;
    l.forEach(function(p){ if(!c||Number(p.price)<Number(c.price)) c=p; });
    return c;
  }

  var I={
    crown:'<svg class="pv-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8 4 3 5-6 5 6 4-3-2 11H5L3 8Z"/></svg>',
    check:'<svg class="pv-ico pv-ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>',
    x:'<svg class="pv-ico pv-no" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    bolt:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
    tax:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5 5 19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
    ticket:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V6h18v3a3 3 0 0 0 0 6v3H3v-3a3 3 0 0 0 0-6Z"/></svg>',
    mic:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>',
    roles:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 11.5 19 14l3-3.5"/></svg>',
    gift:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 7v14M12 7S9 2 6.5 3.5 8 7 12 7s5.5 2 7-1S12 7 12 7Z"/></svg>',
    reply:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    clock:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    feed:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2.5"/><path d="m10 9 5 3-5 3z"/></svg>',
    shield:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-3Z"/></svg>',
    star:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.2L12 17.4 6.4 20.2l1.2-6.2L3 9.6l6.3-.8L12 3Z"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------- premium perks (from the bot's own limits) ---------- */
  var PERKS=[
    {ico:I.bolt, t:['ضعف الخبرة','Double XP'],
     d:['الخبرة تتضاعف، والكولداون بين الرسائل ٥ ثواني بدل الانتظار الطويل.','XP counts double and the cooldown between messages drops to 5 seconds.'],
     f:['عادي','Normal'], p:['×2','×2']},
    {ico:I.tax, t:['ضريبة تحويل أقل','Lower transfer tax'],
     d:['التحويل بين الأعضاء والشراء من المتجر بضريبة ٢٪ بدل ٥٪.','Transfers between members and store purchases at 2% tax instead of 5%.'],
     f:['5%','5%'], p:['2%','2%']},
    {ico:I.ticket, t:['أولوية في التذاكر','Ticket priority'],
     d:['تذكرتك توصل بأولوية عالية، وتنفتح لك ٣ تذاكر إضافية، وتقدر تصعّد للمسؤول.','Your tickets land with high priority, you get 3 extra open slots, and you can escalate to staff.'],
     f:['عادي','Standard'], p:['عالية','High']},
    {ico:I.mic, t:['قنوات صوت مؤقتة','Temporary voice channels'],
     d:['قنوات صوت تُنشأ وتنحذف تلقائياً، بدون حد على العدد.','Voice channels that create and delete themselves, with no limit.'],
     f:['1','1'], p:['بلا حد','Unlimited']},
    {ico:I.roles, t:['قوائم الرتب','Role menus'],
     d:['الأعضاء يختارون رتبهم من قوائم، بدون حد على العدد.','Members pick their own roles from menus, with no limit.'],
     f:['5','5'], p:['بلا حد','Unlimited']},
    {ico:I.gift, t:['قيف أواي متزامن','Concurrent giveaways'],
     d:['عدد أكبر من القيف أواي شغّال في نفس الوقت، بدون حد.','More giveaways running at the same time, with no limit.'],
     f:['3','3'], p:['بلا حد','Unlimited']},
    {ico:I.reply, t:['ردود تلقائية','Auto replies'],
     d:['ردود تلقائية على كلمات تختارها، بدون حد.','Automatic replies on words you choose, with no limit.'],
     f:['10','10'], p:['بلا حد','Unlimited']},
    {ico:I.clock, t:['رسائل مجدولة','Scheduled messages'],
     d:['رسائل تنرسل بالوقت اللي تحدده، بدون حد.','Messages sent at the time you set, with no limit.'],
     f:['1','1'], p:['بلا حد','Unlimited']},
    {ico:I.feed, t:['حسابات التواصل','Social feeds'],
     d:['تيك توك ويوتيوب وغيرها تننشر في سيرفرك، بدون حد.','TikTok, YouTube and other feeds posted in your server, with no limit.'],
     f:['3','3'], p:['بلا حد','Unlimited']},
    {ico:I.star, t:['أوامر بريميوم','Premium commands'],
     d:['‎/give-rep‎ والرتب المؤقتة وقوائم الرتب.','/give-rep, temporary roles and role menus.'],
     f:['مقفلة','Locked'], p:['مفتوحة','Unlocked']},
    {ico:I.shield, t:['لوحة الحماية','Protection panel'],
     d:['أوتومود وضد السبام والحماية المتقدمة من لوحة السيرفر.','Automod, anti-spam and advanced protection from the server panel.'],
     f:['مقفلة','Locked'], p:['مفتوحة','Unlocked']}
  ];

  /* ---------- grouped comparison ---------- */
  var GROUPS=[
    {g:['الاقتصاد','Economy'], rows:[
      [['ضريبة التحويل','Transfer tax'],['5%','5%'],['2%','2%']],
      [['الخبرة','XP'],['عادية','Normal'],['ضعف + كولداون ٥ ثواني','Double + 5s cooldown']],
      [['أمر /give-rep','/give-rep command'],['—','—'],['متاح','Yes']]
    ]},
    {g:['التذاكر والدعم','Tickets and support'], rows:[
      [['أولوية التذكرة','Ticket priority'],['عادي','Standard'],['عالية','High']],
      [['تذاكر مفتوحة إضافية','Extra open tickets'],['—','—'],['+3','+3']],
      [['تصعيد للمسؤول','Escalate to staff'],['—','—'],['متاح','Yes']],
      [['الدعم','Support'],['عادي','Standard'],['أولوية','Priority']]
    ]},
    {g:['القنوات والرتب','Channels and roles'], rows:[
      [['قنوات صوت مؤقتة','Temporary voice channels'],['1','1'],['بلا حد','Unlimited']],
      [['قوائم الرتب','Role menus'],['5','5'],['بلا حد','Unlimited']],
      [['رتب مؤقتة','Temporary roles'],['—','—'],['متاح','Yes']]
    ]},
    {g:['الأتمتة','Automation'], rows:[
      [['قيف أواي متزامن','Concurrent giveaways'],['3','3'],['بلا حد','Unlimited']],
      [['ردود تلقائية','Auto replies'],['10','10'],['بلا حد','Unlimited']],
      [['رسائل مجدولة','Scheduled messages'],['1','1'],['بلا حد','Unlimited']],
      [['حسابات التواصل','Social feeds'],['3','3'],['بلا حد','Unlimited']]
    ]},
    {g:['الحماية','Protection'], rows:[
      [['لوحة الحماية','Protection panel'],['مقفلة','Locked'],['مفتوحة','Unlocked']],
      [['أوتومود وضد السبام','Automod and anti-spam'],['أساسي','Basic'],['متقدم','Advanced']]
    ]}
  ];

  /* ---------- status strip ---------- */
  function statusCard(){
    var active=premActive(), until=premUntil(), left=daysLeft(until);
    var chip=active
      ? '<span class="pv-badge on">'+I.crown+T('بريميوم نشط','Premium active')+'</span>'
      : '<span class="pv-badge off">'+I.crown+T('بدون بريميوم','No premium')+'</span>';
    var sub;
    if(!logged()){
      sub='<div class="pv-status-sub">'+T('سجّل دخول بديسكورد عشان تشوف رصيدك وتفعّل البريميوم.','Sign in with Discord to see your balance and activate premium.')+'</div>';
    }else if(active){
      sub='<div class="pv-status-sub">'+T('ينتهي في','Ends')+' <b>'+dt(until)+'</b> · '+T('باقي','')+' <b>'+num(left)+'</b> '+T('يوم','days')+'</div>';
    }else{
      sub='<div class="pv-status-sub">'+T('البريميوم على حسابك، ويفتح المزايا في كل سيرفر تملكه.','Premium is tied to your account and unlocks the perks on every server you own.')+'</div>';
    }
    var bal='';
    if(logged()){
      var cheap=cheapestPlan(), need=cheap?Math.max(0,Number(cheap.price)-balance()):0;
      bal='<div class="pv-bal"><div class="k">'+T('رصيدك','Your balance')+'</div>'
        +'<div class="v"><span class="diamond"></span>'+num(balance())+'</div>'
        +(need>0?'<div class="pv-need">'+T('تحتاج '+num(need)+' دايموند لأرخص باقة','Need '+num(need)+' more diamonds for the cheapest plan')+'</div>':'')
        +'</div>';
    }
    var cta='';
    if(!logged()){
      cta='<a class="btn btn-primary" href="'+API+'/auth">'+T('تسجيل الدخول بديسكورد','Sign in with Discord')+'</a>';
    }else if(active){
      cta='<button class="btn btn-primary" data-pv-scroll="pvPlans">'+T('مدّد البريميوم','Extend premium')+'</button>'
        +'<a class="btn btn-ghost" href="#/manage">'+T('إدارة الاشتراك','Manage subscription')+'</a>';
    }else{
      cta='<button class="btn btn-primary" data-pv-scroll="pvPlans">'+T('اختر باقة','Pick a plan')+'</button>'
        +'<a class="btn btn-ghost" href="#/manage">'+T('إدارة الاشتراك','Manage subscription')+'</a>';
    }
    return '<section class="pv-status'+(active?'':' off')+'">'
      +'<div class="pv-status-row"><div class="pv-status-l">'+chip+sub+'</div>'+bal+'</div>'
      +'<div class="pv-status-cta">'+cta+'</div>'
      +'</section>';
  }

  /* ---------- free vs premium ---------- */
  function duoCards(){
    var freeItems=[
      T('تذاكر واستمارات بلا حد للأنواع','Tickets and forms with all field types'),
      T('مستويات وريب ولوحة متصدرين','Levels, Rep and leaderboards'),
      T('متجر منتجات وكوبونات','Store products and coupons'),
      T('أوامر أساسية وإمبدات','Core commands and embeds'),
      T('تحليلات السيرفر','Server analytics')
    ];
    var premItems=[
      T('ضعف الخبرة وضريبة تحويل ٢٪','Double XP and 2% transfer tax'),
      T('أولوية في التذاكر وتذاكر إضافية','Ticket priority and extra open tickets'),
      T('قنوات ورتب وقوائم بلا حد','Unlimited channels, roles and menus'),
      T('قيف أواي ورسائل وردود بلا حد','Unlimited giveaways, messages and replies'),
      T('لوحة الحماية وأوامر بريميوم','Protection panel and premium commands')
    ];
    var li=function(x){ return '<li>'+I.check+'<span>'+esc(x)+'</span></li>'; };
    var free='<div class="pv-card">'
      +'<div class="pv-card-top"><b>'+T('المجاني','Free')+'</b><span class="tag muted">'+T('للجميع','For everyone')+'</span></div>'
      +'<div class="pv-card-sub">'+T('كل اللي تحتاجه تشغّل سيرفرك.','Everything you need to run your server.')+'</div>'
      +'<div class="pv-card-price">0 <small>'+T('دايموند · للأبد','diamonds · forever')+'</small></div>'
      +'<ul class="pv-list">'+freeItems.map(li).join('')+'</ul>'
      +'<a class="btn btn-ghost" href="'+PROMO_INVITE+'" target="_blank" rel="noopener">'+T('أضف البوت','Add the bot')+'</a>'
      +'</div>';
    var best=bestPlan();
    var from=best?num(Math.round(perDay(best))):'';
    var premCard='<div class="pv-card prem">'
      +'<div class="pv-card-top"><b>'+T('البريميوم','Premium')+'</b></div>'
      +'<div class="pv-card-sub" style="margin-top:8px"><span class="tag" style="color:#231a00;background:var(--gold);border-color:transparent">'+T('كل شي في المجاني وأكثر','All of Free, plus')+'</span></div>'
      +'<div class="pv-card-sub">'+T('مزايا تفتح على حسابك وكل سيرفر تملكه.','Perks that unlock on your account and every server you own.')+'</div>'
      +'<div class="pv-card-price">'+T('من ','From ')+from+' <small>'+T('دايموند باليوم','diamonds / day')+'</small></div>'
      +'<ul class="pv-list">'+premItems.map(li).join('')+'</ul>'
      +'<button class="btn btn-primary" data-pv-scroll="pvPlans">'+T('شوف الباقات','See the plans')+'</button>'
      +'</div>';
    return '<div class="pv-duo">'+premCard+free+'</div>';
  }

  /* ---------- plans ---------- */
  function planCards(){
    var c=couponPct(), best=bestPlan(), b=balance(), loggedIn=logged();
    return plans().map(function(p){
      var price=effPrice(p), pd=Math.round(price/Number(p.days)), save=savingVsBase(p);
      var isBest=best&&p.id===best.id;
      var tag='';
      if(isBest) tag='<span class="pv-tag">'+T('أفضل قيمة','Best value')+'</span>';
      else if(Number(p.days)===7) tag='<span class="pv-tag gold">'+T('للتجربة','To try it')+'</span>';
      var short='';
      if(loggedIn&&b<price){
        short='<div class="pv-need" style="margin-top:8px">'+T('تحتاج '+num(price-b)+' دايموند','Need '+num(price-b)+' more')+'</div>';
      }
      var saveTxt = save>0
        ? '<div class="pv-save">'+T('توفير '+save+'٪ مقابل باقة 30 يوم','Save '+save+'% vs the 30-day plan')+'</div>'
        : (Number(p.days)===7?'<div class="pv-perday" style="margin-top:9px">'+T('أقصر مدة — جرّب قبل الالتزام','Shortest term — try it first')+'</div>':'' );
      return '<div class="pv-plan'+(isBest?' best':'')+'" data-plan="'+esc(p.id)+'" role="button" tabindex="0">'
        +tag
        +'<div class="pv-days">'+num(p.days)+' '+T('يوم','days')+'</div>'
        +'<div class="pv-amount"><span class="diamond"></span>'+num(price)+'</div>'
        +'<div class="pv-perday">'+num(pd)+' '+T('دايموند باليوم','diamonds / day')+'</div>'
        +(c>0?'<div class="pv-perday" style="color:var(--gold)">'+T('خصم القسيمة '+c+'٪','Coupon '+c+'% off')+' <s style="opacity:.6">'+num(p.price)+'</s></div>':'')
        +saveTxt
        +short
        +'<div class="pv-pick">'+T('اختر هذه الباقة','Choose this plan')+I.arrow+'</div>'
        +'</div>';
    }).join('');
  }

  /* ---------- perks ---------- */
  function perksGrid(){
    return PERKS.map(function(k){
      var idx=EN()?1:0;
      return '<div class="pv-perk">'
        +'<div class="top"><span class="ico">'+k.ico+'</span><b>'+esc(k.t[idx])+'</b></div>'
        +'<p>'+esc(k.d[idx])+'</p>'
        +'<div class="vals"><span class="f">'+esc(k.f[idx])+'</span>'+I.arrow+'<span class="p">'+esc(k.p[idx])+'</span></div>'
        +'</div>';
    }).join('');
  }

  /* ---------- comparison ---------- */
  function compareTable(){
    var cols='<colgroup><col><col width="132"><col width="132"></colgroup>';
    var head='<thead><tr><th></th><th class="c">'+T('مجاني','Free')+'</th><th class="c prem">'+T('بريميوم','Premium')+'</th></tr></thead>';
    var body=GROUPS.map(function(gr){
      var idx=EN()?1:0;
      var rows=gr.rows.map(function(r){
        var f=esc(r[1][idx]), p=esc(r[2][idx]);
        var fCell = (f==='—')? '<span class="pill">—</span>' : f;
        var pCell = (p==='—')? '<span class="pill">—</span>' : '<span class="pill on">'+p+'</span>';
        return '<tr class="row"><td>'+esc(r[0][idx])+'</td><td class="c">'+fCell+'</td><td class="c prem">'+pCell+'</td></tr>';
      }).join('');
      return '<tr class="grp"><td colspan="3">'+esc(gr.g[idx])+'</td></tr>'+rows;
    }).join('');
    return '<div class="pv-tbl-wrap"><table class="pv-tbl">'+cols+head+'<tbody>'+body+'</tbody></table></div>'
      +'<div class="pv-note" style="margin-top:8px">'+T('الأرقام من إعدادات البوت نفسها.','These numbers come from the bot\'s own limits.')+'</div>';
  }

  /* ---------- diamonds ---------- */
  function diamondsPath(){
    var step=function(n,t,d,href,cta){
      return '<div class="pv-step"><div class="n">'+n+'</div><b>'+esc(t)+'</b><p>'+esc(d)+'</p>'
        +(href?'<a href="'+href+'">'+esc(cta)+' '+''+'</a>':'')+'</div>';
    };
    return '<div class="pv-steps">'
      +step('1',T('الهدية اليومية','Daily reward'),T('استلمها من صفحتك كل ٢٤ ساعة.','Claim it from your dashboard every 24 hours.'),'#/','→ '+T('الرئيسية','Home'))
      +step('2',T('الألعاب','Games'),T('‎/guess‎ و‎/rps‎ و‎/mine‎ تربح منها دايموند.','/guess, /rps and /mine pay out diamonds.'),'#/cmds','→ '+T('الأوامر','Commands'))
      +step('3',T('متجر البوت','Bot store'),T('منتجات داخل السيرفر، وكوبونات، وأكواد مكافأة.','In-server products, coupons and reward codes.'),'#/store','→ '+T('المتجر','Store'))
      +step('4',T('التحويلات','Transfers'),T('أي عضو يقدر يحوّل لك من رصيده.','Any member can send you diamonds from their balance.'),'#/transfers','→ '+T('التحويلات','Transfers'))
      +'</div>'
      +'<div style="margin-top:10px"><a class="btn btn-ghost sm" style="width:auto" href="#/redeem">'+T('عندك كود مكافأة؟ استرده','Have a reward code? Redeem it')+'</a></div>';
  }

  /* ---------- faq ---------- */
  function faqBlock(){
    var items=[
      [T('كيف أدفع للبريميوم؟','How do I pay for premium?'),
       T('بالدايموند من رصيدك داخل الموقع. ما فيه دفع بالبطاقة، وما فيه تجديد تلقائي.','With diamonds from your balance on the site. There is no card payment and no automatic renewal.')],
      [T('على أيش ينطبق البريميوم؟','What does premium apply to?'),
       T('على حسابك. المزايا تفتح في كل سيرفر تملكه، ولو نقلت سيرفر يظل معك لأن الربط بالحساب.','It is tied to your account. The perks unlock on every server you own, and they follow you if you move servers.')],
      [T('لو عندي بريميوم نشط واشتريت مرة ثانية؟','I already have premium. What happens if I buy again?'),
       T('الأيام الجديدة تنضاف على تاريخ الانتهاء الحالي، ما تروح عليك.','The new days are added to your current end date, so nothing is lost.')],
      [T('هل يتجدد تلقائياً؟','Does it renew automatically?'),
       T('لا. البريميوم ينتهي في تاريخه ويوقف، وتقدر ترجع تفعّله وقت ما تبغى.','No. Premium ends on its date and stops. You can turn it back on whenever you want.')],
      [T('كيف أجيب دايموند؟','How do I get diamonds?'),
       T('الهدية اليومية، الألعاب مثل ‎/guess‎، متجر البوت، تحويلات الأعضاء، وأكواد المكافأة. الخطوات فوق.','The daily reward, games like /guess, the bot store, member transfers and reward codes. The steps are above.')],
      [T('أقدر أهدي بريميوم لشخص ثاني؟','Can I gift premium to someone else?'),
       T('نعم. اكتب آيدي حسابه في بطاقة الإهداء تحت، والسعر ينخصم من رصيدك.','Yes. Put their account ID in the gift card below; the price comes out of your balance.')],
      [T('أقدر أسترد؟','Can I get a refund?'),
       T('تقدر تلغي من إدارة الاشتراك ويترجع لك نسبة من الدايموند حسب الأيام المتبقية. التفاصيل في سياسة الاسترداد.','You can cancel from Manage subscription and get diamonds back in proportion to the days left. Details are in the refund policy.')],
      [T('ليش بعض المزايا لسا مقفلة؟','Why is a perk still locked?'),
       T('المزايا تفتح لحظة ما يتأكد التفعيل من البوت. لو التأخير طال، حدّث الصفحة أو انتظر دقيقة.','Perks unlock as soon as the bot confirms activation. If it takes long, refresh the page or wait a minute.')]
    ];
    return '<div class="pv-faq">'+items.map(function(q){
      return '<details><summary>'+esc(q[0])+'</summary><div class="a">'+esc(q[1])+'</div></details>';
    }).join('')+'</div>';
  }

  /* ---------- gift ---------- */
  function giftCard(){
    return '<section class="card pad" style="margin-top:6px">'
      +'<div style="font-weight:800;margin-bottom:6px">'+T('أهدِ بريميوم','Gift premium')+'</div>'
      +'<div style="font-size:12px;color:var(--muted);margin-bottom:10px">'+T('السعر ينخصم من رصيدك، والبريميوم يروح للحساب اللي تحدده.','The price comes out of your balance; premium goes to the account you pick.')+'</div>'
      +'<div class="gift-row"><input id="giftId" type="text" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="'+T('آيدي الحساب','Account ID')+'"><button class="btn btn-primary" id="giftSearch">'+T('بحث','Search')+'</button></div>'
      +'<div id="giftBox" style="margin-top:12px"></div>'
      +'</section>';
  }

  /* ---------- premium page ---------- */
  function viewPremium(){
    var head='<div class="pv-hero"><div class="head" style="margin:0"><div><h2>'+T('بريميوم PromoBot','PromoBot Premium')+'</h2>'
      +'<p>'+T('مزايا إضافية على حسابك وكل سيرفر تملكه. الدفع بالدايموند فقط.','Extra perks on your account and every server you own. Paid with diamonds only.')+'</p></div></div>'
      +'<div class="pv-chips">'
        +'<span class="pv-chip">'+I.check+T('بدون بطاقة','No card')+'</span>'
        +'<span class="pv-chip">'+I.check+T('بدون تجديد تلقائي','No auto-renew')+'</span>'
        +'<span class="pv-chip">'+I.check+T('يفتح فوراً','Unlocks instantly')+'</span>'
      +'</div></div>';

    var plansHead='<div class="pv-sec-title"><span class="bar"></span>'+T('اختر المدة','Pick a duration')
      +'<span class="hint">'+T('كل الباقات تفتح نفس المزايا — الفرق في المدة والسعر','Every plan unlocks the same perks — only the length and price change')+'</span></div>';

    return head
      +statusCard()
      +duoCards()
      +'<div id="pvPlans">'+plansHead+'<div class="pv-plans">'+planCards()+'</div></div>'
      +'<div class="pv-note" style="margin-top:10px">'
        +T('الأسعار بالدايموند. لو عندك بريميوم نشط، الأيام الجديدة تنضاف على تاريخ الانتهاء الحالي.','Prices are in diamonds. If premium is active, new days are added to your current end date.')
      +'</div>'
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('شنو يفتح البريميوم','What premium unlocks')
        +'<span class="hint">'+T('كل باقة تفتحها كلها','Every plan unlocks all of it')+'</span></div>'
      +'<div class="pv-perks">'+perksGrid()+'</div>'
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('المقارنة الكاملة','Full comparison')
        +'<a class="hint" href="#/compare" style="text-decoration:none">'+T('صفحة المقارنة','Comparison page')+' →</a></div>'
      +compareTable()
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('كيف تجيب الدايموند','How to get diamonds')
        +'<span class="hint">'+T('الطريقة الوحيدة للشراء','The only way to buy')+'</span></div>'
      +diamondsPath()
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('أسئلة متكررة','Questions')+'</div>'
      +faqBlock()
      +'<div class="pv-sec-title"><span class="bar"></span>'+T('أهدِ بريميوم','Gift premium')+'</div>'
      +giftCard()
      +'<div class="pv-note" style="margin-top:14px">'
        +T('البريميوم ينتهي تلقائياً ولا يتجدد وحده. الدفع بالدايموند فقط — ما فيه دفع بالبطاقة.','Premium ends on its own and never renews. Diamonds only — there is no card payment.')
        +' · <a href="#/manage">'+T('إدارة الاشتراك','Manage subscription')+'</a>'
        +' · <a href="/refund">'+T('سياسة الاسترداد','Refund policy')+'</a>'
      +'</div>';
  }

  function viewPremiumCompare(){
    var head='<div class="head"><div><h2>'+T('مقارنة: مجاني وبريميوم','Free vs Premium')+'</h2>'
      +'<p>'+T('كل فرق بين الحساب المجاني والبريميوم، من إعدادات البوت الفعلية.','Every difference between a free account and premium, from the bot\'s own limits.')+'</p></div></div>';
    return head
      +compareTable()
      +'<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:14px">'
        +'<a class="btn btn-primary" href="#/premium" style="width:auto;padding:11px 22px;text-decoration:none">'+T('شوف الباقات','See the plans')+'</a>'
        +'<a class="btn btn-ghost" href="#/manage" style="width:auto;padding:11px 22px;text-decoration:none">'+T('إدارة اشتراكي','Manage my subscription')+'</a>'
      +'</div>';
  }

  /* ---------- landing: diamond prices + faq ---------- */
  function priceStrip(){
    var l=plans();
    var cells=l.map(function(p){
      return '<div class="lp-dia-cell"><b>'+num(p.price)+'</b><span>'+num(p.days)+' '+T('يوم','days')+'</span></div>';
    }).join('');
    return '<div class="lp-dia-strip">'+cells+'</div>'
      +'<div class="lp-dia-note">'+T('الأسعار بالدايموند — تجيبها من الهدية اليومية والألعاب والمتجر والتحويلات.','Prices are in diamonds — earn them from the daily reward, games, the store and transfers.')+'</div>';
  }
  function landFaq(){
    var items=[
      [T('البوت مجاني؟','Is the bot free?'),
       T('نعم. التذاكر والاستمارات والمستويات والمتجر والتحليلات مجانية. البريميوم مزايا إضافية بالدايموند.','Yes. Tickets, forms, levels, the store and analytics are free. Premium is optional and paid in diamonds.')],
      [T('كيف أدفع؟','How do I pay?'),
       T('بالدايموند من رصيدك داخل الموقع. ما فيه دفع بالبطاقة، وما فيه تجديد تلقائي.','With diamonds from your balance on the site. No card payment and no automatic renewal.')],
      [T('أحتاج خبرة تقنية؟','Do I need technical skills?'),
       T('لا. تضيف البوت، تسجّل دخول من ديسكورد، وتعدّل كل شي من الموقع.','No. Add the bot, sign in with Discord, and change everything from the site.')],
      [T('يشتغل مع ديسكورد العربي؟','Does it work in Arabic?'),
       T('نعم، البوت عربي أولاً — الأوامر والرسائل والقوائم كلها عربية، والموقع فيه عربي وإنجليزي.','Yes, it is Arabic first — commands, messages and menus, and the site runs in Arabic and English.')],
      [T('أقدر أنقل إعدادات سيرفري؟','Can I move my server settings?'),
       T('عندك نسخ احتياطي واستعادة من لوحة السيرفر.','There is backup and restore from the server panel.')]
    ];
    return '<section class="lp-sec"><div class="lp-sec-head">'
      +'<div class="lp-eyebrow2">'+T('أسئلة متكررة','FAQ')+'</div>'
      +'<h2 class="lp-h2">'+T('كل اللي تسأل عنه قبل ما تضيفه','What people ask before adding it')+'</h2></div>'
      +'<div class="lp-faq pv-faq">'+items.map(function(q){
        return '<details><summary>'+esc(q[0])+'</summary><div class="a">'+esc(q[1])+'</div></details>';
      }).join('')+'</div></section>';
  }
  function fixNotes(html){
    return String(html||'')
      .replace(/>لكل سيرفر</g,'>'+T('على حسابك','on your account')+'<')
      .replace(/>Per server</g,'>On your account<');
  }

  function wrapLanding(){
    var orig=window.viewLandingV2;
    if(typeof orig==='function' && !orig.__pb29){
      var f=function(){
        var html=orig.apply(this,arguments);
        try{
          html=fixNotes(html);
          if(html.indexOf('pr-foot')>-1 && html.indexOf('lp-dia-strip')<0){
            html=html.replace('<div class="pr-foot">', priceStrip()+'<div class="pr-foot">');
          }
          if(html.indexOf('lp-sticky')>-1 && html.indexOf('lp-faq')<0){
            html=html.replace('<div class="lp-sticky"', landFaq()+'<div class="lp-sticky"');
          }
          /* a visitor with no session must never see "see commands": that page needs a session.
             Rewritten inside the render so the wrong label can never paint, not even for a frame. */
          if(!isIn()){
            html=html.replace(/<a class="btn-lp ghost" href="#\/cmds">[^<]*<\/a>/,
              '<a class="btn-lp ghost" href="#/pricing">'+T('الأسعار','Pricing')+'</a>');
          }
        }catch(_){}
        return html;
      };
      f.__pb29=1; window.viewLandingV2=f;
    }
    var origP=window.viewPricingPage;
    if(typeof origP==='function' && !origP.__pb29){
      var g=function(){
        var html=origP.apply(this,arguments);
        try{
          html=fixNotes(html);
          if(html.indexOf('pr-foot')>-1 && html.indexOf('lp-dia-strip')<0){
            html=html.replace('<div class="pr-foot">', priceStrip()+'<div class="pr-foot">');
          }
          if(html.indexOf('lp-faq')<0) html=html+landFaq();
        }catch(_){}
        return html;
      };
      g.__pb29=1; window.viewPricingPage=g;
    }
  }

  /* ---------- servers: premium status strip ---------- */
  function serversBanner(){
    if(!premActive()) return '';
    var until=premUntil(), left=daysLeft(until);
    return '<div class="pv-status" style="margin-bottom:12px">'
      +'<div class="pv-status-row"><div class="pv-status-l">'
        +'<span class="pv-badge on">'+I.crown+T('بريميوم نشط','Premium active')+'</span>'
        +'<div class="pv-status-sub">'+T('ينتهي في','Ends')+' <b>'+dt(until)+'</b> · '+T('باقي','')+' <b>'+num(left)+'</b> '+T('يوم','days')
          +' — '+T('المزايا مفتوحة في كل سيرفر تملكه.','The perks are open on every server you own.')+'</div>'
      +'</div></div></div>';
  }
  function wrapServers(){
    var orig=window.viewServers;
    if(typeof orig==='function' && !orig.__pb29){
      var f=function(){
        var html=orig.apply(this,arguments);
        try{
          var banner=serversBanner();
          if(banner && html.indexOf('pv-badge')<0 && html.indexOf('<div class="list">')>-1){
            html=html.replace('<div class="list">', banner+'<div class="list">');
          }
        }catch(_){}
        return html;
      };
      f.__pb29=1; window.viewServers=f;
    }
  }

  /* ---------- English pass: leftovers that are hardcoded in the app ---------- */
  var ENMAP=[
    ['الأنواع: text (نص قصير) · long (نص طويل) · select (اختيار واحد) · multi (اختيار متعدد) · bool (نعم/لا) · number (رقم) · scale (تقييم 1-5) · file (رفع ملف في الثريد). حط - قبل السؤال لجعله اختيارياً.',
     'Types: text (short) · long (long text) · select (one choice) · multi (many choices) · bool (yes/no) · number · scale (rating 1-5) · file (upload in the thread). Put - before a question to make it optional.'],
    ['الأسعار على دخل طبيعي: /daily يعطي 1–20 دايموند يوميًا (متوسط ~10).','Prices are set against normal income: /daily pays 1–20 diamonds a day (about 10 on average).'],
    ['دايموند يشتري أشياء تبان في بروفايلك — أي أحد يفتحه يشوفها.','Spend diamonds on things that show on your profile — anyone who opens it sees them.'],
    ['تصير بائعًا معتمدًا بأي طريق من الاثنين — ما تحتاج الاثنين مع بعض.','Become a trusted seller by either route — you do not need both.'],
    ['من ١٠. أول ما يوصل Rep إلى ١٠ تنعتمد تلقائيًا بدون مراجعة، وبدون صور.','. As soon as Rep reaches 10 you are approved automatically — no review, no screenshots.'],
    ['Upload 3 to 5 images (deal screenshots, reputation, proof). ثلاث صور كافية بدون Rep، ونراجعها ونعتمدك يدويًا.','Upload 3 to 5 images (deal screenshots, reputation, proof). Three images are enough without Rep; we review them and approve you manually.'],
    ['اختر ٣ صور على الأقل، أو اجمع ١٠ Rep.','Pick at least 3 images, or earn 10 Rep.'],
    ['الطريق الأول: ١٠ Rep — اعتماد تلقائي','Route one: 10 Rep — automatic approval'],
    ['الطريق الثاني: ثلاث دلائل — بمراجعة','Route two: three proofs — manual review'],
    ['وايت ليبل (شعارك على الموقع)','White label (your logo on the site)'],
    ['سعة إضافية (سيرفرات/أعضاء أكثر)','Extra capacity (more servers and members)'],
    ['قريبًا — نبنيها بعد المتجر.','Coming soon — built after the store.'],
    ['لون رتبة مخصص','Custom role colour'],
    ['مكافآت السيرفر','Server rewards'],
    ['كيف أجمع Rep؟','How do I earn Rep?'],
    ['متجر البروفايل','Profile store'],
    ['١٧ ديسمبر ٢٠٢٦','17 December 2026'],
    ['١٦ ديسمبر ٢٠٢٦','16 December 2026'],
    ['قريبًا.','Coming soon.'],
    ['عندك','You have'],
    ['رصيدك','Your balance'],
    ['دايموند','diamonds']

    ['الكوبون منتهي — الشراء يكمل بالسعر الأصلي.','The coupon expired — the purchase continues at the full price.'],
    ['الكوبون مستخدم من قبل — الشراء يكمل بالسعر الأصلي.','The coupon was already used — the purchase continues at the full price.'],
    ['الكوبون غير موجود — الشراء يكمل بالسعر الأصلي.','The coupon was not found — the purchase continues at the full price.'],
    ['الكود غير موجود — الشراء يكمل بالسعر الأصلي.','The code was not found — the purchase continues at the full price.'],
    ['ما وصل تأكيد التفعيل — تقدر تجرّب مرة ثانية بعد شوي.','Activation was not confirmed — you can try again in a moment.'],
    ['البوت تأخر في الرد — جرّب بعد شوي.','The bot took too long to answer — try again in a moment.'],
    ['رصيدك ما يكفي لهذي الباقة.','Your balance is not enough for this plan.'],
    ['الباقة غير معروفة للبوت.','The bot does not know this plan.'],
    ['ما تقدر تهدي نفسك — استخدم الشراء العادي','You cannot gift yourself — use the normal purchase.'],
    ['ما تم الإهداء وانرجع المبلغ — جرّب مرة ثانية','The gift failed and the diamonds were refunded — try again.'],
    ['كود الخصم خلصت استخداماته','That discount code has no uses left.'],
    ['البوت لسا ما فعّل الإهداء — جرّب بعد دقايق','The bot has not enabled gifting yet — try again in a few minutes.'],
    ['البوت لسا ما فعّل الكوبونات — جرّب بعد دقايق','The bot has not enabled coupons yet — try again in a few minutes.'],
    ['رصيدك ما يكفي لهذي الباقة','Your balance is not enough for this plan.'],
    ['المنتج مو متوفر.','That item is not available.'],
    ['كود الخصم غير موجود','That discount code does not exist.'],
    ['كود الخصم منتهي','That discount code has expired.'],
    ['استخدمت هذا الكود من قبل','You already used this code.'],
    ['الكود ما يخص هذا السيرفر','That code does not belong to this server.'],
    ['الباقة غير صحيحة','That plan is not valid.'],
    ['الحساب غير صحيح','That account is not valid.'],
    ['ما صار الشراء: ','The purchase failed: '],
    ['ما انحفظ الكوبون، جرّب مرة ثانية','The coupon was not saved — try again.'],
    ['الكود قصير — ٣ أحرف على الأقل (A-Z 0-9 _ -)','The code is too short — at least 3 characters (A-Z 0-9 _ -)'],
    ['قيمة الخصم غير صحيحة (أعلى نسبة ٩٠٪)','That discount value is not valid (maximum 90%).'],
    ['الكود موجود من قبل','That code already exists.'],
    ['الكوبون غير موجود','That coupon does not exist.'],
    ['الكود غير موجود.','That code does not exist.'],
    ['الكود منتهي.','That code has expired.'],
    ['الكود مستخدم من قبل.','That code was already used.'],
    ['ما قدرنا نتحقق من الكود.','We could not verify that code.'],
    ['ما قدرنا نتحقق من الكود — الشراء يكمل بالسعر الأصلي.','We could not verify the code — the purchase continues at the full price.'],
    ['الخصم يتأكد عند الشراء.','The discount is confirmed at checkout.'],
    ['ما وصل رد التحقق — الكود بيترسل مع الطلب.','No verification reply yet — the code is sent with the order.'],
    ['هذي الميزة لأصحاب البريميوم فقط — شوف باقات البريميوم','This perk is for premium accounts — see the premium plans'],
    ['هذي الميزة لأصحاب البريميوم فقط','This perk is for premium accounts'],
    ['وصلت حد الباقة المجانية','You reached the free plan limit'],
    ['البوت ما رد بالوقت المتوقع، جرّب مرة ثانية','The bot did not answer in time — try again'],
    ['ما عندك صلاحية إدارة في هذا السيرفر','You do not have manage permission on this server'],
    ['تعذّر إكمال الشراء — تحقق من الاتصال.','The purchase could not be completed — check your connection.'],
    ['قبل الخصم','Before discount'],
    ['بعد الخصم','After discount'],
    ['(مجاني بالكوبون)','(free with the coupon)'],
    ['تم الحفظ تلقائياً','Saved automatically'],
    ['تم النسخ','Copied'],
    ['جارٍ الحفظ','Saving'],
    ['اكتب اسم الأمر أولاً','Type the command name first'],
    ['فشل الحذف','Delete failed'],
    ['اسم غير صالح','That name is not valid'],
    ['فشل التعديل','The change failed'],
    ['الكلمة مضافة من قبل','That word is already added'],
    ['اكتب السؤال','Type the question'],
    ['اكتب الكلمة والرد','Type the word and the reply'],
    ['ما فيه تذاكر للتصدير','There are no tickets to export'],
    ['اكتب نص تجربة','Write some test text'],
    ['تم الحذف','Deleted']

    ['تم تعبئة أسئلة القالب — احفظ لتطبيقه','Template questions filled — save to apply'],
    ['احذف رسالة قديمة أول عشان تضيف رسالة جديدة','Delete an old message first to add a new one'],
    ['احذف رد قديم أول عشان تضيف رد جديد','Delete an old reply first to add a new one'],
    ['تعذّر تنفيذ القرار — تحقق من الاتصال.','The action failed — check your connection.'],
    ['تم اختيار الإيموجي — احفظ لتطبيقه','Emoji picked — save to apply'],
    ['اختر القناة واكتب عنوان أو وصف','Pick a channel and write a title or description'],
    ['انلغى العرض — القطعة باقية عندك','The offer was cancelled — the item stays yours'],
    ['ارفع ٣ دلائل على الأقل، أو اجمع ١٠ Rep','Upload at least 3 proofs, or earn 10 Rep'],
    ['الحد الأقصى ٢٠٠ كلمة للسيرفر','The limit is 200 words per server'],
    ['أكملت ٧ أيام — لك صندوق غامض مجاني!','Seven days done — you get a free mystery box!'],
    ['زر الحفظ غير موجود في الصفحة','The save button is not on the page'],
    ['تعذّر إضافة النوع: ','Could not add the type: '],
    ['ما قدرنا نلغي العرض (','We could not cancel the offer ('],
    ['الكود لازم ٣ أحرف على الأقل','The code needs at least 3 characters'],
    ['تم تعديل الاسم إلى /','Renamed to /'],
    ['الحد ٤٠ حرفًا للكلمة','The limit is 40 characters'],
    ['انضاف السؤال — احفظ','Question added — save it'],
    ['انحفظت المدة: ','Duration saved: '],
    ['ما قدرت أجيب الأرشيف','Could not load the archive'],
    ['ما تحقق الهدف بعد.','Goal not reached yet.'],
    ['تم التقييم — ','Rated — '],
    ['آيدي غير صالح','That ID is not valid'],
    ['أعلى خصم نسبة ٩٠٪','Maximum discount is 90%'],
    ['تم — صار عندك ','Done — you now have '],
    ['هدية مفاجأة: +','Surprise gift: +'],
    ['انرسل الإيمبد','Embed sent'],
    ['انحذف الكوبون','Coupon deleted'],
    ['انصنع الكوبون ','Coupon created '],
    ['جارٍ حذف /','Deleting /'],
    ['تم حذف /','Deleted /'],
    ['أُضيف /','Added /']
  ].sort(function(a,b){ return b[0].length-a[0].length; });

  function fixText(node){
    var v=node.nodeValue;
    if(!v || !/[\u0600-\u06FF]/.test(v)) return;
    var out=v;
    for(var i=0;i<ENMAP.length;i++){
      if(out.indexOf(ENMAP[i][0])>-1) out=out.split(ENMAP[i][0]).join(ENMAP[i][1]);
    }
    if(out!==v) node.nodeValue=out;
  }
  function fixTree(root){
    if(!EN() || !root) return;
    try{
      if(root.nodeType===3){ fixText(root); return; }
      var tw=document.createTreeWalker(root, 4, null);
      var n, list=[];
      while((n=tw.nextNode())) list.push(n);
      list.forEach(fixText);
    }catch(_){}
  }
  function installEnFix(){
    try{
      fixTree(document.body);
      var mo=new MutationObserver(function(muts){
        if(!EN()) return;
        for(var i=0;i<muts.length;i++){
          var m=muts[i];
          if(m.type==='childList'){
            for(var j=0;j<m.addedNodes.length;j++) fixTree(m.addedNodes[j]);
          }else if(m.type==='characterData' && m.target){ fixText(m.target); }
        }
      });
      mo.observe(document.body,{childList:true,subtree:true,characterData:true});
    }catch(_){}
  }
  try{ installEnFix(); }catch(_){}
  setTimeout(function(){ try{ fixTree(document.body); }catch(_){} }, 600);
  setTimeout(function(){ try{ fixTree(document.body); }catch(_){} }, 1800);


  /* ---------- language pill: always show the language you switch TO ---------- */
  function fixLangPill(){
    try{
      var n=document.getElementById('langName'), f=document.getElementById('langFlag');
      if(!n||!f) return;
      var en=EN();
      n.textContent = en ? 'العربية' : 'English';
      f.textContent = en ? '🇸🇦' : '🇬🇧';
      /* On phones the language pill was squeezed to an unreadable stub (flag glyph missing on some
         systems, text clipped). The drawer already carries a language button, so on a phone the pill
         is hidden and that button is the control. Inline + !important beats the app's own rules. */
      try{
        var wrap=document.getElementById('langWrap');
        if(wrap){
          if(window.innerWidth<=560) wrap.style.setProperty('display','none','important');
          else wrap.style.removeProperty('display');
        }
      }catch(_){}
      /* the flag glyph does not render on every system, so on phones the pill shows a short code instead */
      var code=document.getElementById('pbLangCode');
      if(!code){
        var pill=document.querySelector('.lang-pill');
        if(pill){ code=document.createElement('span'); code.id='pbLangCode'; code.className='pb-lang-code'; pill.appendChild(code); }
      }
      if(code) code.textContent = en ? 'EN' : 'ع';
    }catch(_){}
  }

  /* ---------- landing: product shot + why strip ---------- */
  function heroShot(){
    return '<section class="lp-shot">'
      +'<figure class="lp-shot-frame">'
        +'<img src="/assets/bot-panel.png?v=4" alt="'+esc(T('لوحة التذاكر داخل ديسكورد','The ticket panel inside Discord'))+'" loading="lazy">'
        +'<figcaption>'+esc(T('هذا شكل لوحة التذاكر في سيرفرك — نفس الشي تشوفه من الموقع.','This is the ticket panel in your server, the same thing you manage from the site.'))+'</figcaption>'
      +'</figure>'
      +'<div class="lp-shot-side">'
        +'<div class="lp-shot-k">'+esc(T('من أول دقيقة','From the first minute'))+'</div>'
        +'<ul class="lp-shot-list">'
          +'<li>'+I.check+esc(T('تضيف البوت وتختار سيرفرك','Add the bot and pick your server'))+'</li>'
          +'<li>'+I.check+esc(T('تسجل دخول وتلقى سيرفراتك جاهزة','Sign in and your servers are already there'))+'</li>'
          +'<li>'+I.check+esc(T('تفتح التذاكر والاستمارات والمتجر بضغطة','Turn on tickets, forms and the store with one click'))+'</li>'
        +'</ul>'
        +'<a class="btn-lp primary" style="width:auto" href="'+PROMO_INVITE+'" target="_blank" rel="noopener">'+esc(T('أضف البوت لسيرفري','Add it to my server'))+'</a>'
      +'</div>'
      +'</section>';
  }
  function whyStrip(){
    var cards=[
      [I.star, T('عربي أولاً','Arabic first'), T('الأوامر والقوائم والرسائل عربية، والموقع عربي وإنجليزي.','Commands, menus and messages are Arabic, and the site runs in Arabic and English.')],
      [I.roles, T('كل شي من الموقع','Everything from the site'), T('تذاكر، استمارات، إمبدات، رتب، متجر — بدون حفظ أوامر.','Tickets, forms, embeds, roles, the store — no command syntax to memorise.')],
      [I.bolt, T('بدون بطاقة','No card'), T('البريميوم بالدايموند اللي تجمعه من البوت نفسه، وبدون تجديد تلقائي.','Premium is paid with diamonds you earn in the bot, and it never auto-renews.')],
      [I.shield, T('بياناتك عندك','Your data stays yours'), T('نسخ احتياطي واستعادة من لوحة السيرفر، وحذف بياناتك لو طلبت.','Backup and restore from the server panel, and deletion if you ask for it.')]
    ];
    return '<section class="lp-why"><div class="lp-sec-head" style="margin-bottom:22px">'
      +'<div class="lp-eyebrow2">'+esc(T('ليش PromoBot','Why PromoBot'))+'</div>'
      +'<h2 class="lp-h2">'+esc(T('بوت واحد بدل خمسة','One bot instead of five'))+'</h2></div>'
      +'<div class="lp-why-grid">'+cards.map(function(c){
        return '<div class="lp-why-card"><span class="ico">'+c[0]+'</span><b>'+esc(c[1])+'</b><p>'+esc(c[2])+'</p></div>';
      }).join('')+'</div></section>';
  }

  function installLanding(){
    var orig=window.viewLandingV2;
    if(typeof orig==='function' && !orig.__pb29b){
      var f=function(){
        var html=orig.apply(this,arguments);
        try{
          html=fixNotes(html);
          if(html.indexOf('pr-foot')>-1 && html.indexOf('lp-dia-strip')<0){
            html=html.replace('<div class="pr-foot">', priceStrip()+'<div class="pr-foot">');
          }
          if(html.indexOf('lp-faq')<0) html=html.replace('<div class="lp-sticky"', landFaq()+'<div class="lp-sticky"');
          if(html.indexOf('lp-shot')<0 && html.indexOf('<section class="lp-how"')>-1){
            html=html.replace('<section class="lp-how"', heroShot()+whyStrip()+'<section class="lp-how"');
          }
        }catch(_){}
        return html;
      };
      f.__pb29b=1; window.viewLandingV2=f;
    }
  }


  /* ---------- manage subscription page ---------- */
  var PM={state:null, quote:null, loading:false};
  function pmActive(){ var st=PM.state; if(st&&st.premium) return !!st.premium.active; return premActive(); }
  function pmUntil(){ var st=PM.state; if(st&&st.premium&&st.premium.expires_at) return Number(st.premium.expires_at); return premUntil(); }
  function pmLast(){ return (PM.state&&PM.state.last_purchase)||null; }
  function ownedServers(){
    var g=st().guilds||[]; var n=0;
    g.forEach(function(x){ if(x && x.owner && x.has_bot) n++; });
    return n;
  }
  function loadManage(){
    if(PM.loading) return Promise.resolve();
    PM.loading=true;
    var jobs=[
      api("/api/premium/state").then(function(r){ if(r&&r.ok&&r.data) PM.state=r.data; }).catch(function(){}),
      api("/api/premium/refund-quote").then(function(r){ if(r&&r.ok&&r.data) PM.quote=r.data; }).catch(function(){})
    ];
    return Promise.all(jobs).then(function(){
      PM.loading=false;
      try{ if((location.hash||"").indexOf("/manage")>-1){ var v=document.getElementById("view"); if(v) v.innerHTML=viewManage(); } }catch(_){}
    });
  }
  function pmStatusCard(){
    var active=pmActive(), until=pmUntil(), left=daysLeft(until), last=pmLast();
    var chip=active
      ? '<span class="pv-badge on">'+I.crown+T('اشتراك نشط','Active')+'</span>'
      : '<span class="pv-badge off">'+I.crown+T('بدون اشتراك','No subscription')+'</span>';
    var planLine='';
    if(last&&last.plan&&PLAN_DAYS[last.plan]){
      var d=PLAN_DAYS[last.plan];
      var start=Number(last.created_at)||0;
      planLine='<div class="pv-note" style="margin-top:8px">'
        +T('الباقة: '+d+' يوم','Plan: '+d+' days')
        +(start?' · '+T('بدأت '+dt(start),'started '+dt(start)):'')
        +'</div>';
    }
    var sub = active
      ? '<div class="pv-status-sub">'+T('ينتهي في','Ends')+' <b>'+dt(until)+'</b> · '+T('باقي','')+' <b>'+num(left)+'</b> '+T('يوم','days')+'</div>'+planLine
      : '<div class="pv-status-sub">'+T('ما عندك اشتراك نشط. تقدر تشترك بالدايموند من الباقات تحت.','No active subscription. You can start one with diamonds from the plans below.')+'</div>';
    var servers='';
    if(active){
      var n=ownedServers();
      servers='<div class="pv-note" style="margin-top:10px">'+(n>0
        ? T('المزايا مفتوحة في '+num(n)+' سيرفر تملكها.','The perks are open on '+num(n)+' servers you own.')
        : T('المزايا تفتح في كل سيرفر تملكه.','The perks unlock on every server you own.'))+'</div>';
    }
    return '<section class="pv-status'+(active?'':' off')+'">'
      +'<div class="pv-status-row"><div class="pv-status-l">'+chip+sub+servers+'</div>'
      +'<div class="pv-bal"><div class="k">'+T('رصيدك','Your balance')+'</div><div class="v"><span class="diamond"></span>'+num(balance())+'</div></div>'
      +'</div></section>';
  }
  var PLAN_DAYS={'1w':7,'1m':30,'3m':90,'1y':365};
  function pmExtend(){
    return '<div class="pv-sec-title"><span class="bar"></span>'+T('تمدید الاشتراك','Extend your subscription')
      +'<span class="hint">'+T('الأيام تنضاف على تاريخ الانتهاء الحالي','Days are added to your current end date')+'</span></div>'
      +'<div class="pv-plans">'+planCards()+'</div>';
  }
  function pmHistory(){
    var last=pmLast();
    if(!last) return '';
    var d=PLAN_DAYS[last.plan]||null;
    return '<div class="pv-note" style="margin-top:2px">'
      + T('آخر عملية: ','Last purchase: ')
      + (d?num(d)+' '+T('يوم','days'):esc(String(last.plan||'—')))
      + ' · ' + num(last.price) + ' ' + T('دايموند','diamonds')
      + (last.created_at?(' · '+dt(last.created_at)):'')
      + '</div>';
  }
  function pmCancel(){
    var q=PM.quote, active=pmActive();
    if(!active) return '';
    if(q&&q.eligible&&Number(q.amount)>0){
      return '<div class="pv-sec-title"><span class="bar"></span>'+T('إلغاء واسترداد','Cancel and refund')+'</div>'
        +'<section class="card pad"><div class="kv"><span>'+T('الأيام المتبقية','Days left')+'</span><b>'+num(q.days_left)+'</b></div>'
        +'<div class="kv"><span>'+T('الاسترداد المتاح','Refund available')+'</span><b class="ok">'+num(q.amount)+'<span class="diamond"></span></b></div>'
        +'<div style="margin-top:14px"><button class="btn btn-ghost" id="cancelSubBtn" style="border-color:rgba(255,93,93,.4);color:#ff9b9b;width:auto">'+T('إلغاء الاشتراك واسترداد المتبقي','Cancel and refund the rest')+'</button></div>'
        +'<div class="pv-note" style="margin-top:8px">'+T('الإلغاء يوقف البريميوم فوراً ويرجع لك الدايموند المتبقي.','Cancelling stops premium immediately and returns the remaining diamonds.')+'</div></section>';
    }
    return '<div class="pv-sec-title"><span class="bar"></span>'+T('إلغاء واسترداد','Cancel and refund')+'</div>'
      +'<section class="card pad"><div class="pv-note">'
      +T('اشتراكك نشط، لكن الاسترداد غير متاح له: ما فيه عملية شراء مسجلة يترجع منها. تقدر تخليه ينتهي في تاريخه.','Your subscription is active, but it has no refundable purchase on record. You can let it run to its end date.')
      +'</div></section>';
  }
  function viewManage(){
    var head='<div class="pv-hero"><div class="head" style="margin:0"><div><h2>'+T('إدارة الاشتراك','Manage subscription')+'</h2>'
      +'<p>'+T('حالتك، تمديد، استرداد، وآخر عملية — كله من هنا.','Your status, extending, refunds and your last purchase, all here.')+'</p></div></div>'
      +'<div class="pv-chips"><span class="pv-chip">'+I.check+T('بدون تجديد تلقائي','No auto-renew')+'</span><span class="pv-chip">'+I.check+T('بالدايموند','Diamonds')+'</span></div></div>';
    var cta = pmActive()
      ? '<div class="pv-status-cta"><a class="btn btn-ghost" href="#/premium" style="width:auto;padding:11px 20px;text-decoration:none">'+T('تفاصيل البريميوم','Premium details')+'</a></div>'
      : '<div class="pv-status-cta"><a class="btn btn-primary" href="#/premium" style="width:auto;padding:11px 20px;text-decoration:none">'+T('شوف الباقات','See the plans')+'</a></div>';
    return head
      +pmStatusCard()+cta
      +pmExtend()
      +(pmLast()?('<div class="pv-sec-title"><span class="bar"></span>'+T('آخر عملية','Last purchase')+'</div>'+pmHistory()):'')
      +pmCancel()
      +'<div class="pv-note" style="margin-top:14px"><a href="/refund">'+T('سياسة الاسترداد','Refund policy')+'</a></div>';
  }

  /* ---------- solid numbers ----------
     The hero stat numbers counted up from zero on every visit (a requestAnimationFrame loop in the app).
     He wants them solid: they render once and stay. The reveal classes are kept so nothing else changes. */
  (function solidNumbers(){
    var orig=window.bindLandingFx;
    function revealOnly(){
      try{ document.querySelectorAll('.lp-how-step,.lp-ch').forEach(function(el){ el.classList.add('in'); }); }catch(_){}
    }
    if(typeof orig==='function' && !orig.__pb29solid){
      var f=function(){ revealOnly(); };
      f.__pb29solid=1;
      window.bindLandingFx=f;
    }
    /* the compact header hides the sign-in label; give the button a name for screen readers */
    try{
      var lt=document.getElementById('loginTop');
      if(lt && !lt.getAttribute('aria-label')) lt.setAttribute('aria-label', T('تسجيل الدخول بديسكورد','Sign in with Discord'));
    }catch(_){}
  })();

  /* ---------- logged-out experience ----------
     A visitor without a session used to get the dashboard's navigation, where most links
     fell back to this same page. Public visitors now get their own nav, their own header
     links, and one obvious action: add the bot, or sign in. */
  function isIn(){ try{ return !!localStorage.getItem('promobot_token'); }catch(_){ return false; } }
  function publicPaint(){
    var out=!isIn();
    try{ document.body.classList.toggle('pb-out', out); }catch(_){}
    var drawer=document.getElementById('drawer');
    if(!drawer) return;
    var nav=document.getElementById('pbPubNav');
    if(!out){ if(nav) nav.parentNode.removeChild(nav); return; }
    /* header links: no link that lands back on this page */
    try{
      var inv=(document.querySelector('.lp-cta .btn-lp.primary')||{}).href||'#';
      var hc=document.getElementById('hCmds'), hd=document.getElementById('hDocs');
      if(hc){ hc.textContent=T('المميزات','Features'); hc.setAttribute('href','#lpHow'); hc.setAttribute('data-pv-scroll','lpHow'); hc.removeAttribute('data-nav'); }
      if(hd){ hd.textContent=T('الأسعار','Pricing'); hd.setAttribute('href','#/pricing'); hd.removeAttribute('data-pv-scroll'); }
      /* the hero's third button used to open the command list, which needs a session */
      var alt=document.querySelector('.lp-cta a[href="#/cmds"]');
      if(alt){ alt.setAttribute('href','#/pricing'); alt.textContent=T('الأسعار','Pricing'); }
    }catch(_){}
    if(nav) return;
    var auth='';
    try{ auth=(document.getElementById('loginTop')||{}).href||''; }catch(_){}
    var box=document.createElement('div');
    box.id='pbPubNav';
    box.className='pb-pub';
    box.innerHTML=
      '<a class="pb-pub-link" href="#/">'+T('الرئيسية','Home')+'</a>'
      +'<a class="pb-pub-link" href="#lpHow" data-pv-scroll="lpHow">'+T('المميزات','Features')+'</a>'
      +'<a class="pb-pub-link" href="#/pricing">'+T('الأسعار','Pricing')+'</a>'
      +'<a class="pb-pub-link" href="#lpPricing" data-pv-scroll="lpPricing">'+T('الباقات','Plans')+'</a>'
      +'<a class="pb-pub-link" href="https://discord.gg/f79FVyQSFj" target="_blank" rel="noopener">'+T('الدعم','Support')+'</a>'
      +'<div class="pb-pub-cta">'
        +'<a class="pb-pub-add" href="'+((document.querySelector('.lp-cta .btn-lp.primary')||{}).href||'#')+'" target="_blank" rel="noopener">'+T('أضف البوت','Add to Discord')+'</a>'
        +(auth?'<a class="pb-pub-signin" href="'+auth+'">'+T('تسجيل الدخول بديسكورد','Sign in with Discord')+'</a>':'')
      +'</div>';
    var firstSec=drawer.querySelector('.nav-sec');
    if(firstSec) drawer.insertBefore(box, firstSec); else drawer.appendChild(box);
  }

  /* ---------- build label ----------
     The footer/drawer used to print a build date that was hardcoded inside an old app bundle
     ("2026-12-20.96"). Nothing on the site or the API ever updates it, so it printed a stale date.
     We hide it instead of showing a wrong one. If a real version should be visible, paint it from
     a value the deploy actually changes. */
  (function hideBuildLabel(){
    try{
      var st=document.createElement('style');
      st.id='pb29-build';
      st.textContent='#buildFoot,#buildTag{display:none!important}';
      document.head.appendChild(st);
    }catch(_){}
    function clear(){ ['buildFoot','buildTag'].forEach(function(id){ var el=document.getElementById(id); if(el) el.textContent=''; }); }
    try{ clear(); setTimeout(clear,700); setTimeout(clear,3000); }catch(_){}
  })();

  /* ---------- install ---------- */
  function revealFix(){
    try{
      document.querySelectorAll('.lp-how-step,.lp-ch').forEach(function(el){ el.classList.add('in'); });
    }catch(_){}
  }
  try{
    window.viewPremium=viewPremium;
    window.viewPremiumCompare=viewPremiumCompare;
    wrapLanding();
    wrapServers();
    publicPaint();
    installLanding();
    window.viewManage=viewManage;
    fixLangPill();
  }catch(_){}

  document.addEventListener('click', function(e){
    var t=e.target;
    if(!t||!t.closest) return;
    var b=t.closest('[data-pv-scroll]');
    if(b){
      var el=document.getElementById(b.getAttribute('data-pv-scroll'));
      if(el && el.scrollIntoView){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); }
    }
  });
  document.addEventListener('keydown', function(e){
    if(e.key!=='Enter' && e.key!==' ') return;
    var t=e.target;
    if(t && t.classList && t.classList.contains('pv-plan')){
      e.preventDefault();
      var id=t.getAttribute('data-plan');
      try{ if(typeof openConfirm==='function' && id) openConfirm(id); }catch(_){}
    }
  });
  setTimeout(function(){ revealFix(); fixLangPill(); try{ publicPaint(); }catch(_){} }, 700);
  window.addEventListener('hashchange', function(){ setTimeout(fixLangPill, 120); setTimeout(function(){ try{ publicPaint(); }catch(_){} }, 140); if((location.hash||'').indexOf('/manage')>-1) setTimeout(loadManage, 60); });
  setTimeout(function(){ if((location.hash||'').indexOf('/manage')>-1) loadManage(); }, 200);
  try{ var _al=window.applyLang; if(typeof _al==='function' && !_al.__pb29){ var _w=function(){ var r=_al.apply(this,arguments); try{ fixLangPill(); publicPaint(); }catch(_){} return r; }; _w.__pb29=1; window.applyLang=_w; } }catch(_){}
  setTimeout(function(){ try{ wrapLanding(); wrapServers(); publicPaint(); }catch(_){} }, 0);
})();
