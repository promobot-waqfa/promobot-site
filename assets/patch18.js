(function(){if(window.__pbLive2)return;window.__pbLive2=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function st(){try{return (S.pub&&S.pub.stats)||{}}catch(e){return{}}}
function S2(){try{return S||{}}catch(e){return{}}}
function wrap(t,inner){return '<div class="lv2"><div class="lv2-h"><span>'+t+'</span><span class="lv2-on">'+T("مباشر","live")+'</span></div>'+inner+'</div>'}
function forms(){return wrap(T("نموذج","Form"),'<input class="lv2-i" placeholder="'+T("اكتب هنا…","Type here…")+'" data-fld><button class="lv2-b" data-send>'+T("إرسال","Submit")+'</button><div class="lv2-ok" data-ok hidden>'+T("تم التسجيل ✓","Recorded ✓")+'</div>')}
function give(){var s=+(st().members||1349)%60;return wrap(T("جيف أواي","Giveaway"),'<div class="lv2-cd" data-cd="3600">01:00:00</div><div class="lv2-r"><span>🎁</span><b>Nitro</b><em data-ent>'+n(34)+' '+T("مشارك","joined")+'</em></div><button class="lv2-b" data-join>'+T("شارك","Enter")+'</button>')}
function lead(){return wrap(T("المتصدرون","Leaderboard"),'<div data-lb><div class="lv2-r"><span>1</span><b>…</b><em>—</em></div></div>')}
function store(){var b=40110;return wrap(T("المتجر","Store"),'<div class="lv2-r"><span>💎</span><b>'+T("باقة بريميوم","Premium pack")+'</b><em>'+n(5000)+'</em></div><div class="lv2-r"><span>'+T("رصيدك","Balance")+'</span><b data-bal>'+n(b)+'</b></div><button class="lv2-b" data-buy>'+T("اشترِ (تجربة)","Buy (demo)")+'</button>')}
function prot(){return wrap(T("سجل الحماية","Protection log"),'<div data-log><div class="lv2-r"><span>🛡</span><b>'+T("حماية الروابط","Anti-link")+'</b><em class="lv2-on">'+T("مفعّل","On")+'</em></div></div>')}
function css(){if(document.getElementById("lv2x"))return;var c=document.createElement("style");c.id="lv2x";
c.textContent='.lv2{border:1px solid var(--line);border-radius:14px;padding:12px;background:linear-gradient(180deg,rgba(0,255,94,.06),rgba(0,0,0,.22));font-size:12px}'
+'.lv2-h{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:8px}.lv2-on{color:#00ff5e}'
+'.lv2-i{width:100%;padding:9px;border-radius:9px;border:1px solid var(--line);background:rgba(0,0,0,.35);color:#eaffef;font-size:12px;margin-bottom:7px}'
+'.lv2-b{width:100%;padding:9px;border-radius:9px;border:0;background:var(--neon);color:#001a08;font-weight:800;font-size:12px;cursor:pointer}'
+'.lv2-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:6px;background:rgba(0,0,0,.28)}'
+'.lv2-r b{flex:1;font-weight:700}.lv2-r em{font-style:normal;color:#00ff5e;font-size:11px}.lv2-r span{color:var(--muted);font-size:11px}'
+'.lv2-cd{font-size:20px;font-weight:800;color:#00ff5e;text-align:center;padding:4px 0}.lv2-ok{margin-top:7px;color:#00ff5e;font-size:11px;text-align:center}';
document.head.appendChild(c)}
function bind(mk,kind){var q=function(s){return mk.querySelector(s)};
 if(kind==="forms"){var s=q("[data-send]"),f=q("[data-fld]"),o=q("[data-ok]");if(s)s.addEventListener("click",function(){if(o){o.hidden=false;o.textContent=T("تم التسجيل ✓ ","Recorded ✓ ")+(f&&f.value?("“"+f.value.slice(0,18)+"”"):"")}})}
 if(kind==="give"){var j=q("[data-join]"),e=q("[data-ent]");if(j)j.addEventListener("click",function(){var v=parseInt((e.textContent||"34").replace(/\D/g,"")||"34",10)+1;e.textContent=n(v)+" "+T("مشارك","joined");j.textContent=T("تم ✓","Entered ✓")})}
 if(kind==="store"){var b=q("[data-buy]"),bal=q("[data-bal]");if(b)b.addEventListener("click",function(){var v=parseInt((bal.textContent||"0").replace(/\D/g,""),10);if(v>=5000){bal.textContent=n(v-5000);b.textContent=T("تم (تجربة)","Done (demo)")}else b.textContent=T("رصيد غير كافٍ","Not enough")})}
 if(kind==="lead"){try{fetch("https://promobot.mohammed3032011q.workers.dev/api/top",{cache:"no-store"}).then(function(r){return r.json()}).then(function(d){var a=(d&&(d.top||d.users||d.leaderboard))||[];var box=q("[data-lb]");if(!box||!a.length)return;box.innerHTML=a.slice(0,3).map(function(u,i){return '<div class="lv2-r"><span>'+(i+1)+'</span><b>'+String(u.name||u.username||"…").slice(0,16)+'</b><em>'+n(u.diamonds||u.balance||0)+'</em></div>'}).join("")}).catch(function(){})}catch(e){}}
 if(kind==="prot"){if(rm())return;setInterval(function(){var box=q("[data-log]");if(!box)return;var acts=[T("حظر رابط","Link blocked"),T("طرد مشبوه","Suspicious kick"),T("تفعيل Anti-raid","Anti-raid armed")];var a=acts[Math.floor(Math.random()*acts.length)];var row=document.createElement("div");row.className="lv2-r";row.innerHTML='<span>🛡</span><b>'+a+'</b><em class="lv2-on">'+new Date().toLocaleTimeString(EN()?"en-US":"ar-EG",{hour:"2-digit",minute:"2-digit"})+'</em>';box.insertBefore(row,box.firstChild);while(box.children.length>3)box.removeChild(box.lastChild)},3400)}}
function tick(){document.querySelectorAll(".lv2-cd[data-cd]").forEach(function(el){var s=+el.getAttribute("data-cd")||0;if(rm())return;s=Math.max(0,s-1);el.setAttribute("data-cd",s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;el.textContent=(h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(x<10?"0":"")+x})}
setInterval(tick,1000);
function go(){css();document.querySelectorAll(".mk").forEach(function(mk){
 if(mk.getAttribute("data-lv2"))return;var t=(mk.textContent||"");
 var k=null;
 if(/(استمارة|استبيان|form|poll)/i.test(t))k="forms";
 else if(/(جيف|giveaway|سحب)/i.test(t))k="give";
 else if(/(متصدر|leader|top)/i.test(t))k="lead";
 else if(/(متجر|store|رصيد|balance)/i.test(t))k="store";
 else if(/(حماية|protect|سجل)/i.test(t))k="prot";
 if(!k)return;
 mk.setAttribute("data-lv2",k);
 mk.innerHTML=(k==="forms"?forms():k==="give"?give():k==="lead"?lead():k==="store"?store():prot());
 bind(mk,k)})}
var i=0,iv=setInterval(function(){i++;go();if(i>30)clearInterval(iv)},500);setTimeout(go,1200);
window.addEventListener("hashchange",function(){setTimeout(go,700)});
})();
