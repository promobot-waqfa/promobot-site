(function(){if(window.__pbFx9)return;window.__pbFx9=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
var Q=[["ما اسم سيرفرك؟","What is your server name?",[["a***d","Lam7a Studio"],["s***a","RIVER Community"],["m***d","PromoBot"]]],
      ["كم عدد الأعضاء؟","How many members?",[["a***d","١٬٢٤٠"],["s***a","١٩٩"],["m***d","٦٧"]]],
      ["وش المشكلة؟","What is the issue?",[["a***d","التذاكر لا تفتح"],["s***a","الرتب ما تتزامن"],["m***d","أحتاج تفعيل الحماية"]]]];
function css(){if(document.getElementById("fx9x"))return;var c=document.createElement("style");c.id="fx9x";
c.textContent='.fx9-a{display:flex;justify-content:space-between;gap:8px;padding:7px 9px;border:1px solid var(--line);border-radius:9px;margin-bottom:5px;font-size:12px;background:rgba(0,0,0,.26);opacity:0;transform:translateY(4px);animation:fx9i .45s ease forwards}'
+'.fx9-a b{font-weight:700}.fx9-q{font-size:11px;color:var(--muted);margin-bottom:7px}'
+'@keyframes fx9i{to{opacity:1;transform:none}}'
+'@media (prefers-reduced-motion: reduce){.fx9-a{opacity:1;transform:none;animation:none}}';
document.head.appendChild(c)}
function chap(){var out=null;document.querySelectorAll(".lp-ch").forEach(function(c){var h=c.querySelector("h2,h3");if(h&&/استمار|form/i.test(h.textContent))out=c});return out}
function paint(i){var c=chap();if(!c)return;var mk=c.querySelector(".mk");if(!mk)return;
 var q=Q[i%Q.length];var rows="";
 for(var k=0;k<q[2].length;k++){rows+='<div class="fx9-a" style="animation-delay:'+(k*220)+'ms"><span>'+q[2][k][0]+'</span><b>'+q[2][k][1]+'</b></div>'}
 mk.innerHTML='<div class="fx9-q">'+T("سؤال "+(i%Q.length+1)+" · نص","Question "+(i%Q.length+1)+" · text")+' — '+T(q[0],q[1])+'</div>'+rows}
function start(){css();if(rm()){paint(0);return}var i=0;paint(i);setInterval(function(){i++;paint(i)},6000)}
var iv=setInterval(function(){if(chap()){clearInterval(iv);start()}},600);setTimeout(start,1500);
})();
