/* PromoBot — live message preview
   Wherever a message is configured (embed, welcome, leave), show exactly what the member will get
   in Discord while it is being edited. It renders only the fields on the page: empty stays empty. */
(function(){
  function lang(){ try{ return (document.documentElement.lang||"ar")==="en"?"en":"ar"; }catch(_){ return "ar"; } }
  function T(ar,en){ return lang()==="en"?en:ar; }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){ return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]; }); }
  function val(id){ var e=document.getElementById(id); return e?String(e.value||"").trim():""; }
  function el(id){ return document.getElementById(id); }

  /* sample values so a template reads like the real thing instead of showing raw {user} tokens */
  var SAMPLE={ '{user}':'محمد', '{member}':'محمد', '{server}':'PromoBot Community', '{guild}':'PromoBot Community', '{count}':'1,393' };
  var SAMPLE_EN={ '{user}':'Mohammed', '{member}':'Mohammed', '{server}':'PromoBot Community', '{guild}':'PromoBot Community', '{count}':'1,393' };
  function fill(text){
    var out=String(text||''), used=false;
    var map=(lang()==='en')?SAMPLE_EN:SAMPLE;
    Object.keys(map).forEach(function(k){
      if(out.indexOf(k)>-1){ used=true; out=out.split(k).join(map[k]); }
    });
    return { text:out, sample:used };
  }

  /* each group is a message (or a product card) the bot actually shows, with the fields the page uses */
  function groups(){
    return [
      { key:'embN', title:T('معاينة الإمبد','Embed preview') },
      { key:'ctlW', title:T('معاينة رسالة الترحيب','Welcome message preview') },
      { key:'ctlL', title:T('معاينة رسالة المغادرة','Leave message preview') },
      { key:'sp',   title:T('معاينة بطاقة المنتج','Product card preview'), card:true }
    ].filter(function(g){ return g.card ? !!el(g.key+'Name') : (!!el(g.key+'Title')||!!el(g.key+'Desc')); });
  }

  function cardBody(g){
    var name=val('spName'), desc=val('spDesc'), price=val('spPrice'), qty=val('spQty');
    var empty=!name&&!desc&&!price;
    return '<div class="pb-card">'
      +'<div class="pb-card-top"><div class="pb-card-ico">'+(name?esc(name.slice(0,1)):'•')+'</div>'
      +'<div class="pb-card-main"><div class="pb-card-name">'+(name?esc(name):'<span class="pb-emb-empty">'+T('اسم المنتج','Product name')+'</span>')+'</div>'
      +(desc?'<div class="pb-card-desc">'+esc(desc)+'</div>':'')+'</div></div>'
      +'<div class="pb-card-foot">'
      +'<div class="pb-card-price">'+(price?esc(price)+'<span class="diamond"></span>':'—')+'</div>'
      +'<div class="pb-card-qty">'+T('متوفر','Available')+': '+(qty?esc(qty):'—')+'</div>'
      +'<span class="pb-card-buy">'+T('شراء','Buy')+'</span>'
      +'</div>'
      +(empty?'<div class="pb-emb-empty" style="margin-top:8px">'+T('عبّ الاسم والسعر ويطلع شكل البطاقة هنا.','Fill the name and the price and the card shows up here.')+'</div>':'')
      +'</div>';
  }

  function body(g){
    if(g.card) return cardBody(g);
    var k=g.key;
    var rawT=val(k+'Title'), rawD=val(k+'Desc'), rawF=val(k+'Footer');
    var ft=fill(rawT), fd=fill(rawD), ff=fill(rawF);
    var title=ft.text, desc=fd.text, foot=ff.text, color=val(k+'Color')||'#00E356';
    var img=val(k+'Image'), th=val(k+'Thumb');
    var sampled=ft.sample||fd.sample||ff.sample;
    var empty=!title&&!desc&&!img&&!foot;
    return '<div class="pb-emb" style="border-inline-start-color:'+esc(color)+'">'
      +'<div class="pb-emb-main">'
      +(title?'<div class="pb-emb-t">'+esc(title)+'</div>':'')
      +(desc?'<div class="pb-emb-d">'+esc(desc)+'</div>':'')
      +(img?'<div class="pb-emb-i"><img src="'+esc(img)+'" alt="" onerror="this.parentNode.style.display=\'none\'"></div>':'')
      +(foot?'<div class="pb-emb-f">'+esc(foot)+'</div>':'')
      +(empty?'<div class="pb-emb-empty">'+T('الحقول فاضية — اللي تكتبه هنا هو اللي يوصل للعضو.','The fields are empty. Whatever you type here is what the member gets.')+'</div>':'')
      +(sampled?'<div class="pb-emb-sample">'+T('الأسماء هنا تجريبية — {user} و {server} تنبدل باسم العضو والسيرفر وقت الإرسال.','Names here are samples: {user} and {server} are replaced with the real member and server when it sends.')+'</div>':'')
      +'</div>'
      +(th?'<div class="pb-emb-th"><img src="'+esc(th)+'" alt="" onerror="this.parentNode.style.display=\'none\'"></div>':'')
      +'</div>';
  }

  function panel(g,sticky){
    return '<section class="pb-prev'+(sticky?'':' pb-prev-static')+'" id="pbPrev-'+g.key+'">'
      +'<div class="pb-prev-h"><span class="dot"></span><b>'+esc(g.title)+'</b>'
      +'<span>'+T('هذا اللي يشوفه الأعضاء في ديسكورد','What members see in Discord')+'</span></div>'
      +'<div class="pb-prev-msg"><div class="pb-prev-ava">P</div><div class="pb-prev-body">'
      +'<div class="pb-prev-who">PromoBot <i>APP</i> <em>'+T('الآن','now')+'</em></div>'
      +'<div id="pbPrevBody-'+g.key+'"></div>'
      +'</div></div></section>';
  }

  function render(g){
    var host=el('pbPrevBody-'+g.key);
    if(host) host.innerHTML=body(g);
  }

  function mount(){
    try{
      var gs=groups();
      if(!gs.length) return;
      var sticky=gs.length===1;
      gs.forEach(function(g){
        render(g);
        if(el('pbPrev-'+g.key)) return;
        var anchor=el(g.key+'Title')||el(g.key+'Desc');
        if(!anchor) return;
        var sec=anchor.closest('section')||anchor.closest('.card');
        if(!sec||!sec.parentNode) return;
        var holder=document.createElement('div');
        holder.innerHTML=panel(g,sticky);
        sec.parentNode.insertBefore(holder.firstChild, sec);
        render(g);
      });
    }catch(_){}
  }

  function boot(){
    mount();
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      mount();
      if(tries>24) clearInterval(iv);
    },600);
    try{
      var v=document.getElementById('view');
      if(v&&!v.__pbPrevObs){
        var t=null;
        v.__pbPrevObs=new MutationObserver(function(){
          clearTimeout(t);
          t=setTimeout(function(){ mount(); groups().forEach(render); },90);
        });
        v.__pbPrevObs.observe(v,{childList:true,subtree:true});
      }
    }catch(_){}
    if(!window.__pbPrevBound){
      window.__pbPrevBound=1;
      var onEdit=function(e){
        var id=(e.target&&e.target.id)||'';
        if(!/^(embN|ctlW|ctlL|sp)/.test(id)) return;
        groups().forEach(render);
      };
      document.addEventListener('input',onEdit,true);
      document.addEventListener('change',onEdit,true);
    }
    window.addEventListener('hashchange',function(){ setTimeout(mount,160); });
    try{ var al=window.applyLang; if(typeof al==='function'&&!al.__pbPrev){ var w=function(){ var r=al.apply(this,arguments); setTimeout(function(){ mount(); groups().forEach(render); },80); return r; }; w.__pbPrev=1; window.applyLang=w; } }catch(_){}
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
