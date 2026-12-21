function bindDiscovery(){
  const msg=(t)=>{ const m=$("dcMsg"); if(m) m.textContent=t; };
  const pub=$("dcPublish");
  if(pub) pub.onclick=async()=>{
    pub.disabled=true; msg("جارٍ النشر…");
    const r=await api("/api/discovery",{method:"POST",body:JSON.stringify({guild:S.protGuild,tagline:($("dcTag")||{}).value||"",invite:($("dcInv")||{}).value||""})});
    pub.disabled=false;
    if(!r.ok){
      const e=(r.data&&r.data.error)||"";
      const why=(r.data&&r.data.why)||"";
      msg(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":
        (e==="bad_invite"?"رابط الدعوة غير صحيح — الصقه كامل: https://discord.gg/xxxx":
        (e==="invite_mismatch"?"هذي الدعوة تخص سيرفر ثاني، انشر دعوة سيرفرك أنت.":
        (e==="invite_invalid"?(why==="expired"?"الدعوة منتهية — سوِّ دعوة جديدة وانشرها.":"الدعوة غير صالحة أو منتهية — سوِّ دعوة جديدة."):
        "فشل النشر ("+r.status+")"))));
      return;
    }
    msg("تم النشر — سيرفرك ظهر في القائمة.");
    await loadDiscovery(); $("view").innerHTML=viewDiscovery(); bindDiscovery();
  };
  const del=$("dcDelist");
  if(del) del.onclick=async()=>{
    del.disabled=true; msg("جارٍ الإزالة…");
    const r=await api("/api/discovery",{method:"POST",body:JSON.stringify({guild:S.protGuild,delist:true})});
    del.disabled=false; msg(r.ok?"تمت الإزالة.":"فشل الإزالة ("+r.status+")");
    if(r.ok){ await loadDiscovery(); $("view").innerHTML=viewDiscovery(); bindDiscovery(); }
  };
  const bo=$("dcBoost");
  if(bo) bo.onclick=async()=>{
    bo.disabled=true; msg("جارٍ رفع الترتيب…");
    const r=await api("/api/discovery/boost",{method:"POST",body:JSON.stringify({guild:S.protGuild,points:1})});
    bo.disabled=false;
    if(!r.ok){ msg(r.status===402?"ما عندك دايموند كافي (50 للنقطة).":(r.data&&r.data.error==="not_listed"?"انشر سيرفرك أول.":"فشل ("+r.status+")")); return; }
    msg("تم — نقطة إضافية. رصيدك: "+fmt((r.data&&r.data.diamonds)||0));
    await loadMe(true).catch(()=>{}); await loadDiscovery(); $("view").innerHTML=viewDiscovery(); bindDiscovery();
  };
}

function viewStore(){
  const head=`<div class="head"><div><h2>${t("store_title")}</h2><p>${t("store_sub")}</p></div><span class="count">${fmt((S.store||[]).length)}</span></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  const list=S.store||[];
  if(!list.length) return head+`<div class="card empty">${t("store_empty")}</div>`;
  const cards=list.map(p=>`<div class="card pad prod">
      <div class="pname">${esc(p.name)}</div>
      ${p.desc?`<div class="pdesc">${esc(p.desc)}</div>`:""}
      <div class="pprice"><span class="diamond" style="border-radius:3px"></span>${fmt(p.total)}</div>
      <div class="pmeta">${t("store_seller")}: <a href="https://discord.com/users/${esc(p.seller_id)}" target="_blank" rel="noopener" style="color:var(--neon)">${esc(p.seller_name||p.seller_id)}</a> · ${t("store_left")}: ${fmt(p.quantity||0)}<br>${p.tax_included?t("store_tax_inc"):t("store_tax_exc")} · ${t("store_tax")} ${fmt(p.tax)} (${taxPct()}%)</div>
      <button class="btn btn-primary sm" data-buy="${p.id}">${t("store_buy")}</button>
    </div>`).join("");
  return head+`<div class="prod-grid">${cards}</div>`;
}
function viewStorePurchases(){
  const head=`<div class="head"><div><h2>${t("store_purchases")}</h2><p>${t("store_purchases_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  const list=S.purchases||[];
  if(!list.length) return head+`<div class="card empty">${t("store_no_purchases")}</div>`;
  return head+list.map(p=>`<section class="card pad fade" style="margin-bottom:10px">
    <div class="pname" style="font-weight:800">${esc(p.name)}</div>
    <div class="pmeta" style="color:var(--muted);font-size:12px;margin-top:6px">${t("store_seller")}: ${esc(p.seller_name||p.seller_id)} · ${dateStr(p.created_at)}
      <a class="mini" style="display:inline-block;margin-inline-start:8px;text-decoration:none" href="https://discord.com/users/${esc(p.seller_id)}" target="_blank" rel="noopener">${t("store_contact_seller")}</a>
    </div>
    <div style="margin-top:10px;padding:12px;border:1px solid var(--line);border-radius:12px;font-size:13px;line-height:1.9;white-space:pre-wrap">${esc(p.content||"")}</div>
  </section>`).join("");
}
function viewStoreMy(){
  const head=`<div class="head"><div><h2>${t("store_my")}</h2><p>${t("store_my_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  if(!S.seller) return head+'<div class="list"><div class="skel" style="height:160px"></div></div>';
  const st=S.seller.status||"none";
  if(st!=="approved") return head+`<div class="card empty" style="text-align:center">
      <p style="color:var(--muted);font-size:13px;line-height:1.9;margin:0 0 14px">${t("store_need_approved")}</p>
      <a class="btn btn-primary" href="#/store/apply">${t("store_apply")}</a></div>`;
  const list=S.myProducts||[];
  const rows=list.length?list.map(p=>`<div class="kv" style="align-items:center">
      <span><b>${esc(p.name)}</b> · ${fmt(p.price)} · ${t("store_left")}: ${fmt(p.quantity||0)} · ${p.status==="available"?t("store_available"):(p.status==="sold"?t("store_sold"):t("store_removed"))}</span>
      ${p.status==="available"?`<button class="mini" data-del="${p.id}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("store_remove")}</button>`:""}
    </div>`).join(""):`<div class="sub">${t("store_no_products")}</div>`;
  return head+`
  <section class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:15px">${t("store_add_product")}</b>
    <label class="lbl">${t("store_name")}</label><input class="inp" id="spName" autocomplete="off" />
    <label class="lbl">${t("store_desc")}</label><input class="inp" id="spDesc" autocomplete="off" />
    <label class="lbl">${t("store_price")}</label><input class="inp" id="spPrice" type="number" min="1" value="100" />
    <label class="lbl">${t("store_quantity")}</label><input class="inp" id="spQty" type="number" min="1" value="1" />
    <label class="lbl">${t("store_content")}</label>
    <div id="spItems"></div>
    <label class="lbl" style="display:flex;align-items:center;gap:8px;margin-top:12px">
      <input type="checkbox" id="spTaxInc" /> ${t("store_tax_included")}
    </label>
    <div style="margin-top:12px"><button class="btn btn-primary" id="spAdd">${t("store_add")}</button></div>
  </section>
  <section class="card pad fade"><b style="font-size:15px">${t("store_my")}</b><div style="margin-top:10px">${rows}</div></section>`;
}
function viewStoreApply(){
  const head=`<div class="head"><div><h2>${t("store_apply")}</h2><p>${t("store_apply_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  const st=(S.seller&&S.seller.status)||"none";
  if(st==="pending") return head+`<div class="card empty" style="text-align:center">
    <p style="color:var(--gold);font-weight:700;margin:0 0 8px">${t("store_pending")}</p>
    <p style="color:var(--muted);font-size:12.5px">${t("store_pending_sub")}</p></div>`;
  if(st==="approved") return head+`<div class="card empty" style="text-align:center">
    <p style="color:var(--neon);font-weight:700;margin:0 0 12px">${t("store_approved")}</p>
    <a class="btn btn-primary" href="#/store/my">${t("store_my")}</a></div>`;
  const rejected = st==="rejected";
  const rep=Number((S.seller&&S.seller.rep)||0), needRep=10;
  const repOk=rep>=needRep;
  return head+`
  <section class="card pad fade" style="margin-bottom:12px">
    ${rejected?`<p style="color:#ff9b9b;font-size:13px;margin:0 0 12px">${t("store_rejected")}</p>`:""}
    <p style="color:var(--muted);font-size:12.5px;line-height:1.9;margin:0 0 12px">تصير بائعًا معتمدًا بأي طريق من الاثنين — ما تحتاج الاثنين مع بعض.</p>
    <div class="card pad" style="margin-bottom:10px;border-color:${repOk?"rgba(0,255,94,.45)":"var(--line)"}">
      <b style="font-size:13px">الطريق الأول: ١٠ Rep — اعتماد تلقائي ${repOk?SVG.check:""}</b>
      <div style="font-size:12px;color:var(--muted);margin-top:6px;line-height:1.9">عندك <b style="color:var(--neon)">${fmt(rep)}</b> من ١٠. ${repOk?"جاهز — أول ما ترسل الطلب تنعتمد فورًا بدون مراجعة.":"أول ما يوصل Rep إلى ١٠ تنعتمد تلقائيًا بدون مراجعة، وبدون صور."}</div>
      <div style="height:8px;border-radius:99px;background:#0b120c;border:1px solid var(--line);overflow:hidden;margin-top:10px;max-width:320px">
        <div style="height:100%;width:${Math.max(4,Math.min(100,Math.round(rep/needRep*100)))}%;background:linear-gradient(90deg,#28ff85,#00c247)"></div>
      </div>
      <div style="margin-top:10px"><a class="btn btn-ghost sm" href="#/ranks">كيف أجمع Rep؟</a></div>
    </div>
    <div class="card pad" style="border-color:${repOk?"var(--line)":"rgba(255,211,92,.35)"}">
      <b style="font-size:13px">الطريق الثاني: ثلاث دلائل — بمراجعة</b>
      <div style="font-size:12px;color:var(--muted);margin-top:6px;line-height:1.9">${t("store_proofs_sub")} ثلاث صور كافية بدون Rep، ونراجعها ونعتمدك يدويًا.</div>
      <label class="file-btn" for="proofInput" style="margin-top:10px;display:inline-block">${t("store_choose_imgs")}</label>
      <input type="file" id="proofInput" accept="image/*" multiple style="display:none" />
      <div class="proof-row" id="proofPreview" style="margin-top:10px"></div>
    </div>
    <div style="margin-top:14px"><button class="btn btn-primary" id="applyBtn" ${repOk?"":"disabled"}>${t("store_send_request")}</button>
      <div id="applyHint" style="font-size:11.5px;color:var(--muted);margin-top:8px">${repOk?"":"اختر ٣ صور على الأقل، أو اجمع ١٠ Rep."}</div>
    </div>
  </section>`;
}
function bindStore(){
  const caret=$("storeCaret");
  const sub=$("storeSub");
  if(caret && sub && location.hash.startsWith("#/store")){ sub.classList.remove("hidden"); caret.classList.add("open"); }

  document.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click", ()=>{
    const p=(S.store||[]).find(x=>String(x.id)===String(b.dataset.buy));
    if(!p){ toast(t("err_generic"),true); return; }
    delete CPN.store;
    openBuyConfirm("store",{
      title:"تأكيد الشراء",
      lines:`<div class="kv"><span>المنتج</span><b>${esc(p.name)}</b></div><div class="kv"><span>السعر</span><b>${fmt(p.total)}<span class="diamond"></span></b></div>`,
      target:"store",
      extra:{amount:Number(p.total)||0},
      confirmLabel:"تأكيد الشراء",
      onConfirm:(btn)=>buyProduct(p.id,btn)
    });
  }));
  document.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click", ()=>delProduct(b.dataset.del, b)));

  const qty=$("spQty");
  const renderItems=()=>{
    const box=$("spItems"); if(!box) return;
    const n=Math.max(1, Math.min(50, Number(qty.value)||1));
    const cur=Array.from(box.querySelectorAll(".spItem")).map(i=>i.value);
    box.innerHTML="";
    for(let i=0;i<n;i++){
      const el=document.createElement("input");
      el.className="inp spItem";
      el.autocomplete="off";
      el.placeholder=t("store_unit_ph").replace("{n}", i+1);
      el.style.marginTop="8px";
      el.value=cur[i]||"";
      box.appendChild(el);
    }
  };
  if(qty){ qty.addEventListener("input", renderItems); renderItems(); }

  const add=$("spAdd");
  if(add) add.addEventListener("click", async ()=>{
    const items=Array.from(document.querySelectorAll(".spItem")).map(i=>i.value.trim());
    const payload={name:($("spName").value||"").trim(),desc:($("spDesc").value||"").trim(),price:Number($("spPrice").value||0),items,taxIncluded:$("spTaxInc").checked};
    if(!payload.name){ toast(t("store_need_name"),true); return; }
    if(!(payload.price>0)){ toast(t("store_need_price"),true); return; }
    if(!items.length || items.some(x=>!x)){ toast(t("store_need_content"),true); return; }
    const old=add.textContent; add.disabled=true; add.textContent=t("saving");
    try{
      const {ok,data}=await api("/api/admin/job",{method:"POST",body:JSON.stringify({kind:"product_add",payload:Object.assign({sellerId:S.me.id},payload)})});
      if(!ok||!data.id){ toast(t("err_generic")+" ("+((data&&data.error)||"")+")",true); }
      else{
        add.textContent="جارٍ التنفيذ…";
        const job=await waitJob(data.id);
        if(job && job.status==="done"){
          toast(t("saved"));
        } else {
          toast(job&&job.error?(t("err_generic")+" ("+job.error+")"):"ما وصل تأكيد من السيرفر — أعد المحاولة.",true);
        }
        await loadMyProducts();
        $("view").innerHTML=viewStoreMy(); bindStore();
      }
    }catch(e){ toast(t("err_generic"),true); }
    add.disabled=false; add.textContent=old;
  });

  const inp=$("proofInput");
  if(inp) inp.addEventListener("change", async ()=>{
    const files=Array.from(inp.files||[]).slice(0,5);
    const imgs=await Promise.all(files.map(downscale));
    PROOFS=imgs.filter(Boolean);
    $("proofPreview").innerHTML=PROOFS.map(u=>`<img src="${u}" alt="" />`).join("");
    const repOkSel=Number((S.seller&&S.seller.rep)||0)>=10;
    $("applyBtn").disabled = !(repOkSel || PROOFS.length>=3);
    const hintEl=$("applyHint"); if(hintEl) hintEl.textContent=(repOkSel||PROOFS.length>=3)?"":"اختر ٣ صور على الأقل، أو اجمع ١٠ Rep.";
  });
  const ab=$("applyBtn");
  if(ab) ab.addEventListener("click", async ()=>{
    const repOkClick=Number((S.seller&&S.seller.rep)||0)>=10;
    if(!repOkClick && PROOFS.length<3){ toast("ارفع ٣ دلائل على الأقل، أو اجمع ١٠ Rep",true); return; }
    const old=ab.textContent; ab.disabled=true; ab.textContent=t("saving");
    try{
      const {ok,data}=await api("/api/store/seller/apply",{method:"POST",body:JSON.stringify({proofs:PROOFS})});
      if(ok){
        const auto=(data&&(data.status==="approved"||data.auto));
        toast(auto?"تم اعتمادك بائعًا معتمدًا تلقائيًا":"تم إرسال طلبك للمراجعة");
        await loadSeller(); $("view").innerHTML=viewStoreApply(); bindStore();
      }
      else{
        const emap={need_rep_or_proofs:"تحتاج ١٠ Rep أو ٣ دلائل على الأقل.",already_pending:"طلبك السابق قيد المراجعة.",already_approved:"أنت بائع معتمد أصلًا.",proof_too_large:"حجم الصور كبير — جرّب صورًا أصغر.",no_session:"سجّل دخول من جديد."};
        toast(emap[data&&data.error]||(t("err_generic")+" ("+((data&&data.error)||"")+")"),true);
      }
    }catch(e){ toast(t("err_generic"),true); }
    ab.disabled=false; ab.textContent=old;
  });
}
let PROOFS=[];
function downscale(file){
  return new Promise((resolve)=>{
    const fr=new FileReader();
    fr.onload=()=>{
      const img=new Image();
      img.onload=()=>{
        const max=700, sc=Math.min(1, max/Math.max(img.width,img.height));
        const c=document.createElement("canvas");
        c.width=Math.round(img.width*sc); c.height=Math.round(img.height*sc);
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        resolve(c.toDataURL("image/jpeg",0.72));
      };
      img.onerror=()=>resolve(null);
      img.src=fr.result;
    };
    fr.onerror=()=>resolve(null);
    fr.readAsDataURL(file);
  });
}
function esc(x){ return String(x==null?"":x).replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;","\"":"&quot;"}[c])); }
function reqId(){ try{ if(self.crypto&&crypto.randomUUID) return crypto.randomUUID(); }catch(_){} return "r"+Date.now().toString(36)+Math.random().toString(16).slice(2,10); }
async function buyProduct(id, btn){
  const old=btn.textContent; btn.disabled=true; btn.textContent=t("saving");
  try{
    const ccs=(CPN.store&&CPN.store.code)||"";
    const bodyS={id,request_id:reqId()};
    if(ccs) bodyS.couponCode=ccs;
    const {ok,data}=await api("/api/store/buy",{method:"POST",body:JSON.stringify(bodyS)});
    if(!ok||!data.id){ toast(t("err_generic")+" ("+(data.error||"")+")",true); }
    else{
      const started=Date.now(); let st=null;
      while(Date.now()-started<25000){
        await new Promise(r=>setTimeout(r,1500));
        const {data:j}=await api("/api/store/buy/"+data.id);
        if(j && (j.status==="done"||j.status==="failed")){ st=j; break; }
      }
      if(st && st.status==="done"){
        const rr=st.result||{};
        const tot=Number(rr.total), tot0=Number(rr.total0), dsc=Number(rr.discount)||0;
        let ms=t("store_bought");
        if(isFinite(tot)&&tot>=0) ms+=" · "+fmt(tot)+(tot===0?" (مجاني بالكوبون)":" دايموند");
        if(dsc>0 && isFinite(tot0) && tot0>tot) ms+=" (قبل الخصم "+fmt(tot0)+")";
        toast(ms);
        delete CPN.store;
        $("modalWrap").classList.remove("on");
        await loadMe(true); await loadStore(); $("view").innerHTML=viewStore(); bindStore(); return;
      }
      toast(st?(t("err_generic")+" ("+(st.error||"")+")"):t("redeem_slow"),true);
      await loadStore(); $("view").innerHTML=viewStore(); bindStore(); return;
    }
  }catch(e){ toast(t("err_generic"),true); }
  btn.disabled=false; btn.textContent=old;
}
async function delProduct(id, btn){
  btn.disabled=true;
  try{
    const {ok,data}=await api("/api/admin/job",{method:"POST",body:JSON.stringify({kind:"product_del",payload:{sellerId:S.me.id,id}})});
    if(!ok||!data||!data.id){ toast(t("err_generic")+" ("+((data&&data.error)||"")+")",true); }
    else{
      const job=await waitJob(data.id);
      if(job && job.status==="done"){
        toast("تم الحذف");
      } else {
        toast(job&&job.error?(t("err_generic")+" ("+job.error+")"):"ما وصل تأكيد من السيرفر — أعد المحاولة.",true);
      }
      await loadMyProducts();
      $("view").innerHTML=viewStoreMy(); bindStore();
    }
  }catch(e){ toast(t("err_generic"),true); }
  btn.disabled=false;
}

function toggleHtml(id, on){
  return `<div class="sw ${on?"on":""}" id="${id}" data-on="${on?1:0}"><i></i></div>`;
}

