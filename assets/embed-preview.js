/* PromoBot — embed live preview
   On the embed editor, show exactly what the message will look like in Discord while you type.
   Nothing is invented: it renders only the fields you actually filled in. */
(function(){
  function lang(){ try{ return (document.documentElement.lang||"ar")==="en"?"en":"ar"; }catch(_){ return "ar"; } }
  function T(ar,en){ return lang()==="en"?en:ar; }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){ return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]; }); }
  function val(id){ var e=document.getElementById(id); return e?String(e.value||"").trim():""; }

  function render(){
    var host=document.getElementById('pbPrevBody');
    if(!host) return;
    var title=val('embNTitle'), desc=val('embNDesc'), color=val('embNColor')||'#00ff5e';
    var img=val('embNImage'), th=val('embNThumb'), foot=val('embNFooter');
    var html='<div class="pb-emb" style="border-inline-start-color:'+esc(color)+'">'
      +'<div class="pb-emb-main">'
      +(title?'<div class="pb-emb-t">'+esc(title)+'</div>':'')
      +(desc?'<div class="pb-emb-d">'+esc(desc)+'</div>':'')
      +(img?'<div class="pb-emb-i"><img src="'+esc(img)+'" alt="" onerror="this.parentNode.style.display=\'none\'"></div>':'')
      +(foot?'<div class="pb-emb-f">'+esc(foot)+'</div>':'')
      +((!title&&!desc&&!img&&!foot)?'<div class="pb-emb-empty">'+T('اكتب عنوان أو وصف وتشوفه هنا مباشرة.','Type a title or description and it shows up here.')+'</div>':'')
      +'</div>'
      +(th?'<div class="pb-emb-th"><img src="'+esc(th)+'" alt="" onerror="this.parentNode.style.display=\'none\'"></div>':'')
      +'</div>';
    host.innerHTML=html;
  }

  function panel(){
    return '<section class="pb-prev" id="pbPrev">'
      +'<div class="pb-prev-h"><span class="dot"></span><b>'+T('معاينة مباشرة','Live preview')+'</b>'
      +'<span>'+T('هذا اللي يشوفه الأعضاء في ديسكورد','What members see in Discord')+'</span></div>'
      +'<div class="pb-prev-msg"><div class="pb-prev-ava">P</div><div class="pb-prev-body">'
      +'<div class="pb-prev-who">PromoBot <i>APP</i> <em>'+T('الآن','now')+'</em></div>'
      +'<div id="pbPrevBody"></div>'
      +'</div></div></section>';
  }

  function mount(){
    try{
      var title=document.getElementById('embNTitle');
      if(!title) return;                     /* not the embed editor */
      if(document.getElementById('pbPrev')){ render(); return; }
      var sec=title.closest('section')||title.closest('.card');
      if(!sec||!sec.parentNode) return;
      var wrap=document.createElement('div');
      wrap.innerHTML=panel();
      sec.parentNode.insertBefore(wrap.firstChild, sec);
      /* one delegated listener: it survives the app re-rendering the form, and it also picks up
         values the app writes into the fields itself (loading a saved embed, switching section) */
      if(!window.__pbPrevBound){
        window.__pbPrevBound=1;
        document.addEventListener('input',function(e){ if(e.target&&/^embN/.test(e.target.id||'')) render(); },true);
        document.addEventListener('change',function(e){ if(e.target&&/^embN/.test(e.target.id||'')) render(); },true);
      }
      render();
    }catch(_){}
  }

  function boot(){
    mount();
    /* the editor is rendered asynchronously and can arrive late, so keep trying briefly */
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      mount();
      if(document.getElementById('pbPrev')||tries>24) clearInterval(iv);
    },600);
    try{
      var v=document.getElementById('view');
      if(v&&!v.__pbPrevObs){
        var t=null;
        v.__pbPrevObs=new MutationObserver(function(){
          clearTimeout(t);
          t=setTimeout(function(){ mount(); render(); },90);
        });
        v.__pbPrevObs.observe(v,{childList:true,subtree:true});
      }
    }catch(_){}
    window.addEventListener('hashchange',function(){ setTimeout(mount,150); });
    try{ var al=window.applyLang; if(typeof al==='function'&&!al.__pbPrev){ var w=function(){ var r=al.apply(this,arguments); setTimeout(mount,80); return r; }; w.__pbPrev=1; window.applyLang=w; } }catch(_){}
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
