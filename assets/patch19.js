(function(){if(window.__pbLive3)return;window.__pbLive3=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function norm(s){return String(s==null?"":s).replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x0660)}).replace(/[\u06F0-\u06F9]/g,function(c){return String(c.charCodeAt(0)-0x06F0)}).replace(/[\u066C\u066B,]/g,"").replace(/\u066B/g,".").replace(/[^\d.]/g,"")}
function num(s){var v=parseFloat(norm(s));return isNaN(v)?0:v}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function css(){if(document.getElementById("lv3x"))return;var c=document.createElement("style");c.id="lv3x";
c.textContent='.lv3{border:1px solid var(--line);border-radius:14px;padding:12px;background:linear-gradient(180deg,rgba(0,255,94,.06),rgba(0,0,0,.22));font-size:12px}'
+'.lv3-h{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:8px}.lv3-on{color:#00ff5e}'
+'.lv3-cd{font-size:22px;font-weight:800;color:#00ff5e;text-align:center;padding:6px 0;letter-spacing:1px}'
+'.lv3-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:6px;background:rgba(0,0,0,.28);transition:opacity .3s ease,transform .3s ease}'
+'.lv3-r b{flex:1;font-weight:700}.lv3-r em{font-style:normal;color:#00ff5e;font-size:11px}.lv3-r span{color:var(--muted);font-size:11px}'
+'.lv3-b{width:100%;padding:9px;border-radius:9px;border:0;background:var(--neon);color:#001a08;font-weight:800;font-size:12px;cursor:pointer}.lv3-in{opacity:0;transform:translateY(6px)}';
document.head.appendChild(c)}
function give(){return '<div class="lv3"><div class="lv3-h"><span>'+T("جيف أواي","Giveaway")+'</span><span class="lv3-on">'+T("مباشر","live")+'</span></div><div class="lv3-cd" data-cd3="3600">01:00:00</div><div class="lv3-r"><span>🎁</span><b>Nitro</b><em data-ent3>'+n(34)+' '+T("مشارك","joined")+'</em></div><button class="lv3-b" data-join3>'+T("شارك","Enter")+'</button></div>'}
function lead(){return '<div class="lv3"><div class="lv3-h"><span>'+T("المتصدرون","Leaderboard")+'</span><span class="lv3-on">'+T("مباشر","live")+'</span></div><div data-lb3><div class="lv3-r"><span>1</span><b>…</b><em>—</em></div></div></div>'}
function tick3(){document.querySelectorAll("[data-cd3]").forEach(function(el){var s=+el.getAttribute("data-cd3")||0;if(rm())return;s=Math.max(0,s-1);el.setAttribute("data-cd3",s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;el.textContent=(h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(x<10?"0":"")+x})}
setInterval(tick3,1000);
function fixStore(){document.querySelectorAll("[data-buy]").forEach(function(b){if(b.getAttribute("data-fx"))return;b.setAttribute("data-fx","1");var c=b.cloneNode(true);b.parentNode.replaceChild(c,b);
 c.addEventListener("click",function(){var bal=c.parentNode.querySelector("[data-bal]");var v=num(bal?bal.textContent:"");var price=5000;if(v>=price){bal.textContent=n(v-price);c.textContent=T("تم (تجربة)","Done (demo)")}else c.textContent=T("رصيد غير كافٍ","Not enough")})})}
function heads(){var out=[];document.querySelectorAll(".lp-ch").forEach(function(ch){var h=ch.querySelector("h2,h3,.lp-t,.sec-t");out.push({ch:ch,txt:((h&&h.textContent)||ch.textContent||"").slice(0,40)})});return out}
function go(){css();fixStore();
 document.querySelectorAll(".lp-ch").forEach(function(ch){
  if(ch.getAttribute("data-lv3"))return;
  var head=(ch.querySelector("h2,h3")||{}).textContent||"";
  var isGive=/(جيف|هدايا|سحب|giveaway)/i.test(head);
  var isLead=/(متصدر|أفضل|leader|top|rank)/i.test(head);
  if(!isGive&&!isLead)return;
  var mk=ch.querySelector(".mk");if(!mk)return;
  ch.setAttribute("data-lv3",isGive?"give":"lead");
  if(isGive){mk.innerHTML=give();var j=mk.querySelector("[data-join3]"),e=mk.querySelector("[data-ent3]");
   if(j)j.addEventListener("click",function(){var v=num(e.textContent)+1;e.textContent=n(v)+" "+T("مشارك","joined");j.textContent=T("تم ✓","Entered ✓")})}
  else{mk.innerHTML=lead();try{fetch("https://promobot.mohammed3032011q.workers.dev/api/top",{cache:"no-store"}).then(function(r){return r.json()}).then(function(d){var a=(d&&(d.top||d.users||d.leaderboard||d.data))||[];var box=mk.querySelector("[data-lb3]");if(!box||!a.length)return;
    box.innerHTML=a.slice(0,3).map(function(u,i){return '<div class="lv3-r'+(rm()?"":" lv3-in")+'" data-i="'+i+'"><span>'+(i+1)+'</span><b>'+String(u.name||u.username||u.tag||"…").slice(0,16)+'</b><em>'+n(u.diamonds||u.balance||u.coins||0)+'</em></div>'}).join("");
    if(!rm())setTimeout(function(){box.querySelectorAll(".lv3-in").forEach(function(el,i){setTimeout(function(){el.classList.remove("lv3-in")},i*120)})},60)}).catch(function(){})}catch(e){}
  }});
}
var i=0,iv=setInterval(function(){i++;go();if(i>30)clearInterval(iv)},500);setTimeout(go,1200);
window.addEventListener("hashchange",function(){setTimeout(go,700)});
})();
