(function(){if(window.__pbLive5)return;window.__pbLive5=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
var ans=[["a***d","ما هي أسعار البريميوم؟"],["s***a","هل يوجد دعم بالعربي؟"],["m***d","كيف أفعّل التذاكر؟"],["k***n","أريد ترقية السيرفر"]];
var ansE=[["a***d","What are the premium prices?"],["s***a","Is there Arabic support?"],["m***d","How do I enable tickets?"],["k***n","I want to upgrade"]];
function css(){if(document.getElementById("lv5x"))return;var c=document.createElement("style");c.id="lv5x";
c.textContent='.lv5-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:6px;background:rgba(0,0,0,.28);transition:opacity .35s ease,transform .35s ease}'
+'.lv5-r b{flex:1;font-weight:700}.lv5-r em{font-style:normal;color:#00ff5e;font-size:11px}.lv5-r span{color:var(--muted);font-size:11px}.lv5-in{opacity:0;transform:translateY(6px)}';
document.head.appendChild(c)}
function chs(){return [].slice.call(document.querySelectorAll(".lp-ch"))}
function head(c){var h=c.querySelector("h2,h3");return h?h.textContent:""}
function formsLoop(){chs().forEach(function(c){if(!/استمار|form/i.test(head(c)))return;var mk=c.querySelector(".mk");if(!mk||mk.getAttribute("data-f5"))return;mk.setAttribute("data-f5","1");if(rm())return;
 var box=mk.querySelector(".lv2")||mk;var i=0;
 setInterval(function(){var a=(EN()?ansE:ans)[i++%4];var row=document.createElement("div");row.className="lv5-r lv5-in";
  row.innerHTML='<span>'+a[0]+'</span><b>'+a[1]+'</b><em>'+T("جديد","new")+'</em>';box.appendChild(row);
  requestAnimationFrame(function(){row.classList.remove("lv5-in")});
  while(box.querySelectorAll(".lv5-r").length>3)box.removeChild(box.querySelector(".lv5-r"))},2400)})}
function discLoop(){chs().forEach(function(c){if(!/ديسكفري|discover/i.test(head(c)))return;var mk=c.querySelector(".mk");if(!mk||mk.getAttribute("data-d5"))return;
 var rows=mk.querySelectorAll(":scope > *");if(rows.length<3)return;mk.setAttribute("data-d5","1");if(rm())return;
 var n=rows.length,i=0;setInterval(function(){var el=rows[i++%n];el.style.transition="opacity .4s ease,transform .4s ease";el.style.opacity="0";el.style.transform="translateY(6px)";
  setTimeout(function(){el.style.opacity="1";el.style.transform="none"},380)},1700)})}
function go(){css();formsLoop();discLoop()}
var i=0,iv=setInterval(function(){i++;go();if(i>40)clearInterval(iv)},600);setTimeout(go,1200);
window.addEventListener("hashchange",function(){setTimeout(go,700)});
})();