/* ---------------- الحماية والإشراف ---------------- */
const MOD_ACTIONS=[["delete","حذف"],["warn","تحذير"],["timeout","تايم أوت"],["kick","كيك"]];
function amWordsChips(list){
  if(!list||!list.length) return `<span style="font-size:12px;color:var(--muted)">ما فيه كلمات محظورة مضافة لهذا السيرفر بعد.</span>`;
  return list.map(w=>`<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;padding:5px 9px;border-radius:9px;border:1px solid var(--line);background:rgba(255,255,255,.03)"><span>${esc(w)}</span><button type="button" data-am-word-del="${esc(w)}" aria-label="حذف الكلمة" style="background:none;border:0;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:0">×</button></span>`).join("");
}
function amWordsRender(){
  const wl=$("amWordsList"); if(wl) wl.innerHTML=amWordsChips(S.amWords||[]);
  const c=$("amWordsCount"); if(c) c.textContent=(S.amWords||[]).length;
}
function modRuleRow(key,label,st,extra,dis){
  const r=st[key]||{};
  const opts=MOD_ACTIONS.map(([v,n])=>`<option value="${v}" ${r.action===v?"selected":""}>${n}</option>`).join("");
  return `<div class="card pad" style="margin-bottom:8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap">
    <b style="font-size:13px;min-width:130px">${label}</b>
    <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-am-on="${key}" ${r.on?"checked":""} ${dis||""}> تشغيل</label>
    <select class="inp" data-am-act="${key}" style="width:auto;min-width:110px" ${dis||""}>${opts}</select>
    ${extra||""}
  </div>`;
}
const EVLOG_EVENTS=[{"k": "ban", "n": "حظر عضو", "c": "#ff4d4d"}, {"k": "unban", "n": "فك حظر", "c": "#00ff5e"}, {"k": "kick", "n": "طرد عضو", "c": "#ffa040"}, {"k": "timeout", "n": "تايم أوت", "c": "#ffcc00"}, {"k": "channelCreate", "n": "إنشاء قناة", "c": "#3ba7ff"}, {"k": "channelDelete", "n": "حذف قناة", "c": "#ff6b6b"}, {"k": "channelUpdate", "n": "تعديل قناة", "c": "#7dd3fc"}, {"k": "roleCreate", "n": "إنشاء رتبة", "c": "#a78bfa"}, {"k": "roleDelete", "n": "حذف رتبة", "c": "#f87171"}, {"k": "roleUpdate", "n": "تعديل رتبة", "c": "#c4b5fd"}, {"k": "roleGiven", "n": "إعطاء رتبة", "c": "#8b5cf6"}, {"k": "roleRemoved", "n": "سحب رتبة", "c": "#ef4444"}, {"k": "messageDelete", "n": "حذف رسالة", "c": "#ff5d5d"}, {"k": "messageEdit", "n": "تعديل رسالة", "c": "#ffb020"}, {"k": "messageBulk", "n": "حذف جماعي للرسائل", "c": "#dc2626"}, {"k": "memberJoin", "n": "دخول عضو", "c": "#00ff5e"}, {"k": "memberLeave", "n": "خروج عضو", "c": "#ff5d5d"}, {"k": "nickname", "n": "تغيير كنية", "c": "#7dd3fc"}, {"k": "modCommand", "n": "استخدام أمر إشراف", "c": "#2b6cff"}, {"k": "inviteCreate", "n": "إنشاء دعوة", "c": "#22d3ee"}, {"k": "voiceState", "n": "الحالة الصوتية", "c": "#38bdf8"}, {"k": "emojiCreate", "n": "إنشاء إيموجي", "c": "#34d399"}, {"k": "emojiDelete", "n": "حذف إيموجي", "c": "#fb7185"}, {"k": "emojiUpdate", "n": "تعديل إيموجي", "c": "#a3e635"}, {"k": "threadCreate", "n": "إنشاء ثريد", "c": "#60a5fa"}, {"k": "threadDelete", "n": "حذف ثريد", "c": "#f472b6"}];
function viewMod(){
  const gid=S.protGuild||"";
  const head=`<div class="head"><div><h2>${t("nav_mod")}</h2><p>${t("mod_sub")}</p></div>${guildTargetChip()}</div>`;
  if(!token()) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  if(!gid) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("pick_from_servers")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  const picker="";
  if(S.modErr) return head+`<div class="card empty" style="text-align:center;padding:22px">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية إدارة في هذا السيرفر (تحتاج Administrator أو Manage Server).</p>
    <p style="color:var(--muted);font-size:12px;margin:0 0 14px">تقدر تستخدم «تذاكري» وتفتح تذاكرك، وتعبّي الاستمارات من روابطها أو من ديسكورد.</p>
    <a class="btn btn-primary" href="#/tickets">تذاكري</a>
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a>
  </div>`;
  const permCard=(()=>{
    const a=S.perm; if(!a) return "";
    const missG=(a.guild&&a.guild.missing)||[];
    const rows=[];
    if(missG.length) rows.push(`<div style="font-size:12px;color:#ffb3b3;margin-top:6px">صلاحيات السيرفر الناقصة: ${missG.map(x=>`<code>${esc(x)}</code>`).join("، ")}</div>`);
    (a.channels||[]).forEach(c=>{
      const m=c.missing||[]; if(!m.length) return;
      const label=c.label||c.key;
      const txt=m.includes("not_configured")?"غير محددة — حددها من صفحة المميزات":m.map(x=>`<code>${esc(x)}</code>`).join("، ");
      rows.push(`<div style="font-size:12px;color:#ffb3b3;margin-top:6px">${esc(label)}${c.name?` (#${esc(c.name)})`:""}: ${txt}</div>`);
    });
    if(!rows.length) return `<section class="card pad" style="margin-bottom:12px"><b style="font-size:13px">صلاحيات البوت</b><div style="font-size:12px;color:var(--muted);margin-top:6px">كل الصلاحيات المطلوبة موجودة في القنوات المستخدمة.</div></section>`;
    return `<section class="card pad" style="margin-bottom:12px;border-color:#5a2a2a"><b style="font-size:13px">⚠️ صلاحيات ناقصة</b>${rows.join("")}</section>`;
  })();
  const M=S.mod;
  if(!M||!M.settings) return head+permCard+picker+'<div class="list">'+'<div class="skel" style="height:200px"></div>'+'</div>';
  const st=M.settings;
  const am=st.automod||{}; const raid=st.raid||{}; const logs=st.logs||{};
  const chs=(S.prot&&S.prot.channels||[]).filter(c=>[0,5,15].includes(Number(c.type))).map(c=>`<option value="${c.id}" ${logs.channel===c.id?"selected":""}># ${esc(c.name)}</option>`).join("");
  const rules=[
    modRuleRow("spam","سبام / سرعة",am),
    modRuleRow("links","روابط",am),
    modRuleRow("invites","دعوات ديسكورد",am),
    modRuleRow("words","كلمات محظورة",am),
    modRuleRow("mentions","منشن جماعي",am),
    modRuleRow("caps","كابس",am),
    modRuleRow("repeat","رسائل متكررة",am)
  ].join("");
  S.amWords=((am.words&&Array.isArray(am.words.list))?am.words.list:[]).map(w=>String(w)).slice(0,200);
  const wordsCard=`<div style="border-top:1px solid var(--line);margin-top:10px;padding-top:10px">
    <b style="font-size:13px">كلمات هذا السيرفر المحظورة (<span id="amWordsCount">${S.amWords.length}</span>)</b>
    <div class="sub" style="margin:6px 0 8px;font-size:11.5px">تنطبق على هذا السيرفر فقط، والمطابقة بدون حساسية لحالة الأحرف. الإضافة والحذف يُحفظان فورًا بدون زر الحفظ.</div>
    <div id="amWordsList" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${amWordsChips(S.amWords)}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <input class="inp" id="amWordInput" placeholder="اكتب كلمة أو عبارة" maxlength="40" style="flex:1;min-width:170px;margin:0" autocomplete="off">
      <button class="btn btn-ghost sm" id="amWordAdd">إضافة</button>
      <span id="amWordOut" style="font-size:12px;color:var(--muted)"></span>
    </div>
  </div>`;
  const isPrem=!!(S.me&&S.me.premium&&S.me.premium.active);
  const amDis=isPrem?"":"disabled";
  const premRules=`<div style="margin-top:12px;border-top:1px solid var(--line);padding-top:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:13px">أوتومود متقدم</b>${isPrem?"":`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`}</div>
    ${isPrem?"":`<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.8">هالقواعد لأصحاب البريميوم فقط. القيم الحالية ظاهرة لك للقراءة، والتعديل يتوقف لين تشترك.</div>`}
    <div style="margin-top:8px;${isPrem?"":"opacity:.55"}">
      ${modRuleRow("zalgo","تشويش الحروف (zalgo)",am,"",amDis)}
      ${modRuleRow("emoji","حد الإيموجي في الرسالة",am,`<input class="inp" data-am-num="emoji" type="number" min="1" max="50" value="${Number((am.emoji&&am.emoji.max)||12)}" style="width:110px" ${amDis}>`,amDis)}
      ${modRuleRow("newline","حد الأسطر في الرسالة",am,`<input class="inp" data-am-num="newline" type="number" min="1" max="50" value="${Number((am.newline&&am.newline.max)||8)}" style="width:110px" ${amDis}>`,amDis)}
    </div>
  </div>`;
  const slowList=((S.slow&&Array.isArray(S.slow.channels)&&S.slow.channels.length)?S.slow.channels:((S.prot&&S.prot.channels)||[]))
    .filter(c=>[0,5,15].includes(Number(c.type)))
    .map(c=>({id:c.id,name:c.name,slow:Number(c.slow||0)}));
  const secTxt=v=>v>0?(v<60?(v+" ثانية"):(Math.round(v/60)+" دقيقة")):"مطفأ";
  const slowOpts=slowList.map(c=>`<option value="${c.id}"># ${esc(c.name)} — ${secTxt(c.slow)}</option>`).join("");
  const slowChips=slowList.map(c=>{const v=c.slow;return `<span style="font-size:11.5px;padding:5px 9px;border-radius:9px;border:1px solid ${v>0?"rgba(0,255,94,.45)":"var(--line)"};color:${v>0?"var(--neon)":"var(--muted)"}"># ${esc(c.name)} · ${secTxt(v)}</span>`;}).join("");
  const slowLast=(S.slow&&S.slow.last)||null;
  const slowCard=`<section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">السلو مود</b>
    <div class="sub" style="margin:6px 0 10px">يتطبّق فوراً على ديسكورد. اختر قناة وحدة أو كل القنوات النصية، وحدّد المدة، وبعدها اضغط «تطبيق» — ما يتغيّر شي قبل ما تضغط.</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:2;min-width:180px"><label class="lbl">القناة</label>
        <select class="inp" id="slowCh"><option value="all">كل القنوات النصية (${slowList.length})</option>${slowOpts}</select></div>
      <div style="flex:1;min-width:140px"><label class="lbl">المدة</label>
        <select class="inp" id="slowSec"><option value="0">إيقاف (٠)</option><option value="5">٥ ثواني</option><option value="10">١٠ ثواني</option><option value="30">٣٠ ثانية</option><option value="60">دقيقة</option><option value="300">٥ دقائق</option><option value="600">١٠ دقائق</option><option value="3600">ساعة</option><option value="21600">٦ ساعات</option></select></div>
      <div style="flex:1;min-width:130px"><label class="lbl">أو مدة مخصصة (ثانية)</label><input class="inp" id="slowCustom" type="number" min="0" max="21600" placeholder="مثال 45"></div>
    </div>
    <div class="tk-actions"><button class="btn btn-primary sm" id="slowApply">تطبيق على ديسكورد</button><span id="slowOut" style="font-size:12px;color:var(--muted)"></span></div>
    <div style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">
      <div class="lbl">الحالة الحالية في ديسكورد</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${slowChips||`<span style="font-size:12px;color:var(--muted)">ما فيه قنوات نصية ظاهرة — تأكد أن البوت داخل السيرفر.</span>`}</div>
      <div style="font-size:11.5px;color:var(--muted);margin-top:8px">${slowLast?("آخر تطبيق من الموقع: "+(slowLast.channelId==="all"?"كل القنوات":"قناة واحدة")+" · "+secTxt(Number(slowLast.seconds||0))+" · "+dateStr(slowLast.at)):"ما فيه تطبيق من الموقع بعد."}</div>
    </div>
  </section>`;
  const caseRows=(M.cases||[]).map(c=>`<div class="card row" style="margin-bottom:6px">
    <div class="rank">#${c.id}</div>
    <div class="rname">${esc(c.userName||c.userId)}<div class="rsub">${esc((c.reason||"").slice(0,80))}</div></div>
    <div class="rval" style="font-size:11px">${esc(c.type)} · ${dateStr(c.at)}</div>
  </div>`).join("");
  return head+permCard+picker+`
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">عتبات التحذيرات</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:140px"><label class="lbl">٣ تحذيرات</label>
        <select class="inp" id="modAt3">${MOD_ACTIONS.map(([v,n])=>`<option value="${v}" ${(st.warn&&st.warn.at3)===v?"selected":""}>${n}</option>`).join("")}<option value="none" ${(st.warn&&st.warn.at3)==="none"?"selected":""}>بلا</option></select></div>
      <div style="flex:1;min-width:140px"><label class="lbl">٥ تحذيرات</label>
        <select class="inp" id="modAt5">${MOD_ACTIONS.map(([v,n])=>`<option value="${v}" ${(st.warn&&st.warn.at5)===v?"selected":""}>${n}</option>`).join("")}<option value="none" ${(st.warn&&st.warn.at5)==="none"?"selected":""}>بلا</option></select></div>
      <div style="flex:1;min-width:120px"><label class="lbl">مدة التايم أوت (دقيقة)</label><input class="inp" id="modTimeoutMin" type="number" min="1" value="${(st.warn&&st.warn.timeoutMin)||60}"></div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">الأوتومود</b>
    <div class="sub" style="margin:6px 0 10px">كل قاعدة لها تشغيل/إيقاف وعقوبة. المشرفون (Manage Messages) والقنوات المستثناة ما تنطبق عليهم.</div>
    ${rules}
    ${wordsCard}
    ${premRules}
    <div style="border-top:1px solid var(--line);margin-top:12px;padding-top:12px">
      <label class="lbl">جرّب القواعد (اختبار جاف — ما ينفّذ شي على السيرفر)</label>
      <textarea class="inp" id="amTestText" rows="2" style="resize:vertical" placeholder="اكتب نص تجربة: رابط، دعوة، كابس..."></textarea>
      <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center">
        <input class="inp" id="amTestMentions" type="number" min="0" value="0" style="width:110px" title="عدد المنشنات">
        <button class="btn btn-ghost" id="amTestBtn">جرّب القواعد</button>
        <span id="amTestOut" style="font-size:13px;color:var(--muted)"></span>
      </div>
      <div class="sub" style="margin-top:6px;font-size:11px">يستخدم نفس دوال المطابقة اللي يستخدمها البوت. قواعد التكرار والسبام تحتاج رسائل متتابعة، فما تنفحص هنا.</div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">حماية الغزو</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="raidOn" ${raid.on?"checked":""}> تشغيل</label>
      <div style="flex:1;min-width:110px"><label class="lbl">حد الدخول</label><input class="inp" id="raidLimit" type="number" min="1" value="${raid.joinLimit||10}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">خلال (ثانية)</label><input class="inp" id="raidWindow" type="number" min="5" value="${raid.windowSec||30}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">عمر الحساب (يوم)</label><input class="inp" id="raidAge" type="number" min="0" value="${raid.minAgeDays||0}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">الإجراء</label><select class="inp" id="raidAction"><option value="kick" ${raid.action==="kick"?"selected":""}>كيك</option><option value="ban" ${raid.action==="ban"?"selected":""}>بان</option></select></div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">سجلات السيرفر</b>
    <label class="lbl">قناة السجلات</label>
    <select class="inp" id="logChannel"><option value="">— بدون —</option>${chs}</select>
    <div class="sub" style="margin-top:8px;font-size:12px">يتسجل: رسالة محذوفة/معدلة، دخول وخروج، تغيير رتب وكنية، إجراءات إدارية، تعديل قنوات.</div>
  </section>

  ${(()=>{
    const ar=(st.antiraid)||{on:false,age:{on:false,tier:"week",days:7},rate:{on:false,joins:10,seconds:30},action:"kick",timeoutMin:60,autoban:{on:false,ids:[],keywords:[]},logChannel:""};
    const el=(st.evlog)||{on:false,defaultChannel:"",events:{}};
    const cg=(st.cmdguard)||{bypassRoles:[],commands:{}};
    const tierSel=["week","month","3months","custom"].map(v=>`<option value="${v}" ${ar.age.tier===v?"selected":""}>${v==="week"?"أسبوع":v==="month"?"شهر":v==="3months"?"٣ أشهر":"مخصص"}</option>`).join("");
    const actSel=["kick","ban","timeout"].map(v=>`<option value="${v}" ${ar.action===v?"selected":""}>${v==="kick"?"طرد":v==="ban"?"حظر":"تايم أوت"}</option>`).join("");
    const selCh=(cur)=>((S.prot&&S.prot.channels)||[]).filter(c=>[0,5,15].includes(Number(c.type))).map(c=>`<option value="${c.id}" ${cur===c.id?"selected":""}># ${esc(c.name)}</option>`).join("");
    const elRows=EVLOG_EVENTS.map(e=>{
      const c=(el.events&&el.events[e.k])||{};
      return `<tr><td style="padding:4px 6px"><input type="checkbox" data-el-on="${e.k}" ${c.on?"checked":""}></td><td style="padding:4px 6px;font-size:12px;white-space:nowrap">${e.n}</td><td style="padding:4px 6px"><select class="inp" data-el-ch="${e.k}" style="min-width:120px"><option value="">— بدون —</option>${selCh(c.channel)}</select></td><td style="padding:4px 6px"><input type="color" data-el-color="${e.k}" value="${c.color||e.c}" style="width:44px;height:28px;background:transparent;border:1px solid #1b2a1b;border-radius:6px"></td></tr>`;
    }).join("");
    const cgNames=Object.keys(cg.commands||{});
    const cgRows=cgNames.length?cgNames.map(n=>{
      const c=cg.commands[n]||{};
      return `<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid #101a10"><b style="font-size:12px;min-width:120px">/${n}</b><label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-cg-on="${n}" ${c.enabled!==false?"checked":""}> مفعّل</label><span style="font-size:11px;color:var(--muted);margin-inline-start:auto">رتب مسموحة ${(c.allowRoles||[]).length} · ممنوعة ${(c.denyRoles||[]).length} · قنوات ${(c.allowChannels||[]).length+(c.denyChannels||[]).length}</span><button class="btn btn-ghost sm" data-cg-ren="${n}" title="تعديل الاسم">✎</button><button class="btn btn-ghost sm" data-cg-del="${n}" title="حذف">🗑</button></div>`;
    }).join(""):`<div class="sub" style="font-size:12px">ما فيه أوامر مخصصة بعد — كل الأوامر شغالة بالإعداد الافتراضي.</div>`;
    return `
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">مكافحة الغزو — عمر الحساب ومعدل الدخول</b>
    <div class="sub" style="margin-top:6px;font-size:12px">إجراء تلقائي للأعضاء الجدد حسب عمر الحساب أو معدل الدخول، مع قواعد حظر تلقائي.</div>
    <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="arOn" ${ar.on?"checked":""}> تشغيل</label>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="arAgeOn" ${ar.age.on?"checked":""}> فحص عمر الحساب</label>
      <div style="flex:1;min-width:120px"><label class="lbl">الحد الأدنى للعمر</label><select class="inp" id="arAgeTier">${tierSel}</select></div>
      <div style="flex:1;min-width:100px"><label class="lbl">أيام (للمخصص)</label><input class="inp" id="arAgeDays" type="number" min="1" max="365" value="${ar.age.days||7}"></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="arRateOn" ${ar.rate.on?"checked":""}> فحص معدل الدخول</label>
      <div style="flex:1;min-width:100px"><label class="lbl">عدد الدخول</label><input class="inp" id="arJoins" type="number" min="5" max="100" value="${ar.rate.joins||10}"></div>
      <div style="flex:1;min-width:100px"><label class="lbl">خلال (ثانية)</label><input class="inp" id="arSeconds" type="number" min="5" max="600" value="${ar.rate.seconds||30}"></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:1;min-width:120px"><label class="lbl">الإجراء</label><select class="inp" id="arAction">${actSel}</select></div>
      <div style="flex:1;min-width:110px"><label class="lbl">مدة التايم أوت (دقيقة)</label><input class="inp" id="arTimeout" type="number" min="1" max="10080" value="${ar.timeoutMin||60}"></div>
      <div style="flex:1;min-width:140px"><label class="lbl">قناة إشعار الغزو</label><select class="inp" id="arLog"><option value="">— بدون —</option>${selCh(ar.logChannel)}</select></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="arAutoban" ${ar.autoban.on?"checked":""}> حظر تلقائي</label>
      <div style="flex:2;min-width:200px"><label class="lbl">آيديات ممنوعة (بفاصلة)</label><input class="inp" id="arAbIds" value="${(ar.autoban.ids||[]).join(", ")}"></div>
      <div style="flex:2;min-width:200px"><label class="lbl">كلمات ممنوعة في الاسم</label><input class="inp" id="arAbWords" value="${(ar.autoban.keywords||[]).join(", ")}"></div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">سجل الأحداث — ٢٦ نوع</b>
    <div class="sub" style="margin-top:6px;font-size:12px">لكل نوع قناة ولون مستقل، والألوان نفس اللي يستخدمها البوت في الإمبد.</div>
    <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="elOn" ${el.on?"checked":""}> تشغيل السجل</label>
      <div style="flex:1;min-width:160px"><label class="lbl">القناة الافتراضية</label><select class="inp" id="elDefault"><option value="">— بدون —</option>${selCh(el.defaultChannel)}</select></div>
    </div>
    <div style="margin-top:12px;max-height:420px;overflow:auto">
      <table style="width:100%;border-collapse:collapse;font-size:12px">
        <thead><tr style="color:var(--muted);font-size:11px"><th style="text-align:start;padding:4px 6px">مفعّل</th><th style="text-align:start;padding:4px 6px">الحدث</th><th style="text-align:start;padding:4px 6px">القناة</th><th style="text-align:start;padding:4px 6px">اللون</th></tr></thead>
        <tbody>${elRows}</tbody>
      </table>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">صلاحيات الأوامر</b>
    <div class="sub" style="margin-top:6px;font-size:12px">أوقف أمر أو رجّعه. أصحاب Administrator يتجاوزون القيود دائماً.</div>
    <div class="gift-row" style="margin-top:10px">
      <input class="inp" id="cgNew" placeholder="اسم الأمر مثل avatar">
      <button class="btn" id="cgAdd">أضف أمر</button>
    </div>
    <div style="margin-top:10px" id="cgList">${cgRows}</div>
  </section>`;
  })()}
  ${slowCard}
  <div class="tk-actions" style="margin-bottom:16px"><button class="btn btn-primary" id="modSave">${t("mod_save")}</button></div>
  <div class="head" style="margin-bottom:8px"><div><h3 style="margin:0;font-size:15px">سجل الحالات (${(M.cases||[]).length})</h3></div></div>
  <div class="gift-row" style="margin-bottom:10px">
    <input class="inp" id="modSearch" placeholder="بحث بآيدي العضو" value="${esc(S.modSearch||"")}">
    <button class="btn" id="modSearchBtn">بحث</button>
  </div>
  ${caseRows||`<div class="card empty">ما فيه حالات بعد</div>`}`;
}
async function ensureGuilds(){
  if(S.guilds && S.guilds.length) return S.guilds;
  for(let i=0;i<3;i++){
    try{ const {data}=await api("/api/guilds"); const arr=(data&&(data.guilds||data.list))||[]; if(arr.length){ S.guilds=arr; break; } }catch(_){}
    await new Promise(r=>setTimeout(r,800));
  }
  if(!S.guilds) S.guilds=[];
  return S.guilds;
}
async function loadMod(){
  await ensureGuilds();
  const gid=S.protGuild||"";
  if(!gid) return;
  try{
    const q="?guild="+encodeURIComponent(gid)+(S.modSearch?"&user="+encodeURIComponent(S.modSearch):"");
    const [a,b,c,d]=await Promise.all([api("/api/mod/settings"+q), api("/api/mod/cases"+q), api("/api/perm/audit?guild="+encodeURIComponent(gid)).catch(()=>({data:null})), api("/api/mod/slowmode?guild="+encodeURIComponent(gid)).catch(()=>({data:null}))]);
    S.modErr=a.ok?null:((a.data&&a.data.error)||"forbidden");
    S.mod={settings:(a.data&&a.data.settings)||{}, cases:(b.data&&b.data.cases)||[]};
    S.perm=(c&&c.data&&c.data.audit)||null;
    S.slow=(d&&d.data)||null;
  }catch(e){ S.mod={settings:{},cases:[]}; }
  try{ const {data:p}=await api("/api/protect/"+gid); if(p){ S.prot=p; } }catch(_){}
}
function bindMod(){
  const gs=$("modGuild");
  if(gs) gs.addEventListener("change", async ()=>{
    S.protGuild=gs.value||"";
    try{ if(S.protGuild) localStorage.setItem(GUILD_KEY,S.protGuild); else localStorage.removeItem(GUILD_KEY); }catch(_){}
    S.mod=null; S.prot=null;
    $("view").innerHTML=viewMod();
    await loadMod();
    if(currentRoute==="mod"){ $("view").innerHTML=viewMod(); bindMod(); }
  });
  ["arOn","arAgeOn","arRateOn","arAutoban","elOn"].forEach(function(id){ const e2=$(id); if(e2&&!e2.dataset.touchBound){ e2.dataset.touchBound="1"; e2.addEventListener("change",function(){ e2.dataset.touched="1"; }); } });
  const cgAddBtn=$("cgAdd");
  if(cgAddBtn&&!cgAddBtn.dataset.bound){ cgAddBtn.dataset.bound="1"; cgAddBtn.addEventListener("click",function(ev){ ev.preventDefault(); const inp=$("cgNew"); const nm=(inp&&inp.value||"").trim().replace(/^\//,"").toLowerCase().replace(/[^\p{L}\p{N}_-]/gu,"").slice(0,32); if(!nm){ toast("اكتب اسم الأمر أولاً",true); return; } const list=$("cgList"); if(list&&!list.querySelector('[data-cg-on="'+nm+'"]')){ const row=document.createElement("div"); row.style.cssText="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid #101a10"; row.innerHTML='<b style="font-size:12px;min-width:120px">/'+nm+'</b><label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-cg-on="'+nm+'" checked> مفعّل</label><span style="font-size:11px;color:var(--muted);margin-inline-start:auto">جارٍ الحفظ…</span>'; list.prepend(row); } if(inp) inp.value=""; toast("أُضيف /"+nm+" — جارٍ الحفظ"); const sb=$("modSave"); if(sb){ sb.click(); } else { toast("زر الحفظ غير موجود في الصفحة",true); } }); }
  const cgListEl=$("cgList");
  if(cgListEl&&!cgListEl.dataset.bound){ cgListEl.dataset.bound="1"; cgListEl.addEventListener("click",function(ev){
      const del=ev.target.closest("[data-cg-del]");
      const ren=ev.target.closest("[data-cg-ren]");
      const gid2=S.protGuild||"";
      const reload=function(){ setTimeout(function(){ loadMod().then(function(){ if(currentRoute==="mod"){ $("view").innerHTML=viewMod(); bindMod(); } }); },900); };
      if(del){ const nm=del.dataset.cgDel; if(!confirm("حذف الأمر /"+nm+"؟")) return; toast("جارٍ حذف /"+nm);
        api("/api/mod/save",{method:"POST",body:JSON.stringify({guild:gid2,patch:{cmdguard:{remove:[nm]}}})}).then(function(){ toast("تم حذف /"+nm); reload(); }).catch(function(){ toast("فشل الحذف",true); }); return; }
      if(ren){ const nm=ren.dataset.cgRen; const raw=prompt("الاسم الجديد للأمر (بدون /)", nm); if(!raw) return;
        const clean=String(raw).trim().replace(/^\//,"").toLowerCase().replace(/[^\p{L}\p{N}_-]/gu,"").slice(0,32);
        if(!clean){ toast("اسم غير صالح",true); return; } if(clean===nm){ return; }
        const cmds={}; cmds[clean]={enabled:true};
        api("/api/mod/save",{method:"POST",body:JSON.stringify({guild:gid2,patch:{cmdguard:{commands:cmds,remove:[nm]}}})}).then(function(){ toast("تم تعديل الاسم إلى /"+clean); reload(); }).catch(function(){ toast("فشل التعديل",true); }); return; }
    }); }
  const btn=$("modSave");
  if(btn) btn.addEventListener("click", async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const patch={warn:{at3:$("modAt3").value,at5:$("modAt5").value,timeoutMin:Number($("modTimeoutMin").value||60)},
      automod:{}, raid:{on:$("raidOn").checked,joinLimit:Number($("raidLimit").value||10),windowSec:Number($("raidWindow").value||30),minAgeDays:Number($("raidAge").value||0),action:$("raidAction").value},
      logs:{channel:$("logChannel").value||null}};
    const numv=(id,def)=>{const e2=$(id);const v=e2?Number(e2.value):NaN;return Number.isFinite(v)?v:def;};
    const chkv=(id)=>{const e2=$(id);return !!(e2&&e2.checked);};
    const listOf=(id)=>{const e2=$(id);return e2?String(e2.value||"").split(",").map(x=>x.trim()).filter(Boolean):[];};
    const stt=((S.mod||{}).settings)||{};
    if(stt.antiraid&&($("arOn")||$("arAction"))){
      patch.antiraid={on:chkv("arOn"),age:{on:chkv("arAgeOn"),tier:(($("arAgeTier")||{}).value||"week"),days:numv("arAgeDays",7)},
        rate:{on:chkv("arRateOn"),joins:numv("arJoins",10),seconds:numv("arSeconds",30)},
        action:(($("arAction")||{}).value||"kick"),timeoutMin:numv("arTimeout",60),logChannel:(($("arLog")||{}).value||""),
        autoban:{on:chkv("arAutoban"),ids:listOf("arAbIds").filter(x=>/^[0-9]{5,25}$/.test(x)),keywords:listOf("arAbWords").map(x=>x.toLowerCase())}};
    }
    if(stt.evlog&&($("elOn")||$("elDefault"))){
      const evs={};
      document.querySelectorAll("[data-el-on]").forEach(x=>{const k=x.dataset.elOn;evs[k]=evs[k]||{};evs[k].on=x.checked;});
      document.querySelectorAll("[data-el-ch]").forEach(x=>{const k=x.dataset.elCh;evs[k]=evs[k]||{};evs[k].channel=x.value||"";});
      document.querySelectorAll("[data-el-color]").forEach(x=>{const k=x.dataset.elColor;evs[k]=evs[k]||{};evs[k].color=x.value||"";});
      patch.evlog={on:chkv("elOn"),defaultChannel:(($("elDefault")||{}).value||""),events:evs};
    }
    const cgCmds={};
    document.querySelectorAll("[data-cg-on]").forEach(x=>{cgCmds[x.dataset.cgOn]={enabled:!!x.checked};});
    if($("cgNew")&&$("cgNew").value.trim()){ cgCmds[$("cgNew").value.trim().toLowerCase()]={enabled:true}; }
    if(Object.keys(cgCmds).length) patch.cmdguard={commands:cgCmds};
    document.querySelectorAll("[data-am-on]").forEach(x=>{ if(x.disabled) return; const k=x.dataset.amOn; patch.automod[k]=patch.automod[k]||{}; patch.automod[k].on=x.checked; });
    document.querySelectorAll("[data-am-act]").forEach(x=>{ if(x.disabled) return; const k=x.dataset.amAct; patch.automod[k]=patch.automod[k]||{}; patch.automod[k].action=x.value; });
    document.querySelectorAll("[data-am-num]").forEach(x=>{ if(x.disabled) return; const k=x.dataset.amNum; patch.automod[k]=patch.automod[k]||{}; patch.automod[k].max=Math.max(1,Math.min(50,Math.trunc(Number(x.value)||1))); });
    btn.disabled=true; const old=btn.textContent; btn.textContent=t("saving");
    try{
      const {data}=await api("/api/mod/save",{method:"POST",body:JSON.stringify({guild:gid,patch})});
      let jobRow=null;
      if(data&&data.id){
        for(let i=0;i<45;i++){ await new Promise(r=>setTimeout(r,1000)); const st=await api("/api/admin/jobs"); jobRow=((st.data&&st.data.jobs)||[]).find(x=>String(x.id)===String(data.id))||null; if(jobRow&&(jobRow.status==="done"||jobRow.status==="failed")){ break; } }
      }
      if(jobRow&&jobRow.status==="done"){
        toast(t("saved"));
        await loadMod(); if(currentRoute==="mod"){ $("view").innerHTML=viewMod(); bindMod(); }}
    }catch(e){ toast(t("err_generic"),true); }
    btn.disabled=false; btn.textContent=old;
  });
  const amWordsSave=async(list)=>{
    const gid=S.protGuild||""; if(!gid) return;
    const out=$("amWordOut"); if(out) out.textContent="جارٍ الحفظ…";
    try{
      const {ok,data}=await api("/api/mod/save",{method:"POST",body:JSON.stringify({guild:gid,patch:{automod:{words:{list:list.slice()}}}})});
      if(ok&&data&&data.id){ if(out) out.textContent="تم الحفظ"; }
      else { if(out) out.textContent=""; toast(t("err_generic"),true); }
    }catch(e){ if(out) out.textContent=""; toast(t("err_generic"),true); }
    setTimeout(()=>{ const o=$("amWordOut"); if(o) o.textContent=""; },4000);
  };
  const amWordAdd=$("amWordAdd"), amWordInput=$("amWordInput");
  if(amWordAdd) amWordAdd.addEventListener("click", async ()=>{
    const raw=(amWordInput.value||"").replace(/\s+/g," ").trim();
    if(!raw){ amWordInput.focus(); return; }
    if(raw.length>40){ toast("الحد ٤٠ حرفًا للكلمة",true); return; }
    const list=(S.amWords||[]).slice();
    if(list.some(w=>w.toLowerCase()===raw.toLowerCase())){ toast("الكلمة مضافة من قبل",true); return; }
    if(list.length>=200){ toast("الحد الأقصى ٢٠٠ كلمة للسيرفر",true); return; }
    list.push(raw); S.amWords=list; amWordInput.value=""; amWordsRender();
    await amWordsSave(list);
  });
  if(amWordInput) amWordInput.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); if(amWordAdd) amWordAdd.click(); } });
  const amWordsBox=$("amWordsList");
  if(amWordsBox) amWordsBox.addEventListener("click", async (e)=>{
    const b=e.target.closest("[data-am-word-del]"); if(!b) return;
    const w=b.getAttribute("data-am-word-del");
    const list=(S.amWords||[]).filter(x=>x!==w); S.amWords=list; amWordsRender();
    await amWordsSave(list);
  });
  const slowBtn=$("slowApply");
  if(slowBtn) slowBtn.addEventListener("click", async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const customRaw=(($("slowCustom")||{}).value||"").trim();
    const custom=Number(customRaw);
    const seconds=(customRaw!=="" && Number.isFinite(custom))?Math.max(0,Math.min(21600,Math.trunc(custom))):Number(($("slowSec")||{}).value||0);
    const channelId=($("slowCh")||{}).value||"all";
    slowBtn.disabled=true; const old=slowBtn.textContent; slowBtn.textContent=t("saving");
    const out=$("slowOut"); if(out) out.textContent="";
    try{
      const {ok,data}=await api("/api/mod/slowmode",{method:"POST",body:JSON.stringify({guild:gid,channelId,seconds})});
      if(!ok||(data&&data.error)||!Array.isArray(data&&data.applied)){
        const map={forbidden:"ما عندك صلاحية إدارة القنوات في هذا السيرفر.",bad_seconds:"المدة لازم تكون بين ٠ و٢١٦٠٠ ثانية.",bad_channel:"اختر قناة صحيحة.",no_channels:"ما فيه قنوات نصية لتطبيق السلو مود.",no_session:"سجّل دخول من جديد."};
        toast(map[data&&data.error]||t("err_generic"),true);
      }else{
        const n=(data.applied||[]).length, f=(data.failed||[]).length;
        toast(f?("تم التطبيق على "+n+" قناة، وفشل "+f):("تم تطبيق السلو مود على "+n+" قناة"));
        await loadMod();
        if(currentRoute==="mod"){ $("view").innerHTML=viewMod(); bindMod(); }
        const o2=$("slowOut"); if(o2) o2.textContent=(f?("فشل "+f):"تم");
      }
    }catch(e){ toast(t("err_generic"),true); }
    slowBtn.disabled=false; slowBtn.textContent=old;
  });
  const amBtn=$("amTestBtn");
  if(amBtn) amBtn.addEventListener("click", async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const text=($("amTestText")||{}).value||"";
    if(!text.trim()){ toast("اكتب نص تجربة",true); return; }
    const out=$("amTestOut"); out.textContent="جاري الفحص…";
    amBtn.disabled=true;
    try{
      const {data}=await api("/api/mod/test",{method:"POST",body:JSON.stringify({guild:gid,text,mentions:Number(($("amTestMentions")||{}).value||0)})});
      if(!data||!data.id){ out.textContent="تعذر بدء الاختبار"; amBtn.disabled=false; return; }
      let res=null;
      for(let i=0;i<10;i++){ await new Promise(r=>setTimeout(r,1200)); const st=await api("/api/job/"+data.id); const d=st.data||{}; if(d.status&&d.status!=="pending"){ res=d; break; } }
      if(!res||res.status!=="done"){ out.textContent="ما رجع نتيجة، جرّب مرة ثانية"; }
      else{
        const r=res.result||{};
        const NAMES={invites:"دعوات",links:"روابط",mentions:"منشنات",words:"كلمات ممنوعة",caps:"كابس",spam:"سبام",repeat:"تكرار"};
        const ACTS={delete:"حذف الرسالة",timeout:"تايم أوت",warn:"تحذير",kick:"كيك",ban:"بان"};
        if(r.rule){ out.innerHTML=`<span style="color:var(--green)">تنطبق قاعدة «${NAMES[r.rule]||r.rule}» فتصير «${ACTS[r.action]||r.action}»</span> <span style="color:var(--muted)">(نسبة الكابس ${r.caps||0}%)</span>`; }
        else { out.innerHTML=`<span style="color:var(--muted)">ما تنطبق أي قاعدة (نسبة الكابس ${r.caps||0}%). القواعد المفعّلة: ${(r.enabled||[]).map(k=>NAMES[k]||k).join(" · ")||"ولا وحدة"}</span>`; }
      }
    }catch(e){ out.textContent="خطأ في الاتصال"; }
    amBtn.disabled=false;
  });
  const sb=$("modSearchBtn");
  if(sb) sb.addEventListener("click", async ()=>{ S.modSearch=($("modSearch").value||"").trim(); await loadMod(); $("view").innerHTML=viewMod(); bindMod(); });
}

/* ---------------- المميزات ---------------- */
function featChs(sel){
  const chs=((S.prot&&S.prot.channels)||[]).filter(c=>[0,5,15].includes(Number(c.type)));
  const cur=String(sel||"");
  let opts=chs.map(c=>`<option value="${c.id}" ${cur===String(c.id)?"selected":""}># ${esc(c.name)}</option>`).join("");
  if(cur && !chs.some(c=>String(c.id)===cur)) opts=`<option value="${cur}" selected>${cur} (قناة غير موجودة)</option>`+opts;
  return opts;
}
function featRoles(sel){
  const roles=((S.meta&&S.meta.roles)||[]).filter(r=>!r.managed);
  const cur=String(sel||"");
  let opts=roles.map(r=>`<option value="${r.id}" ${cur===r.id?"selected":""}>${esc(r.name)}</option>`).join("");
  if(cur && !roles.some(r=>r.id===cur)) opts=`<option value="${cur}" selected>${cur} (غير موجود)</option>`+opts;
  return `<option value="">- بدون -</option>`+opts;
}
function featVc(sel){
  const chs=((S.prot&&S.prot.channels)||[]).filter(c=>Number(c.type)===2);
  const cur=String(sel||"");
  let opts=chs.map(c=>`<option value="${c.id}" ${cur===String(c.id)?"selected":""}>${esc(c.name)}</option>`).join("");
  if(cur && !chs.some(c=>String(c.id)===cur)) opts=`<option value="${cur}" selected>${cur} (قناة غير موجودة)</option>`+opts;
  return opts;
}
const FORM_TYPES=[{k:"application",label:"تقديم"},{k:"feedback",label:"فيد باك"},{k:"complaint",label:"شكوى"},{k:"partner",label:"شراكة"},{k:"role",label:"طلب رتبة"}];
const FORM_TPLS={
    admin:{label:"تقديم إداري",q:["text: اسمك وعمرك؟","select: كم ساعة تقدر تعطي للسيرفر يومياً؟ | أقل من ساعة ; 1-3 ساعات ; 3-6 ساعات ; أكثر من 6","long: ليش تبي تنضم لفريق الإدارة؟","long: موقف صار لك كأدمن وكيف تعاملت معه؟","bool: عندك خبرة سابقة في الإدارة؟"]},
    support:{label:"فريق الدعم",q:["text: اسمك وعمرك؟","select: أي شفت تقدر تغطي؟ | صباحي ; مسائي ; ليلي ; أي وقت","long: كيف تتعامل مع عضو غاضب؟","number: كم ساعة أسبوعياً تقدر تخصصها؟","bool: تعرف تستخدم التذاكر؟"]},
    developer:{label:"مطوّر / بوتات",q:["text: اسمك وعمرك؟","long: وش لغات البرمجة اللي تتقنها؟","long: اذكر مشروعين سويتهم (روابط)","select: خبرتك في discord.js؟ | مبتدئ ; متوسط ; متقدم ; خبير","file: أرفق نماذج من شغلك"]},
    events:{label:"فريق الفعاليات",q:["text: اسمك وعمرك؟","long: وش فكرة فعالية تقدر تنظمها؟","select: متى تكون متفرغ؟ | نهاية الأسبوع ; أيام الأسبوع ; كل الوقت","number: كم فعالية نظمت قبل؟","long: كيف تجذب المشاركين؟"]},
    partner:{label:"شراكة",q:["text: اسم الجهة أو السيرفر؟","number: كم عدد أعضاء سيرفرك؟","long: وش عرض الشراكة اللي تقترحه؟","text: رابط دعوة سيرفرك (دائم)","bool: تقبل الشراكة المتبادلة؟"]},
    feedback:{label:"فيد باك وتقييم",q:["scale: قيّم السيرفر من 5","long: وش أعجبك؟","long: وش نقدر نحسّن؟","bool: تنصح غيرك ينضم؟"]},
    role:{label:"طلب رتبة",q:["text: أي رتبة تبي؟","long: ليش تستحقها؟","long: خبرتك في المجال؟","scale: قيّم نفسك من 5"]},
    clan:{label:"انضمام كلان",q:["text: اسمك في اللعبة وآي دي اللاعب؟","select: مستواك في اللعبة؟ | مبتدئ ; متوسط ; محترف","number: كم ساعة تلعب يومياً؟","multi: وش الأدوار اللي تجيدها؟ | هجوم ; دفاع ; دعم ; قناص","long: ليش تبي تنضم لنا؟"]}
};

