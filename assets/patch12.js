(function(){if(window.__pbSrv2)return;window.__pbSrv2=1;
var B="https://promobot.mohammed3032011q.workers.dev",C={},R={k:null,id:null,exp:0};
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]})}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function parse(h){h=String(h||"");if(h.indexOf("#/status")===0)return{k:"s"};var m=h.match(/^#\/s\/([0-9]{5,25})/);return m?{k:"g",id:m[1]}:null}
function see(h){var p=parse(h);if(p){R.k=p.k;R.id=p.id||null;R.exp=Date.now()+8000;return true}return false}
function live(){return Date.now()<R.exp&&R.k?{k:R.k,id:R.id}:null}
function card(k,v,c){return '<div class="card pad" style="text-align:center;padding:14px 10px"><div style="font-size:10px;color:var(--muted);margin-bottom:6px">'+esc(k)+'</div><div style="font-size:20px;font-weight:800;'+(c?"color:"+c:"")+'">'+esc(v)+'</div></div>'}
function head(t,s){return '<div class="head"><div><h2>'+esc(t)+'</h2><p>'+esc(s)+'</p></div></div>'}
function status(d){var s=(d&&d.stats)||{};return '<div data-pbq="1">'+head(T("حالة PromoBot","PromoBot status"),T("أرقام حقيقية من البوت مباشرة.","Real numbers straight from the bot."))+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px">'+card(T("الحالة","Status"),s.online?T("متصل","Online"):T("غير متصل","Offline"),s.online?"#00ff5e":"#ff6b6b")+card(T("السيرفرات","Servers"),n(s.guilds))+card(T("الأعضاء","Members"),n(s.members))+card(T("الحماية","Protection"),n(s.protection))+'</div></div>'}
function server(id,d){var gs=((d&&d.guilds)||[]).slice().sort(function(a,b){return b.members-a.members}),i=0,g=null;for(;i<gs.length;i++){if(String(gs[i].guild_id)===String(id)){g=gs[i];break}}var s=(d&&d.stats)||{};
if(!g)return '<div data-pbq="1">'+head(T("سيرفر غير معروف","Unknown server"),T("لم نجد هذا السيرفر في شبكة PromoBot.","That server is not in the PromoBot network."))+'<a class="btn btn-ghost" href="#/discovery">'+T("كل السيرفرات","All servers")+'</a></div>';
var inv=(C.inv||{})[String(id)]||"";return '<div data-pbq="1">'+head(g.name||T("سيرفر","Server"),T("صفحة سيرفر على PromoBot","A server page on PromoBot"))+'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-bottom:10px">'+card(T("الأعضاء","Members"),n(g.members))+card(T("الترتيب","Rank"),"#"+n(i+1))+card(T("البوت","Bot"),s.online?T("متصل","Online"):T("غير متصل","Offline"),s.online?"#00ff5e":"#ff6b6b")+'</div><div style="height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><i style="display:block;height:100%;width:'+Math.max(4,Math.round(g.members/((gs[0]&&gs[0].members)||1)*100))+'%;background:linear-gradient(90deg,#00c94a,#00ff5e)"></i></div><p style="font-size:11px;color:var(--muted);margin-top:8px">'+esc(T("ضمن "+gs.length+" سيرفر","Of "+gs.length+" servers"))+'</p>'+(inv?'<a class="btn btn-primary" target="_blank" rel="noopener" href="'+esc(inv)+'">'+T("انضم للسيرفر","Join the server")+'</a> ':"")+'<a class="btn btn-ghost" href="#/discovery">'+T("كل السيرفرات","All servers")+'</a></div>'}
function draw(){var r=live();if(!r)return;var v=document.getElementById("view");if(!v)return;
if(!C.pub){if(!v.querySelector("[data-pbq]")){v.innerHTML=r.k==="s"?status(null):server(r.id,null);document.title=r.k==="s"?T("حالة PromoBot","PromoBot status"):T("سيرفر على PromoBot","A server on PromoBot")}
fetch(B+"/api/public",{cache:"no-store"}).then(function(x){return x.json()}).then(function(j){C.pub=j;var e=v.querySelector("[data-pbq]");if(e)v.innerHTML=r.k==="s"?status(j):server(r.id,j)}).catch(function(){});return}
if(!v.querySelector("[data-pbq]")){v.innerHTML=r.k==="s"?status(C.pub):server(r.id,C.pub);document.title=r.k==="s"?T("حالة PromoBot","PromoBot status"):T("سيرفر على PromoBot","A server on PromoBot")}
if(!C.inv){C.inv={};fetch(B+"/api/discovery",{cache:"no-store"}).then(function(x){return x.json()}).then(function(y){((y&&y.servers)||[]).forEach(function(k){if(k.invite)C.inv[String(k.id)]=k.invite});var e=v.querySelector("[data-pbq]");if(e)v.innerHTML=r.k==="s"?status(C.pub):server(r.id,C.pub)}).catch(function(){})}}
see(location.hash);
window.addEventListener("hashchange",function(){var h=location.hash;if(!see(h)&&!live()){R.k=null;R.exp=0}},true);
document.addEventListener("click",function(ev){var a=ev.target&&ev.target.closest?ev.target.closest('a[href*="#/"]'):null;if(a)see(a.getAttribute("href"))},true);
setInterval(function(){if(see(location.hash)){draw()}else if(!live()){}else{var v=document.getElementById("view");if(v&&!v.querySelector("[data-pbq]"))draw()}},250);
setTimeout(function(){see(location.hash);draw()},700);
})();
