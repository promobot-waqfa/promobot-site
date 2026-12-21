(function(){if(window.__pbPrev)return;window.__pbPrev=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function T(a,b){return EN()?b:a}
function n(v){return Number(v||0).toLocaleString(EN()?"en-US":"ar-EG")}
function pub(){try{return (window.S&&S.pub)||null}catch(e){return null}}
function demo(cmd){
 var p=pub()||{},s=p.stats||{};
 var bar='<div style="height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><i style="display:block;height:100%;width:72%;background:linear-gradient(90deg,#00c94a,#00ff5e)"></i></div>';
 if(/ticket/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("لوحة تذاكر","Ticket panel")+'</div><div class="pv-r"><span>#0412</span><b>'+T("مشكلة في الرتب","Role issue")+'</b><em class="pv-on">'+T("مفتوحة","Open")+'</em></div><button class="pv-b" type="button">'+T("افتح تذكرة","Open a ticket")+'</button><div class="pv-n">'+T("معاينة حية","Live preview")+'</div></div>';
 if(/top|lead|rank/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("المتصدرون","Leaderboard")+'</div><div class="pv-r"><span>1</span><b>Mohammed</b><em class="pv-on">'+n(40110)+'</em></div><div class="pv-r"><span>2</span><b>Lam7a</b><em class="pv-on">'+n(18420)+'</em></div><div class="pv-r"><span>3</span><b>Studio</b><em class="pv-on">'+n(9310)+'</em></div><div class="pv-n">'+T("أسماء تجريبية","Sample names")+'</div></div>';
 if(/give|gift|drop/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("جيف أواي","Giveaway")+'</div><div class="pv-cd" data-cd="3600">01:00:00</div><div class="pv-r"><span>🎁</span><b>Nitro</b><em class="pv-on">'+T("٣٤ مشارك","34 joined")+'</em></div><div class="pv-n">'+T("عدّاد حقيقي","A real countdown")+'</div></div>';
 if(/stat|analytic|chart/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("التحليلات","Analytics")+'</div><div class="pv-k"><b>'+n(s.members||1349)+'</b><span>'+T("عضو","members")+'</span></div><div class="pv-k"><b>'+n(s.guilds||67)+'</b><span>'+T("سيرفر","servers")+'</span></div>'+bar+'<div class="pv-n">'+T("أرقام حقيقية","Real numbers")+'</div></div>';
 if(/protect|guard|raid/i.test(cmd))return '<div class="pv"><div class="pv-t">'+T("الحماية","Protection")+'</div><div class="pv-r"><span>🛡</span><b>Anti-raid</b><em class="pv-on">'+T("مفعّل","On")+'</em></div><div class="pv-r"><span>🔗</span><b>Anti-link</b><em class="pv-on">'+T("مفعّل","On")+'</em></div><div class="pv-n">'+T("معاينة حية","Live preview")+'</div></div>';
 return '<div class="pv"><div class="pv-t">'+T("أوامر","Commands")+'</div><div class="pv-cmd2">'+T("اكتب الأمر في ديسكورد","Type the command in Discord")+'</div><div class="pv-r"><span>/</span><b>'+T("جاهز","Ready")+'</b><em class="pv-on">'+T("متصل","Online")+'</em></div><div class="pv-n">'+T("معاينة حية","Live preview")+'</div></div>';
}
function style(){if(document.getElementById("pvx"))return;var c=document.createElement("style");c.id="pvx";
c.textContent='.pv{padding:12px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,rgba(0,255,94,.07),rgba(0,0,0,.25));font-size:12px}'
+'.pv-t{font-weight:800;margin-bottom:8px;font-size:12px}.pv-r{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px;background:rgba(0,0,0,.25)}'
+'.pv-r span{color:var(--muted);font-size:11px}.pv-r b{font-weight:700;flex:1}.pv-on{font-style:normal;color:#00ff5e;font-size:11px}'
+'.pv-b{margin-top:8px;width:100%;padding:10px;border-radius:10px;border:0;background:var(--neon);color:#001a08;font-weight:800;font-size:12px;cursor:pointer}'
+'.pv-k{display:flex;justify-content:space-between;padding:6px 2px}.pv-k b{font-size:16px}.pv-k span{color:var(--muted);font-size:11px}'
+'.pv-n{margin-top:8px;font-size:10px;color:var(--muted);text-align:center}.pv-cd{font-size:22px;font-weight:800;text-align:center;padding:6px 0;color:#00ff5e}.pv-cmd2{font-family:monospace;font-size:12px;padding:8px;border-radius:8px;background:rgba(0,255,94,.08);margin-bottom:8px}';
document.head.appendChild(c)}
function tick(){var el=document.querySelector(".pv-cd[data-cd]");if(!el)return;var s=+el.getAttribute("data-cd");if(isNaN(s))return;s=Math.max(0,s-1);el.setAttribute("data-cd",s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;el.textContent=(h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(x<10?"0":"")+x}
setInterval(tick,1000);
function wrap(){if(typeof window.featOpen!=="function"||window.featOpen.__pvW)return false;var o=window.featOpen;
var w=function(k){o.apply(this,arguments);try{style();var P=document.getElementById("featPanel");if(!P)return;var mk=P.querySelector(".mk");var d=(typeof featDefs==="function")?featDefs()[k]:null;var cmd=(d&&d.cmd)||"";if(mk)mk.innerHTML=demo(cmd)}catch(e){}};
w.__pvW=1;window.featOpen=w;return true}
var t=0,iv=setInterval(function(){t++;if(wrap()||t>80)clearInterval(iv)},120);setTimeout(wrap,800);
})();