/* ---------------- الاستبيانات: أنواع الأسئلة والقوالب والتبويبات ---------------- */
const FM_QKINDS=[
  {k:"text",label:"نص قصير",ex:"text: اسمك وعمرك؟",note:"سطر واحد"},
  {k:"long",label:"نص طويل",ex:"long: ليش تبي تنضم؟",note:"عدة أسطر"},
  {k:"select",label:"اختيار واحد",ex:"select: أي شفت؟ | صباحي ; مسائي",note:"خيار واحد من قائمة"},
  {k:"multi",label:"اختيار متعدد",ex:"multi: وش تجيد؟ | هجوم ; دفاع",note:"أكثر من خيار"},
  {k:"bool",label:"نعم / لا",ex:"bool: عندك خبرة سابقة؟",note:"زرين"},
  {k:"number",label:"رقم",ex:"number: كم ساعة أسبوعياً؟",note:"أرقام فقط"},
  {k:"scale",label:"تقييم من ٥",ex:"scale: قيّم نفسك من 5",note:"نجوم"},
  {k:"file",label:"رفع ملف",ex:"file: أرفق نماذج من شغلك",note:"مرفق في الثريد"}
];
const FM_TABS=[["forms","forms_all"],["questions","forms_qs"],["templates","forms_tpl"],["conditions","forms_cond"],["responses","forms_resp"],["export","forms_exp"]];

