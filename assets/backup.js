/* PromoBot النسخ الاحتياطي: عنصر بالقائمة + صفحة #/backup — مالك السيرفر فقط */
function bkT(a,b){ return (typeof LANG!=="undefined"&&LANG==="en")?b:a; }
var BK={items:[],job:null,max:10,busy:false,owner:true,loaded:false,poll:null};
function bkEsc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c];}); }
function bkSleep(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }
function bkDate(ms){ try{ return new Date(Number(ms)).toLocaleString((typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en-GB",{dateStyle:"medium",timeStyle:"short"}); }catch(e){ return "—"; } }

function bkNavPaint(){
  var e=document.getElementById("navBackup"); if(!e) return;
  e.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/><path d="M12 8v4l3 2"/></svg><span>'+bkT("النسخ الاحتياطي","Backups")+'</span><span class="ar">'+bkT("نسخ واستعادة","Save & restore")+'</span>';
}
function bkInstallNav(){
  var e=document.getElementById("navBackup");
  if(!e){
    var a=document.getElementById("navAutomsg")||document.getElementById("navForms")||document.getElementById("navCmds");
    if(!a||!a.parentNode) return;
    e=document.createElement("a"); e.className="nav-item"; e.id="navBackup"; e.href="#/backup";
    a.parentNode.insertBefore(e,a.nextSibling);
  }
  bkNavPaint();
}
function bkNavActive(){
  var e=document.getElementById("navBackup"); if(!e) return;
  var h=(location.hash||"").replace(/^#/,"");
  if(h.indexOf("/backup")===0) e.classList.add("active"); else e.classList.remove("active");
}

function bkCard(inner,extra){ return '<div class="card pad fade" style="margin-bottom:12px"'+(extra||'')+'>'+inner+'</div>'; }

function bkProgressHTML(job){
  if(!job) return "";
  var pct=job.total?Math.min(100,Math.round((job.done/job.total)*100)):0;
  var running=job.state==="running";
  var color=running?"var(--neon)":(job.state==="error"?"#ff9b9b":"var(--neon)");
  return '<div style="border:1px solid var(--line);border-radius:13px;padding:12px;margin-top:10px;background:rgba(0,255,94,.04)">'
    +'<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px"><b style="color:'+color+'">'+(running?bkT("جاري الاستعادة…","Restoring…"):(job.state==="error"?bkT("توقفت الاستعادة","Restore stopped"):bkT("اكتملت الاستعادة","Restore finished")))+'</b><span style="color:var(--muted)">'+bkEsc(job.phase||"")+' · '+Number(job.done||0)+'/'+Number(job.total||0)+'</span></div>'
    +'<div style="height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+color+';transition:width .4s ease"></div></div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;font-size:11.5px;color:var(--muted)">'
    +'<span>➕ '+bkT("أُنشئ","created")+': '+(job.created&&job.created.roles||0)+' '+bkT("رول","roles")+' · '+(job.created&&job.created.channels||0)+' '+bkT("قناة","channels")+' · '+(job.created&&job.created.categories||0)+' '+bkT("كاتيجوري","categories")+' · '+(job.created&&job.created.overwrites||0)+' '+bkT("صلاحية","overwrites")+'</span>'
    +'<span>✅ '+bkT("موجود مسبقاً","kept")+': '+(job.skipped&&job.skipped.roles||0)+' '+bkT("رول","roles")+' · '+(job.skipped&&job.skipped.channels||0)+' '+bkT("قناة","channels")+'</span>'
    +'<span>🗑️ '+bkT("حُذف: لا شيء","deleted: nothing")+'</span>'
    +'</div>'
    +((job.failed&&job.failed.length)?'<div style="margin-top:8px;font-size:11.5px;color:#ff9b9b">'+bkT("تعذّر","failed")+' '+job.failed.length+': '+bkEsc(job.failed.slice(0,4).join(" • "))+'</div>':"")
    +'</div>';
}

function bkListHTML(){
  if(!BK.loaded) return '<div class="skel" style="height:80px"></div>';
  var l=BK.items||[];
  if(!l.length) return '<div style="font-size:12.5px;color:var(--muted)">'+bkT("ما فيه نسخ بعد. اضغط «نسخة جديدة» فوق.","No backups yet. Use “New backup” above.")+'</div>';
  return l.map(function(b){
    return '<div style="border:1px solid var(--line);border-radius:13px;padding:12px;margin-bottom:8px">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'
      +  '<b style="font-size:13.5px">'+bkEsc(b.name||b.id)+'</b>'
      +  '<span style="font-size:11px;color:var(--muted)">'+bkEsc(b.id)+' · '+bkDate(b.at)+'</span>'
      +'</div>'
      +'<div style="margin-top:8px;font-size:11.5px;color:var(--muted)">🎭 '+Number(b.roles||0)+' '+bkT("رول","roles")+' · 📁 '+Number(b.categories||0)+' '+bkT("كاتيجوري","categories")+' · 💬 '+Number(b.channels||0)+' '+bkT("قناة","channels")+' · 🛡️ '+Number(b.overwrites||0)+' '+bkT("صلاحية","overwrites")+(b.hasIcon?' · 🖼️ '+bkT("صورة","icon"):"")+'</div>'
      +'<div class="tk-actions" style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">'
      +  '<button class="btn btn-primary" data-bk-restore="'+bkEsc(b.id)+'" style="width:auto;padding:9px 18px">'+bkT("استعادة آمنة","Safe restore")+'</button>'
      +  '<button class="btn btn-ghost" data-bk-del="'+bkEsc(b.id)+'" style="width:auto;color:#ff9b9b">'+bkT("حذف","Delete")+'</button>'
      +'</div></div>';
  }).join("");
}

function viewBackup(){
  var h='<div class="head"><div><h2>'+bkT("النسخ الاحتياطي","Server backups")+'</h2><p>'+bkT("احفظ إعداد سيرفرك كامل واسترجعه في أي وقت — بدون حذف شيء موجود.","Save your server's full setup and restore it any time — without deleting anything that exists.")+'</p></div>'+guildTargetChip()+'</div>';
  if(!S.me) return h+'<div class="card empty">'+t("needs_login")+'</div>';
  if(!S.protGuild) return h+'<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">'+t("tickets_pick_server")+'</p><a class="btn btn-primary" href="#/servers">'+t("nav_servers")+'</a></div>';
  return h
    +'<div id="bkNotice"></div>'
    +bkCard('<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><b style="font-size:14px">'+bkT("نسخة جديدة","New backup")+'</b><div style="font-size:11.5px;color:var(--muted);margin-top:4px">'+bkT("الرولات بصلاحياتها وألوانها وترتيبها، الكاتيجوري، القنوات بإعداداتها وصلاحياتها، اسم السيرفر وصورته. الحد ","Roles with permissions, colours and order, categories, channels with settings and permission overwrites, server name and icon. Limit ")+'<b style="color:var(--neon)">'+BK.max+'</b> '+bkT("نسخ.","backups.")+'</div></div><button class="btn btn-primary" id="bkCreate" style="width:auto;padding:11px 22px">'+bkT("نسخة جديدة","New backup")+'</button></div><div id="bkMsg" style="font-size:12px;color:var(--muted);margin-top:8px"></div><div id="bkJob"></div>')
    +bkCard('<b style="font-size:14px">'+bkT("نسخك المحفوظة","Your backups")+'</b><div id="bkList" style="margin-top:12px"></div>');
}

function bkMsg(x,bad){ var m=document.getElementById("bkMsg"); if(!m) return; m.textContent=x||""; m.style.color=bad?"#ff9b9b":"var(--muted)"; }
function bkNotice(text){ var n=document.getElementById("bkNotice"); if(n) n.innerHTML=text?('<div class="card" style="border-color:rgba(255,155,155,.4);margin-bottom:12px;padding:12px;font-size:12.5px;color:#ff9b9b">'+text+'</div>'):""; }
function bkRenderJob(){ var j=document.getElementById("bkJob"); if(j) j.innerHTML=bkProgressHTML(BK.job); }

async function bkJob(kind,payload,ms){
  var gid=String(S.protGuild||"");
  var body={kind:kind,payload:Object.assign({actorId:(S.me&&S.me.id)||"",guildId:gid},payload||{})};
  var r=await api("/api/control?guildId="+encodeURIComponent(gid),{method:"POST",body:JSON.stringify(body)});
  if(!r.ok||!r.data||!r.data.job) return {ok:false,error:(r.data&&r.data.error)||"request_failed"};
  var id=r.data.job, t0=Date.now();
  while(Date.now()-t0<(ms||90000)){
    await bkSleep(1500);
    try{
      var st=await api("/api/job/"+id); var d=st.data||{};
      if(d.status&&d.status!=="pending"&&d.status!=="running"){
        var res=d.result||null;
        var bad=d.error||(res&&res.ok===false?(res.error||"failed"):null);
        return {ok:!bad,error:bad,result:res};
      }
    }catch(e){}
  }
  return {ok:false,error:"timeout"};
}

async function bkReadSettings(){
  try{
    var r=await api("/api/feat/settings?guild="+encodeURIComponent(String(S.protGuild||"")));
    var s=(r.ok&&r.data&&r.data.settings)||null;
    var b=s&&s.backup;
    if(b&&Array.isArray(b.list)){ BK.items=b.list; BK.loaded=true; }
    if(b&&b.job) BK.job=b.job;
    return b||null;
  }catch(e){ return null; }
}

async function bkLoad(){
  BK.loaded=false;
  var l=document.getElementById("bkList"); if(l) l.innerHTML='<div class="skel" style="height:80px"></div>';
  await bkReadSettings();
  bkListPaint(); bkRenderJob();
  // تحقق المالك من البوت نفسه (المصدر الحقيقي)، وتحديث القائمة
  var r=await bkJob("control_backup_list",{},60000);
  if(!r.ok){
    if(r.error==="owner_only"){
      BK.owner=false;
      bkNotice(bkT("النسخ الاحتياطي لمالك السيرفر فقط.","Backups are for the server owner only."));
      var c=document.getElementById("bkCreate"); if(c) c.style.display="none";
    } else {
      bkMsg(bkT("تعذّر التحميل: ","Load failed: ")+String(r.error||""),true);
    }
    BK.loaded=true; bkListPaint(); return;
  }
  BK.owner=true; bkNotice("");
  var c2=document.getElementById("bkCreate"); if(c2) c2.style.display="";
  BK.items=(r.result&&r.result.backups)||[];
  BK.max=(r.result&&r.result.max)||10;
  BK.loaded=true; bkListPaint();
  if(BK.job&&BK.job.state==="running") bkStartPolling();
}

function bkListPaint(){
  var b=document.getElementById("bkList"); if(!b) return;
  b.innerHTML=bkListHTML();
  Array.prototype.slice.call(b.querySelectorAll("[data-bk-restore]")).forEach(function(x){ x.onclick=function(){ bkConfirmRestore(x.getAttribute("data-bk-restore")); }; });
  Array.prototype.slice.call(b.querySelectorAll("[data-bk-del]")).forEach(function(x){ x.onclick=function(){ bkConfirmDelete(x.getAttribute("data-bk-del")); }; });
}

function bkStartPolling(){
  if(BK.poll) return;
  BK.poll=setInterval(async function(){
    await bkReadSettings(); bkRenderJob();
    if(!BK.job||BK.job.state!=="running"){
      clearInterval(BK.poll); BK.poll=null;
      if(BK.job&&BK.job.state==="done") bkMsg(bkT("اكتملت الاستعادة — راجع التفاصيل فوق.","Restore finished — details above."));
      if(BK.job&&BK.job.state==="error") bkMsg(bkT("توقفت الاستعادة: ","Restore stopped: ")+String(BK.job.error||""),true);
    }
  },2000);
}

function bkModal(html){
  var wrap=document.getElementById("modalWrap"), modal=document.getElementById("modal");
  if(!wrap||!modal) return null;
  wrap.classList.add("on");
  modal.innerHTML=html;
  return modal;
}
function bkCloseModal(){ var wrap=document.getElementById("modalWrap"); if(wrap) wrap.classList.remove("on"); }

async function bkCreate(){
  if(BK.busy) return; BK.busy=true;
  var btn=document.getElementById("bkCreate"), old=btn?btn.textContent:"";
  if(btn){ btn.disabled=true; btn.textContent=bkT("جارٍ الحفظ…","Saving…"); }
  bkMsg(bkT("يجهّز النسخة… (البوت يستلم الطلب خلال ثوانٍ)","Preparing the backup… (the bot picks the request up within seconds)"));
  var r=await bkJob("control_backup_save",{},120000);
  BK.busy=false;
  if(btn){ btn.disabled=false; btn.textContent=old; }
  if(!r.ok){ bkMsg(bkT("فشل الحفظ: ","Save failed: ")+String(r.error||""),true); return; }
  BK.items=(r.result&&r.result.list)||BK.items;
  BK.loaded=true; bkListPaint();
  bkMsg(bkT("تم حفظ النسخة.","Backup saved."));
}

function bkConfirmDelete(id){
  var b=(BK.items||[]).filter(function(x){ return String(x.id)===String(id); })[0]||{id:id};
  var m=bkModal('<h3>'+bkT("حذف النسخة","Delete backup")+'</h3><div class="sub">'+bkEsc(b.name||id)+' · '+bkEsc(id)+'</div>'
    +'<p style="font-size:12.5px;color:var(--muted);margin-top:10px">'+bkT("تُحذف النسخة نهائيًا من مخزن البوت. السيرفر نفسه ما يتأثر.","The backup is deleted from the bot's storage. Your server is not touched.")+'</p>'
    +'<div class="actions" style="margin-top:14px;display:flex;gap:8px"><button class="btn btn-ghost" data-bk-close>'+bkT("إلغاء","Cancel")+'</button><button class="btn btn-primary" id="bkDelGo" style="background:#ff6b6b;color:#2a0000">'+bkT("حذف النسخة","Delete backup")+'</button></div>');
  if(!m) return;
  m.querySelector("[data-bk-close]").onclick=bkCloseModal;
  m.querySelector("#bkDelGo").onclick=async function(){
    var go=m.querySelector("#bkDelGo"); go.disabled=true; go.textContent=bkT("جارٍ الحذف…","Deleting…");
    var r=await bkJob("control_backup_delete",{id:id},90000);
    bkCloseModal();
    if(!r.ok){ bkMsg(bkT("فشل الحذف: ","Delete failed: ")+String(r.error||""),true); return; }
    BK.items=(r.result&&r.result.list)||BK.items.filter(function(x){ return String(x.id)!==String(id); });
    bkListPaint(); bkMsg(bkT("تم حذف النسخة.","Backup deleted."));
  };
}

function bkConfirmRestore(id){
  var b=(BK.items||[]).filter(function(x){ return String(x.id)===String(id); })[0]||{id:id};
  var m=bkModal('<h3>'+bkT("استعادة آمنة","Safe restore")+'</h3><div class="sub">'+bkEsc(b.name||id)+' · '+bkEsc(id)+'</div>'
    +'<div style="border:1px solid rgba(0,255,94,.35);border-radius:12px;padding:11px 12px;margin-top:12px;font-size:12.5px;line-height:1.9">'
    +'<b style="color:var(--neon)">'+bkT("الوضع الآمن — بدون حذف","Safe mode — nothing is deleted")+'</b><br>'
    +bkT("يُنشئ الرولات والكاتيجوري والقنوات الناقصة فقط، ويضيف صلاحيات الرولات الناقصة على القنوات الموجودة. كل قناة ورول موجود يبقى كما هو.","Creates only the missing roles, categories and channels, and adds missing role overwrites to existing channels. Everything that already exists stays exactly as it is.")+'</div>'
    +'<label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-size:12.5px;color:var(--muted)"><input type="checkbox" id="bkIdentity" />'+bkT("أيضًا أعِد اسم السيرفر وصورته من النسخة","Also restore the server name and icon from the backup")+'</label>'
    +'<div class="actions" style="margin-top:14px;display:flex;gap:8px"><button class="btn btn-ghost" data-bk-close>'+bkT("إلغاء","Cancel")+'</button><button class="btn btn-primary" id="bkGo">'+bkT("ابدأ الاستعادة","Start restore")+'</button></div>');
  if(!m) return;
  m.querySelector("[data-bk-close]").onclick=bkCloseModal;
  m.querySelector("#bkGo").onclick=async function(){
    var go=m.querySelector("#bkGo"), idChk=m.querySelector("#bkIdentity");
    go.disabled=true; go.textContent=bkT("جارٍ البدء…","Starting…");
    var r=await bkJob("control_backup_restore_start",{id:id,setIdentity:!!(idChk&&idChk.checked)},90000);
    bkCloseModal();
    if(!r.ok){ bkMsg(bkT("تعذّر بدء الاستعادة: ","Could not start: ")+String(r.error||""),true); return; }
    BK.job=(r.result&&r.result.job)||{state:"running",phase:"بداية",done:0,total:0};
    bkRenderJob(); bkMsg(bkT("الاستعادة تشتغل الآن — التقدم فوق. لا تحذف البوت أثناءها.","The restore is running — progress above. Do not remove the bot while it runs."));
    bkStartPolling();
  };
}

function bindBackup(){
  bkNavPaint(); bkNavActive();
  var c=document.getElementById("bkCreate");
  if(!c) return;
  c.onclick=bkCreate;
  bkLoad();
}

(function(){
  try{ bkInstallNav(); }catch(e){}
  try{
    if(typeof window.render==="function"&&!window.render.__bkW){
      var o=window.render;
      var w=function(){
        var h=(location.hash||"").replace(/^#/,"");
        if(h.indexOf("/backup")===0){
          try{ currentRoute="backup"; }catch(e){}
          var v=document.getElementById("view");
          if(v) v.innerHTML=viewBackup();
          bkInstallNav(); bkNavActive();
          try{ bindBackup(); }catch(e){}
          return;
        }
        return o.apply(this,arguments);
      };
      w.__bkW=1; window.render=w;
    }
  }catch(e){}
  try{ window.addEventListener("hashchange",bkNavActive); }catch(e){}
})();
