(function(){if(window.__pbSrv4)return;window.__pbSrv4=1;
var B="https://promobot.mohammed3032011q.workers.dev",PUB=null,INV={},want=null,stop=0;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]})}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function card(k,v,c){return '<div class="card pad" style="text-align:center;padding:14px 10px"><div style="font-size:10px;color:var(--muted);margin-bottom:6px">'+esc(k)+'</div><div style="font-size:20px;font-weight:800;'+(c?"color:"+c:"")+'">'+esc(v)+'</div></div>'}
function head(t,s){return '<div class="head"><div><h2>'+esc(t)+'</h2><p>'+esc(s)+'</p></div></div>'}
function html(){var r=want,s=(PUB&&PUB.stats)||{};
 if(r.k==="s")return '<div data-pbz="1">'+head(T("حالة PromoBot","PromoBot status"),T("أرقام حقيقية من البوت مباشرة.","Real numbers straight from the bot."))+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px">'+card(T("الحالة","Status"),s.online?T("متصل","Online"):T("غير متصل","Offline"),s.online?"#00ff5e":"#ff6b6b")+card(T("السيرفرات","Servers"),n(s.guilds))+card(T("الأعضاء","Members"),n(s.members))+card(T("الحماية","Protection"),n(s.protection))+'</div></div>';
 var gs=((PUB&&PUB.guilds)||[]).slice().sort(function(a,b){return b.members-a.members}),i=0,g=null;
 for(;i<gs.length;i++){if(String(gs[i].guild_id)===String(r.id)){g=gs[i];break}}
 if(!g)return '<div data-pbz="1">'+head(T("سيرفر غير معروف","Unknown server"),T("لم نجد هذا السيرفر في شبكة PromoBot.","That server is not in the PromoBot network."))+'<a class="btn btn-ghost" href="#/discovery">'+T("كل السيرفرات","All servers")+'</a></div>';
 var inv=INV[String(r.id)]||"";
 return '<div data-pbz="1">'+head(g.name||T("سيرفر","Server"),T("صفحة سيرفر على PromoBot","A server page on PromoBot"))+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-bottom:10px">'+card(T("الأعضاء","Members"),n(g.members))+card(T("الترتيب","Rank"),"#"+n(i+1))+card(T("البوت","Bot"),s.online?T("متصل","Online"):T("غير متصل","Offline"),s.online?"#00ff5e":"#ff6b6b")+'</div><div style="height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><i style="display:block;height:100%;width:'+Math.max(4,Math.round(g.members/((gs[0]&&gs[0].members)||1)*100))+'%;background:linear-gradient(90deg,#00c94a,#00ff5e)"></i></div><p style="font-size:11px;color:var(--muted);margin-top:8px">'+esc(T("الترتيب بين "+n(gs.length)+" مُدرجة · "+n((s.guilds||gs.length))+" سيرفر إجمالاً","Ranked among "+n(gs.length)+" listed · "+n((s.guilds||gs.length))+" servers total"))+'</p>'+(inv?'<a class="btn btn-primary" target="_blank" rel="noopener" href="'+esc(inv)+'">'+T("انضم للسيرفر","Join the server")+'</a> ':"")+'<a class="btn btn-ghost" href="#/discovery">'+T("كل السيرفرات","All servers")+'</a></div>'}
function paint(){if(!want||stop)return;var old=document.querySelectorAll("[data-pbz]");for(var oi=1;oi<old.length;oi++)old[oi].remove();var v=document.getElementById("view");if(!v)return;
 if(!v.querySelector("[data-pbz]")){v.innerHTML=html();document.title=want.k==="s"?T("حالة PromoBot","PromoBot status"):(function(){var gs=(PUB&&PUB.guilds)||[];for(var i=0;i<gs.length;i++)if(String(gs[i].guild_id)===String(want.id))return gs[i].name+" — PromoBot";return T("سيرفر على PromoBot","A server on PromoBot")})()}}
function get(){if(PUB)return;paint();fetch(B+"/api/public",{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){PUB=j;paint();return fetch(B+"/api/discovery",{cache:"no-store"})}).then(function(r){return r.json()}).then(function(y){((y&&y.servers)||[]).forEach(function(k){if(k.invite)INV[String(k.id)]=k.invite});var v=document.getElementById("view");if(v&&want)v.innerHTML=html()}).catch(function(){})}
function see(h){h=String(h||"");var m=h.match(/^#\/s\/([0-9]{5,25})/);if(m){want={k:"g",id:m[1]};stop=0;get();return true}if(h.indexOf("#/status")===0){want={k:"s"};stop=0;get();return true}return false}
if(!see(location.hash)){/* not our page */}
document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a"):null;if(!a)return;var h=a.getAttribute("href")||"";if(see(h)){}else{stop=1;want=null}},true);
window.addEventListener("hashchange",function(){if(see(location.hash))setTimeout(paint,60)});
setInterval(function(){if(want&&!stop){if(!PUB&&!window.__pbFetched){window.__pbFetched=1;get()}paint()}},300);
setTimeout(function(){if(see(location.hash))paint()},800);
});var z=document.querySelectorAll("[data-pbz]");if(z.length)z[0].remove();paint();})();