function fmCfg(type){
  const all=((S.feat&&S.feat.settings)||{}).forms||{};
  return all[type]||{on:false,title:"",questions:[],channel:"",review:"",role:"",acceptMsg:"",rejectMsg:""};
}
function fmQsText(cfg){
  return (((cfg||{}).questions)||[]).map(q=>typeof q==="string"?q:`${q.t||"text"}: ${q.q||""}${(q.opts&&q.opts.length)?" | "+q.opts.join(" ; "):""}`).join("\n");
}
function fmFormLink(gid,type){
  const base=location.origin+location.pathname.replace(/index\.html$/,"");
  return base+"form.html?guild="+encodeURIComponent(gid)+"&type="+encodeURIComponent(type);
}
function fmTabsBar(tab){
  return `<div class="fm-tabs">${FM_TABS.map(([k,l])=>`<a href="#/forms${k==="forms"?"":"/"+k}" class="${tab===k?"on":""}">${t(l)}</a>`).join("")}</div>`;
}
function fmGuildBar(){
  const gid=String(S.protGuild||"");
  const g=((S.guilds||[]).find(x=>String(x.id)===gid))||null;
  const name=g?(g.name||gid):(gid||"");
  return `<section class="card pad" style="margin-bottom:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <div style="flex:2;min-width:170px">
      <div class="lbl">السيرفر الحالي</div>
      <div style="font-size:13.5px;font-weight:700;margin-top:4px">${name?esc(name):"ما اخترت سيرفر"}</div>
    </div>
    <a class="btn btn-ghost sm" href="#/servers" style="width:auto">${gid?"تغيير السيرفر من «السيرفرات»":"اختر سيرفراً من «السيرفرات»"}</a>
    <div style="font-size:11.5px;color:var(--muted);flex:1;min-width:150px">الاختيار يتم من صفحة السيرفرات ثم «إدارة».</div>
  </section>`;
}
function fmCondFromDOM(){
  return {minAgeDays:Number((($("fmMinAge")||{}).value||0)),minMemberDays:Number((($("fmMinMem")||{}).value||0)),cooldownHours:Number((($("fmCool")||{}).value||0)),maxOpen:Number((($("fmMaxOpen")||{}).value||0)),reqRoles:(($("fmReqRoles")||{}).value||"").split(/[,،\s]+/).map(x=>x.trim()).filter(Boolean),blockRoles:(($("fmBlockRoles")||{}).value||"").split(/[,،\s]+/).map(x=>x.trim()).filter(Boolean),openAt:(($("fmOpenAt")||{}).value||"").trim(),closeAt:(($("fmCloseAt")||{}).value||"").trim()};
}
function fmPatchFromDOM(){
  return {on:!!($("fmOn")||{}).checked,channel:($("fmCh")||{}).value||"",review:($("fmRv")||{}).value||"",role:(($("fmRole")||{}).value||"").trim(),rolePending:(($("fmRolePending")||{}).value||"").trim(),reviewersRole:(($("fmReviewers")||{}).value||"").trim(),title:(($("fmTitle")||{}).value||"").trim(),threads:!!($("fmThreads")||{}).checked,voting:!!($("fmVoting")||{}).checked,questions:((($("fmQs")||{}).value||"").split("\n").map(x=>x.trim()).filter(Boolean)),acceptMsg:(($("fmAcc")||{}).value||"").trim(),rejectMsg:(($("fmRej")||{}).value||"").trim(),cond:fmCondFromDOM()};
}
async function fmReload(){
  const gid=S.protGuild||""; if(!gid) return;
  try{ const {data}=await api("/api/feat/settings?guild="+encodeURIComponent(gid)); S.feat={settings:(data&&data.settings)||{}}; }catch(_){}
}
// تحميل سريع لصفحة الاستمارات: الإعدادات + القنوات + الرتب المحفوظة (بدون تشغيل فحص صلاحيات جديد)
async function fmLoadBasics(){
  const gid=S.protGuild||""; if(!gid) return;
  await fmReload();
  try{ const {data:p}=await api("/api/protect/"+gid); if(p) S.prot=p; }catch(_){}
  if(!S.meta || !((S.meta.roles||[]).length)){
    try{ const {data:a}=await api("/api/perm/audit?guild="+encodeURIComponent(gid)); S.meta=(a&&a.audit)||{}; }catch(_){}
  }
}
function applyFeatPatchLocal(patch){
  try{
    S.feat = S.feat || {};
    S.feat.settings = Object.assign({}, (S.feat.settings||{}), patch||{});
  }catch(_){}
}
async function fmSave(patchFn, okMsg){
  const gid=S.protGuild||""; if(!gid){ toast(t("pick_from_servers"),true); return false; }
  const all=(S.feat&&S.feat.settings)||{};
  const type=S.fmType||"application";
  const forms=Object.assign({}, all.forms||{});
  forms[type]=patchFn(Object.assign({}, forms[type]||{}));
  const patch=Object.assign({}, all, {forms});
  try{
    const {ok,data}=await api("/api/feat/save",{method:"POST",body:JSON.stringify({guild:gid,patch})});
    if(!ok || (data&&data.error)){ toast(t("err_generic"),true); return false; }
    applyFeatPatchLocal({forms});
    let confirmed=false;
    if(data&&data.id){
      for(let i=0;i<8;i++){
        await new Promise(r=>setTimeout(r,1200));
        try{ const st=await api("/api/job/"+data.id); const row=st.data||{}; if(row.status&&row.status!=="pending"&&row.status!=="running"){ confirmed=true; break; } }catch(_){}
      }
    }
    if(confirmed) await fmReload();
    toast(okMsg||t("saved"));
    return true;
  }catch(e){ toast(t("err_generic"),true); return false; }
}

function fmEditorHTML(fm, fmType){
  return `
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">الاستمارات</b>
    <div style="font-size:11px;color:var(--muted);margin-top:4px">اختر النوع، عدّل الأسئلة والشروط، واحفظ. البوت ينشر اللوحة في قناة النشر تلقائياً.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:1;min-width:140px"><label class="lbl">النوع</label><select class="inp" id="fmType">${FORM_TYPES.map(x=>`<option value="${x.k}" ${fmType===x.k?"selected":""}>${x.label}</option>`).join("")}</select></div>
      <div style="flex:1;min-width:140px"><label class="lbl">قالب جاهز</label><select class="inp" id="fmTpl"><option value="">- اختر قالباً -</option>${Object.keys(FORM_TPLS).map(k=>`<option value="${k}">${FORM_TPLS[k].label}</option>`).join("")}</select></div>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="fmOn" ${fm.on?"checked":""}> تشغيل</label>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">قناة النشر (اللوحة)</label><select class="inp" id="fmCh"><option value="">-</option>${featChs(fm.channel)}</select></div>
      <div style="flex:1;min-width:150px"><label class="lbl">قناة القرارات</label><select class="inp" id="fmRv"><option value="">-</option>${featChs(fm.review)}</select></div>
      <div style="flex:1;min-width:150px"><label class="lbl">عنوان الاستمارة</label><input class="inp" id="fmTitle" value="${esc(fm.title||"")}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">الرتبة عند القبول</label><select class="inp" id="fmRole">${featRoles(fm.role)}</select></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رتبة معلّقة (اختياري)</label><select class="inp" id="fmRolePending">${featRoles(fm.rolePending)}</select></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رتبة المراجعين</label><select class="inp" id="fmReviewers">${featRoles(fm.reviewersRole)}</select></div>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="fmThreads" ${fm.threads!==false?"checked":""}> ثريد لكل استمارة</label>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="fmVoting" ${fm.voting!==false?"checked":""}> تصويت المراجعين</label>
    </div>
    <label class="lbl" style="margin-top:10px">الأسئلة (كل سؤال في سطر: نوع: السؤال | خيار1 ; خيار2)</label>
    <textarea class="inp" id="fmQs" rows="7" style="resize:vertical;font-family:monospace;direction:ltr;text-align:left">${esc((fm.questions||[]).map(q=>typeof q==="string"?q:`${q.t}: ${q.q}${(q.opts&&q.opts.length)?" | "+q.opts.join(" ; "):""}`).join("\n"))}</textarea>
    <div style="font-size:11px;color:var(--muted);margin-top:4px">الأنواع: text (نص قصير) · long (نص طويل) · select (اختيار واحد) · multi (اختيار متعدد) · bool (نعم/لا) · number (رقم) · scale (تقييم 1-5) · file (رفع ملف في الثريد). حط - قبل السؤال لجعله اختيارياً.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">رسالة القبول (خاص)</label><textarea class="inp" id="fmAcc" rows="2" style="resize:vertical">${esc(fm.acceptMsg||"")}</textarea></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رسالة الرفض (خاص)</label><textarea class="inp" id="fmRej" rows="2" style="resize:vertical">${esc(fm.rejectMsg||"")}</textarea></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:10px">
      <div style="flex:1;min-width:110px"><label class="lbl">أقل عمر حساب (يوم)</label><input class="inp" id="fmMinAge" type="number" min="0" value="${Number((fm.cond||{}).minAgeDays||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقل مدة عضوية (يوم)</label><input class="inp" id="fmMinMem" type="number" min="0" value="${Number((fm.cond||{}).minMemberDays||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">كولداون (ساعة)</label><input class="inp" id="fmCool" type="number" min="0" value="${Number((fm.cond||{}).cooldownHours||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقصى استمارات مفتوحة</label><input class="inp" id="fmMaxOpen" type="number" min="0" value="${Number((fm.cond||{}).maxOpen||0)}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">رتب مطلوبة (ID مفصولة بفاصلة)</label><input class="inp" id="fmReqRoles" value="${esc(((fm.cond||{}).reqRoles||[]).join(","))}"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رتب ممنوعة (ID مفصولة بفاصلة)</label><input class="inp" id="fmBlockRoles" value="${esc(((fm.cond||{}).blockRoles||[]).join(","))}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">يفتح في (YYYY-MM-DD HH:MM)</label><input class="inp" id="fmOpenAt" value="${esc(((fm.cond||{}).openAt||""))}" placeholder="اختياري"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">يغلق في (YYYY-MM-DD HH:MM)</label><input class="inp" id="fmCloseAt" value="${esc(((fm.cond||{}).closeAt||""))}" placeholder="اختياري"></div>
    </div>
  </section>`;
}

function fmCondHTML(fm){
  const c=fm.cond||{};
  return `<section class="card pad">
    <b style="font-size:14px">شروط القبول</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">تُفحص قبل ما يقدر العضو يفتح الاستمارة. صفر = بدون شرط.</div>
    <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
      <div style="flex:1;min-width:110px"><label class="lbl">أقل عمر حساب (يوم)</label><input class="inp" id="fmMinAge" type="number" min="0" value="${Number(c.minAgeDays||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقل مدة عضوية (يوم)</label><input class="inp" id="fmMinMem" type="number" min="0" value="${Number(c.minMemberDays||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">كولداون (ساعة)</label><input class="inp" id="fmCool" type="number" min="0" value="${Number(c.cooldownHours||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقصى استمارات مفتوحة</label><input class="inp" id="fmMaxOpen" type="number" min="0" value="${Number(c.maxOpen||0)}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">رتب مطلوبة (ID مفصولة بفاصلة)</label><input class="inp" id="fmReqRoles" value="${esc((c.reqRoles||[]).join(","))}"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رتب ممنوعة (ID مفصولة بفاصلة)</label><input class="inp" id="fmBlockRoles" value="${esc((c.blockRoles||[]).join(","))}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">يفتح في (YYYY-MM-DD HH:MM)</label><input class="inp" id="fmOpenAt" value="${esc(c.openAt||"")}" placeholder="اختياري"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">يغلق في (YYYY-MM-DD HH:MM)</label><input class="inp" id="fmCloseAt" value="${esc(c.closeAt||"")}" placeholder="اختياري"></div>
    </div>
  </section>`;
}

function fmQuestionsHTML(fm, type){
  const label=(FORM_TYPES.find(x=>x.k===type)||{}).label||type;
  return `
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">أنواع الأسئلة</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">كل نوع له صيغة سطر. حط <b>-</b> قبل السؤال لجعله اختيارياً.</div>
    <div class="fm-type" style="margin-top:12px">
      ${FM_QKINDS.map(q=>`<div style="border:1px solid var(--line);border-radius:12px;padding:11px">
        <div style="font-weight:800;font-size:13px">${q.label}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:4px">${q.note}</div>
        <div style="font-family:monospace;direction:ltr;text-align:left;font-size:11px;color:var(--neon);margin-top:6px;word-break:break-word">${esc(q.ex)}</div>
      </div>`).join("")}
    </div>
  </section>
  <section class="card pad">
    <b style="font-size:14px">منشئ الأسئلة</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">النوع الحالي: ${esc(label)} — السؤال ينضاف آخر القائمة وتحفظ متى ما جهزت.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:1;min-width:130px"><label class="lbl">النوع</label><select class="inp" id="fqKind">${FM_QKINDS.map(q=>`<option value="${q.k}">${q.label}</option>`).join("")}</select></div>
      <div style="flex:2;min-width:180px"><label class="lbl">السؤال</label><input class="inp" id="fqText" placeholder="اكتب السؤال"></div>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="fqOpt"> اختياري</label>
    </div>
    <div style="margin-top:8px"><label class="lbl">الخيارات (افصل بينها بـ ;) — للاختيار فقط</label><input class="inp" id="fqOpts" placeholder="صباحي ; مسائي ; ليلي"></div>
    <div class="tk-actions"><button class="btn btn-ghost sm" id="fqAdd">إضافة السؤال</button></div>
    <label class="lbl" style="margin-top:12px">أسئلة الاستمارة (سطر لكل سؤال)</label>
    <textarea class="inp" id="fmQsBuild" rows="8" style="resize:vertical;font-family:monospace;direction:ltr;text-align:left">${esc(fmQsText(fm))}</textarea>
    <div class="tk-actions"><button class="btn btn-primary" id="fmQsSave">${t("save_btn")}</button></div>
  </section>`;
}

function fmTemplatesHTML(fm, type){
  const label=(FORM_TYPES.find(x=>x.k===type)||{}).label||type;
  return `<section class="card pad">
    <b style="font-size:14px">القوالب الجاهزة</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">تطبيق قالب يستبدل أسئلة النوع الحالي (${esc(label)}).</div>
    <div class="fm-tpl" style="margin-top:12px">
      ${Object.keys(FORM_TPLS).map(k=>{const tp=FORM_TPLS[k];return `<div style="border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column">
        <div class="t">${esc(tp.label)}</div>
        <div class="q">${tp.q.map(x=>esc(x)).join("<br>")}</div>
        <button class="btn btn-ghost sm" data-fmtpl="${k}" style="width:100%;margin-top:auto">تطبيق القالب</button>
      </div>`;}).join("")}
    </div>
  </section>`;
}

