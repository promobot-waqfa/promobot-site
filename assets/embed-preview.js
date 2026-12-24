/* PromoBot — live message preview
   Wherever a message is configured (embed, welcome, leave), show exactly what the member will get
   in Discord while it is being edited. It renders only the fields on the page: empty stays empty. */
(function(){
  function lang(){ try{ return (document.documentElement.lang||"ar")==="en"?"en":"ar"; }catch(_){ return "ar"; } }
  function T(ar,en){ return lang()==="en"?en:ar; }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){ return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]; }); }
  function val(id){ var e=document.getElementById(id); return e?String(e.value||"").trim():""; }
  function el(id){ return document.getElementById(id); }

  /* each group is a message the bot actually sends, with the fields the page uses for it */
  function groups(){
    return [
      { key:'embN', title:T('معاينة الإمبد','Embed preview') },
      { key:'ctlW', title:T('معاينة رسالة الترحيب','Welcome message preview') },
      { key:'ctlL', title:T('معاينة رسالة المغادرة','Leave message preview') }
    ].filter(function(g){ return !!el(g.key+'Title')||!!el(g.key+'Desc'); });
  }

  function body(g){
    var k=g.key;
    var title=val(k+'Title'), desc=val(k+'Desc'), color=val(k+'Color')||'#00E356';
    var img=val(k+'Image'), th=val(k+'Thumb'), foot=val(k+'Footer');
    var empty=!title&&!desc&&!img&&!foot;
    return '<div class="pb-emb" style="border-inline-start-color:'+esc(color)+'">'
      +'<div class="pb-emb-main">'
      +(title?'<div class="pb-emb-t">'+esc(title)+'</div>':'')
      +(desc?'<div class="pb-emb-d">'+esc(desc)+'</div>':'')
      +(img?'<div class="pb-emb-i"><img src="'+esc(img)+'" alt="" onerror="this.parentNode.style.display=\'none\'"></div>':'')
      +(foot?'<div class="pb-emb-f">'+esc(foot)+'</div>':'')
      +(empty?'<div class="pb-emb-empty">'+T('الحقول فاضية — اللي تكتبه هنا هو اللي يوصل للعضو.','The fields are empty. Whatever you type here is what the member gets.')+'</div>':'')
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
        if(!/^(embN|ctlW|ctlL)/.test(id)) return;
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
