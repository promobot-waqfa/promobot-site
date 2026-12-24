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


  /* ---------- the signature: a Discord ticket that assembles itself ----------
     A still screenshot of a panel is inert. This is the same panel, built out of HTML,
     opening a ticket, getting a staff reply and closing with a rating, in order, once,
     when it comes into view. No images, no timers driving layout, and it sits still
     under prefers-reduced-motion. */
  function asmStyle(){
    if(document.getElementById('pb-asm-css')) return;
    var st=document.createElement('style'); st.id='pb-asm-css';
    st.textContent=[
      '.pb-asm{border:1px solid rgba(255,255,255,.09);border-radius:16px;overflow:hidden;background:#0d0d15;box-shadow:0 22px 60px rgba(0,0,0,.55)}',
      '.pb-asm-bar{display:flex;align-items:center;gap:6px;padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02)}',
      '.pb-asm-bar i{width:8px;height:8px;border-radius:50%;background:#2b2b36;display:block}',
      '.pb-asm-bar b{margin-inline-start:8px;font-size:12px;font-weight:700;color:#c9c9d2}',
      '.pb-asm-body{padding:14px 12px 16px;display:flex;flex-direction:column;gap:11px}',
      '.pb-asm-msg{display:flex;gap:9px;align-items:flex-start}',
      '.pb-asm .av{width:28px;height:28px;border-radius:9px;flex:0 0 auto;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;color:#04150b;background:linear-gradient(160deg,#00E356,#0bbf52)}',
      '.pb-asm .av.s{background:#2b2b38;color:#cfcfda}',
      '.pb-asm .nm{font-size:12px;font-weight:800;color:#ececf2;display:flex;align-items:center;gap:6px;line-height:1.4}',
      '.pb-asm .tag{font-size:8.5px;font-weight:800;letter-spacing:.4px;padding:2px 5px;border-radius:5px;background:#16301f;color:#7ef0a5}',
      '.pb-asm .tag.st{background:#26263a;color:#b9b9ff}',
      '.pb-asm .em{margin-top:6px;border-inline-start:3px solid #00E356;border-radius:10px;background:rgba(255,255,255,.035);padding:10px 11px}',
      '.pb-asm .em-t{font-size:13px;font-weight:800;color:#fff}',
      '.pb-asm .em-d{font-size:11.5px;color:#a7a7b3;line-height:1.75;margin-top:3px}',
      '.pb-asm .em-b{display:flex;gap:6px;margin-top:9px;flex-wrap:wrap}',
      '.pb-asm .em-b span{font-size:11px;font-weight:700;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.09);background:#12121b;color:#dcdce4}',
      '.pb-asm .em-b .hl{border-color:rgba(0,227,86,.55);color:#8bf0b0}',
      '.pb-asm .line{display:flex;align-items:center;gap:8px;font-size:11.5px;color:#9a9aa5;padding-inline-start:37px;flex-wrap:wrap}',
      '.pb-asm .ch{font-size:11px;font-weight:800;color:#8bf0b0;background:rgba(0,227,86,.1);border:1px solid rgba(0,227,86,.28);border-radius:7px;padding:2px 7px}',
      '.pb-asm .ok{font-size:11px;font-weight:800;color:#8bf0b0;background:rgba(0,227,86,.1);border:1px solid rgba(0,227,86,.3);border-radius:7px;padding:2px 7px}',
      '.pb-asm .stars{color:#FFD35C;letter-spacing:2px;font-size:11px}',
      '.pb-asm .tx{font-size:12px;color:#c9c9d2;margin-top:2px;line-height:1.7}',
      '.pb-asm .step{opacity:0;transform:translateY(7px)}',
      '.pb-asm.play .step{animation:asmIn .5s cubic-bezier(.22,.61,.36,1) forwards}',
      '.pb-asm.play .s1{animation-delay:.05s}.pb-asm.play .s2{animation-delay:.5s}',
      '.pb-asm.play .s3{animation-delay:1.15s}.pb-asm.play .s4{animation-delay:1.6s}',
      '.pb-asm.play .s5{animation-delay:2.15s}.pb-asm.play .s6{animation-delay:2.7s}',
      '.pb-asm.play .hl{animation:asmPress .5s ease .78s 1,asmPulse 1.2s ease 1.25s 2}',
      '@keyframes asmPress{0%,100%{transform:none;box-shadow:0 0 0 0 rgba(0,227,86,0)}38%{transform:scale(.93);box-shadow:inset 0 0 0 3px rgba(0,227,86,.45)}}',
      '@keyframes asmIn{to{opacity:1;transform:none}}',
      '@keyframes asmPulse{0%,100%{box-shadow:0 0 0 0 rgba(0,227,86,0)}50%{box-shadow:0 0 0 4px rgba(0,227,86,.18)}}',
      '@media (prefers-reduced-motion:reduce){.pb-asm .step{opacity:1;transform:none;animation:none!important}.pb-asm .hl{animation:none!important}}',
      '.pb-asm-head{text-align:center;margin-bottom:16px}',
      '.pb-asm-k{font-size:10.5px;letter-spacing:2.4px;font-weight:800;color:#00E356}',
      '.pb-asm-h{font-size:clamp(19px,4.8vw,26px);line-height:1.35;letter-spacing:-.4px;margin:8px 0 0}',
      '.pb-asm-wrap{max-width:520px;margin:0 auto;position:relative}',
      '.pb-asm-wrap::before{content:"";position:absolute;inset:-18% -14%;z-index:0;pointer-events:none;border-radius:44px;background:radial-gradient(56% 50% at 50% 46%,rgba(0,227,86,.30),rgba(0,227,86,.09) 56%,rgba(0,227,86,0) 74%);filter:blur(2px)}',
      '.pb-asm{position:relative;z-index:1;box-shadow:0 22px 60px rgba(0,0,0,.55),0 0 0 1px rgba(0,227,86,.14),inset 0 1px 0 rgba(0,227,86,.30)}',
      '.pb-asm-cap{max-width:460px;margin:12px auto 0;text-align:center;font-size:11.5px;line-height:1.9;color:#8f8f9c}',
      '@media (max-width:560px){',
        '.lp-hero .lp-eyebrow{display:none !important}',
        '.lp-hero{padding-top:8px}',
        '.lp-hero .lp-dia-strip{margin:16px auto 0 !important;width:auto !important;max-width:100%;font-size:10.5px;letter-spacing:0}',
        '.pb-asm{overflow:visible}',
        '.pb-asm-bar{border-radius:16px 16px 0 0}',
        '.pb-asm-body{border-radius:0 0 16px 16px;background:#0d0d15}',
        '.pb-asm .em{margin-inline-start:-16px;margin-inline-end:-6px;border-radius:12px;box-shadow:0 16px 36px rgba(0,0,0,.55)}',
      '}',
      '@media (max-width:560px){',
        '.lp-hero .lp-stats{display:none !important}',
        '.lp-hero{padding-bottom:2px}',
        '.lp-shot{padding-top:8px}',
      '}',
      '@media (max-width:560px){',
        '.pb-asm .nm{font-size:12.5px}',
        '.pb-asm .em-t{font-size:14.5px}',
        '.pb-asm .em-d{font-size:12.5px;line-height:1.8}',
        '.pb-asm .em-b span{font-size:11.5px;padding:7px 11px}',
        '.pb-asm .tx{font-size:12.5px}',
        '.pb-asm .line{font-size:12px}',
        '.pb-asm-bar b{font-size:12.5px}',
        '.pb-asm-body{padding:15px 13px 17px;gap:12px}',
      '}',
    ].join('\n');
    document.head.appendChild(st);
  }

  function asmHTML(){
    return '<div class="pb-asm" id="pbAsm" data-lang="'+lang()+'">'
      +'<div class="pb-asm-bar"><i></i><i></i><i></i><b># '+T('الدعم','support')+'</b></div>'
      +'<div class="pb-asm-body">'
        +'<div class="pb-asm-msg step s1"><span class="av">P</span><div style="min-width:0">'
          +'<div class="nm">PromoBot <span class="tag">BOT</span></div>'
          +'<div class="em"><div class="em-t">'+T('افتح تذكرة','Open a ticket')+'</div>'
            +'<div class="em-d">'+T('اختر نوع المشكلة، ويوصلك فريق الدعم في قناة خاصة.','Pick what you need, and support reaches you in a private channel.')+'</div>'
            +'<div class="em-b"><span>'+T('دعم عام','General')+'</span><span class="hl">'+T('مشكلة شراء','Purchase issue')+'</span><span>'+T('استفسار','Question')+'</span></div>'
          +'</div></div></div>'
        +'<div class="line step s3"><span class="ch">#ticket-0142</span> '+T('أُنشئت قناة خاصة للتذكرة','A private channel was created')+'</div>'
        +'<div class="pb-asm-msg step s4"><span class="av s">'+T('س','S')+'</span><div style="min-width:0">'
          +'<div class="nm">'+T('سارة','Sara')+' <span class="tag st">STAFF</span></div>'
          +'<div class="tx">'+T('وصلتني مشكلتك، أطّلع على الطلب الحين.','Got it, I am looking at the order now.')+'</div>'
        +'</div></div>'
        +'<div class="line step s6"><span class="ok">'+T('مغلقة','Closed')+'</span><span class="stars">★★★★★</span>'+T('تقييم 5/5','Rated 5/5')+'</div>'
      +'</div></div>';
  }

  function mountAsm(){
    try{
      var cur=document.getElementById('pbAsm');
      if(cur && cur.getAttribute('data-lang')===lang()) return;
      var host=document.querySelector('.lp-shot-frame');
      if(!host){
        /* the landing no longer renders the static panel shot, so the live window gets its own band
           under the numbers: a real product moment in the scroll instead of a picture of one */
        var band=document.getElementById('pbAsmBand');
        if(!band){
          var anchor=document.getElementById('pbProof')||document.getElementById('pbShow')||document.getElementById('lpHow');
          if(!anchor||!anchor.parentNode) return;
          band=document.createElement('section');
          band.id='pbAsmBand'; band.className='lp-sec';
          band.innerHTML='<div class="pb-asm-head"><div class="pb-asm-k">'+T('من أول ضغطة','From the first click')+'</div>'
            +'<h2 class="pb-asm-h">'+T('هذا اللي يشوفه عضوك داخل سيرفرك','This is what your member sees inside your server')+'</h2></div>'
            +'<div class="pb-asm-wrap"></div>'
            +'<div class="pb-asm-cap">'+T('لوحة حقيقية: العضو يفتح تذكرة، فريقك يستلمها، والتقييم ينحفظ، كله من نفس البوت.','The real panel: a member opens a ticket, your team picks it up, and the rating is saved, all from the same bot.')+'</div>';
          anchor.parentNode.insertBefore(band, anchor.nextSibling);
        }
        host=band.querySelector('.pb-asm-wrap');
      }
      if(!host) return;
      asmStyle();
      var holder=host.querySelector('img');
      if(holder){ holder.style.display='none'; }
      if(cur){ cur.parentNode.removeChild(cur); }
      var d=document.createElement('div');
      d.innerHTML=asmHTML();
      var node=d.firstChild;
      host.insertBefore(node, host.firstChild);
      var play=function(){ node.classList.add('play'); };
      if('IntersectionObserver' in window){
        var io=new IntersectionObserver(function(es){
          for(var i=0;i<es.length;i++){ if(es[i].isIntersecting){ play(); io.disconnect(); } }
        },{threshold:.35});
        io.observe(node);
        /* if it is already on screen when the page paints, start it now rather than waiting */
        setTimeout(function(){ var r=node.getBoundingClientRect(); if(r.top < (window.innerHeight||800) && r.bottom>0) play(); },900);
      } else { play(); }
    }catch(_){}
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
      /* the panel section can end up above or below the product showcase depending on which
         injection lands first, so pin it: the window always sits directly under the hero */
      /* on a phone the live strip is the first line of the page in the smallest type on it, which
         buries the headline. It moves under the buttons instead, so the headline opens the page. */
      try{
        var strip=document.querySelector('.lp-dia-strip'), cta=document.querySelector('.lp-hero .lp-cta');
        if(strip && cta && window.innerWidth<=560 && cta.nextElementSibling!==strip){
          cta.parentNode.insertBefore(strip, cta.nextSibling);
        }
      }catch(_){}
      try{
        var shot=document.querySelector('.lp-shot'), hero=document.querySelector('.lp-hero');
        if(shot && hero && hero.parentNode && hero.nextElementSibling!==shot){
          hero.parentNode.insertBefore(shot, hero.nextSibling);
        }
      }catch(_){}
      mountAsm();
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