function fmResponsesHTML(all, gid){
  const on=Object.keys(all||{}).filter(k=>all[k]&&all[k].on);
  const cards=on.length?on.map(k=>{
    const c=all[k]; const link=fmFormLink(gid,k);
    return `<div style="border:1px solid var(--line);border-radius:12px;padding:12px;margin-top:10px">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <b style="font-size:13.5px">${esc(c.title||k)}</b>
        <span style="font-size:11px;color:var(--neon);border:1px solid rgba(0,255,94,.4);border-radius:20px;padding:2px 8px">مفتوحة</span>
        <span style="font-size:11px;color:var(--muted)">${esc(k)}</span>
      </div>
      <div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">
        ${(c.questions||[]).length} سؤال · ${c.review?"قناة قرارات محددة":"بدون قناة قرارات"} · ${c.threads!==false?"ثريد لكل استمارة":"بدون ثريد"} · ${c.voting!==false?"تصويت المراجعين":"بدون تصويت"}
      </div>
      <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">
        <a class="btn btn-ghost sm" href="${link}" target="_blank" rel="noopener">فتح الاستمارة</a>
        <button class="btn btn-ghost sm" data-copy="${esc(link)}">نسخ الرابط</button>
      </div>
    </div>`;
  }).join(""):`<p style="color:var(--muted);font-size:12.5px;margin:10px 0 0">ما فيه استمارة مفعّلة الآن. فعّل استمارة من تبويب الاستمارات.</p>`;
  return `<section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">روابط الاستمارات</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">الرابط يفتح استمارة عامة يرسلها العضو من الموقع مباشرة.</div>
    ${cards}
  </section>
  <section class="card pad">
    <b style="font-size:14px">وين تروح الردود</b>
    <div style="font-size:12.5px;color:var(--muted);line-height:1.95;margin-top:8px">
      كل رد يوصل للبوت وينشر في قناة النشر، ويفتح له ثريد خاص للأسئلة والملفات، والمراجعين يصوّتون من داخل الثريد. القرار يوصل العضو برسالة خاصة، والرتبة تُعطى تلقائياً عند القبول.
    </div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:10px">سجل الردود نفسه محفوظ داخل ديسكورد (الثريدات)، وما يُعرض على الموقع.</div>
  </section>`;
}

function fmExportHTML(){
  return `<section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">تصدير بيانات السيرفر</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">ملفات CSV تُنزّل مباشرة.</div>
    <div class="tk-actions">
      <button class="btn btn-ghost" id="exEco2">الاقتصاد</button>
      <button class="btn btn-ghost" id="exTk2">التذاكر</button>
      <button class="btn btn-ghost" id="exCs2">سجل الحالات</button>
    </div>
  </section>
  <section class="card pad">
    <b style="font-size:14px">نسخة احتياطية للاستمارات</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">ملف JSON فيه كل الاستمارات وإعداداتها: الأنواع، الأسئلة، الشروط، القنوات، والرتب.</div>
    <div class="tk-actions"><button class="btn btn-ghost" id="fmJson">تنزيل JSON</button></div>
  </section>`;
}

function viewForms(tab){
  tab=tab||"forms";
  const head=`<div class="head"><div><h2>${t("nav_forms")}</h2><p>كل شي عن الاستمارات في مكان واحد: الإنشاء، الأسئلة، الشروط، القوالب، الردود، والتصدير.</p></div>${guildTargetChip()}</div>`;
  if(!token()) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  const gid=S.protGuild||"";
  const bar=fmGuildBar()+fmTabsBar(tab);
  if(!gid) return head+bar+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("pick_from_servers")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  if(!S.feat||!S.feat.settings) return head+bar+'<div class="list"><div class="skel" style="height:220px"></div></div>';
  if(S.featErr) return head+bar+`<div class="card empty" style="text-align:center;padding:22px">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية تعديل الاستمارات في هذا السيرفر (تحتاج Administrator أو Manage Server).</p>
    <p style="color:var(--muted);font-size:12px;margin:0 0 14px">تقدر تعبّي الاستمارات المتاحة من رابط الاستمارة اللي ينشره البوت أو من أمر الاستمارة في ديسكورد.</p>
    <a class="btn btn-primary" href="#/tickets">تذاكري</a>
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a>
  </div>`;
  const type=S.fmType||"application";
  const fm=fmCfg(type);
  const all=((S.feat&&S.feat.settings)||{}).forms||{};
  if(tab==="questions") return head+bar+fmQuestionsHTML(fm,type);
  if(tab==="templates") return head+bar+fmTemplatesHTML(fm,type);
  if(tab==="conditions") return head+bar+fmCondHTML(fm)+`<div class="tk-actions"><button class="btn btn-primary" id="fmCondSave">${t("save_btn")}</button></div>`;
  if(tab==="responses") return head+bar+fmResponsesHTML(all,gid);
  if(tab==="export") return head+bar+fmExportHTML();
  return head+bar+fmEditorHTML(fm,type)+`<div class="tk-actions"><button class="btn btn-primary" id="fmSave">${t("save_btn")}</button></div>`;
}

function bindForms(tab){
  tab=tab||"forms";
  S.fmDirty=false;
  const caret=$("formsCaret"), sub=$("formsSub");
  if(caret&&sub&&location.hash.startsWith("#/forms")){ sub.classList.remove("hidden"); caret.classList.add("open"); }
  const vw=$("view");
  if(vw) vw.addEventListener("input", ()=>{ S.fmDirty=true; });
  const repaint=()=>{ if(String(currentRoute).startsWith("form")){ $("view").innerHTML=viewForms(tab); bindForms(tab); } };
  document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click", async ()=>{
    const v=b.dataset.copy||"";
    try{ await navigator.clipboard.writeText(v); toast("تم النسخ"); }catch(e){ toast(v); }
  }));
  const fts=$("fmType");
  if(fts) fts.addEventListener("change", ()=>{ S.fmType=fts.value||"application"; repaint(); });
  const tplSel=$("fmTpl");
  if(tplSel) tplSel.addEventListener("change", ()=>{
    const tp=FORM_TPLS[tplSel.value]; if(!tp) return;
    const qs=$("fmQs"); if(qs){ qs.value=tp.q.join("\n"); toast("تم تعبئة أسئلة القالب — احفظ لتطبيقه"); }
  });
  const sv=$("fmSave");
  if(sv) sv.addEventListener("click", async ()=>{
    sv.disabled=true; const old=sv.textContent; sv.textContent=t("saving");
    const done=await fmSave(cfg=>Object.assign({},cfg,fmPatchFromDOM()),null);
    sv.disabled=false; sv.textContent=old;
    if(done) repaint();
  });
  const cs=$("fmCondSave");
  if(cs) cs.addEventListener("click", async ()=>{
    cs.disabled=true; const old=cs.textContent; cs.textContent=t("saving");
    const done=await fmSave(cfg=>Object.assign({},cfg,{cond:fmCondFromDOM()}),null);
    cs.disabled=false; cs.textContent=old;
    if(done) repaint();
  });
  const qadd=$("fqAdd");
  if(qadd) qadd.addEventListener("click", ()=>{
    const kind=($("fqKind")||{}).value||"text";
    const txt=(($("fqText")||{}).value||"").trim();
    if(!txt){ toast("اكتب السؤال",true); return; }
    const opt=!!($("fqOpt")||{}).checked;
    const opts=(($("fqOpts")||{}).value||"").split(";").map(x=>x.trim()).filter(Boolean);
    let line=(opt?"- ":"")+kind+": "+txt;
    if(opts.length && (kind==="select"||kind==="multi")) line+=" | "+opts.join(" ; ");
    const ta=$("fmQsBuild");
    if(ta) ta.value=(ta.value.trim()?ta.value.replace(/\s*$/,"")+"\n":"")+line;
    if($("fqText")) $("fqText").value="";
    if($("fqOpts")) $("fqOpts").value="";
    if($("fqOpt")) $("fqOpt").checked=false;
    toast("انضاف السؤال — احفظ");
  });
  const qsv=$("fmQsSave");
  if(qsv) qsv.addEventListener("click", async ()=>{
    qsv.disabled=true; const old=qsv.textContent; qsv.textContent=t("saving");
    const qs=(($("fmQsBuild")||{}).value||"").split("\n").map(x=>x.trim()).filter(Boolean);
    const done=await fmSave(cfg=>Object.assign({},cfg,{questions:qs}),null);
    qsv.disabled=false; qsv.textContent=old;
    if(done) repaint();
  });
  document.querySelectorAll("[data-fmtpl]").forEach(b=>b.addEventListener("click", async ()=>{
    const tp=FORM_TPLS[b.dataset.fmtpl]; if(!tp) return;
    const type=S.fmType||"application";
    const cur=fmCfg(type);
    if((cur.questions||[]).length && !confirm("استبدال أسئلة الاستمارة الحالية بأسئلة القالب؟")) return;
    b.disabled=true;
    const done=await fmSave(cfg=>Object.assign({},cfg,{questions:tp.q.slice(),title:(cfg.title||tp.label)}),"تم تطبيق القالب");
    b.disabled=false;
    if(done) repaint();
  }));
  const dl=async(path,name)=>{
    try{
      const tk=token();
      const r=await fetch(API+path,{headers:tk?{Authorization:"Bearer "+tk}:{}});
      if(!r.ok){ toast(t("err_generic"),true); return; }
      const blob=await r.blob();
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob); a.download=name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      toast(t("saved"));
    }catch(e){ toast(t("err_generic"),true); }
  };
  const gidNow=S.protGuild||"";
  [["exEco2","/api/export/economy","economy.csv"],["exTk2","/api/export/tickets?guild="+encodeURIComponent(gidNow),"tickets.csv"],["exCs2","/api/export/cases?guild="+encodeURIComponent(gidNow),"cases.csv"]].forEach(([id,path,name])=>{
    const el=$(id); if(el) el.addEventListener("click",()=>dl(path,name));
  });
  const js=$("fmJson");
  if(js) js.addEventListener("click", ()=>{
    const data=JSON.stringify({guild:gidNow,forms:((S.feat&&S.feat.settings)||{}).forms||{},exported_at:new Date().toISOString()},null,2);
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([data],{type:"application/json"}));
    a.download="forms-"+gidNow+".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    toast(t("saved"));
  });
}

async function featJob(kind,payload){
  try{
    const {ok,data}=await api("/api/feat/job",{method:"POST",body:JSON.stringify({kind,guild:S.protGuild,payload:payload||{}})});
    if(!ok||!data||!data.id) return {ok:false,error:(data&&data.error)||"request_failed"};
    for(let i=0;i<14;i++){
      await new Promise(r=>setTimeout(r,1200));
      try{
        const st=await api("/api/job/"+data.id); const d=st.data||{};
        if(d.status&&d.status!=="pending"&&d.status!=="running"){
          const res=d.result||null;
          const bad=d.error||(res&&res.ok===false?(res.error||"failed"):null);
          return {ok:!bad,error:bad,result:res};
        }
      }catch(_){}
    }
    return {ok:false,error:"timeout"};
  }catch(e){ return {ok:false,error:"network"}; }
}
async function xpJob(kind,payload){
  try{
    const {ok,data}=await api("/api/xp/job",{method:"POST",body:JSON.stringify({kind,payload:payload||{}})});
    if(!ok||!data||!data.id) return {ok:false,error:(data&&data.error)||"request_failed"};
    for(let i=0;i<14;i++){
      await new Promise(r=>setTimeout(r,1200));
      try{
        const st=await api("/api/job/"+data.id); const d=st.data||{};
        if(d.status&&d.status!=="pending"&&d.status!=="running"){
          const res=d.result||null;
          const bad=d.error||(res&&res.ok===false?(res.error||"failed"):null);
          return {ok:!bad,error:bad,result:res};
        }
      }catch(_){}
    }
    return {ok:false,error:"timeout"};
  }catch(e){ return {ok:false,error:"network"}; }
}

const CPN={};
function cpnBlockHTML(k){
  const st=CPN[k];
  if(st&&st.code){
    const isAmt=String(st.type||"percent")==="amount";
    const pct=(st.value?(isAmt?` · -${fmt(st.value)} دايموند`:` · -${fmt(st.value)}%`):"");
    const rem=(st.remaining!=null?`<span style="font-size:11.5px;color:var(--muted)">باقي من الكوبون ${fmt(st.remaining)}</span>`:"");
    const note=st.unverified?`<div style="font-size:11.5px;color:var(--muted);margin-top:6px">الخصم يتأكد عند الشراء.</div>`:"";
    return `<div style="margin-top:10px"><div class="lbl">كود خصم</div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(255,211,92,.5);color:#ffd35c;border-radius:20px;padding:3px 10px;font-size:12px;font-weight:800">${esc(st.code)}${pct}<button data-cpn-rm="${k}" style="background:none;border:0;color:#ffd35c;font-size:14px;line-height:1;cursor:pointer">×</button></span>${rem}</div>${note}</div>`;
  }
  return `<div style="margin-top:10px"><div class="lbl">كود خصم (اختياري)</div><div style="display:flex;gap:8px"><input class="inp" id="cpn_${k}" maxlength="32" placeholder="PROMO10"><button class="btn btn-ghost sm" data-cpn-apply="${k}" style="width:auto;padding:8px 14px">تطبيق</button></div><div id="cpnmsg_${k}" style="font-size:11.5px;color:var(--muted);margin-top:6px"></div></div>`;
}
function cpnErrMsg(e){
  const x=String(e||"");
  if(x==="not_found") return "الكود غير موجود.";
  if(x==="wrong_guild") return "الكود ما يخص هذا السيرفر.";
  if(x==="expired") return "الكود منتهي.";
  if(x==="exhausted"||x==="already_used") return "الكود مستخدم من قبل.";
  if(x==="bad_plan"||x==="bad_item"||x==="bad_amount"||x==="bad_target") return "الكود ما ينطبق على هذا الشراء.";
  if(x==="bad_user") return "ما قدرنا نتحقق من الكود.";
  if(/unknown|bad_kind|unsupported|not_implemented|invalid_kind/i.test(x)) return "الخصم يتأكد عند الشراء.";
  if(x==="timeout") return "ما وصل رد التحقق — الكود بيترسل مع الطلب.";
  return "ما قدرنا نتحقق من الكود — الشراء يكمل بالسعر الأصلي.";
}
async function couponCheck(code,target,extra){
  try{
    const body=Object.assign({code,target,guildId:S.protGuild||""},extra||{});
    const {ok,data}=await api("/api/coupon/check",{method:"POST",body:JSON.stringify(body)});
    if(!ok||!data||!data.id) return {ok:false,error:(data&&data.error)||"request_failed"};
    for(let i=0;i<10;i++){
      await new Promise(r=>setTimeout(r,900));
      try{
        const st=await api("/api/job/"+data.id); const d=st.data||{};
        if(d.status&&d.status!=="pending"&&d.status!=="running"){
          const res=d.result||null;
          const err=d.error||(res&&res.ok===false?(res.error||"failed"):null);
          if(err) return {ok:false,error:err};
          return {ok:true,result:res||{}};
        }
      }catch(_){}
    }
    return {ok:false,error:"timeout"};
  }catch(e){ return {ok:false,error:"network"}; }
}
function bindCpn(root,k,target,extra,rerender){
  if(!root) return;
  root.querySelectorAll('[data-cpn-apply="'+k+'"]').forEach(b=>b.addEventListener("click",async()=>{
    const inp=$("cpn_"+k); const msg=$("cpnmsg_"+k);
    const code=((inp&&inp.value)||"").trim().toUpperCase();
    if(!code){ if(msg) msg.textContent="اكتب الكود أول."; return; }
    b.disabled=true; if(msg) msg.textContent="جاري التحقق…";
    const r=await couponCheck(code,target,extra);
    if(r.ok){
      const res=r.result||{};
      CPN[k]={code:String(res.code||code),type:String(res.type||"percent"),value:Number(res.value)||0,
        listPrice:(res.listPrice!=null?Number(res.listPrice):null),
        price:(res.price!=null?Number(res.price):null),
        remaining:(res.remaining!=null?Number(res.remaining):null)};
    } else if(/unknown|bad_kind|unsupported|not_implemented|invalid_kind|request_failed|timeout|network/i.test(String(r.error))){
      CPN[k]={code,unverified:true};
    } else {
      delete CPN[k];
      if(msg){ msg.textContent=cpnErrMsg(r.error); b.disabled=false; return; }
    }
    if(rerender) rerender();
  }));
  root.querySelectorAll('[data-cpn-rm="'+k+'"]').forEach(b=>b.addEventListener("click",()=>{ delete CPN[k]; if(rerender) rerender(); }));
}
function mountCpn(root,k,target,extra,upd){
  const re=()=>{ const box=root.querySelector("#cpnbox_"+k); if(box) box.innerHTML=cpnBlockHTML(k); bindCpn(root,k,target,extra,re); if(upd) upd(); };
  bindCpn(root,k,target,extra,re); if(upd) upd();
  return re;
}
function openBuyConfirm(k,o){
  o=o||{};
  const unit=o.unit||'<span class="diamond"></span>';
  $("modal").innerHTML=`
    <h3>${o.title||"تأكيد الشراء"}</h3>
    ${o.sub?`<div class="sub">${o.sub}</div>`:""}
    ${o.lines||""}
    <div id="cpnPrice_${k}"></div>
    <div id="cpnbox_${k}">${cpnBlockHTML(k)}</div>
    <div class="actions">
      <button class="btn btn-ghost" data-close>${t("cancel")}</button>
      <button class="btn btn-primary" id="ok_${k}">${o.confirmLabel||"تأكيد الشراء"}</button>
    </div>`;
  $("modalWrap").classList.add("on");
  const upd=()=>{
    const el=$("cpnPrice_"+k);
    if(el){
      const st=CPN[k];
      if(st&&st.code&&!st.unverified&&st.price!=null&&st.listPrice!=null){
        el.innerHTML=`<div class="kv"><span>قبل الخصم</span><b>${fmt(st.listPrice)}${unit}</b></div><div class="kv"><span>بعد الخصم</span><b style="color:var(--gold)">${fmt(st.price)}${unit}</b></div>`;
      } else el.innerHTML="";
    }
    if(o.onUpdate){ try{ o.onUpdate(); }catch(_){} }
  };
  mountCpn($("modal"),k,o.target,o.extra,upd);
  const ok=$("ok_"+k);
  if(ok) ok.addEventListener("click",()=>{ if(o.onConfirm) o.onConfirm(ok); });
}

