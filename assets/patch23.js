(function(){if(window.__pbLive7)return;window.__pbLive7=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function css(){if(document.getElementById("lv7x"))return;var c=document.createElement("style");c.id="lv7x";
c.textContent='.lv7{display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap;margin:0 0 12px;padding:8px 12px;border:1px solid var(--line);border-radius:99px;background:rgba(0,255,94,.06);font-size:11px;color:#cfe8d6}'
+'.lv7 i{width:7px;height:7px;border-radius:50%;background:#00ff5e;box-shadow:0 0 10px #00ff5e;display:inline-block}'
+'.lv7 b{color:#00ff5e;font-weight:800}.lv7 s{text-decoration:none;color:var(--muted)}'
+'@media (prefers-reduced-motion: no-preference){.lv7 i{animation:lv7p 2s ease-in-out infinite}@keyframes lv7p{0%,100%{opacity:1}50%{opacity:.35}}}';
document.head.appendChild(c)}
function pill(){var s={};try{s=(S.pub&&S.pub.stats)||{}}catch(e){}
 if(!s.guilds)return null;var t=new Date();var hm=t.toLocaleTimeString(EN()?"en-US":"ar-EG",{hour:"2-digit",minute:"2-digit"});
 var el=document.createElement("div");el.className="lv7";el.setAttribute("data-lv7","1");
 el.innerHTML='<i></i><b>'+T("متصل الآن","Online now")+'</b><s>·</s><span>'+n(s.guilds)+' '+T("سيرفر","servers")+'</span><s>·</s><span>'+n(s.members)+' '+T("عضو","members")+'</span><s>·</s><span>'+T("آخر تحديث","updated")+' '+hm+'</span>';
 return el}
function go(){css();var v=document.getElementById("view");if(!v)return;
 if(!document.querySelector(".lv7")){var p=pill();if(!p)return;var first=v.firstElementChild;if(first&&first.parentNode===v){v.insertBefore(p,first)}else{v.insertBefore(p,v.firstChild)}}
 var el=document.querySelector(".lv7");if(el&&!el.querySelector("i"))return}
var i=0,iv=setInterval(function(){i++;go();if(i>40)clearInterval(iv)},600);setTimeout(go,1500);
window.addEventListener("hashchange",function(){setTimeout(function(){var old=document.querySelector(".lv7");if(old)old.remove();go()},800)});
})();
