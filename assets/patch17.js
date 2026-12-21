(function(){if(window.__pbLive)return;window.__pbLive=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function style(){if(document.getElementById("lvx"))return;var c=document.createElement("style");c.id="lvx";
c.textContent='.lv{padding:12px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,rgba(0,255,94,.06),rgba(0,0,0,.22))}'
+'.lv-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-size:11px;color:var(--muted)}'
+'.lv-r{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px;background:rgba(0,0,0,.28);transition:opacity .35s ease,transform .35s ease}'
+'.lv-r.in{opacity:0;transform:translateY(6px)}.lv-r b{font-weight:700;flex:1;font-size:12px}.lv-r span{font-size:11px;color:var(--muted)}'
+'.lv-s{font-size:10px;padding:2px 8px;border-radius:99px;border:1px solid var(--line)}.lv-o{color:#00ff5e}.lv-c{color:#9fb3a6}'
+'.lv-big{font-size:20px;font-weight:800}.lv-k{display:flex;justify-content:space-between;padding:5px 2px;font-size:12px}'
+'.lv-cd{font-size:20px;font-weight:800;color:#00ff5e;text-align:center;padding:4px 0}'
+'.lv-bar{height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:6px}.lv-bar i{display:block;height:100%;background:linear-gradient(90deg,#00c94a,#00ff5e);transition:width .8s ease}';
document.head.appendChild(c)}
var names=["s***a","o***r","n***a","a***d","m***d","k***n"];
function tickets(){return '<div class="lv" data-lv="tickets"><div class="lv-h"><span>'+T("لوحة تذاكر","Ticket panel")+'</span><span class="lv-o">'+T("مباشر","live")+'</span></div><div id="lvrows"></div></div>'}
function anim(el){if(rm())return;el.classList.add("in");requestAnimationFrame(function(){el.classList.remove("in")})}
function runTickets(box){
 var rows=box.querySelector("#lvrows");if(!rows)return;var seq=[[412,"s***a",1],[411,"o***r",0],[410,"n***a",0]];var tick=0;
 function draw(){rows.innerHTML=seq.map(function(r,i){return '<div class="lv-r"><span>#'+r[0]+'</span><b>'+T("تذكرة","Ticket")+' '+r[0]+'</b><span class="lv-s '+(r[2]?"lv-o":"lv-c")+'">'+(r[2]?T("مفتوحة","open"):T("مغلقة","closed"))+'</span><span>'+r[1]+'</span></div>'}).join("")}
 draw();
 if(rm())return;
 setInterval(function(){tick++;var first=seq[0];
  if(tick%2===1){first[2]=0;draw();var el=rows.firstElementChild;if(el)anim(el)}
  else{seq=[ [412+ (tick/2|0), names[(tick/2|0)%names.length],1], seq[0], seq[1] ];seq[0][0]=412+Math.floor(tick/2);draw();var e2=rows.firstElementChild;if(e2)anim(e2)}},2600)}
function liveize(){
 style();
 var p=(window.S&&S.pub)||{};var st=p.stats||{};
 var mks=document.querySelectorAll(".lp-ch .mk, .mk");
 mks.forEach(function(mk){
  if(mk.getAttribute("data-lv-done"))return;
  var txt=(mk.textContent||"");
  if(/0412|0411|0410|sara|omar|noura/i.test(txt)){mk.innerHTML=tickets();mk.setAttribute("data-lv-done","tickets");runTickets(mk);return}
  if(/(\d+%|\bCTR\b|analytics|تحليل)/i.test(txt)&&st.members){mk.innerHTML='<div class="lv" data-lv="stats"><div class="lv-h"><span>'+T("تحليلات","Analytics")+'</span><span class="lv-o">'+T("مباشر","live")+'</span></div><div class="lv-k"><span>'+T("الأعضاء","Members")+'</span><b class="lv-big" data-n="'+(st.members||0)+'">0</b></div><div class="lv-k"><span>'+T("السيرفرات","Servers")+'</span><b class="lv-big" data-n="'+(st.guilds||0)+'">0</b></div><div class="lv-bar"><i style="width:0%"></i></div></div>';mk.setAttribute("data-lv-done","stats");count(mk);return}
 });
}
function count(scope){var els=scope.querySelectorAll("[data-n]");var bar=scope.querySelector(".lv-bar i");
 els.forEach(function(el){var to=+el.getAttribute("data-n");if(rm()){el.textContent=n(to);return}var s=0,t0=performance.now();function step(t){var k=Math.min(1,(t-t0)/900);el.textContent=n(Math.round(to*(0.2+0.8*k)));if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)});
 if(bar&&!rm())setTimeout(function(){bar.style.width="72%"},120);}
var tries=0,iv=setInterval(function(){tries++;liveize();if(tries>40)clearInterval(iv)},400);
setTimeout(liveize,900);
window.addEventListener("hashchange",function(){setTimeout(liveize,600)});
})();