async function loadXpShop(){
  try{ const r=await xpJob("xp_shop"); if(r.ok&&r.result) S.xpShop=r.result; }catch(e){}
  return S.xpShop||null;
}
function curUnit(it){
  const c=(it&&it.currency)||"xp";
  if(c==="diamonds") return '<span class="diamond"></span>';
  return "XP";
}
function ticketsToolsHTML(isPrem){
  try{
    const lockB=`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`;
    const dis=isPrem?"":"disabled";
    return `
  <section class="card pad" id="secTk" style="margin-bottom:12px${isPrem?"":";border-color:rgba(255,211,92,.35)"}">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">أدوات التذاكر</b>${isPrem?"":lockB}</div>
    ${isPrem?"":`<div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">هذي الأدوات لأصحاب البريميوم فقط. تقدر تشوفها — بس الأزرار تتوقف لين تشترك.</div>`}
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end;${isPrem?"":"opacity:.55"}">
      <div><div class="lbl">قناة الدعم المخصصة (تنبيه فوري للتذاكر)</div><select class="inp" id="tkPrioCh" ${dis}><option value="">-</option>${featChs((S.tkCfg&&S.tkCfg.priorityChannelId)||"")}</select></div>
      <button class="btn btn-ghost sm" id="tkPrioBtn" ${dis}>حفظ القناة</button>
      <button class="btn btn-ghost sm" id="tkExportBtn" ${dis}>تصدير CSV</button>
      <div><div class="lbl">مدة الاحتفاظ (٠–٩٠ يوم)</div><input class="inp" id="tkRetDays" type="number" min="0" max="90" value="90" style="max-width:110px" ${dis}></div>
      <button class="btn btn-ghost sm" id="tkRetBtn" ${dis}>حفظ المدة</button>
      <div><div class="lbl">حذف المغلق الأقدم من (يوم)</div><input class="inp" id="tkPruneDays" type="number" min="1" max="90" value="90" style="max-width:110px" ${dis}></div>
      <button class="btn btn-ghost sm" id="tkPruneBtn" ${dis}>حذف القديم</button>
      ${isPrem?"":`<a class="btn btn-ghost sm" href="#/premium" style="width:auto">${t("prot_locked_cta")}</a>`}
    </div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:8px;line-height:1.8">التصدير ينزّل ملف CSV للتذاكر. الحذف يخفي التذاكر المغلقة القديمة ولا يحذف شي من القنوات.</div>
  </section>`;
  }catch(e){ return ""; }
}
async function loadTkCfg(){
  if(!S.protGuild) return null;
  try{
    const {ok,data}=await api("/api/feat/ticket-config?guild="+encodeURIComponent(S.protGuild));
    if(ok&&data&&data.config) S.tkCfg=data.config;
  }catch(e){}
  return S.tkCfg||null;
}
async function loadJobs(){
  if(!S.protGuild) return;
  const [s,a]=await Promise.all([featJob("sched_list"),featJob("ar_list")]);
  if(s&&s.ok&&s.result) S.sched=s.result;
  if(a&&a.ok&&a.result) S.ar=a.result;
}
function jobErrMsg(e){
  if(e==="premium_required") return "هذي الميزة لأصحاب البريميوم فقط — شوف باقات البريميوم";
  if(e==="limit") return "وصلت حد الباقة المجانية";
  if(e==="timeout") return "البوت ما رد بالوقت المتوقع، جرّب مرة ثانية";
  if(e==="forbidden") return "ما عندك صلاحية إدارة في هذا السيرفر";
  return e?("خطأ: "+e):t("err_generic");
}
function featJobsHTML(isPrem){
  try{
    const lockB=`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`;
    const note=`<div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">هذي الميزة لأصحاب البريميوم فقط. تقدر تشوف الحالة — بس التعديل يتوقف لين تشترك.</div>`;
    const dis=isPrem?"":"disabled";
    const sched=S.sched, ar=S.ar;
    const sItems=((sched&&sched.items)||[]).map(it=>{
      const hh=String(Number(it.hour)||0).padStart(2,"0"), mm=String(Number(it.minute)||0).padStart(2,"0");
      const wd=(it.weekday===null||it.weekday===undefined||it.weekday==="")?"كل يوم":("يوم "+it.weekday);
      return `<div class="kv"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(String(it.content||"").slice(0,70))} · ${hh}:${mm} · ${esc(String(wd))}</span><button class="btn btn-ghost sm" data-sched-del="${esc(String(it.id||""))}">حذف</button></div>`;
    }).join("")||`<div style="font-size:12px;color:var(--muted)">ما فيه رسائل مجدولة بعد.</div>`;
    const aItems=((ar&&ar.items)||[]).map(it=>`<div class="kv"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">ردًا على «${esc(String(it.trigger||"").slice(0,40))}»: ${esc(String(it.reply||"").slice(0,40))}</span><button class="btn btn-ghost sm" data-ar-del="${esc(String(it.id||""))}">حذف</button></div>`).join("")||`<div style="font-size:12px;color:var(--muted)">ما فيه ردود أو أوامر مخصصة بعد.</div>`;
    const arNum=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
    const sCount=((sched&&sched.items)||[]).length;
    const sAtLimit=!isPrem&&sCount>=1;
    const sLim=isPrem?"بلا حدود":("الباقة المجانية: ١ رسالة · "+(sAtLimit?"وصلت الحد":"المتبقي "+arNum(Math.max(0,1-sCount))));
    const arCount=((ar&&ar.items)||[]).length;
    const arAtLimit=!isPrem&&arCount>=1;
    const aLim=isPrem?"بلا حدود":("الباقة المجانية: ١ رد · "+(arAtLimit?"وصلت الحد":"المتبقي "+arNum(Math.max(0,1-arCount))));
    return `
  <section class="card pad" id="secSched" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">رسائل مجدولة</b>${isPrem?`<span style="font-size:10.5px;font-weight:800;color:var(--neon);border:1px solid rgba(0,255,94,.45);border-radius:20px;padding:2px 9px">بلا حدود</span>`:`<span style="font-size:10.5px;font-weight:800;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:20px;padding:2px 9px">مجاني: ١ رسالة</span>`}</div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:6px">${esc(sLim)}</div>
    <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px">${sItems}</div>
    ${sAtLimit?`<div style="font-size:11.5px;color:#ffd35c;margin-top:8px">احذف رسالة قديمة أول عشان تضيف رسالة جديدة. البريميوم يضيف بلا حدود.</div>`:""}
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end;${sAtLimit?"opacity:.55":""}">
      <div><div class="lbl">القناة</div><select class="inp" id="schedCh" ${sAtLimit?"disabled":""}><option value="">-</option>${featChs("")}</select></div>
      <div style="flex:2;min-width:180px"><div class="lbl">النص</div><input class="inp" id="schedText" maxlength="1500" placeholder="الرسالة اللي ترسل كل يوم" ${sAtLimit?"disabled":""}></div>
      <div><div class="lbl">الساعة</div><input class="inp" id="schedHour" type="number" min="0" max="23" value="12" style="max-width:80px" ${sAtLimit?"disabled":""}></div>
      <div><div class="lbl">الدقيقة</div><input class="inp" id="schedMin" type="number" min="0" max="59" value="0" style="max-width:80px" ${sAtLimit?"disabled":""}></div>
      <div><div class="lbl">التكرار</div><select class="inp" id="schedDay" ${sAtLimit?"disabled":""}><option value="">كل يوم</option><option value="0">الأحد</option><option value="1">الاثنين</option><option value="2">الثلاثاء</option><option value="3">الأربعاء</option><option value="4">الخميس</option><option value="5">الجمعة</option><option value="6">السبت</option></select></div>
      <button class="btn btn-primary sm" id="schedAddBtn" ${sAtLimit?"disabled":""}>إضافة</button>
      ${isPrem?"":`<a class="btn btn-ghost sm" href="#/premium" style="width:auto">بلا حدود مع البريميوم</a>`}
    </div>
  </section>
  <section class="card pad" id="secAr" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">ردود وأوامر مخصصة</b>${isPrem?`<span style="font-size:10.5px;font-weight:800;color:var(--neon);border:1px solid rgba(0,255,94,.45);border-radius:20px;padding:2px 9px">بلا حدود</span>`:`<span style="font-size:10.5px;font-weight:800;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:20px;padding:2px 9px">مجاني: ١ رد</span>`}</div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:6px">${esc(aLim)}</div>
    <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px">${aItems}</div>
    ${arAtLimit?`<div style="font-size:11.5px;color:#ffd35c;margin-top:8px">احذف رد قديم أول عشان تضيف رد جديد. البريميوم يضيف بلا حدود.</div>`:""}
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end;${arAtLimit?"opacity:.55":""}">
      <div style="flex:1;min-width:150px"><div class="lbl">لو أحد كتب</div><input class="inp" id="arTrigger" maxlength="200" placeholder="مثال: السلام عليكم" ${arAtLimit?"disabled":""}></div>
      <div style="flex:2;min-width:180px"><div class="lbl">البوت يرد</div><input class="inp" id="arReply" maxlength="1500" placeholder="وعليكم السلام" ${arAtLimit?"disabled":""}></div>
      <div><div class="lbl">طريقة المطابقة</div><select class="inp" id="arMode" ${arAtLimit?"disabled":""}><option value="exact">مطابقة تامة</option><option value="contains">رد إذا احتوت الرسالة على النص</option></select></div>
      <button class="btn btn-primary sm" id="arAddBtn" ${arAtLimit?"disabled":""}>إضافة</button>
      ${isPrem?"":`<a class="btn btn-ghost sm" href="#/premium" style="width:auto">بلا حدود مع البريميوم</a>`}
    </div>
  </section>`;
  }catch(e){ return ""; }
}
function embedCardHTML(){
  try{
    return `
  <section class="card pad" id="secEmbed" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">إرسال إيمبد</b><span style="font-size:10.5px;font-weight:800;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:20px;padding:2px 9px">متاح للكل</span></div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div><div class="lbl">القناة</div><select class="inp" id="emCh"><option value="">-</option>${featChs("")}</select></div>
      <div style="flex:2;min-width:170px"><div class="lbl">العنوان</div><input class="inp" id="emTitle" maxlength="256" placeholder="عنوان الإيمبد"></div>
      <div style="width:110px"><div class="lbl">اللون</div><input class="inp" id="emColor" value="#00ff5e" placeholder="#00ff5e"></div>
    </div>
    <div style="margin-top:8px"><div class="lbl">الوصف</div><textarea class="inp" id="emDesc" rows="3" maxlength="4000" placeholder="نص الإيمبد"></textarea></div>
    <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:2;min-width:170px"><div class="lbl">صورة (رابط)</div><input class="inp" id="emImg" placeholder="https://..."></div>
      <div style="flex:2;min-width:170px"><div class="lbl">تذييل</div><input class="inp" id="emFoot" maxlength="200" placeholder="اختياري"></div>
      <button class="btn btn-primary sm" id="emSendBtn">إرسال</button>
    </div>
  </section>`;
  }catch(e){ return ""; }
}
function bindJobs(){
  const sb=$("schedAddBtn");
  if(sb) sb.addEventListener("click", async ()=>{
    const ch=($("schedCh")||{}).value||"";
    const content=(($("schedText")||{}).value||"").trim();
    if(!ch||!content){ toast("اختر القناة واكتب النص",true); return; }
    const isP=!!(S.me&&S.me.premium&&S.me.premium.active);
    if(!isP && ((S.sched&&S.sched.items)||[]).length>=1){ toast("احذف رسالة قديمة أول عشان تضيف رسالة جديدة",true); return; }
    const hour=Math.min(23,Math.max(0,Math.trunc(Number(($("schedHour")||{}).value)||0)));
    const minute=Math.min(59,Math.max(0,Math.trunc(Number(($("schedMin")||{}).value)||0)));
    const wdv=($("schedDay")||{}).value;
    sb.disabled=true;
    const r=await featJob("sched_add",{channelId:ch,content,hour,minute,weekday:wdv===""?null:Number(wdv)});
    sb.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    if(r.result) S.sched=r.result;
    const rl2=await featJob("sched_list"); if(rl2.ok&&rl2.result) S.sched=rl2.result;
    toast(t("saved")); $("view").innerHTML=viewFeat(); bindFeat();
  });
  const ab=$("arAddBtn");
  if(ab) ab.addEventListener("click", async ()=>{
    const trigger=(($("arTrigger")||{}).value||"").trim();
    const reply=(($("arReply")||{}).value||"").trim();
    const mode=(($("arMode")||{}).value||"exact");
    if(!trigger||!reply){ toast("اكتب الكلمة والرد",true); return; }
    const isP=!!(S.me&&S.me.premium&&S.me.premium.active);
    if(!isP && ((S.ar&&S.ar.items)||[]).length>=1){ toast("احذف رد قديم أول عشان تضيف رد جديد",true); return; }
    if(ab.dataset.busy==="1") return;
    ab.dataset.busy="1";
    ab.disabled=true;
    const r=await featJob("ar_add",{trigger,reply,exact:mode==="exact",mode});
    ab.disabled=false; ab.dataset.busy="";
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    if(r.result&&Array.isArray(r.result.items)) S.ar=r.result;
    else { const rl=await featJob("ar_list"); if(rl.ok&&rl.result) S.ar=rl.result; }
    toast(t("saved")); $("view").innerHTML=viewFeat(); bindFeat();
  });
  document.querySelectorAll("[data-sched-del]").forEach(b=>b.addEventListener("click", async ()=>{
    const id=b.getAttribute("data-sched-del"); if(!id) return;
    b.disabled=true; const r=await featJob("sched_remove",{id}); b.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    const rl=await featJob("sched_list"); if(rl.ok&&rl.result) S.sched=rl.result;
    $("view").innerHTML=viewFeat(); bindFeat();
  }));
  document.querySelectorAll("[data-ar-del]").forEach(b=>b.addEventListener("click", async ()=>{
    const id=b.getAttribute("data-ar-del"); if(!id) return;
    b.disabled=true; const r=await featJob("ar_remove",{id}); b.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    const rl=await featJob("ar_list"); if(rl.ok&&rl.result) S.ar=rl.result;
    $("view").innerHTML=viewFeat(); bindFeat();
  }));
  const eb=$("emSendBtn");
  if(eb) eb.addEventListener("click", async ()=>{
    const ch=($("emCh")||{}).value||"";
    const title=(($("emTitle")||{}).value||"").trim();
    const desc=(($("emDesc")||{}).value||"").trim();
    if(!ch||(!title&&!desc)){ toast("اختر القناة واكتب عنوان أو وصف",true); return; }
    const embed={title,description:desc,color:(($("emColor")||{}).value||"").trim(),image:(($("emImg")||{}).value||"").trim(),footer:(($("emFoot")||{}).value||"").trim()};
    eb.disabled=true;
    const r=await featJob("embed_send",{channelId:ch,embed});
    eb.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    toast("انرسل الإيمبد");
  });
  const tx=$("tkExportBtn");
  if(tx) tx.addEventListener("click", async ()=>{
    tx.disabled=true;
    const r=await featJob("ticket_export",{});
    tx.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    const csv=(r.result&&r.result.csv)||"";
    if(!csv){ toast("ما فيه تذاكر للتصدير",true); return; }
    try{
      const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob);
      a.download="tickets-"+new Date().toISOString().slice(0,10)+".csv";
      document.body.appendChild(a); a.click(); a.remove();
      toast("نزل الملف · "+((r.result&&r.result.count)||0)+" تذكرة");
    }catch(e){ toast(t("err_generic"),true); }
  });
  const tr=$("tkRetBtn");
  if(tr) tr.addEventListener("click", async ()=>{
    const days=Math.min(90,Math.max(0,Math.trunc(Number(($("tkRetDays")||{}).value)||0)));
    tr.disabled=true; const r=await featJob("ticket_retention",{days}); tr.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    toast("انحفظت المدة: "+((r.result&&r.result.retentionDays)||days)+" يوم");
  });
  const pb=$("tkPrioBtn");
  if(pb) pb.addEventListener("click", async ()=>{
    const ch=($("tkPrioCh")||{}).value||"";
    pb.disabled=true;
    let cfg=S.tkCfg;
    if(!cfg) cfg=await loadTkCfg();
    if(!cfg) cfg={};
    if(!Array.isArray(cfg.types)) cfg.types=[];
    if(!cfg.guildId) cfg.guildId=S.protGuild;
    const next=Object.assign({},cfg,{priorityChannelId:ch||null,guildId:cfg.guildId||S.protGuild});
    const r=await featJob("ticket_config",{config:next});
    pb.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    S.tkCfg=(r.result&&r.result.config)||next;
    toast(ch?"انحفظت قناة الدعم المخصصة":"انشالت قناة الدعم المخصصة");
    $("view").innerHTML=viewFeat(); bindFeat();
  });
  const tp=$("tkPruneBtn");
  if(tp) tp.addEventListener("click", async ()=>{
    const days=Math.min(90,Math.max(1,Math.trunc(Number(($("tkPruneDays")||{}).value)||90)));
    if(!confirm("حذف التذاكر المغلقة الأقدم من "+days+" يوم؟ ما يمكن الرجوع.")) return;
    tp.disabled=true; const r=await featJob("ticket_prune",{days}); tp.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    toast("انحذفت "+((r.result&&r.result.pruned)||0)+" تذكرة");
  });
}
function remindersCardHTML(){
  const list=(S.reminders||[]);
  const now=Date.now();
  function left(at){ var m=Math.max(0,Math.round((at-now)/60000)); if(m<60) return m+" دقيقة"; var h=Math.floor(m/60); if(h<24) return h+" ساعة"; return Math.floor(h/24)+" يوم"; }
  const rows=list.length? list.map(x=>`<div style="display:flex;gap:8px;align-items:flex-start;justify-content:space-between;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;margin-top:8px">
    <div style="min-width:0;flex:1">
      <b style="font-size:13px">${esc(x.text||"")}</b>
      <div style="font-size:11px;color:var(--muted);margin-top:4px">بعد ${left(Number(x.at)||0)} · القناة: ${esc(((S.prot&&S.prot.channels)||[]).filter(c=>String(c.id)===String(x.channelId)).map(c=>"# "+(c.name||""))[0]||x.channelId||"—")} · <@${esc(x.userId||"")}></div>
    </div>
    <button class="btn btn-ghost sm" type="button" data-rem-del="${Number(x.id)||0}" style="width:auto">حذف</button>
  </div>`).join("") : `<div style="font-size:12px;color:var(--muted);margin-top:10px">ما فيه تذكيرات قادمة.</div>`;
  return `<section class="card pad" id="secRem" style="margin-bottom:12px">
    <b style="font-size:14px">التذكيرات</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">البوت يرسل التذكير في القناة اللي تختارها بعد المدة المحددة.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:2;min-width:160px"><div class="lbl">نص التذكير</div><input class="inp" id="rmText" maxlength="400" placeholder="مثال: مراجعة الطلبات"></div>
      <div style="flex:1;min-width:100px"><div class="lbl">بعد كم دقيقة</div><input class="inp" id="rmMin" type="number" min="1" max="43200" value="60"></div>
      <div style="flex:2;min-width:150px"><div class="lbl">القناة</div><select class="inp" id="rmCh"><option value="">-</option>${featChs("")}</select></div>
      <button class="btn btn-primary sm" type="button" id="rmAdd" style="width:auto">إضافة التذكير</button>
    </div>
    <div id="rmMsg" style="font-size:11.5px;color:var(--muted);margin-top:8px"></div>
    ${rows}
  </section>`;
}
async function loadReminders(){
  if(!S.protGuild) return;
  try{
    const r=await api("/api/reminders?guild="+encodeURIComponent(S.protGuild));
    if(r.ok && r.data && Array.isArray(r.data.reminders)) S.reminders=r.data.reminders;
  }catch(_){}
}
function bindReminders(){
  const add=$("rmAdd"); if(!add) return;
  add.onclick=async()=>{
    const text=($("rmText")||{}).value||"";
    const minutes=Number(($("rmMin")||{}).value||0);
    const channelId=($("rmCh")||{}).value||"";
    const msg=$("rmMsg");
    if(!text.trim()){ if(msg) msg.textContent="اكتب نص التذكير."; return; }
    if(!channelId){ if(msg) msg.textContent="اختر القناة."; return; }
    if(!minutes||minutes<1){ if(msg) msg.textContent="حدد المدة بالدقائق."; return; }
    add.disabled=true; if(msg) msg.textContent="جارٍ الحفظ…";
    const r=await api("/api/reminders",{method:"POST",body:JSON.stringify({guild:S.protGuild,action:"add",text:text.trim(),minutes,channelId})});
    if(!r.ok){ add.disabled=false; if(msg) msg.textContent=(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":"فشل الحفظ ("+r.status+")"); return; }
    if(msg) msg.textContent="تم الحفظ — التذكير بيوصل بعد "+minutes+" دقيقة.";
    setTimeout(async()=>{ await loadReminders(); if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } else { add.disabled=false; } },5000);
  };
  document.querySelectorAll("[data-rem-del]").forEach(b=>{
    b.onclick=async()=>{
      const id=Number(b.getAttribute("data-rem-del")); const msg=$("rmMsg");
      b.disabled=true; if(msg) msg.textContent="جارٍ الحذف…";
      const r=await api("/api/reminders",{method:"POST",body:JSON.stringify({guild:S.protGuild,action:"del",id})});
      if(!r.ok){ b.disabled=false; if(msg) msg.textContent=(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":"فشل الحذف ("+r.status+")"); return; }
      if(msg) msg.textContent="تم الحذف";
      setTimeout(async()=>{ await loadReminders(); if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } },5000);
    };
  });
}

function tagsCardHTML(){
  const list=(S.tags||[]);
  const rows=list.length? list.map(x=>`<div style="display:flex;gap:8px;align-items:flex-start;justify-content:space-between;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;margin-top:8px">
    <div style="min-width:0;flex:1">
      <b style="font-size:13px">?${esc(x.name)}</b>
      <div style="font-size:11.5px;color:var(--muted);white-space:pre-wrap;word-break:break-word;max-height:64px;overflow:hidden">${esc((x.content||"").slice(0,200))}</div>
      <div style="font-size:10.5px;color:var(--muted);margin-top:4px">استُخدم ${Number(x.uses)||0} مرة</div>
    </div>
    <button class="btn btn-ghost sm" type="button" data-tag-del="${esc(x.name)}" style="width:auto">حذف</button>
  </div>`).join("") : `<div style="font-size:12px;color:var(--muted);margin-top:10px">ما فيه وسوم بعد — أضف أول وسم من فوق.</div>`;
  return `<section class="card pad" id="secTags" style="margin-bottom:12px">
    <b style="font-size:14px">الوسوم</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">اكتب ?اسم الوسم في ديسكورد ويطلع المحتوى. الحد ٢٥ وسم للمجاني و٥٠٠ للبريميوم.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:1;min-width:120px"><div class="lbl">اسم الوسم</div><input class="inp" id="tgName" placeholder="rules" maxlength="32"></div>
      <div style="flex:2;min-width:180px"><div class="lbl">المحتوى</div><textarea class="inp" id="tgBody" rows="2" maxlength="1800" placeholder="النص اللي يطلع عند ?rules"></textarea></div>
      <button class="btn btn-primary sm" type="button" id="tgAdd" style="width:auto">إضافة الوسم</button>
    </div>
    <div id="tgMsg" style="font-size:11.5px;color:var(--muted);margin-top:8px"></div>
    ${rows}
  </section>`;
}
async function loadTags(){
  if(!S.protGuild) return;
  try{
    const r=await api("/api/tags?guild="+encodeURIComponent(S.protGuild));
    if(r.ok && r.data && Array.isArray(r.data.tags)) S.tags=r.data.tags;
  }catch(_){}
}
function bindTags(){
  const add=$("tgAdd"); if(!add) return;
  add.onclick=async()=>{
    const name=($("tgName")||{}).value||"";
    const content=($("tgBody")||{}).value||"";
    const msg=$("tgMsg");
    if(!name.trim()||!content.trim()){ if(msg) msg.textContent="اكتب اسم الوسم والمحتوى."; return; }
    add.disabled=true; if(msg) msg.textContent="جارٍ الحفظ…";
    const r=await api("/api/tags",{method:"POST",body:JSON.stringify({guild:S.protGuild,action:"add",name:name.trim(),content:content.trim()})});
    if(!r.ok){ add.disabled=false; if(msg) msg.textContent=(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":"فشل الحفظ ("+r.status+")"); return; }
    if(msg) msg.textContent="تم الحفظ — يظهر في ديسكورد خلال ثوانٍ.";
    if($("tgName")) $("tgName").value="";
    if($("tgBody")) $("tgBody").value="";
    setTimeout(async()=>{ await loadTags(); if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } else { add.disabled=false; } },5000);
  };
  document.querySelectorAll("[data-tag-del]").forEach(b=>{
    b.onclick=async()=>{
      const name=b.getAttribute("data-tag-del"); const msg=$("tgMsg");
      b.disabled=true; if(msg) msg.textContent="جارٍ الحذف…";
      const r=await api("/api/tags",{method:"POST",body:JSON.stringify({guild:S.protGuild,action:"del",name})});
      if(!r.ok){ b.disabled=false; if(msg) msg.textContent=(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":"فشل الحذف ("+r.status+")"); return; }
      if(msg) msg.textContent="تم الحذف";
      setTimeout(async()=>{ await loadTags(); if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } },5000);
    };
  });
}

function viewFeat(){
  const fmAll=((S.feat&&S.feat.settings)||{}).forms||{};
  const fmType=S.fmType||"application";
  const fm=fmAll[fmType]||{on:false,title:"",questions:[],channel:"",review:"",role:"",acceptMsg:"",rejectMsg:""};
  const gid=S.protGuild||"";
  const head=`<div class="head"><div><h2>${t("nav_feat")}</h2><p>${t("feat_sub")}</p></div>${guildTargetChip()}</div>`;
  if(!token()) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  if(!gid) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("pick_from_servers")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  const picker="";
  if(S.featErr) return head+picker+`<div class="card empty" style="text-align:center;padding:22px">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية إدارة في هذا السيرفر (تحتاج Administrator أو Manage Server).</p>
    <p style="color:var(--muted);font-size:12px;margin:0 0 14px">تقدر تستخدم «تذاكري» وتفتح تذاكرك، وتعبّي الاستمارات من روابطها أو من ديسكورد.</p>
    <a class="btn btn-primary" href="#/tickets">تذاكري</a>
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a>
  </div>`;
  const F=S.feat;
  if(!F||!F.settings) return head+picker+'<div class="list">'+'<div class="skel" style="height:200px"></div>'+'</div>';
  const isPrem=!!(S.me&&S.me.premium&&S.me.premium.active);
  const sbCh0=String(((F.settings.starboard||{}).channel)||"");
  const sbChName=(((S.prot&&S.prot.channels)||[]).find(c=>String(c.id)===sbCh0)||{}).name||"";
  const st=F.settings, sb=st.starboard||{}, sg=st.suggestions||{}, iv=st.invites||{}, ct=st.counter||{}, ap=st.applications||{}, so=st.social||{};
  return head+picker+`
  <section class="card pad" id="secSb" style="margin-bottom:12px">
    <b style="font-size:14px">الستار بورد</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="sbOn" ${sb.on?"checked":""}> تشغيل</label>
      <div style="flex:2;min-width:160px"><label class="lbl">القناة</label><select class="inp" id="sbCh"><option value="">-</option>${featChs(sb.channel)}</select></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقل تفاعلات</label><input class="inp" id="sbMin" type="number" min="1" value="${sb.min||3}"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">إيموجي التفاعل</label><input class="inp" id="sbEmoji" value="${esc(sb.emoji||"⭐")}" placeholder="نجمة أو promobot_star"></div>
    </div>
    <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
      <button class="btn btn-ghost sm" type="button" data-sb-emoji="⭐">نجمة</button>
      <button class="btn btn-ghost sm" type="button" data-sb-emoji="promobot_star">نجمة التطبيق</button>
      <button class="btn btn-ghost sm" type="button" data-sb-emoji="🔥">نار</button>
    </div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:10px;line-height:1.9">
      الحالة الحالية: ${sb.on?"مفعّل":"متوقف"} · القناة: ${sbChName?("# "+esc(sbChName)):"غير محددة"} · أقل تفاعلات: ${Number(sb.min)||3} · الإيموجي: ${esc(sb.emoji||"⭐")}<br>
      البوت يحذف رسالة الستار بورد تلقائياً إذا نزل عدد التفاعلات تحت الحد — هذا السلوك ثابت في البوت وما له مفتاح تشغيل/إيقاف.
    </div>
  </section>
  <section class="card pad" id="secSg" style="margin-bottom:12px">
    <b style="font-size:14px">الاقتراحات</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="sgOn" ${sg.on?"checked":""}> تشغيل</label>
      <div style="flex:2;min-width:160px"><label class="lbl">قناة الاقتراحات</label><select class="inp" id="sgCh"><option value="">-</option>${featChs(sg.channel)}</select></div>
    </div>
  </section>
  <section class="card pad" id="secIv" style="margin-bottom:12px">
    <b style="font-size:14px">متتبع الدعوات</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="ivOn" ${iv.on?"checked":""}> تشغيل</label>
      <div style="flex:2;min-width:160px"><label class="lbl">قناة إعلان الدخول</label><select class="inp" id="ivCh"><option value="">-</option>${featChs(iv.channel)}</select></div>
    </div>
  </section>
  <section class="card pad" id="secCt" style="margin-bottom:12px">
    <b style="font-size:14px">عدّاد الأعضاء</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="ctOn" ${ct.on?"checked":""}> تشغيل</label>
      <div style="flex:2;min-width:160px"><label class="lbl">قناة صوتية</label><select class="inp" id="ctCh"><option value="">-</option>${featVc(ct.channel)}</select></div>
      <div style="flex:2;min-width:160px"><label class="lbl">الصيغة (n = الرقم)</label><input class="inp" id="ctFmt" value="${esc(ct.format||"الأعضاء: {n}")}"></div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
  <section class="card pad" id="secTv" style="margin-bottom:12px${isPrem?"":";border-color:rgba(255,211,92,.35)"}">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <b style="font-size:14px">قنوات صوت مؤقتة</b>
      ${isPrem?"":`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`}
    </div>
    ${isPrem?"":`<div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">هذي الميزة لأصحاب البريميوم فقط. إعداداتك الحالية محفوظة كما هي وما تنمسح، وتقدر تشوفها — بس التعديل يتوقف لين تشترك.</div>`}
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end;${isPrem?"":"opacity:.55"}">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="tvOn" ${(st.tempVoice&&st.tempVoice.on)?"checked":""} ${isPrem?"":"disabled"}> تشغيل</label>
      <div><div class="lbl">قناة اللوبي الصوتية</div><select class="inp" id="tvLobby" ${isPrem?"":"disabled"}><option value="">-</option>${featVc(st.tempVoice&&st.tempVoice.lobby)}</select></div>
      <div><div class="lbl">حد الأعضاء (0 = بلا حد)</div><input class="inp" id="tvLimit" type="number" min="0" max="99" value="${Number((st.tempVoice&&st.tempVoice.limit)||0)}" style="max-width:120px" ${isPrem?"":"disabled"} /></div>
      ${isPrem?"":`<a class="btn btn-ghost sm" href="#/premium" style="width:auto">${t("prot_locked_cta")}</a>`}
    </div>
  </section>
  ${tagsCardHTML()}
  ${remindersCardHTML()}
  ${featJobsHTML(isPrem)}
  ${embedCardHTML()}
  ${ticketsToolsHTML(isPrem)}
  <section class="card pad" id="secSo" style="margin-bottom:12px">
    <b style="font-size:14px">تنبيهات يوتيوب</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="soOn" ${so.on?"checked":""}> تشغيل</label>
      <div><div class="lbl">قناة الإعلان</div><select class="inp" id="soCh"><option value="">-</option>${featChs(so.channel)}</select></div>
    </div>
    <div style="margin-top:10px"><div class="lbl">رابط قناة يوتيوب (سطر لكل قناة)</div>
      <textarea class="inp" id="soSrc" rows="3" placeholder="https://www.youtube.com/@handle">${(so.sources||[]).map(x=>esc(x.url||x.id)).join("\n")}</textarea>
      <div style="font-size:11px;color:var(--muted);margin-top:6px">يقبل youtube.com/@handle أو youtube.com/channel/UC... أو /c/ أو /user/</div></div>
  </section>
  ${fmEditorHTML(fm, fmType)}
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">تصدير البيانات (CSV)</b>
    <div class="tk-actions" style="margin-top:10px">
      <button class="btn btn-ghost" id="exEco">الاقتصاد</button>
      <button class="btn btn-ghost" id="exTk">التذاكر</button>
      <button class="btn btn-ghost" id="exCs">سجل الحالات</button>
    </div>
  </section>
  <div class="tk-actions"><button class="btn btn-primary" id="featSave">${t("save_btn")}</button></div>`;
}
async function loadFeat(){
  await ensureGuilds();
  const gid=S.protGuild||"";
  if(!gid) return;
  try{ const r=await api("/api/feat/settings?guild="+encodeURIComponent(gid)); S.feat={settings:(r.data&&r.data.settings)||{}}; S.featErr=r.ok?null:((r.data&&r.data.error)||"forbidden"); }
  catch(e){ S.feat={settings:{}}; S.featErr="network"; }
  try{ const {data:p}=await api("/api/protect/"+gid); if(p) S.prot=p; }catch(_){}
  try{
    const {data:a}=await api("/api/perm/audit?guild="+encodeURIComponent(gid));
    let audit=(a&&a.audit)||null;
    if(!audit || !Array.isArray(audit.roles) || !audit.roles.length){
      const {data:r}=await api("/api/perm/run",{method:"POST",body:JSON.stringify({guild:gid})});
      if(r&&r.id){
        for(let i=0;i<12;i++){ await new Promise(z=>setTimeout(z,1500)); const st=await api("/api/job/"+r.id); if(st.data&&st.data.status&&st.data.status!=="pending") break; }
        const {data:a2}=await api("/api/perm/audit?guild="+encodeURIComponent(gid));
        audit=(a2&&a2.audit)||audit;
      }
    }
    S.meta=audit||{};
    if(!S.prot||!((S.prot.channels||[]).length)) S.prot=Object.assign({},S.prot||{},{channels:(audit&&audit.textChannels)||[]});
  }catch(_){ S.meta=S.meta||{}; }
}
function bindFeat(){
  bindJobs();
  bindTags();
  bindReminders();
  const gs=$("featGuild");
  if(gs) gs.addEventListener("change", async ()=>{
    S.protGuild=gs.value||"";
    try{ if(S.protGuild) localStorage.setItem(GUILD_KEY,S.protGuild); else localStorage.removeItem(GUILD_KEY); }catch(_){}
    S.feat=null; S.prot=null; S.tags=null; S.reminders=null;
    $("view").innerHTML=viewFeat();
    await loadFeat();
    if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); }
  });
  const dl=async(path,name)=>{
    try{
      const tk=token();
      const r=await fetch(API+path,{headers:tk?{Authorization:"Bearer "+tk}:{}});
      if(!r.ok){ toast(t("err_generic"),true); return; }
      const blob=await r.blob();
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob); a.download=name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      toast(t("saved"));
    }catch(e){ toast(t("err_generic"),true); }
  };
  const gidNow=S.protGuild||"";
  const e1=$("exEco"), e2=$("exTk"), e3=$("exCs");
  if(e1) e1.addEventListener("click",()=>dl("/api/export/economy","economy.csv"));
  if(e2) e2.addEventListener("click",()=>dl("/api/export/tickets?guild="+encodeURIComponent(gidNow),"tickets.csv"));
  if(e3) e3.addEventListener("click",()=>dl("/api/export/cases?guild="+encodeURIComponent(gidNow),"cases.csv"));
  const fts=$("fmType");
  if(fts) fts.addEventListener("change", ()=>{
    // نحفظ القيم الحالية للنوع الظاهر قبل التبديل
    S.fmType=fts.value||"application";
    const all=((S.feat&&S.feat.settings)||{}).forms||{};
    $("view").innerHTML=viewFeat(); bindFeat();
  });
  const tplSel=$("fmTpl");
  if(tplSel) tplSel.addEventListener("change", ()=>{
    const t=FORM_TPLS[tplSel.value]; if(!t) return;
    const qs=$("fmQs"); if(qs) qs.value=t.q.join("\n");
    toast("تم تعبئة أسئلة القالب — احفظ لتطبيقه");
  });
  document.querySelectorAll("[data-sb-emoji]").forEach(b=>b.addEventListener("click", ()=>{
    const inp=$("sbEmoji"); if(inp){ inp.value=b.dataset.sbEmoji; toast("تم اختيار الإيموجي — احفظ لتطبيقه"); }
  }));
  const btn=$("featSave");
  if(btn) btn.addEventListener("click", async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const patch={
      starboard:{on:$("sbOn").checked,channel:$("sbCh").value||"",min:Number($("sbMin").value||3),emoji:(($("sbEmoji")||{}).value||"").trim()||"⭐"},
      suggestions:{on:$("sgOn").checked,channel:$("sgCh").value||""},
      invites:{on:$("ivOn").checked,channel:$("ivCh").value||""},
      counter:{on:$("ctOn").checked,channel:$("ctCh").value||"",format:$("ctFmt").value||"الأعضاء: {n}"},
      forms:{[S.fmType||"application"]:fmPatchFromDOM()},
      tempVoice:{on:!!($("tvOn")||{}).checked,lobby:($("tvLobby")||{}).value||"",limit:Number(($("tvLimit")||{}).value||0)},
      social:{on:!!($("soOn")||{}).checked,channel:($("soCh")||{}).value||"",sources:(($("soSrc")||{}).value||"").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,5).map(u=>({type:"yt",url:u,channel:($("soCh")||{}).value||""}))}
    };
    btn.disabled=true; const old=btn.textContent; btn.textContent=t("saving");
    try{
      const {data}=await api("/api/feat/save",{method:"POST",body:JSON.stringify({guild:gid,patch})});
      if(data&&data.error==="bad_yt_url"){
        toast("رابط قناة يوتيوب غير صالح: "+(data.url||"")+" — تأكد إنه رابط قناة صحيح",true);
        btn.disabled=false; btn.textContent=old; return;
      }
      if(data&&data.error){ toast(t("err_generic"),true); btn.disabled=false; btn.textContent=old; return; }
      let featConfirmed=false;
      if(data&&data.id){ for(let i=0;i<20;i++){ await new Promise(r=>setTimeout(r,1500)); const st=await api("/api/admin/jobs"); const row=((st.data&&st.data.jobs)||[]).find(x=>x.id===data.id); if(row&&row.status!=="pending"){ featConfirmed=true; break; } } }
      applyFeatPatchLocal(patch);
      toast(t("saved"));
      if(featConfirmed){ await loadFeat(); }
    }catch(e){ toast(t("err_generic"),true); }
    btn.disabled=false; btn.textContent=old;
  });
}

function viewProtection(){
  const me=S.me||{}; const active=!!(me.premium&&me.premium.active);
  const gid=S.protGuild||"";
  const head=`<div class="head"><div><h2>${t("prot_title")}</h2><p>${t("prot_how")}</p></div>${guildTargetChip()}</div>`;
  if(!active){
    return head+`
    <section class="card pad gold-card fade" style="text-align:center">
      <div style="margin-bottom:10px;color:#ffd35c">${SVG.shield}</div>
      <h3 style="margin:0 0 8px;color:#ffd35c">${t("prot_locked")}</h3>
      <p style="color:var(--muted);font-size:13px;line-height:1.9;margin:0 0 18px">${t("prot_locked_sub")}</p>
      <a class="btn gold-btn" href="#/premium">${t("prot_locked_cta")}</a>
    </section>`;
  }
  if(!gid){
    if(S.needsLogin) return head+`<div class="card empty" style="text-align:center">
      <p style="margin:0 0 14px;color:var(--muted);font-size:13px;line-height:1.9">${t("needs_login")}</p>
      <a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a>
    </div>`;
    return head+`<div class="card empty">${t("pick_server")}</div>`;
  }
  const P=S.prot;
  if(!P) return '<div class="list">'+'<div class="skel" style="height:260px"></div>'+'</div>';
  if(!P.has_bot) return head+`<div class="card empty">${t("no_bot_guild")}</div>`;

  const st=P.state||{};
  const ch=(P.channels||[]).map(c=>`<option value="${c.id}"># ${c.name}</option>`).join("");
  const rl=(P.roles||[]).map(r=>`<option value="${r.id}">@ ${r.name}</option>`).join("");
  const ah=st.antihacks||null;
  const ab=st.antiban||null;
  const bots=st.antibots==="on";
  const rOn=st.roles_status==="on", rLimit=st.roles_limit||3;
  const mOn=st.rooms_status==="on", mLimit=st.rooms_limit||3;

  const sel=(id, opts, cur, emptyLabel)=>`<select class="inp" id="${id}"><option value="">${emptyLabel||t("choose")}</option>${opts.replace('value="'+cur+'"','value="'+cur+'" selected')}</select>`;
  const selFixed=(id,opts,cur,emptyLabel)=>{
    const body=(opts||"").split("</option>").filter(Boolean).map(o=>{
      if(cur && o.includes('value="'+cur+'"')) return o+" selected</option>";
      return o+"</option>";
    }).join("");
    return `<select class="inp" id="${id}"><option value="">${emptyLabel||t("choose")}</option>${body}</select>`;
  };

  return head+`
  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <b style="font-size:15px">${t("ah_title")}</b>
      <span class="tag ${ah?"bot":"muted"}" style="margin-inline-start:auto">${ah?t("ah_on"):t("ah_off")}</span>
    </div>
    <label class="lbl">${t("ah_channel")}</label>
    ${selFixed("ah_channel",ch,ah?ah.channelId:"")}
    <label class="lbl">${t("ah_action")}</label>
    <div class="chips" id="ah_action">
      ${["ban","kick","timeout"].map(a=>`<button class="chip ${ah&&ah.action===a?"on":""}" data-val="${a}">${a}</button>`).join("")}
    </div>
    <label class="lbl">${t("ah_role")} <span style="opacity:.6">(${t("optional")})</span></label>
    ${selFixed("ah_role",rl,ah&&ah.roleId?ah.roleId:"")}
    <label class="lbl">${t("ah_timeout")}</label>
    <input class="inp" id="ah_timeout" type="number" min="1" max="40320" value="${ah&&ah.timeoutMinutes?ah.timeoutMinutes:1440}" />
    <div style="display:flex;gap:8px;margin-top:14px">
      <button class="btn btn-primary sm" data-save="antihacks" style="flex:1">${t("ah_enable")}</button>
      <button class="btn btn-ghost sm" data-save="antihacks_off" style="flex:1">${t("ah_disable")}</button>
    </div>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px">
      <b style="font-size:15px">${t("ab_title")}</b>
      <span style="margin-inline-start:auto">${toggleHtml("ab_sw", ab && ab.status==="on")}</span>
    </div>
    <label class="lbl">${t("ab_limit")}</label>
    <input class="inp" id="ab_limit" type="number" min="1" max="1000" value="${ab&&ab.limit?ab.limit:3}" />
    <button class="btn btn-ghost sm" data-save="antiban" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px">
      <b style="font-size:15px">${t("bots_title")}</b>
      <span style="margin-inline-start:auto">${toggleHtml("bots_sw", bots)}</span>
    </div>
    <button class="btn btn-ghost sm" data-save="antibots" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px">
      <b style="font-size:15px">${t("roles_title")}</b>
      <span style="margin-inline-start:auto">${toggleHtml("roles_sw", rOn)}</span>
    </div>
    <label class="lbl">${t("ab_limit")}</label>
    <input class="inp" id="roles_limit" type="number" min="1" max="1000" value="${rLimit}" />
    <button class="btn btn-ghost sm" data-save="roles" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px">
      <b style="font-size:15px">${t("rooms_title")}</b>
      <span style="margin-inline-start:auto">${toggleHtml("rooms_sw", mOn)}</span>
    </div>
    <label class="lbl">${t("ab_limit")}</label>
    <input class="inp" id="rooms_limit" type="number" min="1" max="1000" value="${mLimit}" />
    <button class="btn btn-ghost sm" data-save="rooms" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <b style="font-size:15px">${t("log_title")}</b>
      <span class="tag ${st.log_channel?"bot":"muted"}" style="margin-inline-start:auto">${st.log_channel?("Log "+t("ah_on")):t("log_none")}</span>
    </div>
    <label class="lbl">${t("log_channel")}</label>
    ${selFixed("log_channel",ch,st.log_channel||"")}
    <button class="btn btn-ghost sm" data-save="log" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>`;
}

function viewManage(){
  const isP=!!(S.me&&S.me.premium&&S.me.premium.active);
  const head=`<div class="head"><div><h2>${t("manage_title")}</h2><p>${t("manage_sub")}</p></div></div>`;
  if(!isP) return head+`<section class="card pad" style="border-color:rgba(255,211,92,.35)">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">${t("manage_title")}</b><span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span></div>
    <div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">إدارة الاشتراك وإلغاء التجديد والاسترداد لأصحاب البريميوم فقط. تقدر تشوف الصفحة — بس الأزرار تتوقف لين تشترك.</div>
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <button class="btn btn-ghost sm" disabled style="opacity:.55;cursor:not-allowed">${t("cancel_sub")}</button>
      <a class="btn gold-btn sm" href="#/premium" style="width:auto">${t("prot_locked_cta")}</a>
    </div>
  </section>`;
  const q=S.quote;
  if(!q) return '<div class="list">'+'<div class="skel" style="height:200px"></div>'+'</div>';
  if(!q.eligible) return head+`<div class="card empty">${t("refund_none")}</div>`;
  return head+`
  <section class="card pad fade">
    <div class="kv"><span>${t("until")}</span><b>${dateStr(q.expires_at)}</b></div>
    <div class="kv"><span>${t("days_left")}</span><b>${fmt(q.days_left)}</b></div>
    <div class="kv"><span>${t("refund_amount")}</span><b class="ok">${fmt(q.amount)}<span class="diamond"></span></b></div>
    <div style="margin-top:16px">
      <button class="btn btn-ghost" id="cancelSubBtn" style="border-color:rgba(255,93,93,.4);color:#ff9b9b">${t("cancel_sub")}</button>
    </div>
  </section>`;
}

const TOP_TYPES=["diamonds","rep","premium","xp"];
function topUnit(type){ return type==="rep" ? "Rep" : type==="premium" ? t("top_days") : type==="xp" ? "XP" : ""; }

/* ---------------- legal pages ---------------- */
const LEGAL_TODO_AR=[
  "البريد الرسمي للتواصل والدعم والاسترجاع: promobotsupport@gmail.com",
  "المشغّل: PromoBot — مطوّر مستقل.",
  "الدفع والاسترجاع: التفاصيل الكاملة في بند «سياسة الدفع والاسترجاع»."
];
const LEGAL_TODO_EN=[
  "Official email for contact, support and refunds: promobotsupport@gmail.com",
  "Operator: PromoBot, operated by an independent developer.",
  "Payments and refunds: full details in the \"Payments and refunds\" section."
];
const LEGAL={
  privacy:{
    ar:{
      title:"سياسة الخصوصية",
      intro:"هذي الصفحة تشرح بالضبط أي بيانات يحفظها PromoBot (البوت والموقع)، ووين تنحفظ، وليش، وكم تبقى، وكيف تنحذف. كتبناها من الممارسة الفعلية للكود، مو من نموذج جاهز.",
      sections:[
        {h:"من نحن",p:"PromoBot بوت ديسكورد مع لوحة تحكم على الويب. الخدمة يشغّلها PromoBot — مطوّر مستقل، وتُستضاف على خدمات خارجية مذكورة تحت."},
        {h:"أي بيانات نحفظها",p:"• هوية ديسكورد: معرّف المستخدم، الاسم المعروض، رابط الصورة الرمزية، ومعرّف السيرفر.\n• بيانات الاقتصاد: رصيد الدايموند، وقت استلام المكافأة اليومية، التحويلات، المشتريات، الأكواد المستردة، نقاط الريب، وتاريخ انتهاء البريميوم.\n• التذاكر: نص الرسائل والمرفقات داخل التذكرة، الترانسكربت، التقييم، وقائمة الحظر (البلاك ليست).\n• إعدادات السيرفر: إمبدات الترحيب والمغادرة، الرتب التلقائية، إعدادات التذاكر واللوحة، المنتجات والبائعين، وتعديل الأوامر لكل سيرفر.\n• بيانات تقنية: جلسة الدخول (توكن OAuth)، وأوقات الإنشاء والتحديث، وسجل أحداث الحماية."},
        {h:"وين تنحفظ",p:"• قاعدة بيانات البوت على سيرفر الاستضافة (st.db) — المصدر الأساسي.\n• نسخة مرآة في Cloudflare D1 يشغّلها الوركر (promobot.mohammed3032011q.workers.dev) عشان تعمل اللوحة.\n• الموقع نفسه ملفات ثابتة على GitHub Pages — ما فيها بيانات مستخدمين.\n• خطوط الصفحات تُحمّل من Google Fonts، وهذا الطلب يوصل جوجل بدون أي بيانات حساب."},
        {h:"ليش نحفظها",p:"كل نوع بيانات مربوط بميزة: الرصيد للاقتصاد، الإعدادات لتشغيل السيرفر، التذاكر للسجل والدعم، والجلسة لتبقى مسجّل دخول في اللوحة. ما نستخدم البيانات لإعلانات ولا نبيعها."},
        {h:"كم تبقى",p:"ما فيه حذف تلقائي حالياً: البيانات تبقى لين تنحذف. لو طلبت حذف بياناتك، ننفذها بعد التأكد من ملكية الحساب. إزالة البوت من السيرفر توقف جمع بيانات جديدة، لكن ما تحذف الموجود تلقائياً."},
        {h:"مشاركة البيانات",p:"ما نبيع البيانات ولا نشاركها لأغراض تسويقية. تشارك فقط مع مزوّدي الخدمة الضروريين: ديسكورد (واجهة البوت وتسجيل الدخول)، Cloudflare (الاستضافة وقاعدة البيانات)، GitHub Pages (ملفات الموقع)، Google Fonts (ملفات الخطوط). وقد تُطلب بيانات من السلطات إذا طلبها القانون."},
        {h:"ملفات المتصفح (localStorage)",p:"الموقع يحفظ في متصفحك: توكن الجلسة (promobot_token)، السيرفر المختار (promobot_guild)، واللغة (promobot_lang). ما فيه كوكيز إعلانية ولا أدوات تتبع. تسجيل الخروج يمسح التوكن."},
        {h:"حقوقك",p:"تقدر تطلب: نسخة من بياناتك، تصحيحها، أو حذفها. وتقدر تسحب البوت من سيرفرك في أي وقت. الطلبات تُرسل على promobotsupport@gmail.com."},
        {h:"الأمان",p:"التوكنات والأسرار تبقى على السيرفر ولا تُنشر في الكود ولا في الشات. الاتصال بديسكورد يتم عبر OAuth الرسمي. مع ذلك، ما فيه نظام بدون مخاطر — لا ترسل معلومات حساسة داخل التذاكر."},
        {h:"الأطفال",p:"الخدمة للأعمار ١٣ سنة وأكثر، حسب شروط ديسكورد نفسها."},
        {h:"تغييرات السياسة",p:"أي تغيير مهم ينشر في هذي الصفحة مع تحديث التاريخ، ونذكرها في سجل التحديثات."},
        {h:"التواصل",p:"لأي طلب يتعلق ببياناتك أو خصوصيتك: promobotsupport@gmail.com. نرد على الطلبات، وننفذ الحذف بعد التأكد من ملكية الحساب."}
      ]
    },
    en:{
      title:"Privacy Policy",
      intro:"This page explains exactly what PromoBot (the bot and the site) stores, where, why, for how long, and how it is deleted. It is written from what the code actually does, not from a template.",
      sections:[
        {h:"Who we are",p:"PromoBot is a Discord bot with a web dashboard. The service is operated by PromoBot, an independent developer, and hosted on the external services listed below."},
        {h:"What we store",p:"• Discord identity: user ID, display name, avatar URL, and guild ID.\n• Economy data: diamond balance, daily reward timestamps, transfers, purchases, redeemed codes, reputation points, and premium expiry.\n• Tickets: message text and attachments inside a ticket, transcripts, ratings, and blacklist entries.\n• Server settings: welcome and leave embeds, auto roles, ticket and panel settings, products and sellers, and per-server command overrides.\n• Technical data: the login session (OAuth token), created/updated timestamps, and protection event logs."},
        {h:"Where it is stored",p:"• The bot's database on its hosting server (st.db) — the source of truth.\n• A mirror copy in Cloudflare D1 behind the Worker (promobot.mohammed3032011q.workers.dev) so the dashboard works.\n• The site itself is static files on GitHub Pages — no user data there.\n• Page fonts load from Google Fonts, a request that reaches Google without any account data."},
        {h:"Why we store it",p:"Each kind of data belongs to a feature: balance for the economy, settings to run your server, tickets for history and support, the session to keep you signed in. We do not use it for advertising and do not sell it."},
        {h:"How long it stays",p:"There is no automatic purge today: data stays until it is deleted. If you ask for deletion, we carry it out after confirming you own the account. Removing the bot from a server stops new data collection but does not delete what already exists."},
        {h:"Sharing",p:"We do not sell or share data for marketing. It is shared only with the providers needed to run the service: Discord (bot API and login), Cloudflare (hosting and database), GitHub Pages (site files), Google Fonts (font files). Data may also be disclosed if the law requires it."},
        {h:"Browser storage",p:"The site keeps in your browser: the session token (promobot_token), the selected server (promobot_guild), and the language (promobot_lang). No advertising cookies and no trackers. Signing out clears the token."},
        {h:"Your rights",p:"You can ask for a copy of your data, a correction, or deletion. You can also remove the bot from your server at any time. Send requests to promobotsupport@gmail.com."},
        {h:"Security",p:"Tokens and secrets stay on the server and are never committed to code or posted in chat. Discord access uses the official OAuth flow. No system is risk-free, so do not post sensitive information inside tickets."},
        {h:"Children",p:"The service is for users 13 and older, following Discord's own terms."},
        {h:"Changes",p:"Any material change is published on this page with an updated date and noted in the changelog."},
        {h:"Contact",p:"For any request about your data or privacy: promobotsupport@gmail.com. We answer requests and carry out deletion after confirming account ownership."}
      ]
    }
  },
  terms:{
    ar:{
      title:"شروط الخدمة",
      intro:"باستخدامك PromoBot أو لوحة التحكم فإنك توافق على هذي الشروط. إذا ما توافق، لا تستخدم الخدمة.",
      sections:[
        {h:"الخدمة",p:"PromoBot بوت ديسكورد مع لوحة تحكم ويب. الخدمة مجانية أساساً، وفيه باقات بريميوم اختيارية تضيف ميزات. البوت يحتاج صلاحيات في سيرفرك حسب الميزات اللي تفعّلها."},
        {h:"مسؤوليتك كأدمن",p:"أنت مسؤول عن السيرفر وإعداداته: الرتب التلقائية، إمبدات الترحيب، إعدادات التذاكر، والأوامر. تأكد إن عندك الصلاحية لتغيير هذي الإعدادات، وإن استخدامك ما يخالف قوانين سيرفرك أو شروط ديسكورد."},
        {h:"الاستخدام المقبول",p:"ممنوع: استخدام البوت في مضايقة أو إزعاج أو محتوى غير قانوني، محاولة اختراق الخدمة أو استغلال ثغراتها، إغراق الأوامر أو الواجهة بطلبات آلية، أو بيع الوصول للخدمة بطرق مضللة."},
        {h:"الاقتصاد والدايموند",p:"الدايموند والريب وأي نقاط داخل البوت ليس لها قيمة نقدية ولا تُصرف ولا تُنقل خارج البوت. قد نصحح أو نصفر أي رصيد وصل من استغلال ثغرة أو تلاعب."},
        {h:"البريميوم",p:"البريميوم ميزات إضافية لمدة محددة (أيام). تفعيله ومدته يظهران في الموقع والبوت قبل الشراء. تفاصيل الدفع والاسترجاع في بند «سياسة الدفع والاسترجاع» تحت."},
        {h:"التوفر والتغييرات",p:"نسعى إن الخدمة تشتغل باستمرار لكن ما نضمن وقت تشغيل محدد. قد نضيف أو نغيّر أو نوقف ميزة، ونذكر التغييرات المهمة في سجل التحديثات."},
        {h:"البيانات والخصوصية",p:"معالجة البيانات مشروحة في سياسة الخصوصية، وهي جزء من هذي الشروط."},
        {h:"إيقاف الوصول",p:"قد نوقف أو نحد وصول أي حساب أو سيرفر يخالف هذي الشروط أو يسيء استخدام الخدمة."},
        {h:"حدود المسؤولية",p:"الخدمة تُقدَّم كما هي. ما نتحمل مسؤولية أي خسارة ناتجة عن استخدام البوت أو توقفه، مثل فقدان رصيد أو إعدادات. احتفظ بنسخة من أي شي مهم."},
        {h:"سياسة الدفع والاسترجاع",p:"• البريميوم ميزات رقمية تُفعّل على السيرفرات، وتُشترى عبر بوت ديسكورد أو الموقع.\n• الأسعار والمدة تظهر قبل إتمام الشراء.\n• المبالغ غير قابلة للاسترجاع بعد التفعيل، إلا في حالة خلل تقني من جانبنا لم نتمكن من إصلاحه، أو خصم مكرر بالخطأ — يُراجع خلال ٧ أيام من العملية.\n• الشراء عبر ديسكورد أو أي وسيلة دفع يخضع كذلك لشروط وسيلة الدفع نفسها.\n• إلغاء التجديد (لو كان الاشتراك متكرراً) يوقف التجديد القادم ولا يلغي المدة الحالية.\n• لطلب استرجاع: promobotsupport@gmail.com مع رقم العملية."},
        {h:"المشغّل والتواصل",p:"PromoBot — مطوّر مستقل.\nالبريد الرسمي للدعم والاسترجاع والاستفسارات: promobotsupport@gmail.com"},
        {h:"القانون الواجب التطبيق",p:"تُطبَّق الأنظمة المعمول بها في بلد إقامة المشغّل. أي خلاف يُحاول حله ودياً أولاً عبر promobotsupport@gmail.com قبل أي إجراء آخر."},
        {h:"تغييرات الشروط",p:"أي تعديل ينشر في هذي الصفحة مع تحديث التاريخ، والاستمرار في الاستخدام بعد التعديل يعني الموافقة."}
      ]
    },
    en:{
      title:"Terms of Service",
      intro:"By using PromoBot or its dashboard you agree to these terms. If you do not agree, do not use the service.",
      sections:[
        {h:"The service",p:"PromoBot is a Discord bot with a web dashboard. The core service is free, with optional premium plans that add features. The bot needs permissions in your server according to the features you enable."},
        {h:"Your responsibility as an admin",p:"You are responsible for your server and its settings: auto roles, welcome embeds, ticket settings, and commands. Make sure you have permission to change those settings, and that your use does not break your server's rules or Discord's terms."},
        {h:"Acceptable use",p:"Not allowed: harassment, spam, illegal content, attempting to break or exploit the service, flooding commands or the dashboard with automated requests, or reselling access in misleading ways."},
        {h:"Economy and diamonds",p:"Diamonds, reputation and any in-bot points have no cash value and cannot be cashed out or moved outside the bot. We may correct or reset any balance obtained through an exploit or manipulation."},
        {h:"Premium",p:"Premium is extra features for a fixed period (days). Activation and duration are shown on the site and in the bot before purchase. Payment and refund details are in the \"Payments and refunds\" section below."},
        {h:"Availability and changes",p:"We aim to keep the service running but do not guarantee a specific uptime. Features may be added, changed or removed, and material changes are noted in the changelog."},
        {h:"Data and privacy",p:"Data handling is described in the Privacy Policy, which is part of these terms."},
        {h:"Suspension",p:"We may suspend or limit access for any account or server that breaks these terms or abuses the service."},
        {h:"Limitation of liability",p:"The service is provided as is. We are not liable for any loss caused by using or losing access to the bot, such as a lost balance or settings. Keep a copy of anything important."},
        {h:"Payments and refunds",p:"• Premium is digital features activated on servers, bought through the Discord bot or the site.\n• Prices and duration are shown before the purchase is completed.\n• Amounts are not refundable after activation, except for a technical fault on our side that we could not fix, or an accidental duplicate charge — reviewed within 7 days of the transaction.\n• Purchases through Discord or any payment method are also subject to that payment method's own terms.\n• Cancelling renewal (where a subscription is recurring) stops the next renewal and does not end the current period.\n• To request a refund: promobotsupport@gmail.com with the transaction ID."},
        {h:"Operator and contact",p:"PromoBot, operated by an independent developer.\nOfficial email for support, refunds and questions: promobotsupport@gmail.com"},
        {h:"Governing law",p:"The laws applicable in the operator's country of residence apply. Any dispute is first handled amicably through promobotsupport@gmail.com before any other step."},
        {h:"Changes to these terms",p:"Updates are published on this page with a new date, and continued use after a change means you accept it."}
      ]
    }
  }
};

/* ---------------- docs / premium / changelog ---------------- */
function cmdUsage(c){
  const opts=(c.options||[]).filter(o=>o.type!==1&&o.type!==2);
  const parts=opts.map(o=>`${o.name}:${o.required?"":"?"}${o.name}`);
  return `/${c.name}${parts.length?" "+opts.map(o=>`<${o.name}>`).join(" "):""}`;
}
