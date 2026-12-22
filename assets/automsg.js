/* PromoBot auto-messages: sidebar item + #/automsg */
function amT(a,b){ return (typeof LANG!=="undefined"&&LANG==="en")?b:a; }
var AM={items:null,chans:null,busy:false};
function amNavPaint(){var e=document.getElementById("navAutomsg");if(!e)return;e.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 5h16v11H9l-5 4z"/></svg><span>'+amT("الرسائل التلقائية","Auto messages")+'</span><span class="ar">'+amT("رد تلقائي","Auto reply")+'</span>';}
function amInstallNav(){var e=document.getElementById("navAutomsg");if(!e){var a=document.getElementById("formsSub")||document.getElementById("navForms");if(!a||!a.parentNode)return;e=document.createElement("a");e.className="nav-item";e.id="navAutomsg";e.href="#/automsg";a.parentNode.insertBefore(e,a.nextSibling);}amNavPaint();}
function amNavActive(){var e=document.getElementById("navAutomsg");if(!e)return;var h=(location.hash||"").replace(/^#/,"");if(h.indexOf("/automsg")===0)e.classList.add("active");else e.classList.remove("active");}
function amChansHTML(){
  var l=AM.chans||[];
  if(!l.length)return '<span style="font-size:12px;color:var(--muted)">'+amT("ما لقيت قنوات.","No channels.")+'</span>';
  return l.map(function(c){return '<label style="display:flex;align-items:center;gap:8px;margin:0;font-size:12.5px;padding:6px 8px;border:1px solid var(--line);border-radius:9px;cursor:pointer"><input type="checkbox" value="'+esc(c.id)+'" style="accent-color:var(--neon)"><span>#'+esc(c.name||c.id)+'</span></label>';}).join("");
}
function viewAutomsg(){
  var h='<div class="head"><div><h2>'+amT("الرسائل التلقائية","Auto messages")+'</h2><p>'+amT("رسالة تنزل مع كل رسالة في القنوات المختارة، بدون رد أو منشن.","Posted with every message in the chosen channels.")+'</p></div>'+guildTargetChip()+'</div>';
  if(!S.me)return h+'<div class="card empty">'+t("needs_login")+'</div>';
  if(!S.protGuild)return h+'<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">'+t("tickets_pick_server")+'</p><a class="btn btn-primary" href="#/servers">'+t("nav_servers")+'</a></div>';
  return h+'<div class="card pad fade" style="margin-bottom:12px"><b style="font-size:14px">'+amT("قاعدة جديدة","New rule")+'</b><label class="lbl">'+amT("القنوات","Channels")+'</label><div id="amChans" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:6px;max-height:230px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:10px">'+amChansHTML()+'</div><label class="lbl">'+amT("النص","Text")+'</label><input class="inp" id="amText" maxlength="1800"><label class="lbl">'+amT("رابط صورة أو فيديو (اختياري)","Media link (optional)")+'</label><input class="inp" id="amMedia" type="url" placeholder="https://..."><label class="lbl">'+amT("التكرار بالثواني (0 = مع كل رسالة)","Repeat seconds (0 = every message)")+'</label><input class="inp" id="amCd" type="number" min="0" max="86400" value="0"><div class="tk-actions" style="margin-top:14px"><button class="btn btn-primary" id="amSave" style="width:auto;padding:11px 24px">'+amT("حفظ القاعدة","Save rule")+'</button><span id="amMsg" style="font-size:12px;color:var(--muted)"></span></div></div><div class="card pad fade"><b style="font-size:14px">'+amT("القواعد الحالية","Current rules")+'</b><div id="amList" style="margin-top:12px"><div class="skel" style="height:76px"></div></div></div>';
}
function amMsg(x,bad){var m=document.getElementById("amMsg");if(m){m.textContent=x||"";m.style.color=bad?"#ff9b9b":"var(--muted)";}}
function amName(id){var l=AM.chans||[];for(var i=0;i<l.length;i++)if(String(l[i].id)===String(id))return "#"+(l[i].name||l[i].id);return "#"+id;}
function amList(){
  var b=document.getElementById("amList");if(!b)return;var it=AM.items||[];
  if(!it.length){b.innerHTML='<div style="font-size:12.5px;color:var(--muted)">'+amT("ما فيه قواعد بعد.","No rules yet.")+'</div>';return;}
  b.innerHTML=it.map(function(r,i){var on=r.on!==false,cd=Number(r.cooldownSec)||0;return '<div style="border:1px solid var(--line);border-radius:13px;padding:12px;margin-bottom:8px"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span style="font-size:11px;font-weight:700;border:1px solid var(--line);border-radius:999px;padding:3px 9px;color:'+(on?"var(--neon)":"var(--muted)")+'">'+(on?"▶ "+amT("مشتغلة","On"):"⏸ "+amT("متوقفة","Paused"))+'</span><span style="font-size:11.5px;color:var(--muted)">'+esc((r.channels||[]).map(amName).join(" "))+'</span></div>'+(r.text?'<div style="margin-top:8px;font-size:13.5px;white-space:pre-wrap">'+esc(r.text)+'</div>':'')+'<div style="margin-top:7px;font-size:11.5px;color:var(--muted)">'+(r.media?esc(r.media)+" · ":"")+amT("التكرار","Repeat")+": "+(cd?cd:amT("كل رسالة","every"))+'</div><div class="tk-actions" style="margin-top:10px"><button class="btn btn-ghost" data-t="'+i+'" style="width:auto">'+(on?amT("إيقاف","Pause"):amT("تشغيل","On"))+'</button><button class="btn btn-ghost" data-d="'+i+'" style="width:auto;color:#ff9b9b">'+amT("حذف","Delete")+'</button></div></div>';}).join("");
  b.querySelectorAll("[data-t]").forEach(function(x){x.onclick=function(){amToggle(Number(x.getAttribute("data-t")),x);};});
  b.querySelectorAll("[data-d]").forEach(function(x){x.onclick=function(){amRemove(Number(x.getAttribute("data-d")),x);};});
}
async function amLoad(){
  var gid=String(S.protGuild||"");
  if(!(S.tkAssets&&String(S.tkAssetsFor||"")===gid)){try{await loadTkAssets(gid);}catch(_){}}
  AM.chans=(S.tkAssets&&S.tkAssets.channels)||[];
  var b=document.getElementById("amChans");if(b)b.innerHTML=amChansHTML();
  var r=await featJob("am_list",{});
  if(!r.ok){var l=document.getElementById("amList");if(l)l.innerHTML='<div style="font-size:12.5px;color:#ff9b9b">'+amT("تعذر التحميل","Load failed")+' '+esc(r.error||"")+'</div>';return;}
  AM.items=(r.result&&r.result.items)||[];amList();
}
async function amSave2(next,note){
  if(AM.busy)return false;AM.busy=true;
  var btn=document.getElementById("amSave"),o=btn?btn.textContent:"";
  if(btn){btn.disabled=true;btn.textContent=amT("جارٍ الحفظ…","Saving…");}
  var r=await featJob("am_save",{items:next});
  AM.busy=false;if(btn){btn.disabled=false;btn.textContent=o;}
  if(!r.ok){amMsg(amT("فشل الحفظ: ","Save failed: ")+(r.error||""),true);return false;}
  AM.items=(r.result&&r.result.items)||next;amList();amMsg(note||amT("تم الحفظ.","Saved."));return true;
}
async function amSaveRule(){
  var ch=Array.prototype.slice.call(document.querySelectorAll("#amChans input:checked")).map(function(x){return x.value;});
  var tE=document.getElementById("amText"),mE=document.getElementById("amMedia"),cE=document.getElementById("amCd");
  var tx=tE?tE.value.trim():"",md=mE?mE.value.trim():"",cd=Math.max(0,Math.min(86400,Number(cE?cE.value:0)||0));
  if(!ch.length)return amMsg(amT("اختر قناة على الأقل.","Pick a channel."),true);
  if(!tx&&!/^https?:\/\//.test(md))return amMsg(amT("لازم نص أو رابط.","Text or link needed."),true);
  var ok=await amSave2((AM.items||[]).concat([{channels:ch,text:tx,media:/^https?:\/\//.test(md)?md:"",on:true,cooldownSec:cd}]),amT("تم حفظ القاعدة.","Rule saved."));
  if(ok){if(tE)tE.value="";if(mE)mE.value="";if(cE)cE.value="0";Array.prototype.slice.call(document.querySelectorAll("#amChans input:checked")).forEach(function(x){x.checked=false;});}
}
async function amToggle(i,b){var it=(AM.items||[]).slice();if(!it[i])return;it[i]=Object.assign({},it[i],{on:it[i].on===false});if(b)b.disabled=true;await amSave2(it,amT("تم التحديث.","Updated."));}
async function amRemove(i,b){var it=(AM.items||[]).slice();if(!it[i])return;it.splice(i,1);if(b)b.disabled=true;await amSave2(it,amT("تم الحذف.","Deleted."));}
function bindAutomsg(){amNavPaint();amNavActive();var s=document.getElementById("amSave");if(!s)return;s.onclick=amSaveRule;amLoad();}
(function(){
  try{amInstallNav();}catch(_){}
  try{if(typeof window.render==="function"&&!window.render.__amW){var o=window.render;var w=function(){var h=(location.hash||"").replace(/^#/,"");if(h.indexOf("/automsg")===0){try{currentRoute="automsg";}catch(_){}var v=document.getElementById("view");if(v)v.innerHTML=viewAutomsg();amInstallNav();amNavActive();try{bindAutomsg();}catch(_){}return;}return o.apply(this,arguments);};w.__amW=1;window.render=w;}}catch(_){}
  try{window.addEventListener("hashchange",amNavActive);}catch(_){}
  try{var p=window.applyLang;if(typeof p==="function"&&!p.__amW){var q=function(){var r=p.apply(this,arguments);try{amNavPaint();}catch(_){}return r;};q.__amW=1;window.applyLang=q;}}catch(_){}
  try{var h=(location.hash||"").replace(/^#/,"");if(h.indexOf("/automsg")===0&&typeof window.render==="function")window.render();}catch(_){}
})();
