(function(){if(window.__pbFx6)return;window.__pbFx6=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function pub(){try{return (S.pub&&S.pub.guilds)||[]}catch(e){return[]}}
function stats(){try{return (S.pub&&S.pub.stats)||{}}catch(e){return{}}}
function css(){if(document.getElementById("fx6x"))return;var c=document.createElement("style");c.id="fx6x";
c.textContent='.fx-r{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px;background:rgba(0,0,0,.28)}'
+'.fx-r b{flex:1;font-weight:700;font-size:12px}.fx-r span{font-size:11px;color:var(--muted)}.fx-r em{font-style:normal;font-size:11px;color:#00ff5e}'
+'.fx-bars{display:flex;align-items:flex-end;gap:5px;height:74px;margin-top:8px}.fx-bars i{flex:1;background:linear-gradient(180deg,#00ff5e,#00c94a);border-radius:4px 4px 0 0;transition:height .5s ease}'
+'.fx-q{font-size:11px;color:var(--muted);margin-bottom:6px}.fx-a{display:flex;justify-content:space-between;padding:6px 8px;border:1px solid var(--line);border-radius:9px;margin-bottom:5px;font-size:12px}'
+'.fx-a b{font-weight:700}.fx-tot{font-size:10px;color:var(--muted);margin-top:6px;text-align:center}';
document.head.appendChild(c)}
function chBy(re){var out=null;document.querySelectorAll(".lp-ch").forEach(function(c){var h=c.querySelector("h2,h3");if(h&&re.test(h.textContent))out=c});return out}
function disc(){var c=chBy(/ديسكفري|discover/i);if(!c)return;var mk=c.querySelector(".mk");if(!mk)return;
 var gs=pub().slice().sort(function(a,b){return b.members-a.members});if(gs.length<3)return;
 if(!mk.getAttribute("data-fx6d")){mk.setAttribute("data-fx6d","1");mk.innerHTML='<div class="fx-d" style="font-size:11px;color:var(--muted);margin-bottom:6px">'+T("سيرفرات عامة","Public servers")+'</div><div class="fx-list"></div>'}
 if(rm())return;var list=mk.querySelector(".fx-list");var k=0;
 function draw(){var rows="";for(var i=0;i<3;i++){var g=gs[(k+i)%gs.length];if(!g)continue;rows+='<div class="fx-r"><span>'+(k+i+1)+'</span><b>'+String(g.name||"").slice(0,18)+'</b><span>'+T("أعضاء","members")+'</span><em>'+n(g.members)+'</em></div>'}
  list.innerHTML=rows;k=(k+1)%gs.length}
 draw();setInterval(draw,2500)}
function ana(){var c=chBy(/تحليلات|analytic/i);if(!c)return;var mk=c.querySelector(".mk");if(!mk)return;
 if(!mk.getAttribute("data-fx6a")){mk.setAttribute("data-fx6a","1");
  mk.innerHTML='<div style="font-size:11px;color:var(--muted)">'+T("تحليلات","Analytics")+'</div><div class="fx-bars" id="fxbars"></div><div class="fx-tot" id="fxtot"></div>'}
 if(rm())return;var bars=mk.querySelector("#fxbars"),tot=mk.querySelector("#fxtot");var s=stats();var t=0;
 function draw(){var hs="";for(var i=0;i<7;i++){var v=30+Math.round(45*Math.abs(Math.sin((t+i)/2.2)));hs+='<i style="height:'+v+'%"></i>'}
  bars.innerHTML=hs;tot.textContent=T("الأعضاء ","Members ")+n(s.members||0)+" · "+T("السيرفرات ","Servers ")+n(s.guilds||0);t++}
 draw();setInterval(draw,2200)}
var QS=[[ "ما اسم سيرفرك؟","What is your server name?"],["كم عدد الأعضاء؟","How many members?"],["وش المشكلة؟","What is the issue?"]];
var AS=[["a***d","Lam7a Studio"],["s***a","1,240"],["m***d","التذاكر لا تفتح"]];
function forms(){var c=chBy(/استمار|form/i);if(!c)return;var mk=c.querySelector(".mk");if(!mk)return;
 if(!mk.getAttribute("data-fx6f")){mk.setAttribute("data-fx6f","1");mk.innerHTML='<div class="fx-q" id="fxq"></div><div id="fxa"></div>'}
 if(rm())return;var q=mk.querySelector("#fxq"),a=mk.querySelector("#fxa");var i=0,j=0;
 function nextQ(){i=(i+1)%QS.length;a.innerHTML="";j=0;q.textContent=T("سؤال "+(i+1)+" · نص","Question "+(i+1)+" · text")+" — "+T(QS[i][0],QS[i][1])}
 function addA(){var row=document.createElement("div");row.className="fx-a";row.innerHTML='<span>'+AS[j%3][0]+'</span><b>'+AS[j%3][1]+'</b>';a.appendChild(row);j++;if(a.children.length>2)setTimeout(nextQ,1200)}
 nextQ();setTimeout(addA,600);setInterval(addA,2400)}
function go(){css();disc();ana();forms()}
var i=0,iv=setInterval(function(){i++;go();if(i>25)clearInterval(iv)},700);setTimeout(go,1200);
})();
