(function(){if(window.__pbLive4)return;window.__pbLive4=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function norm(s){return String(s==null?"":s).replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x0660)}).replace(/[\u06F0-\u06F9]/g,function(c){return String(c.charCodeAt(0)-0x06F0)}).replace(/[\u066C,\u066B]/g,"").replace(/[^\d.]/g,"")}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function hide(){document.querySelectorAll("[data-fld],[data-send],[data-buy],[data-join3],[data-join]").forEach(function(e){e.style.display="none"})}
function css(){if(document.getElementById("lv4x"))return;var c=document.createElement("style");c.id="lv4x";
c.textContent='.lv4-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:6px;background:rgba(0,0,0,.28);transition:opacity .35s ease,transform .35s ease}'
+'.lv4-r b{flex:1;font-weight:700}.lv4-r em{font-style:normal;color:#00ff5e;font-size:11px}.lv4-r span{color:var(--muted);font-size:11px}.lv4-in{opacity:0;transform:translateY(6px)}'
+'.lv4-flash{animation:lv4f 1.2s ease}@keyframes lv4f{0%{opacity:.2}40%{opacity:1;color:#00ff5e}100%{color:inherit}}';
document.head.appendChild(c)}
var ans=[["a***d","ما هي أسعار البريميوم؟"],["s***a","هل يوجد دعم بالعربي؟"],["m***d","كيف أفعّل التذاكر؟"],["k***n","أريد ترقية السيرفر"]];
var ansE=[["a***d","What are the premium prices?"],["s***a","Is there Arabic support?"],["m***d","How do I enable tickets?"],["k***n","I want to upgrade"]];
function formLoop(box){if(rm()||box.getAttribute("data-f4"))return;box.setAttribute("data-f4","1");
 var host=box.querySelector(".lv2")||box;var i=0;
 setInterval(function(){var a=(EN()?ansE:ans)[i++%4];var row=document.createElement("div");row.className="lv4-r lv4-in";
  row.innerHTML='<span>'+a[0]+'</span><b>'+a[1]+'</b><em>'+T("جديد","new")+'</em>';
  host.appendChild(row);requestAnimationFrame(function(){row.classList.remove("lv4-in")});
  while(host.querySelectorAll(".lv4-r").length>3)host.removeChild(host.querySelector(".lv4-r"))},2600)}
function storeLoop(box){if(rm()||box.getAttribute("data-s4"))return;box.setAttribute("data-s4","1");
 var bal=box.querySelector("[data-bal]");if(!bal)return;var v=norm(bal.textContent)||40110;
 setInterval(function(){v=Math.max(1000,v-5000);bal.textContent=n(v);bal.classList.remove("lv4-flash");void bal.offsetWidth;bal.classList.add("lv4-flash")},3000)}
function go(){css();hide();
 document.querySelectorAll(".mk").forEach(function(mk){var t=(mk.textContent||"");
  if(/(استمارة|استبيان|form|poll)/i.test(t))formLoop(mk);
  if(/(متجر|store|رصيد|balance)/i.test(t))storeLoop(mk)})}
var i=0,iv=setInterval(function(){i++;go();if(i>40)clearInterval(iv)},500);setTimeout(go,1000);
window.addEventListener("hashchange",function(){setTimeout(go,700)});
})();
