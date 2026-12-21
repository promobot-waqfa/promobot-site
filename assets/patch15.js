(function(){if(window.__pbRoute)return;window.__pbRoute=1;
var B="https://promobot.mohammed3032011q.workers.dev",PUB=null,INV={};
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]})}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function card(k,v,c){return '<div class="card pad" style="text-align:center;padding:14px 10px"><div style="font-size:10px;color:var(--muted);margin-bottom:6px">'+esc(k)+'</div><div style="font-size:20px;font-weight:800;'+(c?"color:"+c:"")+'">'+esc(v)+'</div></div>'}
function head(t,s){return '<div class="head"><div><h2>'+esc(t)+'</h2><p>'+esc(s)+'</p></div></div>'}
function statusHTML(){var s=(PUB&&PUB.stats)||{};
 return head(T("حالة PromoBot","PromoBot status"),T("أرقام حقيقية من البوت مباشرة.","Real numbers straight from the bot."))
 +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px">'
 +card(T("الحالة","Status"),s.online?T("متصل","Online"):T("غير متصل","Offline"),s.online?"#00ff5e":"#ff6b6b")
 +card(T("السيرفرات","Servers"),n(s.guilds))+card(T("الأعضاء","Members"),n(s.members))+card(T("الحماية","Protection"),n(s.protection))+'</div>'}
function serverHTML(id){var gs=((PUB&&PUB.guilds)||[]).slice().sort(function(a,b){return b.members-a.members}),i=0,g=null;
 for(;i<gs.length;i++){if(String(gs[i].guild_id)===String(id)){g=gs[i];break}}
 var s=(PUB&&PUB.stats)||{};
 if(!g)return head(T("سيرفر غير معروف","Unknown server"),T("لم نجد هذا السيرفر في شبكة PromoBot.","That server is not in the PromoBot network."))+'<a class="btn btn-ghost" href="#/discovery">'+T("كل السيرفرات","All servers")+'</a>';
 var inv=INV[String(id)]||"";
 return head(g.name||T("سيرفر","Server"),T("صفحة سيرفر على PromoBot","A server page on PromoBot"))
 +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-bottom:10px">'
 +card(T("الأعضاء","Members"),n(g.members))+card(T("الترتيب","Rank"),"#"+n(i+1))
 +card(T("البوت","Bot"),s.online?T("متصل","Online"):T("غير متصل","Offline"),s.online?"#00ff5e":"#ff6b6b")+'</div>'
 +'<div style="height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><i style="display:block;height:100%;width:'+Math.max(4,Math.round(g.members/((gs[0]&&gs[0].members)||1)*100))+'%;background:linear-gradient(90deg,#00c94a,#00ff5e)"></i></div>'
 +'<p style="font-size:11px;color:var(--muted);margin-top:8px">'+esc(T("الترتيب بين "+n(gs.length)+" مُدرجة · "+n(s.guilds||gs.length)+" سيرفر إجمالاً","Ranked among "+n(gs.length)+" listed · "+n(s.guilds||gs.length)+" servers total"))+'</p>'
 +(inv?'<a class="btn btn-primary" target="_blank" rel="noopener" href="'+esc(inv)+'">'+T("انضم للسيرفر","Join the server")+'</a> ':"")
 +'<a class="btn btn-ghost" href="#/discovery">'+T("كل السيرفرات","All servers")+'</a>'}
function paint(kind,id){var v=document.getElementById("view");if(!v)return;
 v.innerHTML='<div data-pbr="1">'+(kind==="s"?statusHTML():serverHTML(id))+'</div>';
 document.title=kind==="s"?T("حالة PromoBot","PromoBot status"):T("سيرفر على PromoBot","A server on PromoBot");
 if(!PUB){fetch(B+"/api/public",{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){PUB=j;paint(kind,id);
  return fetch(B+"/api/discovery",{cache:"no-store"})}).then(function(r){return r&&r.json()}).then(function(y){((y&&y.servers)||[]).forEach(function(o){if(o.invite)INV[String(o.id)]=o.invite});paint(kind,id)}).catch(function(){})}}
function routeOf(h){h=String(h||"").replace(/^#/,"");if(h==="/status"||h.indexOf("/status")===0)return{k:"s"};var m=h.match(/^\/s\/([0-9]{5,25})/);return m?{k:"g",id:m[1]}:null}
function install(){if(typeof window.render!=="function"||window.render.__pbWrapped)return false;
 var orig=window.render;
 var wrapped=function(){var r=routeOf(location.hash);if(r){try{var nav=document.querySelectorAll("[data-nav]");}catch(e){}paint(r.k,r.id);return Promise.resolve()}
  return orig.apply(this,arguments)};
 wrapped.__pbWrapped=1;window.render=wrapped;return true}
var tries=0,iv=setInterval(function(){tries++;if(install()||tries>60)clearInterval(iv)},150);
setTimeout(function(){install();var r=routeOf(location.hash);if(r)paint(r.k,r.id)},900);
})();
