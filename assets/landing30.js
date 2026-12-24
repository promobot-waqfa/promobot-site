/* PromoBot — landing 30
   The logged-out landing gets product surfaces: what the bot actually posts inside a server,
   a proof band with the real numbers, and one clear closing action. Arabic first, English alongside. */
(function(){
  function lang(){ try{ return (document.documentElement.lang||"ar")==="en"?"en":"ar"; }catch(_){ return "ar"; } }
  function T(ar,en){ return lang()==="en"?en:ar; }
  function R(txt,rt,dot){ return [txt, rt||"", dot||""]; }

  var PANES=[
    { id:"tickets", tab:T("التذاكر","Tickets") },
    { id:"store",   tab:T("المتجر","Store") },
    { id:"forms",   tab:T("الاستمارات","Forms") },
    { id:"protect", tab:T("الحماية","Protection") },
    { id:"levels",  tab:T("المستويات","Levels") }
  ];

  function embed(title,desc,fields,btns){
    var f='';
    if(fields&&fields.length){
      f='<div class="pb-fields">'+fields.map(function(x){
        return '<div class="pb-f"><div class="k">'+x[0]+'</div><div class="v">'+x[1]+'</div></div>';
      }).join("")+'</div>';
    }
    var b='';
    if(btns&&btns.length){
      b='<div class="pb-btns">'+btns.map(function(x){
        return '<span class="pb-btn '+(x[1]||"")+'">'+x[0]+'</span>';
      }).join("")+'</div>';
    }
    return '<div class="pb-embed"><div class="pb-et">'+title+'</div><div class="pb-ed">'+desc+'</div>'+f+b+'</div>';
  }

  function rows(items){
    return '<div class="pb-side">'+items.map(function(it){
      return '<div class="pb-row"><span class="dot '+(it[2]||"")+'"></span><span class="tx">'+it[0]+'</span><span class="rt">'+(it[1]||"")+'</span></div>';
    }).join("")+'</div>';
  }

  function pane(id){
    if(id==="tickets"){
      return embed(
        T("🎫 الدعم","🎫 Support"),
        T("اضغط الزر تحت وافتح تذكرة. الفريق يشوفها فوراً، وتوصلك رسالة أول ما يرد أحد.",
          "Press the button below to open a ticket. The team sees it right away and you get a message the moment someone replies."),
        [[T("النوع","Type"),T("شراء · استفسار","Purchase · Question")],
         [T("الأولوية","Priority"),T("عادية","Normal")],
         [T("التقييم","Rating"),T("بعد الإغلاق","After closing")]],
        [[T("فتح تذكرة","Open a ticket"),"pri"],[T("الأسئلة الشائعة","FAQ")]]
      )+rows([
        R(T("<b>لوحة أزرار</b> داخل السيرفر، بلا أوامر","<b>A button panel</b> in the server, no commands"),"Panel"),
        R(T("<b>أولوية وتقييم</b> بعد كل إغلاق","<b>Priority and rating</b> after every close"),"1–5","gold"),
        R(T("<b>سجل كامل</b> وتصدير للتذاكر","<b>Full log</b> and export for tickets"),"CSV")
      ]);
    }
    if(id==="store"){
      return embed(
        T("💎 متجر الدايموند","💎 Diamond store"),
        T("اكسب الدايموند من /daily ومن نشاطك، واصرفه على أشياء تبان في بروفايلك.",
          "Earn diamonds from /daily and from being active, then spend them on things that show on your profile."),
        [[T("المعروض","Item"),T("لقب · إطار · شارة","Title · Frame · Badge")],
         [T("الدفع","Payment"),T("دايموند","Diamonds")],
         [T("الرصيد","Balance"),T("من الموقع","From the site")]],
        [[T("شراء","Buy"),"pri"],[T("معاينة","Preview")]]
      )+rows([
        R(T("<b>معروضات البروفايل</b> تظهر لكل من يفتحه","<b>Profile items</b> show to anyone who opens it")),
        R(T("<b>بائع معتمد</b> وصفقات موثّقة","<b>Trusted seller</b> with recorded deals"),"","gold"),
        R(T("<b>سجل عمليات</b> واضح بلا التباس","<b>Clear record</b> of every trade"))
      ]);
    }
    if(id==="forms"){
      return embed(
        T("📝 استمارة تقديم","📝 Application form"),
        T("نماذج بأسئلة من كل نوع: نص، اختيار، تقييم، ورفع ملف. تُرسل للثريد مباشرة.",
          "Forms with every question type: text, choice, rating and file upload. Answers go straight into the thread."),
        [[T("الأسئلة","Questions"),"6"],
         [T("الشروط","Conditions"),T("قبل الإرسال","Before sending")],
         [T("التصدير","Export"),"CSV"]],
        [[T("ابدأ الاستمارة","Start the form"),"pri"],[T("القوالب","Templates")]]
      )+rows([
        R(T("<b>أسئلة إلزامية واختيارية</b> بعلامة واضحة","<b>Required and optional</b> questions, clearly marked")),
        R(T("<b>شروط</b> تمنع الإرسال الناقص","<b>Conditions</b> that stop incomplete answers"),"","gold"),
        R(T("<b>ردود وتصدير</b> لكل استمارة","<b>Responses and export</b> for every form"))
      ]);
    }
    if(id==="protect"){
      return embed(
        T("🛡️ الحماية","🛡️ Protection"),
        T("الحماية تشتغل من أول لحظة يدخل البوت: فلتر كلمات، مكافحة سبام، وقفل عند محاولة غزو.",
          "Protection is on from the moment the bot joins: word filter, anti-spam, and lockdown when a raid starts."),
        [[T("فلتر الكلمات","Word filter"),T("مفعّل","On")],
         [T("مكافحة السبام","Anti-spam"),T("مفعّل","On")],
         [T("السجل","Log"),T("كل إجراء","Every action")]],
        [[T("الإعدادات","Settings"),"pri"],[T("سجل الحالات","Cases")]]
      )+rows([
        R(T("<b>قفل تلقائي</b> عند محاولة دخول جماعي","<b>Automatic lockdown</b> when a raid starts")),
        R(T("<b>تحذيرات ونقاط</b> لكل عضو","<b>Warnings and points</b> per member"),"","gold"),
        R(T("<b>سجل تدقيق</b> كامل للمشرفين","<b>Full audit log</b> for moderators"))
      ]);
    }
    return embed(
      T("🏅 المستويات","🏅 Levels"),
      T("خبرة من الرسائل والصوت، ترتيب أسبوعي وكل وقتي، ومكافآت رتب تلقائية.",
        "XP from messages and voice, weekly and all-time leaderboards, and automatic role rewards."),
      [[T("الخبرة","XP"),T("رسائل · صوت","Messages · Voice")],
       [T("الترتيب","Board"),T("أسبوعي · كلي","Weekly · All time")],
       [T("المكافآت","Rewards"),T("رتب","Roles")]],
      [[T("الترتيب","Leaderboard"),"pri"],[T("المكافآت","Rewards")]]
    )+rows([
      R(T("<b>خبرة من الرسائل</b> والصوت معاً","<b>XP from messages</b> and voice together")),
      R(T("<b>مكافآت رتب</b> عند كل مستوى","<b>Role rewards</b> at each level"),"","gold"),
      R(T("<b>ترتيب أسبوعي</b> يبدأ من جديد","<b>Weekly board</b> that resets"))
    ]);
  }

  function head(){
    return '<div class="lp-sec-head"><div class="lp-eyebrow2">'+T("داخل سيرفرك","Inside your server")+'</div>'
      +'<h2 class="lp-h2">'+T("هذا اللي يشوفه أعضاؤك فعلياً","This is what your members actually see")+'</h2>'
      +'<p class="lp-lead">'+T("الرسائل واللوحات تُرسل من البوت داخل السيرفر. اضغط على أي قسم تشوف شكله.",
        "The messages and panels are posted by the bot inside your server. Tap a section to see how it looks.")+'</p></div>';
  }

  function sectionHTML(){
    var tabs='<div class="pb-tabs" role="tablist">'+PANES.map(function(p,i){
      return '<button class="pb-tab'+(i===0?" on":"")+'" data-pb-tab="'+p.id+'" role="tab"><i></i>'+p.tab+'</button>';
    }).join("")+'</div>';
    var panes=PANES.map(function(p,i){
      return '<div class="pb-pane'+(i===0?" on":"")+'" data-pb-pane="'+p.id+'">'
        +'<div class="pb-discord"><div class="pb-ava">P</div><div class="pb-msg">'
        +'<div class="pb-who"><b>PromoBot</b><span class="pb-app">APP</span><span class="pb-time">'+T("الآن","now")+'</span></div>'
        +'<div class="pb-body">'+pane(p.id)+'</div></div></div></div>';
    }).join("");
    return head()
      +'<div class="pb-show">'+tabs
      +'<div class="pb-stage"><div class="pb-stage-in">'+panes+'</div></div>'
      +'<div class="pb-cap">'+T("معاينة توضيحية لشكل الرسائل داخل ديسكورد.","An illustrative preview of how the messages look inside Discord.")+'</div>'
      +'</div>';
  }

  function statsFromHero(){
    var out=[];
    try{
      var cells=document.querySelectorAll('.lp-hero .lp-stat');
      for(var i=0;i<cells.length;i++){
        var b=cells[i].querySelector('b'), s=cells[i].querySelector('span');
        if(b&&s) out.push([b.textContent,s.textContent]);
      }
    }catch(_){}
    return out;
  }

  function proofHTML(){
    var st=statsFromHero();
    if(!st.length) st=[[ "—","" ],[ "—","" ],[ "—","" ]];
    return '<div class="pb-proof">'+st.map(function(x){
      return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';
    }).join("")+'</div>';
  }

  function finalHTML(){
    var invite='#', auth='';
    try{ invite=(document.querySelector('.lp-cta .btn-lp.primary')||{}).href||'#'; }catch(_){}
    try{ auth=(document.getElementById('loginTop')||{}).href||''; }catch(_){}
    return '<h3>'+T("جاهز تشغّل سيرفرك من مكان واحد؟","Ready to run your server from one place?")+'</h3>'
      +'<p>'+T("أضف البوت، سجّل دخول، وكل شي قدامك من الموقع — تذاكر، استمارات، متجر، حماية وتحليلات.",
        "Add the bot, sign in, and everything is in front of you from the site: tickets, forms, store, protection and analytics.")+'</p>'
      +'<div class="row">'
        +'<a class="a1" href="'+invite+'" target="_blank" rel="noopener">'+T("أضف البوت لسيرفري","Add the bot to my server")+'</a>'
        +'<a class="a3" href="#/pricing">'+T("شوف الباقات","See the plans")+'</a>'
        +'<a class="a2" href="https://discord.gg/f79FVyQSFj" target="_blank" rel="noopener">'+T("سيرفر الدعم","Support server")+'</a>'
        +(auth?'<a class="a2" href="'+auth+'">'+T("تسجيل الدخول","Sign in")+'</a>':'')
      +'</div>';
  }

  function bind(){
    var tabs=document.querySelectorAll('[data-pb-tab]');
    for(var i=0;i<tabs.length;i++){
      tabs[i].addEventListener('click',function(){
        var id=this.getAttribute('data-pb-tab');
        var all=document.querySelectorAll('[data-pb-tab]');
        for(var k=0;k<all.length;k++) all[k].classList.toggle('on', all[k]===this);
        var ps=document.querySelectorAll('[data-pb-pane]');
        for(var j=0;j<ps.length;j++) ps[j].classList.toggle('on', ps[j].getAttribute('data-pb-pane')===id);
      });
    }
  }

  function inject(){
    try{
      var lp=document.querySelector('.lp');
      if(!lp) return;
      if(!document.getElementById('pbShow')){
        var sec=document.createElement('section');
        sec.className='lp-sec'; sec.id='pbShow';
        sec.innerHTML=sectionHTML();
        /* the product goes high on the page: right after the hero, before the how-it-works strip */
        var how=document.getElementById('lpHow');
        if(how&&how.parentNode) how.parentNode.insertBefore(sec,how);
        else { var pricing=document.getElementById('lpPricing'); if(pricing&&pricing.parentNode) pricing.parentNode.insertBefore(sec,pricing); else lp.appendChild(sec); }
        bind();
      }
      if(!document.getElementById('pbProof')){
        var pr=document.createElement('section');
        pr.className='lp-sec'; pr.id='pbProof'; pr.style.paddingTop='0';
        pr.innerHTML=proofHTML();
        var sh=document.getElementById('pbShow');
        if(sh&&sh.parentNode) sh.parentNode.insertBefore(pr, sh.nextSibling);
      }
      if(!document.getElementById('pbFinal')){
        var fin=document.createElement('div');
        fin.id='pbFinal'; fin.className='pb-final'; fin.innerHTML=finalHTML();
        lp.appendChild(fin);
      }
    }catch(_){}
  }

  function boot(){
    inject();
    setTimeout(inject,400);
    setTimeout(inject,1200);
    try{
      var view=document.getElementById('view');
      if(view && !view.__pbObs){
        var t=null;
        view.__pbObs=new MutationObserver(function(){ clearTimeout(t); t=setTimeout(inject,80); });
        view.__pbObs.observe(view,{childList:true});
      }
    }catch(_){}
    try{ var al=window.applyLang; if(typeof al==='function' && !al.__pb30){ var w=function(){ var r=al.apply(this,arguments); setTimeout(inject,60); return r; }; w.__pb30=1; window.applyLang=w; } }catch(_){}
    window.addEventListener('hashchange',function(){ setTimeout(inject,160); });
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
