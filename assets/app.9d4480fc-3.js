function viewDocs(){
  const head=`<div class="head"><div><h2>${t("docs_title")}</h2><p>${t("docs_sub")}</p></div></div>`;
  if(!S.cmds) return head+'<div class="list"><div class="skel" style="height:240px"></div></div>';
  const list=S.cmds.list||[];
  if(!list.length) return head+`<div class="card empty">${t("cmds_empty")}</div>`;
  const cats={};
  list.forEach(c=>{ const k=cmdCat(c); (cats[k]=cats[k]||[]).push(c); });
  const order=["General","Currency","Modarator","Premium"];
  const keys=Object.keys(cats).sort((a,b)=>{const ia=order.indexOf(a),ib=order.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)||a.localeCompare(b);});
  const groups=keys.map(k=>`<section class="card pad fade" style="margin-bottom:12px">
    <div class="cmds-group-head"><b>${esc(cmdCatLabel(k))}</b><span>${cats[k].length}</span></div>
    ${cats[k].map(c=>`<div class="doc-cmd">
      <code>/${esc(c.name)}</code>
      <p class="cmd-desc" style="margin:4px 0 0">${esc(c.description||"")}</p>
      ${(c.options&&c.options.length)?`<p class="doc-opt">${c.options.filter(o=>o.type!==1&&o.type!==2).map(o=>`<code>${esc(o.name)}</code>${o.required?"":"?"}${o.description?" — "+esc(o.description):""}`).join(" · ")}</p>`:""}
    </div>`).join("")}
  </section>`).join("");
  return head+`<div class="card pad fade" style="margin-bottom:12px"><p style="margin:0;color:var(--muted);font-size:12px;line-height:1.9">${t("docs_note")}</p></div>`+groups;
}
function viewPremiumCompare(){
  const head=`<div class="head"><div><h2>${t("cmp_title")}</h2><p>${t("cmp_sub")}</p></div></div>`;
  const rows=[
    [t("cmp_tax"),"5%","2%"],
    [t("cmp_xp"),t("cmp_xp_free"),t("cmp_xp_prem")],
    [t("cmp_rep"),t("cmp_no"),t("cmp_yes")],
    [t("cmp_tempch"),t("cmp_no"),t("cmp_yes")],
    [t("cmp_temprank"),t("cmp_no"),t("cmp_yes")],
    [t("cmp_roles"),t("cmp_no"),t("cmp_yes")],
    [t("cmp_support"),t("cmp_basic"),t("cmp_prio")]
  ];
  const body=rows.map(([k,f,p])=>`<tr><td>${esc(k)}</td><td class="${/^(لا|No)$/.test(f)?"no":""}">${esc(f)}</td><td class="${/^(لا|No)$/.test(p)?"no":"yes"}">${esc(p)}</td></tr>`).join("");
  return head+`
  <section class="card pad fade" style="margin-bottom:12px">
    <table class="cmp"><thead><tr><th></th><th>${t("cmp_free")}</th><th>${t("cmp_prem")}</th></tr></thead><tbody>${body}</tbody></table>
  </section>
  <div class="tk-actions"><a class="btn btn-primary" href="#/premium" style="width:auto;padding:11px 22px;text-decoration:none">${t("cmp_cta")}</a></div>`;
}
const CHANGELOG=[
  {d:"١٧ ديسمبر ٢٠٢٦", ar:["نظام تذاكر كامل: لوحة بأزرار أو قائمة، أنواع، استلام، إغلاق بسبب، ترانسكربت، تقييم، إحصائيات.","صفحة «التحكم»: رتب تلقائية، إمبد ترحيب ومغادرة بمتغيرات، إرسال إمبدات.","صفحة «تعديل الأوامر»: بريفكس موحّد، كلمة نصية لكل أمر، بدون بريفكس، تعطيل.","لوحة المتصدرين بثلاث خانات: الدايموند، الريب، أيام البريميوم.","خطوط جديدة للموقع (Inter + IBM Plex Sans Arabic) وإصلاح عرض الجوال.","صفحات الشروط والخصوصية وتوثيق الأوامر وسجل التحديثات."], en:["Full ticket system: button or dropdown panel, types, claim, close with reason, transcripts, ratings, stats.","Controls page: auto roles, welcome/leave embeds with variables, embed sender.","Command editor: one shared prefix, text word per command, no-prefix, disable.","Leaderboards with three tabs: diamonds, rep, premium days.","New site fonts (Inter + IBM Plex Sans Arabic) and mobile layout fixes.","Terms, Privacy, command docs and this changelog."]},
  {d:"١٦ ديسمبر ٢٠٢٦", ar:["متجر كامل: منتجات بكمية، شراء بالدايموند، ضريبة، مشترياتي، طلبات البائعين.","موقع بدومين مجاني مع تسجيل دخول ديسكورد ولوحة حساب.","مزامنة فورية بين البوت والموقع (صفوف متغيرة فقط)."], en:["Full store: products with stock, buying with diamonds, tax, my purchases, seller applications.","Site on a free domain with Discord login and account dashboard.","Live sync between bot and site (changed rows only)."]}
];
function viewChangelog(){
  const head=`<div class="head"><div><h2>${t("legal_changelog")}</h2><p>${t("log_sub")}</p></div></div>`;
  const key=LANG==="en"?"en":"ar";
  return head+CHANGELOG.map(g=>`<section class="card pad fade" style="margin-bottom:10px">
    <b style="font-size:13.5px;color:var(--neon)">${esc(g.d)}</b>
    ${g[key].map(x=>`<div class="log-item"><span class="log-date">•</span><span style="font-size:12.5px;line-height:1.9">${esc(x)}</span></div>`).join("")}
  </section>`).join("");
}

function viewLegal(kind){
  const L=LEGAL[kind]; if(!L) return "";
  const c=L[LANG==="en"?"en":"ar"];
  const todo=LANG==="en"?LEGAL_TODO_EN:LEGAL_TODO_AR;
  const head=`<div class="head"><div><h2>${esc(c.title)}</h2><p>${t("legal_updated")}</p></div></div>`;
  const intro=`<div class="card pad fade" style="margin-bottom:12px"><p style="margin:0;color:var(--muted);font-size:12.5px;line-height:1.95">${esc(c.intro)}</p></div>`;
  const secs=c.sections.map(x=>`<section class="card pad fade" style="margin-bottom:10px">
    <b style="font-size:13.5px">${esc(x.h)}</b>
    <p style="margin:8px 0 0;color:var(--text);font-size:12.5px;line-height:1.95;white-space:pre-wrap">${esc(x.p)}</p>
  </section>`).join("");
  const fill=`<section class="card pad fade" style="margin-bottom:10px;border-color:rgba(255,211,92,.35)">
    <b style="font-size:13.5px;color:var(--gold)">${t("legal_todo")}</b>
    <ul style="margin:8px 0 0;padding-inline-start:18px;color:var(--muted);font-size:12px;line-height:1.95">${todo.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  </section>`;
  return head+intro+secs+fill+`<div class="tk-actions"><a class="btn" style="width:auto;padding:10px 18px;text-decoration:none" href="mailto:promobotsupport@gmail.com">promobotsupport@gmail.com</a></div><p class="foot" style="margin-top:16px"><a href="/privacy">${t("legal_privacy")}</a> · <a href="/terms">${t("legal_terms")}</a> · <a href="#/changelog">${t("legal_changelog")}</a></p>`;
}

/* ---------------- نظام التقدّم: الملف العام، الرتب، المتجر ---------------- */
async function loadProfile(id){
  try{
    const res=await fetch(API+"/api/profile/"+encodeURIComponent(id));
    S.profile=res.ok?await res.json():null;
  }catch(e){ S.profile=null; }
  return S.profile;
}
async function loadShop(){
  try{
    const {data}=await api("/api/shop");
    S.shopData=data; S.tiers=data&&data.tiers?data.tiers:TIERS_FALLBACK;
  }catch(e){ S.shopData={catalog:[],balance:0,owned:{},logged:false}; }
  return S.shopData;
}
function bindProgress(){
  const share=$("shareProfile");
  if(share) share.addEventListener("click", async ()=>{
    const url=share.dataset.url;
    try{ await navigator.clipboard.writeText(url); toast(t("pf_copied")); }
    catch(e){ toast(url); }
  });
  document.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click", async ()=>{
    if(b.disabled) return;
    b.disabled=true;
    try{
      const {data}=await api("/api/shop/buy",{method:"POST",body:JSON.stringify({itemId:b.dataset.buy})});
      if(!data||!data.id) throw new Error((data&&data.error)||"fail");
      let done=false;
      for(let i=0;i<25;i++){
        await new Promise(r=>setTimeout(r,900));
        const st=await api("/api/job/"+data.id);
        const job=st&&st.data;
        if(job&&job.status&&job.status!=="pending"){
          if(job.status==="done"){ const cat=(S.shopData&&S.shopData.catalog)||[]; const it=cat.find(x=>x.id===b.dataset.buy); toast(tf("sh_bought_item",{n:it?(LANG==="en"?it.en:it.ar):b.dataset.buy})); await loadShop(); $("view").innerHTML=viewShop(); bindProgress(); }
          else { toast(t("sh_fail"),true); b.disabled=false; }
          done=true; break;
        }
      }
      if(!done) b.disabled=false;
    }catch(e){ toast(t("sh_fail"),true); b.disabled=false; }
  }));
  document.querySelectorAll("[data-buy-xp]").forEach(b=>b.addEventListener("click", ()=>{
    if(b.disabled) return;
    const itemId=b.dataset.buyXp;
    const cat=((S.xpShop&&(S.xpShop.items||S.xpShop.catalog))||[]);
    const it=cat.find(x=>String(x.id)===String(itemId))||{};
    delete CPN.xp;
    openBuyConfirm("xp",{
      title:"تأكيد الشراء",
      lines:`<div class="kv"><span>العنصر</span><b>${esc(it.ar||it.en||itemId)}</b></div><div class="kv"><span>السعر</span><b>${fmt(Number(it.cost)||0)} ${curUnit(it)}</b></div>`,
      unit:(it.currency==="diamonds"?'<span class="diamond"></span>':" XP"),
      target:"xp",
      extra:{itemId:String(itemId)},
      confirmLabel:"تأكيد الشراء",
      onConfirm:(btn)=>xpBuy(itemId,btn)
    });
  }));
}
const API_BASE = API;
const TOP_TYPES_XP = "xp";

function xpLevelOf(total){ return Math.min(50, Math.floor(Math.sqrt((Number(total)||0)/50))); }
function xpNeeded(level){ return 50*level*level; }

function tierOfRep(rep, tiers){
  const list=(tiers&&tiers.length)?tiers:TIERS_FALLBACK;
  const n=Number(rep)||0; let idx=-1;
  for(let i=0;i<list.length;i++) if(n>=Number(list[i].at)) idx=i;
  const cur=idx>=0?list[idx]:null, next=idx+1<list.length?list[idx+1]:null;
  const from=cur?Number(cur.at):0, to=next?Number(next.at):null;
  return {cur, next, from, to,
    have: to===null?null:Math.max(0,n-from),
    need: to===null?null:to-from,
    pct: to===null?100:Math.min(100,Math.round(((n-from)/(to-from))*100))};
}
const TIERS_FALLBACK=[
  {key:"trusted",at:10,ar:"موثوق",en:"Trusted",color:"#7dd3fc"},
  {key:"supporter",at:25,ar:"داعم",en:"Supporter",color:"#a78bfa"},
  {key:"ambassador",at:50,ar:"سفير",en:"Ambassador",color:"#f59e0b"},
  {key:"legendary",at:100,ar:"أسطوري",en:"Legendary",color:"#ffd35c"}
];

const PF_CARS = {"car_v1":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#9ff5c3\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#c9d2e2\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 104,134 C 92,133 86,127 87,118 C 88,109 94,102 108,98 C 126,93 142,90 158,87 C 170,82 178,74 188,68 C 202,60 216,57 236,57 C 258,57 276,61 290,68 C 302,74 312,80 322,87 C 342,90 362,94 376,100 C 388,105 394,114 390,125 C 389,131 387,134 383,135 L 352,135 A 26,26 0 0 0 300,135 L 160,135 A 26,26 0 0 0 108,135 Z\"/></clipPath></defs><path d=\"M 104,134 C 92,133 86,127 87,118 C 88,109 94,102 108,98 C 126,93 142,90 158,87 C 170,82 178,74 188,68 C 202,60 216,57 236,57 C 258,57 276,61 290,68 C 302,74 312,80 322,87 C 342,90 362,94 376,100 C 388,105 394,114 390,125 C 389,131 387,134 383,135 L 352,135 A 26,26 0 0 0 300,135 L 160,135 A 26,26 0 0 0 108,135 Z\" fill=\"#2fbf71\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#2aa05f\"/><path d=\"M 96,101 C 128,94 156,90 180,88\" stroke=\"#9ff5c3\" stroke-width=\"2.2\" opacity=\".35\" fill=\"none\"/><path d=\"M 296,73 C 328,79 356,87 378,99\" stroke=\"#9ff5c3\" stroke-width=\"2.2\" opacity=\".28\" fill=\"none\"/></g><path d=\"M 104,134 C 92,133 86,127 87,118 C 88,109 94,102 108,98 C 126,93 142,90 158,87 C 170,82 178,74 188,68 C 202,60 216,57 236,57 C 258,57 276,61 290,68 C 302,74 312,80 322,87 C 342,90 362,94 376,100 C 388,105 394,114 390,125 C 389,131 387,134 383,135 L 352,135 A 26,26 0 0 0 300,135 L 160,135 A 26,26 0 0 0 108,135 Z\" stroke=\"#9ff5c3\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 194,70 C 206,63 218,59 236,59 C 256,59 272,62 284,68 C 290,71 296,74 300,78 L 288,84 C 268,79 246,77 230,77 C 214,77 200,79 190,82 C 188,77 190,73 194,70 Z\" fill=\"#1b2a38\" stroke=\"#9ff5c3\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 206,66 C 220,61 232,59 244,59\" stroke=\"#eafff5\" stroke-width=\"1.8\" opacity=\".3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M 226,78 L 224,84\" stroke=\"#2fbf71\" stroke-width=\"3.4\"/><path d=\"M 254,84 L 252,131\" stroke=\"#1f7f4c\" stroke-width=\"2\" opacity=\".7\"/><path d=\"M 218,94 h 14\" stroke=\"#c8ffe0\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M 91,112 C 98,106 108,104 118,103 L 119,110 C 108,110 99,112 92,116 Z\" fill=\"#eafff5\"/><path d=\"M 380,102 C 385,104 388,107 390,111 L 389,118 L 378,113 Z\" fill=\"#ff5d6c\"/><path d=\"M 108,136 A 26,26 0 0 1 160,136 L 156,136 A 22,22 0 0 0 112,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"134\" y=\"131.5\"/><path d=\"M 300,136 A 26,26 0 0 1 352,136 L 348,136 A 22,22 0 0 0 304,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"326\" y=\"131.5\"/></svg>","car_v2":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#b6f6ff\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#c9d2e2\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 30,120 C 27,112 30,104 38,101 L 60,98 L 146,76 L 164,62 L 194,55 L 258,55 L 288,62 L 336,76 L 400,88 L 434,94 L 444,104 L 444,120 L 436,132 L 430,136 L 394,136 A 27,27 0 0 0 340,136 L 148,136 A 27,27 0 0 0 94,136 L 40,136 C 33,136 29,129 30,120 Z\"/></clipPath></defs><path d=\"M 30,120 C 27,112 30,104 38,101 L 60,98 L 146,76 L 164,62 L 194,55 L 258,55 L 288,62 L 336,76 L 400,88 L 434,94 L 444,104 L 444,120 L 436,132 L 430,136 L 394,136 A 27,27 0 0 0 340,136 L 148,136 A 27,27 0 0 0 94,136 L 40,136 C 33,136 29,129 30,120 Z\" fill=\"#22d3ee\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#1ba9c2\"/><path d=\"M 36,103 L 146,78\" stroke=\"#d9fbff\" stroke-width=\"2.8\" opacity=\".6\" fill=\"none\"/><path d=\"M 288,64 L 400,88\" stroke=\"#d9fbff\" stroke-width=\"2.4\" opacity=\".45\" fill=\"none\"/><path d=\"M 340,84 L 420,94 L 420,100 L 340,89 Z\" fill=\"#0b7f97\" opacity=\".45\"/></g><path d=\"M 30,120 C 27,112 30,104 38,101 L 60,98 L 146,76 L 164,62 L 194,55 L 258,55 L 288,62 L 336,76 L 400,88 L 434,94 L 444,104 L 444,120 L 436,132 L 430,136 L 394,136 A 27,27 0 0 0 340,136 L 148,136 A 27,27 0 0 0 94,136 L 40,136 C 33,136 29,129 30,120 Z\" stroke=\"#b6f6ff\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 168,64 L 196,57 L 256,57 L 284,64 L 272,72 L 196,72 L 172,76 Z\" fill=\"#1b2a38\" stroke=\"#b6f6ff\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 202,62 L 252,61\" stroke=\"#a8f4ff\" stroke-width=\"1.8\" opacity=\".25\" stroke-linecap=\"round\"/><path d=\"M 216,72 L 214,77\" stroke=\"#22d3ee\" stroke-width=\"3.4\"/><path d=\"M 152,80 L 144,131\" stroke=\"#0b7f97\" stroke-width=\"2\" opacity=\".75\"/><path d=\"M 128,92 l 18,2 -2,10 -16,-2 Z\" fill=\"#0b7f97\" opacity=\".6\"/><path d=\"M 34,106 L 68,99 L 70,106 L 36,113 Z\" fill=\"#eafcff\"/><path d=\"M 428,96 L 442,106 L 441,114 L 426,104 Z\" fill=\"#ff5d6c\"/><path d=\"M 396,90 L 428,96 L 428,101 L 396,95 Z\" fill=\"#0b7f97\" opacity=\".5\"/><path d=\"M 94,136 A 27,27 0 0 1 148,136 L 143,136 A 22,22 0 0 0 99,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"121\" y=\"131.5\"/><path d=\"M 340,136 A 27,27 0 0 1 394,136 L 389,136 A 22,22 0 0 0 345,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"367\" y=\"131.5\"/></svg>","car_v3":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#c3b8ff\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#d7dcea\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 52,134 C 42,132 38,126 39,117 C 40,108 48,102 64,99 C 88,95 112,93 134,91 C 142,86 148,76 156,64 C 162,54 172,47 186,45 C 218,41 258,42 284,47 C 306,52 324,62 338,78 L 341,88 C 370,88 400,89 422,91 C 438,93 448,104 446,117 C 445,127 442,133 436,135 L 400,135 A 27,27 0 0 0 346,135 L 154,135 A 27,27 0 0 0 100,135 Z\"/></clipPath></defs><path d=\"M 52,134 C 42,132 38,126 39,117 C 40,108 48,102 64,99 C 88,95 112,93 134,91 C 142,86 148,76 156,64 C 162,54 172,47 186,45 C 218,41 258,42 284,47 C 306,52 324,62 338,78 L 341,88 C 370,88 400,89 422,91 C 438,93 448,104 446,117 C 445,127 442,133 436,135 L 400,135 A 27,27 0 0 0 346,135 L 154,135 A 27,27 0 0 0 100,135 Z\" fill=\"#6a5af0\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#5947e0\"/><path d=\"M 46,101 C 92,96 128,93 160,91\" stroke=\"#cbb8ff\" stroke-width=\"2.2\" opacity=\".3\" fill=\"none\"/></g><path d=\"M 52,134 C 42,132 38,126 39,117 C 40,108 48,102 64,99 C 88,95 112,93 134,91 C 142,86 148,76 156,64 C 162,54 172,47 186,45 C 218,41 258,42 284,47 C 306,52 324,62 338,78 L 341,88 C 370,88 400,89 422,91 C 438,93 448,104 446,117 C 445,127 442,133 436,135 L 400,135 A 27,27 0 0 0 346,135 L 154,135 A 27,27 0 0 0 100,135 Z\" stroke=\"#c3b8ff\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 164,62 C 170,54 178,48 190,46 C 218,42 256,43 280,48 C 296,52 308,60 316,70 L 310,82 C 286,74 258,70 232,70 C 206,70 180,72 166,76 Z\" fill=\"#1b2a38\" stroke=\"#e4e6f2\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M 184,56 C 200,48 220,45 240,45\" stroke=\"#cbb8ff\" stroke-width=\"1.8\" opacity=\".26\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M 224,46 L 212,72\" stroke=\"#6a5af0\" stroke-width=\"3.4\"/><path d=\"M 266,70 L 264,132\" stroke=\"#4527a8\" stroke-width=\"2\" opacity=\".65\"/><path d=\"M 240,92 h 16\" stroke=\"#e4e6f2\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".85\"/><path d=\"M 42,110 C 52,104 64,101 76,100 L 77,107 C 64,107 52,109 43,114 Z\" fill=\"#f2eeff\"/><path d=\"M 430,92 C 437,95 443,99 445,105 L 444,113 L 428,106 Z\" fill=\"#ff5d6c\"/><path d=\"M 140,122 L 366,122\" stroke=\"#e4e6f2\" stroke-width=\"2\" opacity=\".32\" stroke-linecap=\"round\"/><path d=\"M 138,92 L 344,82\" stroke=\"#e4e6f2\" stroke-width=\"2\" opacity=\".4\"/><path d=\"M 350,85 L 424,90\" stroke=\"#e4e6f2\" stroke-width=\"1.8\" opacity=\".35\" stroke-linecap=\"round\"/><path d=\"M 100,136 A 27,27 0 0 1 154,136 L 149,136 A 22,22 0 0 0 105,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"127\" y=\"131.5\"/><path d=\"M 346,136 A 27,27 0 0 1 400,136 L 395,136 A 22,22 0 0 0 351,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"373\" y=\"131.5\"/></svg>","car_v4":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#ffd0a3\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#c9d2e2\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 54,134 C 42,133 36,127 36,119 C 36,110 42,105 54,103 L 98,99 C 124,95 142,89 154,80 C 168,68 184,61 208,59 C 238,56 268,59 288,66 C 306,73 322,82 342,90 C 368,94 398,96 418,99 C 434,101 442,110 440,122 C 439,130 436,134 431,136 L 394,136 A 27,27 0 0 0 340,136 L 150,136 A 27,27 0 0 0 96,136 Z\"/></clipPath></defs><path d=\"M 54,134 C 42,133 36,127 36,119 C 36,110 42,105 54,103 L 98,99 C 124,95 142,89 154,80 C 168,68 184,61 208,59 C 238,56 268,59 288,66 C 306,73 322,82 342,90 C 368,94 398,96 418,99 C 434,101 442,110 440,122 C 439,130 436,134 431,136 L 394,136 A 27,27 0 0 0 340,136 L 150,136 A 27,27 0 0 0 96,136 Z\" fill=\"#ff7a1a\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#ef6812\"/><path d=\"M 44,104 L 152,82\" stroke=\"#ffd0a3\" stroke-width=\"2.6\" opacity=\".55\" fill=\"none\"/><path d=\"M 288,68 L 380,90\" stroke=\"#ffd0a3\" stroke-width=\"2.4\" opacity=\".45\" fill=\"none\"/><path d=\"M 158,84 L 196,70 L 214,72 L 176,88 Z\" fill=\"#a53d06\" opacity=\".5\"/></g><path d=\"M 54,134 C 42,133 36,127 36,119 C 36,110 42,105 54,103 L 98,99 C 124,95 142,89 154,80 C 168,68 184,61 208,59 C 238,56 268,59 288,66 C 306,73 322,82 342,90 C 368,94 398,96 418,99 C 434,101 442,110 440,122 C 439,130 436,134 431,136 L 394,136 A 27,27 0 0 0 340,136 L 150,136 A 27,27 0 0 0 96,136 Z\" stroke=\"#ffd0a3\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 172,70 C 184,63 198,60 214,60 C 240,58 264,62 282,69 C 294,73 304,79 312,85 L 298,89 C 276,82 250,78 222,78 C 202,78 186,79 174,83 Z\" fill=\"#1b2a38\" stroke=\"#ffd0a3\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 188,66 C 206,61 226,60 242,61\" stroke=\"#ffc48f\" stroke-width=\"1.8\" opacity=\".26\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M 226,79 L 224,84\" stroke=\"#ff7a1a\" stroke-width=\"3.4\"/><path d=\"M 240,84 L 238,131\" stroke=\"#a53d06\" stroke-width=\"2\" opacity=\".75\"/><path d=\"M 202,92 h 15\" stroke=\"#ffd9b5\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M 42,108 C 52,104 62,102 74,102 L 75,108 C 62,109 52,111 43,115 Z\" fill=\"#fff1e2\"/><path d=\"M 422,101 C 429,103 435,107 438,112 L 437,119 L 420,113 Z\" fill=\"#ff5d6c\"/><path d=\"M 400,86 L 409,84 L 410,100 L 402,100 Z\" fill=\"#e2640f\" stroke=\"#ffd0a3\" stroke-width=\"1.4\"/><path d=\"M 430,80 L 439,79 L 440,101 L 432,101 Z\" fill=\"#e2640f\" stroke=\"#ffd0a3\" stroke-width=\"1.4\"/><path d=\"M 455,62 L 466,61 L 467,89 L 456,90 Z\" fill=\"#e2640f\" stroke=\"#ffd0a3\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M 386,74 C 412,69 438,66 461,66 L 462,78 C 438,79 412,83 388,87 Z\" fill=\"#ff7a1a\" stroke=\"#ffd0a3\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 390,76 C 414,71 438,68 458,68\" stroke=\"#fff1e2\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M 96,136 A 27,27 0 0 1 150,136 L 145,136 A 22,22 0 0 0 101,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"123\" y=\"131.5\"/><path d=\"M 340,136 A 27,27 0 0 1 394,136 L 389,136 A 22,22 0 0 0 345,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"367\" y=\"131.5\"/></svg>","car_v5":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#ffe9a8\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#cfd6e4\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 44,134 C 34,132 30,125 31,117 C 32,108 40,102 56,99 C 92,93 136,89 176,86 C 194,83 210,78 224,72 C 234,61 248,54 266,53 C 288,51 308,55 320,63 C 332,71 342,79 352,86 C 380,90 408,93 426,97 C 440,101 446,111 443,122 C 442,129 439,133 434,135 L 398,135 A 27,27 0 0 0 344,135 L 156,135 A 27,27 0 0 0 102,135 Z\"/></clipPath></defs><path d=\"M 44,134 C 34,132 30,125 31,117 C 32,108 40,102 56,99 C 92,93 136,89 176,86 C 194,83 210,78 224,72 C 234,61 248,54 266,53 C 288,51 308,55 320,63 C 332,71 342,79 352,86 C 380,90 408,93 426,97 C 440,101 446,111 443,122 C 442,129 439,133 434,135 L 398,135 A 27,27 0 0 0 344,135 L 156,135 A 27,27 0 0 0 102,135 Z\" fill=\"#f2b632\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#e0a52a\"/><path d=\"M 38,105 C 90,96 140,91 178,88\" stroke=\"#ffe9a8\" stroke-width=\"2.6\" opacity=\".45\" fill=\"none\"/><path d=\"M 66,100 L 212,82\" stroke=\"#c98d1e\" stroke-width=\"1.8\" opacity=\".7\" fill=\"none\"/></g><path d=\"M 44,134 C 34,132 30,125 31,117 C 32,108 40,102 56,99 C 92,93 136,89 176,86 C 194,83 210,78 224,72 C 234,61 248,54 266,53 C 288,51 308,55 320,63 C 332,71 342,79 352,86 C 380,90 408,93 426,97 C 440,101 446,111 443,122 C 442,129 439,133 434,135 L 398,135 A 27,27 0 0 0 344,135 L 156,135 A 27,27 0 0 0 102,135 Z\" stroke=\"#ffe9a8\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 230,70 C 240,60 252,56 268,55 C 288,53 304,57 316,64 C 324,69 330,75 336,81 L 322,86 C 302,80 274,77 252,77 C 240,77 232,78 228,79 Z\" fill=\"#1b2a38\" stroke=\"#ffe9a8\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 244,64 C 258,58 274,56 288,57\" stroke=\"#ffe9a8\" stroke-width=\"1.8\" opacity=\".26\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M 266,77 L 264,83\" stroke=\"#f2b632\" stroke-width=\"3.4\"/><path d=\"M 292,82 L 290,133\" stroke=\"#a9761a\" stroke-width=\"2\" opacity=\".65\"/><path d=\"M 250,93 h 16\" stroke=\"#fff6da\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M 36,110 C 46,105 58,102 70,102 L 71,108 C 58,109 46,111 37,115 Z\" fill=\"#fffbe8\"/><path d=\"M 428,99 C 435,101 441,105 443,110 L 442,117 L 426,112 Z\" fill=\"#ff5d6c\"/><path d=\"M 342,89 C 366,92 394,95 418,97\" stroke=\"#ffe9a8\" stroke-width=\"1.8\" opacity=\".4\" fill=\"none\"/><path d=\"M 46,118 L 150,114\" stroke=\"#fff2c6\" stroke-width=\"1.8\" opacity=\".28\" stroke-linecap=\"round\"/><path d=\"M 102,136 A 27,27 0 0 1 156,136 L 151,136 A 22,22 0 0 0 107,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"129\" y=\"131.5\"/><path d=\"M 344,136 A 27,27 0 0 1 398,136 L 393,136 A 22,22 0 0 0 349,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"371\" y=\"131.5\"/></svg>","car_v6":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#eccfff\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#c9d2e2\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 32,116 L 42,104 L 70,98 L 144,78 L 164,64 L 196,56 L 250,54 L 286,60 L 322,74 L 392,88 L 430,93 L 446,104 L 448,120 L 440,133 L 434,136 L 396,136 A 27,27 0 0 0 342,136 L 142,136 A 27,27 0 0 0 88,136 L 38,136 L 32,130 Z\"/></clipPath></defs><path d=\"M 32,116 L 42,104 L 70,98 L 144,78 L 164,64 L 196,56 L 250,54 L 286,60 L 322,74 L 392,88 L 430,93 L 446,104 L 448,120 L 440,133 L 434,136 L 396,136 A 27,27 0 0 0 342,136 L 142,136 A 27,27 0 0 0 88,136 L 38,136 L 32,130 Z\" fill=\"#b44df0\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#9c39d8\"/><path d=\"M 44,106 L 146,80\" stroke=\"#e9d5ff\" stroke-width=\"2.8\" opacity=\".55\" fill=\"none\"/><path d=\"M 162,72 L 192,62 L 210,64 L 182,76 Z\" fill=\"#7a2fc4\" opacity=\".55\"/></g><path d=\"M 32,116 L 42,104 L 70,98 L 144,78 L 164,64 L 196,56 L 250,54 L 286,60 L 322,74 L 392,88 L 430,93 L 446,104 L 448,120 L 440,133 L 434,136 L 396,136 A 27,27 0 0 0 342,136 L 142,136 A 27,27 0 0 0 88,136 L 38,136 L 32,130 Z\" stroke=\"#eccfff\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 170,68 L 198,60 L 248,58 L 280,64 L 308,76 L 294,80 L 248,74 L 198,74 L 174,78 Z\" fill=\"#1b2a38\" stroke=\"#e9d5ff\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 188,66 L 240,64\" stroke=\"#dcc0ff\" stroke-width=\"1.8\" opacity=\".25\" stroke-linecap=\"round\"/><path d=\"M 218,74 L 216,80\" stroke=\"#b44df0\" stroke-width=\"3.4\"/><path d=\"M 250,80 L 248,131\" stroke=\"#7a2fc4\" stroke-width=\"2\" opacity=\".7\"/><path d=\"M 204,88 l 15,1\" stroke=\"#f3e8ff\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M 40,110 L 74,102 L 76,109 L 42,117 Z\" fill=\"#f6ecff\"/><path d=\"M 430,95 L 444,105 L 443,113 L 428,103 Z\" fill=\"#ff5d6c\"/><path d=\"M 338,88 L 402,54 C 406,51 412,52 413,56 L 418,92 L 342,90 Z\" fill=\"#b96ef9\" stroke=\"#e9d5ff\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M 350,84 L 400,57\" stroke=\"#e9d5ff\" stroke-width=\"1.6\" opacity=\".45\"/><path d=\"M 88,136 A 27,27 0 0 1 142,136 L 137,136 A 22,22 0 0 0 93,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"115\" y=\"131.5\"/><path d=\"M 342,136 A 27,27 0 0 1 396,136 L 391,136 A 22,22 0 0 0 347,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"369\" y=\"131.5\"/></svg>"};
Object.assign(PF_CARS,{"classic-coupe":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/classic-coupe-ab1b0a7f.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","convertible":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/convertible-e457b5d3.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","electric-coupe":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/electric-coupe-1dde56f7.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","luxury-sedan":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/luxury-sedan-2c40a073.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","luxury-coupe":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/luxury-coupe-6c7d92a8.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","suv":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/suv-a7706a6b.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","electric-gt":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/electric-gt-4929ae9e.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","track-hypercar":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/track-hypercar-308c3bc5.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","supercar":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/supercar-b6f0b4ad.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">"});
Object.assign(PF_CARS,{car_v1:'<img loading="lazy" decoding="async" src="assets/cars/coupe-55584354.webp" alt="" style="width:100%;height:auto;display:block">',car_v2:'<img loading="lazy" decoding="async" src="assets/cars/sports-car-f00c0576.webp" alt="" style="width:100%;height:auto;display:block">',car_v3:'<img loading="lazy" decoding="async" src="assets/cars/1990s-sports-car-095397b4.webp" alt="" style="width:100%;height:auto;display:block">',car_v4:'<img loading="lazy" decoding="async" src="assets/cars/muscle-car-1724348b.webp" alt="" style="width:100%;height:auto;display:block">',car_v5:'<img loading="lazy" decoding="async" src="assets/cars/rally-car-28b16b1a.webp" alt="" style="width:100%;height:auto;display:block">',car_v6:'<img loading="lazy" decoding="async" src="assets/cars/limousine-896ddf30.webp" alt="" style="width:100%;height:auto;display:block">'});
function pfCarSVG(id){
  const raw = PF_CARS[id] || PF_CARS.car_v1;
  return raw.replace('width="480" height="160"','width="100%" height="auto"').replace(/id="w"/g,'id="w_'+id+'"').replace(/id="cb"/g,'id="cb_'+id+'"').replace(/href="#w"/g,'href="#w_'+id+'"').replace(/url\(#cb\)/g,'url(#cb_'+id+')');
}
function pfDia(n){return '<span class="diamond" aria-hidden="true"></span>';}
function pfTier(t){const M={"common":["عادي","#8b95a1",""],"uncommon":["غير شائع","#2ecc71","t-uncommon"],"rare":["نادر","#3498db","t-rare"],"epic":["ملحمي","#9b59b6","t-epic"],"legend":["أسطوري","#f1c40f","t-legend"]};return M[t]||M.common;}
function pfCase(slot,item,label,minPrice){
  if(!item){ return `<a href="#/shopd" class="pfcase" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:104px;text-decoration:none;color:inherit;border-style:dashed;border-color:rgba(255,255,255,.14)"><span style="font-size:20px;color:var(--muted);line-height:1">+</span><span style="font-size:12px;color:var(--muted);margin-top:6px">أضف ${label}</span>${minPrice?`<span style="font-size:11px;color:var(--gold);margin-top:4px">من ${fmt(minPrice)} دايموند</span>`:""}</a>`; }
  const t=pfTier(item.tier);
  return `<div class="pfcase ${t[2]}" style="min-height:104px;display:flex;flex-direction:column;justify-content:flex-end;padding:10px">
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:${t[1]}">
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.2l5.9-.8z"/></svg>
    </div>
    <div style="position:relative"><b style="font-size:12.5px">${esc(item.name)}</b><div style="font-size:10.5px;color:${t[1]}">${t[0]}</div></div>
  </div>`;
}
function pfReveal(item){
  const t=pfTier(item&&item.tier);
  const el=document.createElement("div");
  el.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.82);opacity:0;transition:opacity .25s";
  el.innerHTML='<div style="position:relative;padding:26px 22px;border-radius:22px;border:2px solid '+t[1]+';box-shadow:0 0 60px '+t[1]+'66;text-align:center;overflow:hidden;width:min(300px,86vw);box-sizing:border-box"><div style="font-size:11px;letter-spacing:2px;color:'+t[1]+'">'+t[0]+'</div><div style="font-size:24px;font-weight:900;margin:8px 0 4px">'+esc(item.name)+'</div><div style="font-size:11.5px;color:var(--muted)">أصبح من مقتنياتك</div><div style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.16) 50%,transparent 62%);background-size:260% 100%;animation:pfShimmer 1.6s linear 2"></div></div>';
  document.body.appendChild(el);
  requestAnimationFrame(()=>{el.style.opacity="1";});
  setTimeout(()=>{el.style.opacity="0"; setTimeout(()=>el.remove(),300);}, 2200);
}
function pfIntro(data){
  try{
    if(window.__pfIntro) return; var eq=(data&&data.equipped)||{}; var car=eq.car; if(!car) return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.__pfIntro=1;
    var tier=pfTier(car.tier), col=(car.id==="car_v5")?"#fbbf24":tier[1];
    var st=document.getElementById("pfIntroCSS");
    if(!st){ st=document.createElement("style"); st.id="pfIntroCSS";
      st.textContent="@keyframes pfDriveIn{0%{transform:translateX(-62%) scale(.88);opacity:0}30%{opacity:1}68%{transform:translateX(0) scale(1)}100%{transform:translateX(4%) scale(1)}}@keyframes pfFadeIn{to{opacity:1}}@keyframes pfDustUp{0%{opacity:0;transform:translate(0,0) scale(.5)}30%{opacity:.85}100%{opacity:0;transform:translate(-46px,-30px) scale(1.5)}}";
      document.head.appendChild(st);
    }
    var wrap=document.createElement("div");
    wrap.style.cssText="position:fixed;inset:0;z-index:9998;overflow:hidden;background:radial-gradient(62% 52% at 50% 48%,rgba(22,22,26,.93),rgba(0,0,0,.96));opacity:0;transition:opacity .3s;cursor:pointer;display:flex;align-items:center;justify-content:center";
    var dust="";
    for(var i=0;i<8;i++){ dust+="<span style=\"position:absolute;left:"+(8+i*11)+"%;bottom:"+(4+(i%3)*9)+"px;width:"+(7+(i%4)*5)+"px;height:"+(7+(i%4)*5)+"px;border-radius:50%;background:rgba(255,255,255,.24);filter:blur(1.5px);opacity:0;animation:pfDustUp .95s ease-out "+(i*0.045)+"s forwards\"></span>"; }
    var html="";
    html+="<div style=\"width:100%;display:flex;flex-direction:column;align-items:center\">";
    html+="<div style=\"font-size:11px;letter-spacing:4px;color:"+col+";margin-bottom:12px;opacity:0;animation:pfFadeIn .5s ease-out .12s forwards\">"+(car.id==="car_v5"?"سرعة الفهد":"ظهور أسطوري")+"</div>";
    html+="<div style=\"position:relative;width:86%;max-width:360px;animation:pfDriveIn 1.15s cubic-bezier(.2,.8,.25,1) forwards\">";
    html+="<div style=\"position:absolute;left:2%;right:2%;bottom:0;height:26px;background:radial-gradient(50% 100% at 50% 100%,rgba(255,255,255,.18),transparent 72%)\"></div>";
    html+="<div style=\"position:relative;color:"+col+";filter:drop-shadow(0 0 16px "+col+"99)\">"+pfCarSVG(car.id||car.name)+"</div>";
    html+=dust;
    html+="</div>";
    html+="<div style=\"margin-top:18px;text-align:center;opacity:0;animation:pfFadeIn .5s ease-out .5s forwards\">";
    html+="<div style=\"font-size:22px;font-weight:900;color:#fff\">"+esc(car.name)+"</div>";
    html+="<div style=\"font-size:11px;color:"+col+";margin-top:5px;letter-spacing:1px\">"+tier[0]+"</div>";
    html+="</div></div>";
    wrap.innerHTML=html;
    wrap.addEventListener("click",function(){wrap.remove();});
    document.body.appendChild(wrap); requestAnimationFrame(function(){wrap.style.opacity="1";});
    setTimeout(function(){wrap.style.opacity="0";},2350);
    setTimeout(function(){wrap.remove();},2750);
  }catch(e){}
}
function pfApplyBg(bg){
  var id=(bg&&bg.id)||"";
  function apply(){
    var av=document.querySelector("#view .ava");
    var head=(av&&av.closest)?av.closest(".card"):null;
    var nodes=[head,document.querySelector("#view .card"),document.getElementById("pfShow")];
    nodes.forEach(function(el){
      if(!el) return;
      el.className=String(el.className||"").replace(/\bpfbg-bg_\d+\b/g,"").replace(/\s+/g," ").trim();
      if(id){ el.classList.add("pfbg"); el.classList.add("pfbg-"+id); }
    });
  }
  apply(); setTimeout(apply,350); setTimeout(apply,1200);
}
function pfApplyFrame(frame){
  var img=document.querySelector("#view .ava");
  if(!img) return;
  img.style.border=""; img.style.boxShadow=""; img.style.padding="";
  var wrap=img.parentElement&&img.parentElement.classList&&img.parentElement.classList.contains("pfavwrap")?img.parentElement:null;
  if(!wrap){ wrap=document.createElement("span"); wrap.className="pfavwrap"; img.parentNode.insertBefore(wrap,img); wrap.appendChild(img); }
  wrap.className="pfavwrap"+((frame&&frame.id)?" pfframe-"+frame.id:"");
}
function pfCarSrc(id){
  try{
    const raw = (typeof PF_CARS!=="undefined" && PF_CARS[id]) ? PF_CARS[id] : "";
    const m = String(raw).match(/src=\\?"([^"\\]+)\\?"/);
    return m ? m[1] : "";
  }catch(_){ return ""; }
}
function pfBadgeSVG(id,size){
  var S=size||34; var b="viewBox=\"0 0 48 48\" width=\""+S+"\" height=\""+S+"\"";
  var M={
   partner:["#8dffd0","#0b6a46","M24 4l17 6v10c0 11-7 19-17 24C14 39 7 31 7 20V10z","M14 25l6.5 6.5L34 17"],
   developer:["#a8d4ff","#123a86","M24 3l18 10.5v21L24 45 6 34.5v-21z","M18 19l-6 5 6 5M30 19l6 5-6 5M27 15l-6 18"],
   founder:["#ffe6a3","#8a5a10","M24 3l18 7v9c0 12-8 20-18 26C14 39 6 31 6 19v-9z","M24 13l3 6.4 7 .9-5.1 4.8 1.3 6.9-6.2-3.4-6.2 3.4 1.3-6.9L14 20.3l7-.9z"],
   verified:["#c9f2ff","#0b6a8f","M24 2l5 4.6 6.6-.5 2 6.3 6 3.2-1.7 6.4 3.3 5.7-5.2 4.1-.5 6.6-6.5 1.6-3.3 5.7-6.2-2.6-6.2 2.6-3.3-5.7-6.5-1.6-.5-6.6L4.8 26l-1.7-6.4 6-3.2 2-6.3 6.6.5z","M15 24l6 6 12-13"],
   staff:["#ffc48f","#8a2416","M24 4l17 6v10c0 11-7 19-17 24C14 39 7 31 7 20V10z","M20 14h8v6h6v8h-6v6h-8v-6h-6v-8h6z"],
   badge_1:["#f0d9a0","#7a5a1e","M12 5h24v30l-12 8-12-8z","M24 12l2.6 5.6 6.1.8-4.5 4.2 1.1 6-5.3-3-5.3 3 1.1-6-4.5-4.2 6.1-.8z"],
   badge_2:["#e9b3ff","#5c1a9e","M24 2l4.4 3.6 5.6-1 2.4 5.2 5.6 1.6.4 5.9 4 4.3-2.9 5.1 1.5 5.7-4.9 3.3-1.9 5.6-5.8-.4-4.4 3.6-4.4-3.6-5.8.4-1.9-5.6-4.9-3.3 1.5-5.7-2.9-5.1 4-4.3.4-5.9 5.6-1.6 2.4-5.2 5.6 1z","M24 13c3.4 5 8.4 6.2 8.4 11.2 0 4.2-3.8 7.3-8.4 7.3s-8.4-3.1-8.4-7.3c0-5 5-6.2 8.4-11.2z"],
   badge_3:["#b6f4ff","#0f5a99","M24 3l5.4 10.9 12 1.7-8.7 8.5 2.1 12-10.8-5.7-10.8 5.7 2.1-12L6.6 15.6l12-1.7z","M18 32l-4.5 13 10.5-5.2L34.5 45 30 32"]
  };
  var d=M[id]||M.badge_1;
  var g="g_"+id;
  var legend=(id==="partner"||id==="developer"||id==="founder"||id==="badge_2"||id==="badge_3");
  var svg="<svg "+b+">";
  svg+="<defs><linearGradient id=\""+g+"\" x1=\"0\" y1=\"0\" x2=\"0.35\" y2=\"1\"><stop offset=\"0\" stop-color=\""+d[0]+"\"/><stop offset=\"0.45\" stop-color=\""+d[1]+"\"/><stop offset=\"0.72\" stop-color=\""+d[0]+"\"/><stop offset=\"1\" stop-color=\""+d[1]+"\"/></linearGradient>";
  svg+="<radialGradient id=\"s_"+id+"\" cx=\"0.35\" cy=\"0.2\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".55\"/><stop offset=\"0.6\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs>";
  svg+="<path d=\""+d[2]+"\" fill=\"url(#"+g+")\" stroke=\"#ffffff\" stroke-opacity=\".75\" stroke-width=\"1.3\"/>";
  svg+="<path d=\""+d[2]+"\" fill=\"url(#s_"+id+")\"/>";
  if(d[3]) svg+="<path d=\""+d[3]+"\" fill=\"none\" stroke=\"#0b1116\" stroke-opacity=\".55\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\""+d[3]+"\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
  if(legend) svg+="<circle cx=\"24\" cy=\"40\" r=\"2.4\" fill=\"#fff\" fill-opacity=\".85\"/>";
  svg+="</svg>";
  return svg;
}
function pfBadgeStrip(list){
  if(!list||!list.length) return "";
  return '<div class="pfbadges">'+list.map(function(b){
    return '<span class="pfbadge '+(b.tier||"")+'" title="'+esc(b.name)+'">'+pfBadgeSVG(b.id)+'<b>'+esc(b.name)+'</b></span>';
  }).join("")+'</div>';
}
function pfApplyFx(fx){
  var img=document.querySelector("#view .ava");
  if(!img) return;
  var wrap=img.parentElement&&img.parentElement.classList&&img.parentElement.classList.contains("pfavwrap")?img.parentElement:null;
  if(!wrap){ wrap=document.createElement("span"); wrap.className="pfavwrap"; img.parentNode.insertBefore(wrap,img); wrap.appendChild(img); }
  var old=wrap.querySelector(".pffx"); if(old) old.remove();
  wrap.className=wrap.className.replace(/\bpffx-fx_\d+\b/g,"").replace(/\s+/g," ").trim();
  if(fx&&fx.id){
    wrap.classList.add("pffx-"+fx.id);
    var d=document.createElement("span"); d.className="pffx";
    d.innerHTML="<i></i><i></i><i></i><i></i><i></i>";
    wrap.appendChild(d);
  }
}
function pfHeaderBadges(list){
  try{
    var host=document.getElementById("pfNameBadges");
    if(!host) return;
    var arr=(list||[]).map(function(b){return {id:b.id,name:(b.name||b.ar||""),tier:(b.tier||"")};});
    if(!arr.length) return; // ما نمسح الشارات اللي انعرضت من بيانات الحساب
    host.innerHTML = pfBadgeStrip(arr);
  }catch(_){}
}
function pfOrganize(){
  try{
    var view=document.getElementById("view");
    if(!view||view.querySelector(".pfsection")) return;
    var kids=Array.prototype.slice.call(view.children);
    if(kids.length<4) return;
    var head=null,show=null,share=null,prog=[],stats=[];
    kids.forEach(function(n){
      if(!n.querySelectorAll) return;
      var t=(n.innerText||"").slice(0,400);
      if(n.querySelector(".ava")) head=n;
      else if(n.id==="pfShow") show=n;
      else if(n.id==="shareProfile"||(n.querySelector&&n.querySelector("#shareProfile"))) share=n;
      else if(t.indexOf("شريط الخبرة")>=0||t.indexOf("التقدّم للرتبة")>=0||t.indexOf("المستوى")>=0) prog.push(n);
      else stats.push(n);
    });
    if(!head) return;
    function sec(title,sub,nodes){
      var list=nodes.filter(Boolean);
      if(!list.length) return null;
      var s=document.createElement("section"); s.className="pfsection";
      s.innerHTML='<div class="pfsecHead"><b>'+title+'</b><i></i>'+(sub?'<span>'+sub+'</span>':'')+'</div>';
      list.forEach(function(n){ s.appendChild(n); });
      return s;
    }
    var a=sec("الهوية","الإطار والتأثير",[head]);
    var b=sec("المعروضات","سيارتك",[show]);
    var c=sec("التقدم","الخبرة والرتبة",prog);
    var d=sec("الإحصائيات","Rep والتذاكر والموسم",stats);
    view.innerHTML="";
    [a,b,c,d].forEach(function(s){ if(s) view.appendChild(s); });
    if(share){ view.appendChild(share); }
  }catch(_){}
}
function pfShowcase(data){
  const eq=(data&&data.equipped)||{};
  const car=eq.car, fx=eq.fx, frame=eq.frame, badge=eq.badge, bg=eq.bg;
  const min=(data&&data.min)||{};
  const ct=car?pfTier(car.tier):null;
  const _meId=String((S.me&&S.me.id)||"");
  const _isOwner=_meId && String((data&&data.id)||"")===_meId;
  const hero=car?`<div class="pfcase ${ct[2]}" style="min-height:150px;padding:10px 10px 0">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:2px 4px">
        <b style="font-size:12px">السيارة المعروضة</b>
        <span style="font-size:10.5px;color:${ct[1]}">${ct[0]}</span>
      </div>
      <div style="position:relative;height:120px;margin-top:2px;color:${ct[1]}">
        <div style="position:absolute;left:50%;bottom:6px;transform:translateX(-50%);width:86%;height:46px;border-radius:50%;background:radial-gradient(50% 60% at 50% 60%,rgba(255,255,255,.14),rgba(255,255,255,.03) 55%,transparent 78%)"></div>
        <span class="pfroad" style="left:4%;right:4%;bottom:14px"></span>
        <span class="pfshadow" style="width:74%;height:14px;bottom:8px"></span>
        <span class="pfcar" style="position:absolute;bottom:18px;left:50%;width:74%;max-width:300px;transform:translateX(-50%)">${pfCarSVG(car.id||car.name)}</span>
        <span class="pfcar" style="position:absolute;bottom:2px;left:50%;width:74%;max-width:300px;transform:translateX(-50%) scaleY(-1);opacity:.16;filter:blur(.6px)">${pfCarSVG(car.id||car.name)}</span>
      </div>
      <div style="text-align:center;padding:6px 0 8px"><b style="font-size:14px">${esc(car.name)}</b></div>
    </div>`:(_isOwner?`<a href="#/shopd" class="pfcase" style="min-height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-decoration:none;color:inherit;border-style:dashed;border-color:rgba(255,255,255,.14)"><span style="font-size:24px;color:var(--muted)">+</span><span style="font-size:12.5px;color:var(--muted);margin-top:6px">اختر سيارتك</span>${min.car?`<span style="font-size:11px;color:var(--gold);margin-top:4px">من ${fmt(min.car)} دايموند</span>`:""}</a>`:"");
  const slotCards=[(fx?pfCase("fx",fx,"تأثير",min.fx):""),(frame?pfCase("frame",frame,"إطار",min.frame):"")].filter(Boolean).join("");
  const badgesHtml=pfBadgeStrip((data&&data.badges&&data.badges.length)?data.badges:(badge?[badge]:[]));
  // ما نعرض صناديق فاضية: القطع المخفية ما تترك أثر
  if(!hero && !slotCards && !badgesHtml) return "";
  return `<section class="card pad fade" id="pfShow" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
      <b style="font-size:13px">المعروضات</b>
      <span style="font-size:11px;color:var(--muted)">${fmt((data&&data.collection)||0)} قطعة في المجموعة</span>
      ${badgesHtml}
    </div>
    ${hero||""}
    ${slotCards?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">${slotCards}</div>`:""}
  </section>`;
}
function pfPreloadCar(carId){
  try{
    if(!carId) return;
    const src=pfCarSrc(carId);
    if(!src||!/\.webp/.test(src)) return;
    if(document.querySelector('link[data-pfpre]')) return;
    const l=document.createElement("link");
    l.rel="preload"; l.as="image"; l.href=src; l.setAttribute("data-pfpre","1");
    document.head.appendChild(l);
  }catch(_){}
}
async function loadShowcase(id){
  try{
    const r=await fetch(API+"/api/profile?id="+encodeURIComponent(id));
    const d=await r.json();
    try{ pfPreloadCar(d&&d.equipped&&d.equipped.car&&(d.equipped.car.id||d.equipped.car.name)); }catch(_){}
    const el=document.getElementById("pfShowSlot");
    if(el) el.innerHTML=pfShowcase(d||{});
    try{ pfIntro(d||{}); }catch(e){}
    try{ pfApplyBg((d&&d.equipped&&d.equipped.bg)||null); }catch(e){}
    try{ pfApplyFrame((d&&d.equipped&&d.equipped.frame)||null); }catch(e){}
    try{ pfApplyFx((d&&d.equipped&&d.equipped.fx)||null); }catch(e){}
    try{ pfHeaderBadges(d&&d.badges); }catch(e){}
    try{ setTimeout(pfOrganize,600); }catch(e){}
    try{ var fr=(d&&d.equipped&&d.equipped.frame)||null; if(fr){ var t=pfTier(fr.tier); var av=document.querySelector("#view .ava"); if(av){  } } var nd=document.getElementById("pfShow"); var hs=document.getElementById("view"); if(nd&&hs&&hs.lastElementChild!==nd) hs.appendChild(nd); }catch(e){}
    try{
      const fr=(d&&d.equipped&&d.equipped.frame)||null;
      if(fr){ const t=pfTier(fr.tier); const av=document.querySelector("#view .ava"); if(av){  } }
      const node=document.getElementById("pfShow"); const host=document.getElementById("view"); if(node&&host) host.appendChild(node); /* shareMove */ try{ var sb=document.getElementById("shareProfile"); if(sb){ var wrap=sb.closest(".tk-actions")||sb; node.parentNode.appendChild(wrap); } }catch(_){ }
    }catch(_){}

  }catch(_){}
}
function viewProfile(){
  const p=S.profile;
  if(!p) return `<div class="card pad" style="margin-bottom:12px"><b style="font-size:13px">المعروضات</b><div style="font-size:11.5px;color:var(--muted);margin-top:6px">بيانات الحساب ما تحمّلت — نعرض المعروضات من السجل العام.</div></div><div id="pfShowSlot"></div><button class="btn btn-ghost" type="button" onclick="location.reload()">أعد المحاولة</button>`;
  const ti=tierOfRep(p.rep, S.tiers);
  const xp=p.xp||{};
  const nameStyle=p.cosmetics&&p.cosmetics.gradient?'background:linear-gradient(90deg,#00ff5e,#7dd3fc);-webkit-background-clip:text;background-clip:text;color:transparent':'';
  const badges=pfBadgeStrip((p.badges||[]).map(function(b){return {id:b.id,name:(b.name||b.ar||""),tier:(b.tier||"")};}));
  const ranks=p.ranks||{};
  const rankRow=(label,obj,unit)=>{
    if(!obj) return "";
    return `<div class="card stat"><div class="k">${esc(label)}</div><div class="v">#${obj.rank}</div><div class="s">${fmt(obj.value)} ${unit||""}</div></div>`;
  };
  const tk=p.tickets||{};
  const shareUrl=`${API_BASE}/u/${p.id}`;
  return `
  <div id="pfShowSlot"></div>
  <section class="card fade" style="padding:20px 18px;margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:14px">
      ${p.avatar?`<img class="ava" style="width:64px;height:64px" src="${esc(p.avatar)}" alt="" />`:`<div class="ava" style="width:64px;height:64px"></div>`}
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:19px;${nameStyle}">${esc(p.name)}</div>
        <div id="pfNameBadges" style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">${badges||`<span class="tag muted">${t("pf_nobadge")}</span>`}</div>
        <div style="color:var(--muted);font-size:12.5px;direction:ltr;text-align:start;margin-top:6px">ID ${esc(p.id)}</div>
      </div>
    </div>
  </section>

  <div class="grid">
    <div class="card stat"><div class="k">${t("pf_level")}</div><div class="v">${fmt(xp.level||0)}</div><div class="s">${fmt(xp.total||0)} XP</div></div>
    <div class="card stat"><div class="k">${t("pf_rep")}</div><div class="v">${fmt(p.rep||0)}</div><div class="s">${ti.cur?esc(LANG==="en"?ti.cur.en:ti.cur.ar):t("pf_notier")}</div></div>
  </div>

  <section class="card pad fade" style="margin:12px 0">
    <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-bottom:7px">
      <span>${t("pf_xpbar")}</span><span dir="ltr" style="unicode-bidi:isolate">${xp.max?"MAX":`${fmt(xp.total||0)} / ${fmt(xp.nextAt||0)}`}</span>
    </div>
    <div class="pbar"><i style="width:${xp.max?100:(xp.pct||0)}%"></i></div>
    <div style="margin-top:14px;display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-bottom:7px">
      <span>${t("pf_tierbar")}</span><span dir="ltr" style="unicode-bidi:isolate">${ti.next?`${fmt(ti.have)} / ${fmt(ti.need)}`:"MAX"}</span>
    </div>
    <div class="pbar"><i style="width:${ti.pct}%"></i></div>
    ${ti.next?`<div class="hint" style="margin-top:9px">${t("pf_next")} <b>${esc(LANG==="en"?ti.next.en:ti.next.ar)}</b> — ${t("pf_left")} ${fmt(Math.max(0,(ti.to||0)-(p.rep||0)))}</div>`:""}
  </section>

  <div class="grid">
    ${rankRow(t("pf_rank_dia"),ranks.diamonds,"")}
    ${rankRow(t("pf_rank_rep"),ranks.rep,"")}
  </div>
  <div class="grid" style="margin-top:12px">
    ${rankRow(t("pf_rank_xp"),ranks.xp,"XP")}
    <div class="card stat"><div class="k">${t("pf_tickets")}</div><div class="v">${fmt(tk.count||0)}</div><div class="s">${tk.rating?`★ ${tk.rating} · ${fmt(tk.rated||0)} ${t("pf_rated")}`:t("pf_norat")}</div></div>
  </div>

  ${p.season?`<section class="card pad fade" style="margin-top:12px">
    <b style="font-size:13.5px">${t("pf_season")} #${p.season.n}</b>
    <p style="margin:8px 0 0;color:var(--muted);font-size:12.5px;line-height:1.9">${t("pf_season_rep")}: <b style="color:var(--neon)">${fmt(p.season.rep)}</b>${p.season.endsAt?` · ${t("pf_season_ends")} ${dateStr(p.season.endsAt)}`:""}</p>
  </section>`:""}

  <div class="tk-actions" style="margin-top:14px">
    <button class="btn" id="shareProfile" data-url="${esc(shareUrl)}">${t("pf_share")}</button>
  </div>`;
}

function viewRanks(){
  const tiers=S.tiers||TIERS_FALLBACK;
  const perks={
    trusted:[t("rk_p1a"),t("rk_p1b")],
    supporter:[t("rk_p2a"),t("rk_p2b")],
    ambassador:[t("rk_p3a"),t("rk_p3b")],
    legendary:[t("rk_p4a"),t("rk_p4b")]
  };
  const me=S.profile&&S.profile.rep!=null?S.profile.rep:(S.me&&S.me.rep)||0;
  const ti=tierOfRep(me,tiers);
  const rows=tiers.map((x,i)=>{
    const done=Number(me)>=Number(x.at);
    return `<section class="card pad fade" style="margin-bottom:10px;border-color:${done?x.color+'66':'var(--line)'}">
      <div style="display:flex;align-items:center;gap:10px">
        <span class="tag" style="border-color:${x.color}66;color:${x.color}">${esc(LANG==="en"?x.en:x.ar)}</span>
        <span style="color:var(--muted);font-size:12px">${fmt(x.at)} Rep</span>
        ${done?`<span style="margin-inline-start:auto;color:var(--neon);font-size:12px;font-weight:700">${t("rk_have")}</span>`:""}
      </div>
      <ul style="margin:9px 0 0;padding-inline-start:18px;color:var(--text);font-size:12.5px;line-height:1.95">
        ${(perks[x.key]||[]).map(p=>`<li>${esc(p)}</li>`).join("")}
      </ul>
    </section>`;
  }).join("");
  const bar=`<section class="card pad fade" style="margin-bottom:12px">
    <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-bottom:7px">
      <span>${t("rk_progress")}</span><span dir="ltr" style="unicode-bidi:isolate">${ti.next?`${fmt(ti.have)} / ${fmt(ti.need)}`:"MAX"}</span>
    </div>
    <div class="pbar"><i style="width:${ti.pct}%"></i></div>
  </section>`;
  return `<div class="head"><div><h2>${t("rk_title")}</h2><p>${t("rk_sub")}</p></div></div>`+bar+rows;
}

async function xpBuy(itemId, btn){
  const old=btn?btn.textContent:"";
  if(btn){ btn.disabled=true; btn.textContent=t("buying"); }
  try{
    const payload={itemId,requestId:reqId()};
    if(S.protGuild) payload.guildId=S.protGuild;
    const ccx=(CPN.xp&&CPN.xp.code)||"";
    if(ccx) payload.couponCode=ccx;
    const r=await xpJob("xp_buy",payload);
    if(!r.ok){
      if(btn){ btn.disabled=false; btn.textContent=old; }
      const e=r.error;
      toast(e==="insufficient"?"رصيد XP ما يكفي":e==="bad_item"?"هذا العنصر مو من كتالوج XP":jobErrMsg(e),true);
      return;
    }
    const res=r.result||{};
    const cost=Number(res.cost!=null?res.cost:res.price);
    const listc=Number(res.listCost!=null?res.listCost:res.list_cost);
    const dsc=Number(res.discount)||0;
    let m=(("cost" in res)||("price" in res))&&cost===0?"تم الشراء · مجاني بالكوبون":("تم الشراء · "+fmt(cost>=0?cost:0)+" XP");
    if(dsc>0 && isFinite(listc) && listc>cost) m+=" (قبل الخصم "+fmt(listc)+")";
    m+=" · رصيدك الآن "+fmt(Number(res.balance!=null?res.balance:res.balanceAfter)||0)+" XP";
    if(res.replay) m+=" · طلب مكرر";
    toast(m);
    delete CPN.xp;
    $("modalWrap").classList.remove("on");
    await loadXpShop(); await loadShop();
    $("view").innerHTML=viewShop(); bindProgress();
  }catch(e){ toast(t("err_generic"),true); if(btn){ btn.disabled=false; btn.textContent=old; } }
}
function viewShop(){
  const xpS=S.xpShop||null;
  const shop=S.shopData||null;
  if(!shop && !xpS) return `<div class="list">${'<div class="skel" style="height:90px"></div>'.repeat(3)}</div>`;
  const srcItems=(xpS&&xpS.items&&xpS.items.length)?xpS.items:((shop&&shop.catalog)||[]);
  const bal=Number((xpS&&xpS.balance!=null)?xpS.balance:((shop&&shop.balance)||0));
  const diaBal=Number((S.me&&S.me.diamonds)||0);
  const owned=(xpS&&xpS.owned)||(shop&&shop.owned)||{};
  const now=Date.now();
  const couponPct=Number((shop&&shop.coupon)||0);
  const items=srcItems.map(it=>{
    const exp=Number(owned[it.id])||0;
    const isCoupon=it.kind==="coupon";
    const active=isCoupon?(couponPct>0):(exp>now);
    const premOnly=!!it.premium;
    const can=bal>=Number(it.cost)&&!premOnly;
    const state=isCoupon?(active?`<span style="color:var(--neon)">${t("sh_active")} · ${fmt(couponPct)}%</span>`:""):(active?`<span style="color:var(--neon)">${t("sh_active")} ${dateStr(exp)}</span>`:"");
    return `<section class="card pad fade" style="margin-bottom:10px">
      <div style="display:flex;align-items:center;gap:9px">
        <b style="font-size:13.5px">${esc(LANG==="en"?it.en:it.ar)}</b>
        ${premOnly?`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`:""}
        <span class="tag" style="margin-inline-start:auto">${fmt(it.cost)} ${curUnit(it)}</span>
      </div>
      <div style="color:var(--muted);font-size:12px;margin-top:6px">${it.days?`${t("sh_days")} ${fmt(it.days)}`:t("sh_once")}${state?` · ${state}`:""}</div>
      <div class="tk-actions" style="margin-top:9px">
        <button class="btn ${active?"":"btn-primary"}" data-buy-xp="${esc(it.id)}" ${active||!can?"disabled":""} style="width:auto;padding:9px 16px">${active?t("sh_active"):(premOnly?"بريميوم فقط":(can?t("sh_buy"):t("sh_need")))}</button>
      </div>
    </section>`;
  }).join("");
  const mineList=Object.entries(owned).filter(([,v])=>Number(v)>now).map(([k,v])=>{
    const it=srcItems.find(x=>x.id===k);
    return `<div class="card row" style="margin-bottom:8px"><div class="rname">${esc(it?(LANG==="en"?it.en:it.ar):k)}</div><div class="rsub">${dateStr(Number(v))}</div></div>`;
  });
  if(couponPct>0) mineList.unshift(`<div class="card row" style="margin-bottom:8px"><div class="rname">${t("sh_coupon_item")}</div><div class="rsub">${fmt(couponPct)}%</div></div>`);
  const mine=mineList.join("");
  return `<div class="head"><div><h2>${t("sh_title")}</h2><p>${t("sh_sub")}</p></div></div>
  <section class="card pad fade" style="margin-bottom:12px">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span style="color:var(--muted);font-size:12.5px">${t("sh_balance")}</span>
      <b style="font-size:18px;color:var(--neon)">${fmt(bal)} XP</b>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
      <span style="color:var(--muted);font-size:12.5px">${t("balance")}</span>
      <b style="font-size:18px;color:var(--gold)"><span class="diamond"></span>${fmt(diaBal)}</b>
    </div>
    ${shop&&shop.coupon?`<div class="hint" style="margin-top:8px;color:var(--gold)">${t("sh_coupon")} ${fmt(shop.coupon)}%</div>`:""}
    ${(shop&&shop.logged)?"":`<div class="hint" style="margin-top:8px">${t("sh_login")}</div>`}

  </section>
  ${items}
  <div class="head" style="margin-top:16px"><div><h2>${t("sh_mine")}</h2></div></div>
  ${mine||`<div class="card empty">${t("sh_none")}</div>`}`;
}

async function loadAnalytics(days){
  S.anDays=days||S.anDays||7;
  const r=await featJob("analytics_overview",{days:S.anDays});
  if(r.ok&&r.result) S.anData=r.result;
  S.anErr=r.ok?null:(r.error||"err");
  return S.anData;
}
function anRows(src,keys){
  for(const k of keys){ if(Array.isArray(src&&src[k])) return src[k]; }
  return [];
}
function anBars(rows,labelKeys,valKeys){
  const rowsArr=rows.slice(0,12);
  const val=r=>{ for(const k of valKeys){ if(r&&r[k]!=null&&!isNaN(Number(r[k]))) return Number(r[k]); } return 0; };
  const lab=r=>{ for(const k of labelKeys){ if(r&&r[k]!=null&&String(r[k]).trim()!=="") return String(r[k]); } return "-"; };
  const max=Math.max(1,...rowsArr.map(val));
  return rowsArr.map(r=>{
    const v=val(r), pct=Math.round(v/max*100);
    return `<div style="margin-top:9px"><div style="display:flex;justify-content:space-between;font-size:12px"><span>${esc(lab(r))}</span><b>${fmt(v)}</b></div><div style="height:8px;border-radius:6px;background:rgba(255,255,255,.06);margin-top:4px;overflow:hidden"><div style="height:100%;width:${pct}%;background:var(--neon);opacity:.75"></div></div></div>`;
  }).join("");
}
function viewAnalytics(){
  const isPrem=!!(S.me&&S.me.premium&&S.me.premium.active);
  const head=`<div class="head"><div><h2>التحليلات</h2><p>نمو الأعضاء، أنشط الساعات، وأكثر الأوامر — من بيانات السيرفر.</p></div></div>`;
  if(!token()) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  if(!S.protGuild) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("pick_from_servers")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  const lockB=`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`;
  const days=S.anDays||7;
  const chips=`<div class="tk-actions" style="margin:0 0 12px">${[7,30].map(d=>`<button class="btn ${d===days?"btn-primary":"btn-ghost"} sm" data-an-days="${d}" ${isPrem?"":"disabled"}>${d===7?"٧ أيام":"٣٠ يوم"}</button>`).join("")}</div>`;
  const d=S.anData||{};
  const members=Array.isArray(d.members)?d.members:[];
  const hours=Array.isArray(d.hours)?d.hours:[];
  const cmds=Array.isArray(d.commands)?d.commands:[];
  const growth=(d.growth==null)?null:(typeof d.growth==="object"?(d.growth.count!=null?d.growth.count:null):Number(d.growth));
  const totalMsgs=(d.totalMessages==null)?null:Number(d.totalMessages);
  const stats=`<section class="card pad" style="margin-bottom:12px">
    <div style="display:flex;gap:14px;flex-wrap:wrap">
      <div style="flex:1;min-width:120px"><div class="lbl">نمو الأعضاء</div><b style="font-size:20px;color:var(--neon)">${growth==null?"—":(growth>0?"+":"")+fmt(growth)}</b></div>
      <div style="flex:1;min-width:120px"><div class="lbl">الرسائل</div><b style="font-size:20px">${totalMsgs==null?"—":fmt(totalMsgs)}</b></div>
      <div style="flex:1;min-width:120px"><div class="lbl">آخر الأعضاء</div><b style="font-size:20px">${Array.isArray(d.latestMembers)?fmt(d.latestMembers.length):"—"}</b></div>
    </div>
  </section>`;
  const empty=msg=>`<div class="card empty" style="font-size:12px">${msg}</div>`;
  const pending=!S.anData?`<div class="card empty" style="font-size:12px">${S.anErr?"التحليلات لسا ما تفعلت في البوت — الأرقام تظهر أول ما يتحدث البوت. الفلاتر والبطاقات جاهزة.":"جاري التحميل…"}</div>`:"";
  const body=`
  <section class="card pad" style="margin-bottom:12px${isPrem?"":";border-color:rgba(255,211,92,.35)"}">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">نظرة عامة</b>${isPrem?"":lockB}</div>
    ${isPrem?"":`<div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">التحليلات لأصحاب البريميوم فقط. تقدر تشوف الصفحة — بس الفلاتر والبيانات تتوقف لين تشترك.</div>`}
    <div style="margin-top:10px">${chips}</div>
    <div style="font-size:11.5px;color:var(--muted)">المدة: ${days===7?"آخر ٧ أيام":"آخر ٣٠ يوم"}</div>
  </section>
  ${pending}
  ${S.anData?stats:""}
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:13.5px">نمو الأعضاء</b>
    ${members.length?anBars(members,["date"],["count"]):empty("ما فيه بيانات نمو بعد.")}
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:13.5px">أنشط الساعات</b>
    ${hours.length?anBars(hours.map(x=>Object.assign({},x,{_l:String(x.hour).padStart(2,"0")+":00"})),["_l"],["count"]):empty("ما فيه بيانات ساعات بعد.")}
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:13.5px">أكثر الأوامر</b>
    ${cmds.length?anBars(cmds,["name"],["count"]):empty("ما فيه بيانات أوامر بعد.")}
  </section>`;
  return head+body;
}
function bindAnalytics(){
  document.querySelectorAll("[data-an-days]").forEach(b=>b.addEventListener("click", async ()=>{
    if(b.disabled) return;
    S.anDays=Number(b.dataset.anDays)||7;
    $("view").innerHTML=viewAnalytics(); bindAnalytics();
    await loadAnalytics(S.anDays);
    if(currentRoute==="analytics"){ $("view").innerHTML=viewAnalytics(); bindAnalytics(); }
  }));
}
async function loadCoupons(){
  if(!S.protGuild) return null;
  const myId=(S.me&&S.me.id)?String(S.me.id):"";
  const r=await featJob("coupon_list",{actorId:myId});
  if(r.ok&&r.result) S.coupons=r.result;
  S.cpErr=r.ok?null:(r.error||"err");
  return S.coupons;
}
function cpErrMsg(e){
  if(e==="bad_code") return "الكود قصير — ٣ أحرف على الأقل (A-Z 0-9 _ -)";
  if(e==="bad_value") return "قيمة الخصم غير صحيحة (أعلى نسبة ٩٠٪)";
  if(e==="forbidden") return "هذي الصفحة لمالك البوت فقط";
  if(e==="code_exists") return "الكود موجود من قبل";
  if(e==="not_found") return "الكوبون غير موجود";
  if(e==="save_failed") return "ما انحفظ الكوبون، جرّب مرة ثانية";
  if(e==="premium_required") return "هذي الميزة لأصحاب البريميوم فقط";
  if(e==="unknown_kind"||e==="bad_kind") return "البوت لسا ما فعّل الكوبونات — جرّب بعد دقايق";
  return e?("خطأ: "+e):t("err_generic");
}
function couponsPanelHTML(){
  const dis="";
  const items=(S.coupons&&Array.isArray(S.coupons.items))?S.coupons.items:[];
  const rows=items.map(c=>{
    const code=String(c.code||"");
    const val=c.type==="percent"?(fmt(Number(c.value)||0)+"%"):(fmt(Number(c.value)||0)+' <span class="diamond"></span>');
    const uses=(c.uses!=null)?("استخدامات "+fmt(Number(c.uses))):"";
    const used=(c.used!=null)?(" · مستخدم "+fmt(Number(c.used))):((c.remaining!=null)?(" · باقي "+fmt(Number(c.remaining))):"");
    const exp=c.expiresAt?dateStr(Number(c.expiresAt)):"بلا انتهاء";
    return `<div class="card row" style="margin-bottom:6px"><div class="rname" style="min-width:0"><b>${esc(code)}</b><div class="rsub">${val}${uses?" · "+uses:''}${used} · ${exp}</div></div><button class="btn btn-ghost sm" data-cp-del="${esc(code)}" ${dis}>حذف</button></div>`;
  }).join("")||`<div class="card empty" style="font-size:12px">${S.cpErr?cpErrMsg(S.cpErr):"ما فيه كوبونات بعد."}</div>`;
  return `
  <section class="card pad" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">إنشاء كوبون</b><span style="font-size:10.5px;font-weight:800;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:20px;padding:2px 9px">مالك البوت</span></div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div><div class="lbl">الكود</div><input class="inp" id="cpCode" maxlength="32" placeholder="PROMO10" style="max-width:150px" ${dis}></div>
      <div><div class="lbl">النوع</div><select class="inp" id="cpType" ${dis}><option value="percent">نسبة %</option><option value="amount">مبلغ دايموند</option></select></div>
      <div><div class="lbl">القيمة</div><input class="inp" id="cpValue" type="number" min="1" max="90" value="10" style="max-width:110px" ${dis}></div>
      <div><div class="lbl">عدد الاستخدامات</div><input class="inp" id="cpUses" type="number" min="1" value="1" style="max-width:120px" ${dis}></div>
      <div><div class="lbl">ينتهي في</div><input class="inp" id="cpExp" type="date" ${dis}></div>
      <button class="btn btn-primary sm" id="cpCreate" ${dis}>إنشاء</button>
    </div>
  </section>
  <section class="card pad">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><b style="font-size:13.5px">الكوبونات الحالية</b><span style="font-size:11.5px;color:var(--muted)">${fmt(items.length)} كوبون</span></div>
    <div style="margin-top:10px">${rows}</div>
  </section>`;
}
function viewCoupons(){
  const isOwner=!!(S.me&&S.me.is_admin);
  const head=`<div class="head"><div><h2>الكوبونات</h2><p>أكواد خصم للسيرفر — نسبة أو مبلغ دايموند.</p></div></div>`;
  if(!isOwner) return head+`<div class="card empty" style="text-align:center;font-size:12.5px">هذي الصفحة لمالك البوت فقط.</div>`;
  return head+couponsPanelHTML();
}

function bindCoupons(){
  const cb=$("cpCreate");
  if(cb) cb.addEventListener("click", async ()=>{
    if(cb.dataset.busy==="1") return;
    const code=(($("cpCode")||{}).value||"").trim().toUpperCase();
    const type=(($("cpType")||{}).value||"percent");
    const value=Math.max(1,Math.trunc(Number(($("cpValue")||{}).value)||0));
    if(type==="percent" && value>90){ toast("أعلى خصم نسبة ٩٠٪",true); return; }
    const uses=Math.max(1,Math.trunc(Number(($("cpUses")||{}).value)||1));
    const expStr=(($("cpExp")||{}).value||"");
    const expiresAt=expStr?new Date(expStr+"T23:59:59").getTime():0;
    if(code.length<3){ toast("الكود لازم ٣ أحرف على الأقل",true); return; }
    cb.dataset.busy="1"; cb.disabled=true;
    const myId=(S.me&&S.me.id)?String(S.me.id):"";
    const r=await featJob("coupon_create",{actorId:myId,code,type,value,uses,expiresAt});
    cb.dataset.busy=""; cb.disabled=false;
    if(!r.ok){ toast(cpErrMsg(r.error),true); return; }
    toast("انصنع الكوبون "+code);
    await loadCoupons();
    $("view").innerHTML=viewCoupons(); bindCoupons();
  });
  document.querySelectorAll("[data-cp-del]").forEach(b=>b.addEventListener("click", async ()=>{
    const code=b.getAttribute("data-cp-del"); if(!code) return;
    if(!confirm("حذف الكوبون "+code+"؟")) return;
    b.disabled=true;
    const myId=(S.me&&S.me.id)?String(S.me.id):"";
    const r=await featJob("coupon_delete",{actorId:myId,code});
    b.disabled=false;
    if(!r.ok){ toast(cpErrMsg(r.error),true); return; }
    toast("انحذف الكوبون");
    await loadCoupons();
    $("view").innerHTML=viewCoupons(); bindCoupons();
  }));
}
function viewTop(){
  const head=`<div class="head"><div><h2>${t("top_title")}</h2><p>${t("top_sub")}</p></div></div>`;
  const type=S.topType||"diamonds";
  const tabs=`<div class="top-tabs">${TOP_TYPES.map(k=>`<button type="button" data-toptype="${k}" class="${k===type?"on":""}">${t("top_tab_"+k)}</button>`).join("")}</div>`;
  const list=S.topCache&&S.topCache[type];
  if(!list) return head+tabs+`<div class="list">${'<div class="skel"></div>'.repeat(3)}</div>`;
  if(!list.length) return head+tabs+`<div class="card empty">${t("top_empty_"+type)}</div>`;
  const rows=list.map(r=>{
    const cls=r.rank===1?"gold":r.rank===2?"silver":r.rank===3?"bronze":"";
    const ava=r.avatar?`<img class="ava" src="${r.avatar}" alt="" />`:`<div class="ava"></div>`;
    const val=(r.value!=null?r.value:r.diamonds)||0;
    const unit=topUnit(type);
    const inner=`<div class="rank ${cls}">${r.rank}</div>${ava}
      <div class="rname">${r.partner?`<span class="pfem" title="شريك">${pfBadgeSVG("partner",14)}</span>`:""}<span class="${r.premium?"pfnm-gold":""}">${r.name}</span>${r.premium?`<span class="pfcrown" title="${t("premium_active")}"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 18h18M4 8l4 4 4-6 4 6 4-4v8H4z"/></svg></span>`:""}</div>
      <div class="rval">${type==="diamonds"?'<span class="diamond"></span>':""}${fmt(val)}${unit?" "+unit:""}</div>`;
    return r.id?`<a class="card row" href="#/u/${esc(r.id)}" style="text-decoration:none;color:inherit">${inner}</a>`:`<div class="card row">${inner}</div>`;
  }).join("");
  return head+tabs+`<div class="list">${rows}</div>`;
}
async function loadTop(type){
  S.topCache=S.topCache||{};
  if(S.topCache[type]) return;
  try{ const {data}=await api("/api/top?type="+encodeURIComponent(type)); S.topCache[type]=(data&&data.top)||[]; }
  catch(e){ S.topCache[type]=[]; }
}
function bindTop(){
  document.querySelectorAll("[data-toptype]").forEach(b=>b.addEventListener("click", async ()=>{
    S.topType=b.dataset.toptype;
    $("view").innerHTML=viewTop();
    await loadTop(S.topType);
    if(currentRoute==="top"){ $("view").innerHTML=viewTop(); bindTop(); }
  }));
}
function viewTransfers(){
  const head=`<div class="head"><div><h2>${t("tr_title")}</h2><p>${t("tr_sub")}</p></div></div>`;
  if(!S.transfers) return head+`<div class="list">${'<div class="skel"></div>'.repeat(3)}</div>`;
  if(!S.transfers.length) return head+`<div class="card empty">${t("tr_empty")}</div>`;
  const rows=S.transfers.map(x=>{
    const sent=x.kind==="sent";
    const ava=x.other&&x.other.avatar?`<img class="ava" src="${x.other.avatar}" alt="" />`:`<div class="ava"></div>`;
    return `<div class="card row">${ava}
      <div style="min-width:0;flex:1">
        <div class="rname">${sent?t("tr_sent"):t("tr_recv")} ${x.other?x.other.name:""}</div>
        <div class="rsub">${x.reason||""} · ${dateStr(x.ts)}</div>
      </div>
      <div class="rval ${sent?"out":"in"}">${sent?"−":"+"}${fmt(x.amount)}</div>
    </div>`;
  }).join("");
  return head+`<div class="list">${rows}</div>`;
}

/* ---------------- data ---------------- */
async function loadMe(force){
  if(S.me && !force) return S.me;
  try{
    const {ok,data}=await api("/api/me");
    if(ok) S.me=data;
  }catch(e){ S.me=null; }
  paintAuth();
  paintManage();
  paintPremiumLocks();
  if(!S._mePainted){
    S._mePainted=true;
    try{ if(currentRoute==="feat"||currentRoute==="shop"||currentRoute==="manage"||currentRoute==="mod") render(); }catch(_){}
  }
  return S.me;
}

async function loadGuilds(force){
  if(S.guilds && !force) return S.guilds;
  try{
    const {ok,data}=await api("/api/guilds");
    if(data && data.needs_login){ S.needsLogin=true; S.guilds=[]; return S.guilds; }
    if(ok){
      S.needsLogin=false; S.guilds=data.guilds||[];
      if(!S.protGuild || !S.guilds.some(g=>g.id===S.protGuild)){
        const pick=S.guilds.find(g=>g.has_bot&&(g.owner||g.admin)) || S.guilds.find(g=>g.has_bot) || null;
        if(pick) saveGuild(pick.id); else paintManage();
      } else paintManage();
    }
  }catch(e){ S.guilds=[]; }
  return S.guilds;
}

async function loadPublic(){
  try{ const {data}=await api("/api/public"); S.pub=data; }catch(e){ S.pub={stats:null,guilds:[],premium_count:0}; }
  return S.pub;
}


/* ---------------- premium page ---------------- */
let GIFTTARGET=null;

function viewPremium(){
  const me=S.me, prem=(me&&me.premium)||{}, plans=S.plans||[];
  const head=`<div class="head"><div><h2>${t("premium_title")}</h2><p>${t("premium_sub")}</p></div></div>`;
  const status=`
  <section class="card pad fade" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
      <div>
        <div class="k" style="color:var(--muted);font-size:11.5px">${t("current")}</div>
        <div style="font-weight:800;font-size:16px;margin-top:4px" class="${prem.active?"ok":""}">
          ${prem.active?t("premium_active"):t("not_subscribed")}
        </div>
        ${prem.active?`<div style="color:var(--muted);font-size:11.5px;margin-top:4px">${t("until")} ${dateStr(prem.expires_at)}</div>`:""}
      </div>
      <div style="margin-inline-start:auto;text-align:end">
        <div class="k" style="color:var(--muted);font-size:11.5px">${t("your_balance")}</div>
        <div style="font-weight:800;font-size:20px;margin-top:4px"><span class="diamond"></span>${fmt(me?me.diamonds:0)}</div>
      </div>
    </div>
  </section>`;
  const couponPct=Number((S.shopData&&S.shopData.coupon)||0);
  const cards=plans.map(p=>{
    const best=p.id==="3m";
    const pp=couponPct>0?Math.max(1,Math.round(Number(p.price)*(100-couponPct)/100)):Number(p.price);
    return `<div class="card plan ${best?"best":""}" data-plan="${p.id}">
      ${best?`<span class="best-tag">${t("best")}</span>`:""}
      <div class="days">${p.days} ${t("days")}</div>
      <div class="price"><span class="diamond"></span>${fmt(pp)}</div>
      ${couponPct>0?`<div class="per" style="color:var(--gold)">${t("coupon_off").replace("{n}",couponPct)} <s style="opacity:.55">${fmt(p.price)}</s></div>`:""}
      <div class="per">${fmt(Math.round(pp/p.days))} ${t("per_day")}</div>
      ${p.saving>0?`<div class="save">${t("save").replace("{n}",p.saving)}</div>`:""}
    </div>`;
  }).join("");
  const gift=`
  <section class="card pad" style="margin-top:14px">
    <div style="font-weight:800;margin-bottom:6px">${t("gift_title")}</div>
    <div style="font-size:12px;color:var(--muted);margin-bottom:10px">${t("gift_warn")}</div>
    <div class="gift-row">
      <input id="giftId" type="text" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="${t("gift_hint")}">
      <button class="btn btn-primary" id="giftSearch">${t("gift_search")}</button>
    </div>
    <div id="giftBox" style="margin-top:12px"></div>
  </section>`;
  return head+status+`<div class="plans">${cards}</div>`+gift;
}

async function doGiftSearch(){
  const box=$("giftBox"); const raw=($("giftId")&&$("giftId").value||"").trim();
  GIFTTARGET=null;
  if(!box) return;
  if(!/^[0-9]{17,20}$/.test(raw)){ box.innerHTML=`<div class="sub" style="color:var(--danger)">${t("gift_badid")}</div>`; return; }
  box.innerHTML=`<div class="skel" style="height:70px"></div>`;
  let d=null;
  try{ const r=await api("/api/lookup/"+raw); if(r.ok) d=r.data; }catch(_){}
  if(!d||!d.id){ box.innerHTML=`<div class="sub" style="color:var(--danger)">${t("gift_notfound")}</div>`; return; }
  GIFTTARGET=d;
  box.innerHTML=`
    <div class="gift-res">
      <img src="${d.avatar_url}" alt="">
      <div style="flex:1;min-width:0">
        <div style="font-weight:800">${d.display_name}</div>
        <div class="sub" style="font-size:12px">${d.id}</div>
      </div>
    </div>
    <div style="margin-top:10px;font-weight:700">${t("gift_q")}</div>
    <div class="actions" style="margin-top:8px">
      <button class="btn btn-ghost" id="giftCancel">${t("gift_cancel")}</button>
      <button class="btn btn-primary" id="giftConfirm">${t("gift_confirm")}</button>
    </div>`;
}

function showGiftPlans(){
  const box=$("giftBox"); if(!box||!GIFTTARGET) return;
  const plans=S.plans||[];
  box.innerHTML=`<div style="margin-top:10px;font-weight:700">${t("gift_pick")}</div>
    <div class="plans" style="margin-top:8px">${plans.map(p=>`
      <div class="card" style="display:flex;flex-direction:column;gap:6px">
        <b>${p.days} ${t("days")}</b>
        <div style="font-weight:800;color:var(--gold)">${fmt(p.price)}<span class="diamond"></span></div>
        <button class="btn gold-btn" data-gift-plan="${p.id}">${t("gift_for")} ${GIFTTARGET.display_name}</button>
      </div>`).join("")}</div>`;
}

async function openGiftConfirm(planId){
  const plans=S.plans||[]; const p=plans.find(x=>x.id===planId); const target=GIFTTARGET;
  if(!p||!target) return;
  const me=await loadMe(true); if(!me) return;
  if(!S.shopData){ try{ await loadShop(); }catch(_){} }
  const couponPct=Number((S.shopData&&S.shopData.coupon)||0);
  const price=couponPct>0?Math.max(1,Math.round(Number(p.price)*(100-couponPct)/100)):Number(p.price);
  const after=Number(me.diamonds)-price;
  const enough=after>=0;
  const expiry=Date.now()+p.days*86400000;
  $("modal").innerHTML=`
    <h3>${t("gift_final")}</h3>
    <div class="sub">${t("confirm_sub")}</div>
    <div class="kv"><span>${t("gift_for")}</span><b>${target.display_name} (${target.id})</b></div>
    <div class="kv"><span>${t("c_plan")}</span><b>${p.days} ${t("days")}</b></div>
    <div class="kv"><span>${t("c_price")}</span><b>${fmt(price)}<span class="diamond"></span></b></div>
    ${couponPct>0?`<div class="kv"><span style="color:var(--gold)">${t("c_coupon")} ${couponPct}%</span><b style="color:var(--gold)">−${fmt(Number(p.price)-price)}<span class="diamond"></span></b></div>`:""}
    <div class="kv"><span>${t("c_after")}</span><b id="giftAfter" class="${enough?"":"bad"}">${fmt(after)}<span class="diamond"></span></b></div>
    <div class="kv" id="giftInsuf" style="${enough?"display:none":""}"><span style="color:var(--danger)">${t("insufficient")}</span><b></b></div>
    <div id="cpnPrice_gift"></div>
    <div id="cpnbox_gift">${cpnBlockHTML("gift")}</div>
    <div style="font-size:11px;color:var(--muted);margin-top:6px">السعر النهائي يحسبه البوت — لو الكود ينطبق يظهر لك في النتيجة.</div>
    <div class="actions">
      <button class="btn btn-ghost" data-close>${t("cancel")}</button>
      <button class="btn btn-primary" id="giftBuyBtn" ${enough?"":"disabled"}>${t("confirm")}</button>
    </div>`;
  $("modalWrap").classList.add("on");
  mountCpn($("modal"),"gift","premium",{planId:p.id,amount:Number(p.price)},()=>{
    const el=$("cpnPrice_gift"); const st=CPN.gift;
    if(el) el.innerHTML=(st&&st.code&&!st.unverified&&st.price!=null&&st.listPrice!=null)?`<div class="kv"><span>قبل الخصم</span><b>${fmt(st.listPrice)}<span class="diamond"></span></b></div><div class="kv"><span>بعد الخصم</span><b style="color:var(--gold)">${fmt(st.price)}<span class="diamond"></span></b></div>`:"";
    const eff=(st&&st.code&&!st.unverified&&st.price!=null)?Number(st.price):Number(price);
    const afterNow=Number(me.diamonds)-eff;
    const af=$("giftAfter"); if(af){ af.className=afterNow>=0?"":"bad"; af.innerHTML=fmt(afterNow)+'<span class="diamond"></span>'; }
    const ins=$("giftInsuf"); if(ins) ins.style.display=afterNow>=0?"none":"";
    const gb=$("giftBuyBtn"); if(gb) gb.disabled=afterNow<0;
  });
function buyErrMsg(e){
  const x=String(e||"");
  if(x==="insufficient") return "رصيدك ما يكفي لهذي الباقة.";
  if(x==="expired") return "الكوبون منتهي — الشراء يكمل بالسعر الأصلي.";
  if(x==="exhausted"||x==="already_used") return "الكوبون مستخدم من قبل — الشراء يكمل بالسعر الأصلي.";
  if(x==="not_found") return "الكوبون غير موجود — الشراء يكمل بالسعر الأصلي.";
  if(x==="bad_plan") return "الباقة غير معروفة للبوت.";
  if(x==="timeout") return "البوت تأخر في الرد — جرّب بعد شوي.";
  if(x==="not_available") return "المنتج مو متوفر.";
  return "ما صار الشراء: "+(x||"خطأ غير معروف");
}
function giftErrMsg(e){
  if(e==="insufficient") return "رصيدك ما يكفي لهذي الباقة";
  if(e==="same_user") return "ما تقدر تهدي نفسك — استخدم الشراء العادي";
  if(e==="bad_plan") return "الباقة غير صحيحة";
  if(e==="bad_user") return "الحساب غير صحيح";
  if(e==="grant_failed") return "ما تم الإهداء وانرجع المبلغ — جرّب مرة ثانية";
  if(e==="not_found") return "كود الخصم غير موجود";
  if(e==="expired") return "كود الخصم منتهي";
  if(e==="exhausted") return "كود الخصم خلصت استخداماته";
  if(e==="already_used") return "استخدمت هذا الكود من قبل";
  if(e==="wrong_guild") return "الكود ما يخص هذا السيرفر";
  if(e==="premium_required") return "هذي الميزة لأصحاب البريميوم فقط";
  if(e==="unknown_kind"||e==="bad_kind") return "البوت لسا ما فعّل الإهداء — جرّب بعد دقايق";
  return e?("خطأ: "+e):t("err_generic");
}
  const btn=$("giftBuyBtn");
  btn.addEventListener("click", async ()=>{
    if(btn.disabled) return;
    const myId=(S.me&&S.me.id)?String(S.me.id):"";
    const isGift=String(target.id)!==myId;
    btn.disabled=true; btn.textContent=t("buying");
    try{
      if(isGift){
        const cc=(CPN.gift&&CPN.gift.code)||"";
        const payload={toUserId:String(target.id),planId:p.id,requestId:reqId()};
        if(cc) payload.couponCode=cc;
        const r=await xpJob("gift_premium",payload);
        if(!r.ok){ btn.disabled=false; btn.textContent=t("confirm"); toast(giftErrMsg(r.error),true); return; }
        const res=r.result||{};
        $("modalWrap").classList.remove("on");
        const price=Number(res.price)||0, disc=Number(res.discount)||0;
        let msg=price===0?"تم الإهداء · مجاني بالكوبون":("تم الإهداء · "+fmt(price)+" دايموند");
        if(disc>0 && price>0) msg+=" (خصم "+fmt(disc)+")";
        msg+=" · رصيدك الآن "+fmt(Number(res.balanceAfter)||0);
        if(res.expiresAt) msg+=" · ينتهي "+dateStr(Number(res.expiresAt));
        if(res.replay) msg+=" · طلب مكرر، ما انخصم شي";
        toast(msg);
        await loadMe(true); render();
        return;
      }
      const {data}=await api("/api/premium/buy",{method:"POST",body:JSON.stringify({plan:p.id,target_id:target.id,request_id:reqId()})});
      if(data.error==="insufficient"){ toast(t("insufficient"),true); btn.disabled=false; btn.textContent=t("confirm"); return; }
      if(data.error){ toast(t("err_generic"),true); btn.disabled=false; btn.textContent=t("confirm"); return; }
      toast(t("pending"));
      const started=Date.now();
      const timer=setInterval(async()=>{
        try{
          const {data:st}=await api("/api/premium/state");
          if(st && !st.pending && Number(st.last_purchase&&st.last_purchase.created_at)>started-8000){
            clearInterval(timer); $("modalWrap").classList.remove("on");
            const paid=Number(buyInfo.price), lst=Number(buyInfo.listPrice), dsc=Number(buyInfo.discount)||0;
            let m=t("bought");
            if(isFinite(paid)&&paid>=0) m+=" · "+fmt(paid)+(paid===0?" (مجاني بالكوبون)":" دايموند");
            if(dsc>0 && isFinite(lst) && lst>paid) m+=" (قبل الخصم "+fmt(lst)+")";
            toast(m);
            if(buyInfo.couponCode){
              try{ await api("/api/premium/coupon-redeem",{method:"POST",body:JSON.stringify({code:buyInfo.couponCode})}); }catch(_){}
            }
            await loadMe(true); render(); return;
          }
          if(Date.now()-started>30000){ clearInterval(timer); toast(t("err_generic"),true); }
        }catch(_){}
      },1500);
    }catch(err){ toast(t("err_generic"),true); btn.disabled=false; btn.textContent=t("confirm"); }
  });
}

async function loadPlans(){
  if(S.plans) return S.plans;
  try{ const {data}=await api("/api/premium/plans"); S.plans=data.plans||[]; }catch(e){ S.plans=[]; }
  return S.plans;
}

/* ---------------- router ---------------- */
let currentRoute="home";
/* ---------------- tickets ---------------- */
const T_STATUS={open:"tickets_status_open",claimed:"tickets_status_claimed",closed:"tickets_status_closed"};
function tBadge(x){
  const st=(x&&x.status)||"open";
  return `<span class="tk-badge ${esc(st)}">${t(T_STATUS[st]||"tickets_status_open")}</span>`;
}
function tPrio(p){
  const cls=p==="urgent"?"urgent":(p==="high"?"high":(p==="low"?"low":""));
  return `<span class="tk-badge ${cls}">${t("prio_"+(p||"normal"))}</span>`;
}
async function loadTicketsConfig(){
  try{ const {ok,data}=await api("/api/tickets/config"); if(ok&&data) S.tcfg=data; }catch(e){}
  if(!S.tcfg) S.tcfg={types:[],maxOpen:3,cooldownSec:0,is_staff:false,has_guild:false};
}
async function loadMyTickets(){
  try{ const {ok,data}=await api("/api/tickets/mine"); if(ok) S.tickets=data.tickets||[]; }catch(e){ S.tickets=S.tickets||[]; }
}
async function loadTicket(id){
  const prev=S.ticket;
  S.ticket=null;
  let lastErr="";
  for(let attempt=0;attempt<2;attempt++){
    try{
      const {ok,status,data}=await api("/api/tickets/one?id="+encodeURIComponent(id));
      if(ok&&data){ S.ticket=data; S.ticketLoadErr=""; return S.ticket; }
      lastErr=(data&&data.error)||("http_"+status);
      if(status===404||status===403) break; // ما فيه فايدة من التكرار
    }catch(e){ lastErr="network"; }
    await new Promise(r=>setTimeout(r,600));
  }
  S.ticketLoadErr=lastErr;
  S.ticket=prev&&prev.ticket&&String(prev.ticket.id)===String(id)?prev:null;
  return S.ticket;
}
async function loadAdminTickets(){
  const gid=S.protGuild||"";
  S.tkDenied=false; S.tkDenyReason="";
  if(S._tkPrefGid!==gid){ S._tkPrefGid=gid; tkPrefLoad(); }
  try{ await ensureGuilds(); }catch(_){}
  if(S.protGuild && Array.isArray(S.guilds) && S.guilds.length && !S.guilds.some(g=>String(g.id)===String(S.protGuild))){
    S.protGuild=""; try{ localStorage.removeItem(GUILD_KEY); }catch(_){}
    S.tkStaleGuild=true;
  }
  if(!gid){ S.tkAdmin=[]; S.tkStats={}; return; }
  const st=S.tkFilter||"";
  const q=S.tkQuery||"";
  try{
    const {ok,data}=await api("/api/admin/tickets?guild="+encodeURIComponent(gid)+"&status="+encodeURIComponent(st)+"&q="+encodeURIComponent(q));
    if(ok&&data){ S.tkAdmin=data.tickets||[]; S.tkStats=data.stats||{}; }
    else { S.tkAdmin=[]; S.tkStats={}; S.tkDenied=true; S.tkDenyReason=(data&&data.reason)||("http_"+(data&&data.status||"")); }
    if(!S.tkDenied){
      try{ const r=await api("/api/admin/ticket-panel?guild="+encodeURIComponent(gid)); if(r.ok&&r.data&&r.data.panel) S.tkPanel=r.data.panel; else if(r.data&&r.data.reason) S.tkDenyReason=r.data.reason; }catch(_){}
      await loadTkAssets(gid);
      if(S.tkAssetsState==="error"){
        const dg=await tkDiagFetch(gid);
        S.tkDiagHtml=dg?tkDiagHtml(dg):"";
        if(dg&&dg.gate&&dg.gate.reason) S.tkDenyReason=S.tkDenyReason||dg.gate.reason;
      } else { S.tkDiagHtml=""; }
      try{ const tp=await api("/api/admin/ticket-staff-top?guild="+encodeURIComponent(gid)); if(tp.ok&&tp.data) S.tkTopStaff=tp.data; }catch(_){}
    }
  }catch(e){ S.tkAdmin=[]; S.tkStats={}; S.tkDenied=true; }
  try{ paintManage(); }catch(_){}
}
async function loadTkAssets(gid){
  if(!gid){ S.tkAssets=null; return null; }
  S.tkAssetsState="loading"; S.tkAssetsErr="";
  try{
    const r=await api("/api/admin/guild-assets?guildId="+encodeURIComponent(gid));
    if(r.ok&&r.data){ S.tkAssets=r.data; S.tkAssetsFor=String(gid); S.tkAssetsState="ok"; try{ if(String(location.hash||"").indexOf("#/admin/tickets")===0 && typeof viewAdminTickets==="function"){ const _v=document.getElementById("view"); if(_v){ _v.innerHTML=viewAdminTickets(); if(typeof bindAdminTickets==="function") bindAdminTickets(); } } }catch(_){} return S.tkAssets; }
    S.tkAssets=null; S.tkAssetsState="error"; S.tkAssetsErr=(r.data&&r.data.reason)||(r.data&&r.data.error)||"unknown";
  }catch(e){ S.tkAssets=null; S.tkAssetsState="error"; S.tkAssetsErr="network"; }
  return null;
}
async function loadAdminTicketConfig(){
  try{
    const gq=S.protGuild?("?guild="+encodeURIComponent(S.protGuild)):"";
    const {ok,data}=await api("/api/admin/ticket-config"+gq);
    if(ok&&data&&data.config){
      S.tkCfgFull=data.config;
      const gid=S.protGuild||"";
      if(gid && !S.tkAssets){ await loadTkAssets(gid); }
      return data.config;
    }
  }catch(e){}
  S.tkCfgFull={types:[]};
  return S.tkCfgFull;
}
function viewTickets(){
  const head=`<div class="head"><div><h2>${t("tickets_title")}</h2><p>${t("tickets_sub")}</p></div><span class="count">${fmt((S.tickets||[]).length)}</span></div>`;
  if(!S.me) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  const list=S.tickets||[];
  const btn=`<p style="color:var(--muted);font-size:12px;margin:10px 0 0">${t("tickets_open_from_discord")}</p>`;
  if(!list.length) return head+`<div class="card empty">${t("tickets_empty")}</div>`+btn;
  const rows=list.map(x=>`<a class="card fade" href="#/tickets/${esc(x.id)}" style="display:block;text-decoration:none;color:inherit;margin-bottom:10px">
    <div class="tk-row">
      <div style="min-width:0">
        <div class="tk-t">#${esc(String(x.local_num!=null?x.local_num:x.num))} · ${esc(x.title)}</div>
        <div class="tk-m">${esc(x.type_name)} · ${dateStr(x.updated_at)}${x.claimed_by?` · ${t("tickets_claimed_by")}: ${esc(x.claimed_by)}`:""}${x.unread_user?` · <b style="color:var(--neon)">${fmt(x.unread_user)} ${t("tickets_new_msgs")}</b>`:""}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${tBadge(x)}${tPrio(x.priority)}</div>
    </div></a>`).join("");
  return head+rows+btn;
}
function viewTicketNew(){
  const head=`<div class="head"><div><h2>${t("tickets_new")}</h2><p>${t("tickets_new_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  if(!S.tcfg) return head+'<div class="list"><div class="skel" style="height:220px"></div></div>';
  if(!S.tcfg.has_guild && !S.protGuild) return head+`<div class="card empty" style="text-align:center">
    <p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("tickets_pick_server")}</p>
    <a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  const types=S.tcfg.types||[];
  if(!types.length) return head+`<div class="card empty">${t("tickets_no_types")}</div>`;
  const sel=S.tkType||types[0].id;
  const type=types.find(x=>x.id===sel)||types[0];
  const qs=(type.questions||[]).map((q,i)=>{
    const id="tkq"+i;
    if(q.kind==="select"&&(q.options||[]).length){
      return `<div class="tk-q"><label class="lbl">${esc(q.q)}${q.required===false?"":' <span style="color:var(--danger)">*</span>'}</label>
        <select class="inp" id="${id}" data-q="${esc(q.q)}">${(q.options||[]).map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select></div>`;
    }
    return `<div class="tk-q"><label class="lbl">${esc(q.q)}${q.required===false?"":' <span style="color:var(--danger)">*</span>'}</label>
      <input class="inp" id="${id}" data-q="${esc(q.q)}" autocomplete="off" /></div>`;
  }).join("");
  return head+`
  <section class="card pad fade">
    <b style="font-size:15px">${t("tickets_type")}</b>
    <div class="tk-type" id="tkTypes">${types.map(x=>`<button type="button" data-type="${esc(x.id)}" class="${x.id===type.id?"on":""}">${esc(LANG==="ar"?x.name:(x.nameEn||x.name))}</button>`).join("")}</div>
    ${qs}
    <label class="lbl" style="margin-top:14px">${t("tickets_title_f")}</label>
    <input class="inp" id="tkTitle" autocomplete="off" maxlength="120" />
    <label class="lbl">${t("tickets_desc")}</label>
    <textarea class="inp" id="tkDesc" rows="6" maxlength="2000" placeholder="${esc(t("tickets_desc_ph"))}"></textarea>
    <div class="tk-actions">
      <button class="btn btn-primary" id="tkSend">${t("tickets_send")}</button>
      <a class="btn btn-ghost" href="#/tickets">${t("cancel")}</a>
    </div>
    <p style="color:var(--muted);font-size:12px;margin:12px 0 0">${tf("tickets_limits",{n:S.tcfg.maxOpen||3,c:S.tcfg.cooldownSec||0})}</p>
  </section>`;
}
function tkMsg(x){
  if(x.side==="note") return `<div class="tk-msg staff" style="border-color:#8a6d1f;background:rgba(255,211,92,.08)"><div class="tk-who" style="color:#ffd35c">ملاحظة داخلية · ${esc(x.authorName||"")}</div>${esc(x.body)}</div>`;
  const side=x.side==="staff"?"staff":(x.side==="discord"?"discord":(x.side==="system"?"system":"user"));
  if(side==="system") return `<div class="tk-msg system">${esc(x.body)}</div>`;
  return `<div class="tk-msg ${side}"><div class="tk-who">${esc(x.authorName||"")}${side==="discord"?' · Discord':""}</div>${esc(x.body)}</div>`;
}
function tkPrefKey(){ return "tkflt:"+(S.protGuild||"all"); }
function tkPrefLoad(){
  try{
    const j=JSON.parse(localStorage.getItem(tkPrefKey())||"{}");
    S.tkFilter=j.status||""; S.tkTypeFilter=j.type||""; S.tkOwnerFilter=j.owner||"";
    S.tkQuery=j.q||""; S.tkSort=j.sort||"activity"; S.tkGroup=j.group||"status";
  }catch(_){ S.tkSort=S.tkSort||"activity"; S.tkGroup=S.tkGroup||"status"; }
}
function tkPrefSave(){
  try{ localStorage.setItem(tkPrefKey(), JSON.stringify({status:S.tkFilter||"",type:S.tkTypeFilter||"",owner:S.tkOwnerFilter||"",q:S.tkQuery||"",sort:S.tkSort||"activity",group:S.tkGroup||"status"})); }catch(_){}
}
function tkTypeEmoji(id){
  const ty=((S.tkCfgFull&&S.tkCfgFull.types)||(S.tkCfg&&S.tkCfg.types)||[]).find(x=>String(x.id)===String(id));
  return (ty&&ty.emoji)||"";
}
function tkTypeTags(id){
  const ty=((S.tkCfgFull&&S.tkCfgFull.types)||(S.tkCfg&&S.tkCfg.types)||[]).find(x=>String(x.id)===String(id));
  return (ty&&ty.tags)||[];
}
function tkSortList(list){
  const s=S.tkSort||"activity";
  const pr={urgent:0,high:1,normal:2,low:3};
  return list.slice().sort((a,b)=>{
    if(s==="oldest") return Number(a.created_at||0)-Number(b.created_at||0);
    if(s==="priority") return (pr[a.priority]!=null?pr[a.priority]:9)-(pr[b.priority]!=null?pr[b.priority]:9) || Number(b.updated_at||0)-Number(a.updated_at||0);
    return Number(b.updated_at||0)-Number(a.updated_at||0);
  });
}
function tkGroups(list){
  const g=S.tkGroup||"status";
  if(g==="none") return [{label:"", items:list}];
  if(g==="type"){
    const map={};
    list.forEach(x=>{ const k=x.type_name||"—"; (map[k]=map[k]||[]).push(x); });
    return Object.keys(map).map(k=>({label:k, items:map[k]}));
  }
  const order=[["open",t("tickets_status_open")],["claimed",t("tickets_status_claimed")],["closed",t("tickets_status_closed")]];
  return order.map(([k,lab])=>({label:lab, items:list.filter(x=>x.status===k)})).filter(g=>g.items.length);
}
function tkCounts(all){
  const c={all:0,open:0,claimed:0,closed:0};
  (all||[]).forEach(x=>{ if(!x||x.deleted) return; c.all++; if(c[x.status]!=null) c[x.status]++; });
  return c;
}
function tkFiltered(all){
  const st=S.tkFilter||"";
  const ty=S.tkTypeFilter||"";
  const ow=S.tkOwnerFilter||"";
  const q=(S.tkQuery||"").trim().toLowerCase();
  const list=(all||[]).filter(x=>x&&!x.deleted)
    .filter(x=>!st||x.status===st)
    .filter(x=>!ty||x.type_id===ty)
    .filter(x=>!ow||String(x.claimed_by||"")===ow)
    .filter(x=>!S.tkTag||(tkTypeTags(x.type_id)||[]).includes(S.tkTag))
    .filter(x=>!q||(String(x.title||"")+" "+String(x.num||"")+" "+String(x.local_num||"")+" "+String(x.owner_name||"")).toLowerCase().includes(q));
  return tkSortList(list);
}
function tkItem(x){
  const active=(S.ticket&&S.ticket.ticket&&S.ticket.ticket.id===x.id)?' style="border-color:var(--neon);background:rgba(0,255,94,.06)"':'';
  const num=Number(x.local_num||x.num||0)||0;
  const emo=tkTypeEmoji(x.type_id);
  const lastTxt=x.updated_at?dateStr(x.updated_at):"";
  return `<a class="card fade" href="#/${S.inboxAdmin?"admin/":""}tickets/${esc(x.id)}"${active} data-tkid="${esc(x.id)}" style="display:block;text-decoration:none;color:inherit;margin-bottom:8px">
    <div style="padding:11px 13px">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
        <div style="min-width:0;flex:1">
          <div class="tk-t" style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><span style="color:var(--neon)">#${esc(num)}</span> · ${esc(x.title)}</div>
          <div class="tk-m" style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center">
            <span>${emo?esc(emo)+" ":""}${esc(x.type_name||"")}</span>
            ${(tkTypeTags(x.type_id)||[]).map(g=>`<span style="font-size:10px;padding:1px 7px;border-radius:99px;border:1px solid var(--line);color:var(--muted)">${esc(g)}</span>`).join("")}
            ${S.inboxAdmin?`<span>👤 ${esc(x.owner_name||"")}</span>`:""}
            ${x.claimed_by?`<span>🛡 ${esc(x.claimed_by)}</span>`:`<span style="color:#ffb3b3">بدون مسؤول</span>`}
            <span>💬 ${fmt(Number(x.msgs)||0)}</span>
            <span>${esc(lastTxt)}</span>
          </div>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;max-width:45%">${tBadge(x)}${tPrio(x.priority)}${x.unread_user?`<span class="tk-badge open">${fmt(x.unread_user)}</span>`:""}</div>
      </div>
    </div></a>`;
}
function viewInbox(admin,bare){
  S.inboxAdmin=!!admin;
  const all=admin?(S.tkAdmin||[]):(S.tickets||[]);
  const counts=tkCounts(all);
  const list=tkFiltered(all);
  const head=bare?"":`<div class="head"><div><h2>${admin?t("tickets_admin"):t("tickets_title")}</h2><p>${admin?t("tickets_admin_sub"):t("tickets_sub")}</p></div><span class="count">${fmt(counts.all)}</span></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  const chips=`<div class="tk-type" id="tkFilters">${["","open","claimed","closed"].map(st=>`<button type="button" data-st="${st}" class="${(S.tkFilter||"")===st?"on":""}">${st?t(T_STATUS[st]):t("tickets_all_status")} <span style="opacity:.7">${fmt(st?counts[st]:counts.all)}</span></button>`).join("")}</div>`;
  const typeSel=`<select class="inp" id="tkTypeFilter" style="margin:10px 0 0"><option value="">${t("tickets_all_types")}</option>${((S.tkCfg&&S.tkCfg.types)||[]).map(ty=>`<option value="${esc(ty.id)}" ${S.tkTypeFilter===ty.id?"selected":""}>${esc(ty.name)}</option>`).join("")}</select>`;
  const owners=[...new Set((all||[]).filter(x=>x&&x.claimed_by).map(x=>x.claimed_by))];
  const ownerSel=`<select class="inp" id="tkOwnerFilter" style="margin:10px 0 0"><option value="">كل المسؤولين</option>${owners.map(o=>`<option value="${esc(o)}" ${S.tkOwnerFilter===o?"selected":""}>${esc(o)}</option>`).join("")}</select>`;
  const allTags=[...new Set(((S.tkCfgFull&&S.tkCfgFull.types)||(S.tkCfg&&S.tkCfg.types)||[]).flatMap(t=>t.tags||[]))];
  const tagSel=allTags.length?`<select class="inp" id="tkTagFilter" style="margin:10px 0 0"><option value="">كل الوسوم</option>${allTags.map(g=>`<option value="${esc(g)}" ${S.tkTag===g?"selected":""}>${esc(g)}</option>`).join("")}</select>`:"";
  const sortSel=`<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
    <select class="inp" id="tkSort" style="margin:0;flex:1;min-width:130px">
      <option value="activity" ${(S.tkSort||"activity")==="activity"?"selected":""}>الأحدث نشاطًا</option>
      <option value="oldest" ${S.tkSort==="oldest"?"selected":""}>الأقدم أولًا</option>
      <option value="priority" ${S.tkSort==="priority"?"selected":""}>الأولوية</option>
    </select>
    <select class="inp" id="tkGroup" style="margin:0;flex:1;min-width:130px">
      <option value="status" ${(S.tkGroup||"status")==="status"?"selected":""}>تجميع: الحالة</option>
      <option value="type" ${S.tkGroup==="type"?"selected":""}>تجميع: النوع</option>
      <option value="none" ${S.tkGroup==="none"?"selected":""}>بدون تجميع</option>
    </select>
  </div>`;
  const search=`<div style="display:flex;gap:8px;margin-top:10px"><input class="inp" id="tkSearch" placeholder="${esc(t("tickets_search"))}" value="${esc(S.tkQuery||"")}" style="margin:0" /><button class="btn btn-ghost sm" id="tkSearchBtn">${t("tickets_search")}</button></div>`;
  const groups=tkGroups(list);
  const groupedHTML=groups.length?groups.map(g=>`<div style="margin-bottom:12px">
      ${g.label?`<div style="display:flex;justify-content:space-between;align-items:center;margin:0 2px 6px"><b style="font-size:12.5px;color:var(--muted)">${esc(g.label)}</b><span style="font-size:11px;color:var(--muted)">${fmt(g.items.length)}</span></div>`:""}
      ${g.items.map(tkItem).join("")}
    </div>`).join(""):`<div class="card empty">${t("tickets_empty")}</div>`;
  const left=`<div class="tk-col"><section class="card pad fade" style="margin-bottom:10px">${chips}${typeSel}${ownerSel}${tagSel}${sortSel}${search}</section><div class="tk-list">${groupedHTML}</div></div>`;
  const fmtDur=(ms)=>{ if(ms==null) return "—"; const m=Math.round(ms/60000); if(m<60) return m+"د"; const h=Math.floor(m/60); return h+"س "+(m%60)+"د"; };
  const st=admin?(S.tkStats||{}):{};
  const statsRow=admin?`<div class="land-stats" style="margin-bottom:10px">
    <div class="card"><b>${fmt(st.total||0)}</b><span>${t("tk_stat_total")}</span></div>
    <div class="card"><b>${fmtDur(st.avg_reply_ms)}</b><span>${t("tk_stat_reply")}</span></div>
    <div class="card"><b>${fmtDur(st.avg_close_ms)}</b><span>${t("tk_stat_close")}</span></div>
    <div class="card"><b>${st.avg_rating!=null?st.avg_rating:"—"}</b><span>${t("tk_stat_rating")}</span></div>
  </div>`:"";
  const pane=`<div class="tk-col tk-pane">${S.ticket?viewTicket(true):`<div class="card empty" style="min-height:240px;display:flex;align-items:center;justify-content:center">${t("tickets_pick_one")}</div>`}</div>`;
  return head+statsRow+`<div class="tk-inbox">${left}${pane}</div>`;
}
function viewTicket(bare){
  const head=bare?"":`<div class="head"><div><h2>${t("tickets_title")}</h2><p>${t("tickets_sub")}</p></div><a class="btn btn-ghost sm" href="#/tickets">${t("tickets_back")}</a></div>`;
  if(!S.ticket) return head+'<div class="list"><div class="skel" style="height:220px"></div></div>';
  const d=S.ticket, x=d.ticket;
  const descBlock=x.desc?`<div style="margin-top:10px"><div class="lbl" style="margin-bottom:4px">وصف التذكرة</div><div style="background:#0e141b;border:1px solid var(--line);border-radius:10px;padding:10px;font-size:12.5px;color:#e6e9ef;white-space:pre-wrap">${esc(x.desc)}</div></div>`:"";
  const answers=(x.answers||[]).map(a=>`<div class="kv"><span>${esc(a.q)}</span><b style="font-weight:600">${esc(a.a||"—")}</b></div>`).join("");
  const thread=(x.transcript||[]).map(tkMsg).join("");
  const closed=x.status==="closed";
  const canReply=!closed;
  const actions=[];
  const canClaim=(d.can_claim!==false);
  const claimRoleNames=(d.claim_roles||[]).map(r=>r.name).filter(Boolean);
  const claimBlockTxt=canClaim?"":("الاستلام متاح فقط لرتب: "+(claimRoleNames.length?claimRoleNames.join("، "):"فريق الدعم"));
  if(d.is_staff && !closed){
    if(!canClaim){
      actions.push(`<button class="btn btn-ghost sm" disabled title="${esc(claimBlockTxt)}" style="opacity:.5;cursor:not-allowed">${t("tickets_claim")}</button>`);
    } else if(!x.claimed_by) actions.push(`<button class="btn btn-primary sm" data-tk="claim">${t("tickets_claim")}</button>`);
    else actions.push(`<button class="btn btn-ghost sm" data-tk="unclaim">${t("tickets_unclaim")}</button>`);
    actions.push(`<select class="inp" id="tkPrio" style="max-width:150px;margin:0">${["low","normal","high","urgent"].map(p=>`<option value="${p}" ${x.priority===p?"selected":""}>${t("prio_"+p)}</option>`).join("")}</select>`);
    actions.push(`<button class="btn btn-ghost sm" data-tk="priority">${t("tickets_set_prio")}</button>`);
    actions.push(`<input class="inp" id="tkAssignId" placeholder="آيدي عضو الفريق للإسناد" style="max-width:190px;margin:0" inputmode="numeric" ${canClaim?"":"disabled"} /><button class="btn btn-ghost sm" data-tk="assign" ${canClaim?"":"disabled"} title="${esc(claimBlockTxt)}" style="${canClaim?"":"opacity:.5;cursor:not-allowed"}">إسناد</button>`);
  }
  if(!closed){
    if(d.is_owner&&!d.is_staff) actions.push(`<button class="btn btn-ghost sm" data-tk="close_request">طلب إغلاق التذكرة</button>`);
    if(d.is_owner||d.is_staff) actions.push(`<button class="btn btn-ghost sm" data-tk="close" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("tickets_close")}</button>`);
  } else {
    if(d.is_owner||d.is_staff) actions.push(`<button class="btn btn-primary sm" data-tk="reopen">${t("tickets_reopen")}</button>`);
  }
  if(d.is_staff && S.me && S.me.is_admin) actions.push(`<button class="btn btn-ghost sm" data-tk="delete" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("tickets_delete")}</button>`);
  const rating=(closed && d.is_owner) ? `<section class="card pad fade" style="margin-top:12px">
      <b style="font-size:14px">${t("tickets_rate")}</b>
      ${x.rating_full?`<p style="color:var(--gold);font-size:13px;margin:8px 0 0">${fmt(x.rating_full.stars)}/5 ${x.rating_full.comment?" · "+esc(x.rating_full.comment):""}</p>`:
      `<div class="tk-stars" id="tkStars" style="margin-top:10px">${[1,2,3,4,5].map(n=>`<button type="button" data-star="${n}">${SVG.star_big}</button>`).join("")}</div>
       <input class="inp" id="tkRateComment" placeholder="${esc(t("tickets_comment"))}" style="margin-top:10px" />
       <div class="tk-actions"><button class="btn btn-primary sm" id="tkRateSend">${t("tickets_rate_send")}</button></div>`}
    </section>` : "";
  const quick=(d.quick_replies||[]).map((q,i)=>`<button type="button" class="mini" data-quick="${i}" title="استُخدم ${fmt(Number(q.uses)||0)} مرة">${esc(q.label)} <span style="opacity:.6">${fmt(Number(q.uses)||0)}</span></button>`).join("");
  const quickBar=quick?`<input class="inp" id="quickSearch" placeholder="ابحث في الردود الجاهزة" style="margin-bottom:8px" /><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px" id="quickWrap">${quick}</div>`:"";
  return head+`
  <section class="card pad fade">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
      <div><div style="font-weight:800;font-size:16px">#${esc(Number(x.local_num||x.num)||0)} · ${esc(x.title)}</div>
      <div style="color:var(--muted);font-size:12px;margin-top:6px">${esc(x.type_name)} · ${dateStr(x.created_at)}${x.channel_name?` · القناة: #${esc(x.channel_name)}`:""}${x.claimed_by?` · استلمها: ${esc(x.claimed_by)}`:` · لم تُستلم بعد`}${claimRoleNames.length?` · رتب الاستلام: ${esc(claimRoleNames.join("، "))}`:""}${x.claimed_by?` · ${t("tickets_claimed_by")}: ${esc(x.claimed_by)}`:""}${x.channel?"":` · <span style="color:var(--gold)">${t("tickets_no_channel")}</span>`}</div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">${tBadge(x)}${tPrio(x.priority)}</div>
    </div>
    ${x.desc?`<div style="margin-top:12px;font-size:13.5px;line-height:1.9;white-space:pre-wrap">${esc(x.desc)}</div>`:""}
    ${descBlock}
    ${answers?`<div style="margin-top:12px">${answers}</div>`:""}
    ${closed&&x.close_reason?`<p style="color:var(--gold);font-size:12.5px;margin:12px 0 0">${t("tickets_close_reason")}: ${esc(x.close_reason)}</p>`:""}
  </section>
  <section class="card pad fade" style="margin-top:12px">
    <div class="tk-thread">${thread||`<div class="sub">${t("tickets_no_msgs")}</div>`}</div>
    ${canReply?`<div style="margin-top:14px">
      ${quickBar}
      <textarea class="inp" id="tkReply" rows="3" placeholder="${esc(t("tickets_reply_ph"))}"></textarea>
      ${d.is_staff?`<label style="display:flex;gap:8px;align-items:center;font-size:12px;color:#ffd35c;margin-top:8px"><input type="checkbox" id="tkNote" /> ملاحظة داخلية للفريق فقط (ما يشوفها العضو)</label>`:""}
      <div class="tk-actions"><button class="btn btn-primary sm" id="tkReplySend">${t("tickets_reply")}</button></div>
    </div>`:`<p style="color:var(--muted);font-size:12.5px;margin:14px 0 0">${t("tickets_closed_note")}</p>`}
    <div class="tk-actions">${actions.join("")}${x.has_transcript?`<a class="btn btn-ghost sm" href="#/tickets/${esc(x.id)}/transcript">${t("tickets_view_transcript")}</a>`:""}<button class="btn btn-ghost sm" id="tkHtmlBtn">تنزيل الأرشيف (HTML)</button></div>
  </section>
  ${rating}`;
}
function viewTranscript(){
  const head=`<div class="head"><div><h2>${t("tickets_transcript")}</h2><p>${t("tickets_transcript_sub")}</p></div><a class="btn btn-ghost sm" href="#/tickets/${S.ticket?esc(S.ticket.ticket.id):""}">${t("tickets_back")}</a></div>`;
  if(!S.transcript) return head+'<div class="list"><div class="skel" style="height:260px"></div></div>';
  const d=S.transcript;
  return head+`<section class="card pad fade">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
      <div><div style="font-weight:800;font-size:15px">#${esc(Number(d.local_num||d.num)||0)} · ${esc(d.title)}</div>
      <div style="color:var(--muted);font-size:12px;margin-top:5px">${esc(d.type_name||"")} · ${esc(d.owner_name||"")} · ${dateStr(d.created_at)}${d.closed_at?" · "+t("tickets_status_closed"):""}</div></div>
    </div>
    <pre class="tk-trans">${esc(d.text||"")}</pre>
  </section>`;
}
function tkOpts(items, cur, emptyLabel){
  const none=`<option value="">${esc(emptyLabel||"—")}</option>`;
  return none+(items||[]).map(x=>`<option value="${esc(x.id)}" ${String(cur||"")===String(x.id)?"selected":""}>${esc(x.name)}</option>`).join("");
}
/* قائمة منسدلة مخصصة (بديل select الأصلي) */
function ddText(sel){
  const opts=[...sel.options];
  if(sel.multiple){
    const n=[...sel.selectedOptions].length;
    return n?("محدد: "+n):"لم تحدد شيئًا";
  }
  const cur=opts.find(o=>o.value===sel.value);
  return cur?cur.textContent:"اختر…";
}
function ddEnhance(sel){
  if(!sel||sel.dataset.dd||sel.type==="hidden") return;
  sel.dataset.dd="1";
  sel.style.display="none";
  const wrap=document.createElement("div");
  wrap.style.position="relative";
  const btn=document.createElement("button");
  btn.type="button";
  btn.className="inp";
  btn.style.cssText="width:100%;text-align:start;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;margin:0;transition:border-color .15s,box-shadow .15s";
  btn.onfocus=()=>{ btn.style.borderColor="var(--neon)"; btn.style.boxShadow="0 0 0 3px rgba(0,255,94,.12)"; };
  const lbl=document.createElement("span"); lbl.style.cssText="overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
  const car=document.createElement("span"); car.textContent="▾"; car.style.cssText="color:var(--muted);font-size:11px";
  btn.appendChild(lbl); btn.appendChild(car);
  const panel=document.createElement("div");
  panel.style.cssText="display:none;position:absolute;z-index:60;inset-inline-start:0;inset-inline-end:0;top:calc(100% + 6px);background:#0b1117;border:1px solid rgba(0,255,94,.35);border-radius:14px;padding:8px;box-shadow:0 18px 40px rgba(0,0,0,.65);max-height:260px;overflow:auto;font-family:inherit";
  const search=document.createElement("input");
  search.className="inp"; search.placeholder="بحث…";
  search.style.cssText="margin:0 0 6px;font-size:12px;padding:8px 10px";
  const list=document.createElement("div");
  const paint=()=>{
    lbl.textContent=ddText(sel);
    const q=(search.value||"").trim().toLowerCase();
    list.innerHTML="";
    [...sel.options].forEach(o=>{
      if(q&&!o.textContent.toLowerCase().includes(q)) return;
      const row=document.createElement("button");
      row.type="button";
      const isOn=sel.multiple?o.selected:(o.value===sel.value);
      row.style.cssText="display:flex;align-items:center;gap:8px;width:100%;text-align:start;border:1px solid "+(isOn?"rgba(0,255,94,.45)":"transparent")+";background:"+(isOn?"rgba(0,255,94,.10)":"none")+";color:"+(isOn?"var(--neon)":"#e6e9ef")+";font-family:inherit;font-size:12.5px;padding:9px 10px;border-radius:10px;cursor:pointer";
      row.onmouseenter=()=>{ if(!isOn) row.style.background="rgba(255,255,255,.05)"; };
      row.onmouseleave=()=>{ if(!isOn) row.style.background="none"; };
      if(sel.multiple){
        const cb=document.createElement("input"); cb.type="checkbox"; cb.checked=o.selected; cb.style.cssText="pointer-events:none";
        row.appendChild(cb);
      } else if(o.value===sel.value){
        const tick=document.createElement("span"); tick.innerHTML=SVG.check; tick.style.cssText="color:var(--neon)";
        row.appendChild(tick);
      }
      const tx=document.createElement("span"); tx.textContent=o.textContent||"—"; tx.style.flex="1";
      row.appendChild(tx);
      row.onclick=(e)=>{
        e.preventDefault(); e.stopPropagation();
        if(sel.multiple){ o.selected=!o.selected; paint(); sel.dispatchEvent(new Event("change",{bubbles:true})); }
        else { sel.value=o.value; paint(); close(); sel.dispatchEvent(new Event("change",{bubbles:true})); }
      };
      list.appendChild(row);
    });
  };
  const close=()=>{ panel.style.display="none"; btn.style.borderColor="var(--line)"; btn.style.boxShadow="none"; car.style.color="var(--muted)"; document.removeEventListener("click", onDoc, true); };
  const onDoc=(e)=>{ if(!wrap.contains(e.target)) close(); };
  btn.onclick=(e)=>{
    e.preventDefault(); e.stopPropagation();
    const open=panel.style.display==="none";
    if(open){ panel.style.display="block"; btn.style.borderColor="var(--neon)"; btn.style.boxShadow="0 0 0 3px rgba(0,255,94,.12)"; car.style.color="var(--neon)"; paint(); setTimeout(()=>document.addEventListener("click",onDoc,true),0); search.focus(); }
    else close();
  };
  search.addEventListener("input",paint);
  if(sel.options.length>8) panel.appendChild(search);
  panel.appendChild(list);
  wrap.appendChild(btn); wrap.appendChild(panel);
  sel.parentNode.insertBefore(wrap, sel.nextSibling);
  paint();
}
function ddEnhanceAll(root){
  (root||document).querySelectorAll("select").forEach(sel=>{ if(sel.closest(".dd-wrap")) return; ddEnhance(sel); });
}
function tkAssets(){ return S.tkAssets||{categories:[],channels:[],roles:[]}; }
function tkPanelDef(){
  return S.tkPanel || {mode:"buttons",title:"تذاكر الدعم",description:"اختر نوع التذكرة من الأسفل، وسنفتح لك تذكرة خاصة في هذا السيرفر.",channelId:null,welcome:{on:true,text:"أهلًا {user} 👋\nشكرًا لفتحك تذكرة {type} في {server}.\nفريق الدعم بيوصلك بأسرع وقت. رقم تذكرتك: #{number}"},pingRoles:{on:true,roleIds:[]},types:[{id:"support",name:"دعم عام",emoji:"🎫",description:"استفسار أو مشكلة عامة",order:1,categoryId:null,staffRoleIds:[],enabled:true}]};
}
function tkPanelPreview(){
  const p=tkPanelDef();
  const types=(p.types||[]).filter(x=>x.enabled!==false).sort((a,b)=>(a.order||0)-(b.order||0));
  const idn=p.identity||{};
  const accent=idn.color!=null?"#"+Number(idn.color).toString(16).padStart(6,"0"):"#5865f2";
  const head=`<div style="background:#313338;border-radius:10px;padding:14px;border:1px solid #1e1f22;border-inline-start:4px solid ${accent}">
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><span style="width:26px;height:26px;border-radius:50%;background:#5865f2;display:inline-block"></span><b style="color:#fff;font-size:13px">PromoBot <span style="background:#5865f2;color:#fff;font-size:9px;padding:1px 4px;border-radius:3px;vertical-align:middle">APP</span></b></div>
    <div style="color:#f2f3f5;font-weight:700;font-size:15px;margin-bottom:6px">${esc(p.title||"")}</div>
    <div style="color:#dbdee1;font-size:12.5px;line-height:1.8;white-space:pre-wrap;margin-bottom:12px">${esc(p.description||"")}</div>`;
  const body = p.mode==="select"
    ? `<div style="background:#2b2d31;border:1px solid #1e1f22;border-radius:8px;padding:10px 12px;color:#b5bac1;font-size:12.5px">اختر نوع التذكرة… ▾</div>
       <div style="margin-top:8px;display:grid;gap:4px">${types.map(t=>`<div style="color:#dbdee1;font-size:12px"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></svg> <b>${esc(t.name)}</b>${t.description?` <span style="color:#949ba4">— ${esc(t.description)}</span>`:""}</div>`).join("")}</div>`
    : `<div style="display:flex;flex-wrap:wrap;gap:8px">${types.map((t,i)=>`<span style="background:${i===0?"#5865f2":"#4e5058"};color:#fff;border-radius:4px;padding:7px 12px;font-size:12.5px"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></svg> ${esc(t.name)}</span>`).join("")}</div>`;
  const welcome = p.welcome && p.welcome.on
    ? `<div style="margin-top:14px;background:#313338;border-radius:10px;padding:12px;border:1px solid #1e1f22">
         <div style="color:#f2f3f5;font-size:12.5px;white-space:pre-wrap;line-height:1.9">${esc(String(p.welcome.text||"").replace("{user}","@العضو").replace("{server}","PromoBot").replace("{type}","دعم عام").replace("{number}","12"))}</div>
         ${p.pingRoles&&p.pingRoles.on?`<div style="margin-top:8px;color:#5865f2;font-size:12px">@فريق الدعم</div>`:""}
       </div>`
    : "";
  const foot=(idn.footer||idn.imageUrl)?`<div style="margin-top:10px;background:#313338;border-radius:10px;padding:10px 12px;border:1px solid #1e1f22">${idn.imageUrl?`<div style="height:60px;border-radius:6px;background:#1e1f22;background-image:url('${esc(idn.imageUrl)}');background-size:cover;background-position:center;margin-bottom:8px"></div>`:""}${idn.footer?`<div style="color:#949ba4;font-size:11px">${esc(idn.footer)}</div>`:""}</div>`:"";
  return head+body+`</div>`+welcome+foot;
}
function viewTkStaffTop(){
  const d=S.tkTopStaff||{top:[],me:null,total:0};
  if(!S.protGuild) return "";
  const me=d.me;
  const rows=(d.top||[]).map((x,i)=>`<div class="card" style="display:flex;align-items:center;gap:10px;padding:9px 11px;margin-bottom:6px;${i===0?"border-color:rgba(255,211,92,.5);background:rgba(255,211,92,.06)":""}">
    <b style="width:22px;color:${i===0?"#ffd35c":"var(--muted)"};font-size:12px">${i+1}</b>
    ${x.avatar?`<img src="${esc(x.avatar)}" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover" />`:`<span style="width:26px;height:26px;border-radius:50%;background:#1c2430;display:inline-block"></span>`}
    <button type="button" class="mini" data-staff-filter="${esc(x.name||x.user_id)}" style="flex:1;text-align:start;background:none;border:0;color:inherit;font-size:12.5px;cursor:pointer">${esc(x.name||x.user_id)}</button>
    <span style="font-size:11.5px;color:var(--neon)">${fmt(x.points)} نقطة</span>
    <span style="font-size:11px;color:var(--muted)">${fmt(x.claims)} تذكرة</span>
  </div>`).join("");
  return `<section class="card pad fade" style="margin-top:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <b style="font-size:14px">توب ستاف (${fmt(d.total||0)} عضو)</b>
      ${me?`<span style="font-size:11.5px;color:var(--muted)">نقاطك: <b style="color:var(--neon)">${fmt(me.points)}</b> · ترتيبك #${fmt(me.rank)}</span>`:""}
    </div>
    <div style="margin-top:10px">${rows||`<div class="sub" style="font-size:12px">ما فيه نقاط مسجّلة بعد لهذا السيرفر.</div>`}</div>
  </section>`;
}
function viewTkPanel(){
  const p=tkPanelDef();
  const chs=((tkAssets().channels)||[]).filter(c=>c.type==null||[0,5,15].includes(Number(c.type)));
  const roles=(tkAssets().roles)||[];
  const modeBtn=(v,label)=>`<button type="button" class="btn ${p.mode===v?"btn-primary":"btn-ghost"} sm" data-tp-mode="${v}">${label}</button>`;
  const typeRows=(p.types||[]).map((t,i)=>`<div class="card pad" style="margin-bottom:8px" data-tp-type="${i}">
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">
      <div style="width:70px"><label class="lbl">إيموجي</label><input class="inp" data-tp-f="emoji" value="${esc(t.emoji||"")}" maxlength="8" style="margin:0" /></div>
      <div style="flex:2;min-width:150px"><label class="lbl">الاسم</label><input class="inp" data-tp-f="name" value="${esc(t.name||"")}" maxlength="80" style="margin:0" /></div>
      <div style="width:90px"><label class="lbl">الترتيب</label><input class="inp" data-tp-f="order" type="number" min="1" value="${Number(t.order)||i+1}" style="margin:0" /></div>
      <div style="flex:2;min-width:160px"><label class="lbl">الفئة (category)</label><select class="inp" data-tp-f="categoryId" style="margin:0">${tkOpts(tkAssets().categories,t.categoryId,"— بدون —")}</select></div>
      <button type="button" class="btn btn-ghost sm" data-tp-del="${i}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">حذف</button>
    </div>
    <label class="lbl" style="margin-top:8px">الوصف (يظهر في القائمة المنسدلة / تحت اللوحة)</label>
    <input class="inp" data-tp-f="description" value="${esc(t.description||"")}" maxlength="120" />
    <label class="lbl">رتب الدعم لهذا النوع (متعددة)</label>
    <select class="inp" data-tp-f="staffRoleIds" multiple size="3">${roles.map(r=>`<option value="${esc(r.id)}" ${(t.staffRoleIds||[]).includes(String(r.id))?"selected":""}>${esc(r.name)}</option>`).join("")}</select>
    <label class="lbl">وسوم النوع (افصل بفاصلة)</label>
    <input class="inp" data-tp-f="tags" value="${esc((t.tags||[]).join(", "))}" placeholder="مثال: دفع, شكوى" maxlength="300" />
    ${(t.tags&&t.tags.length)?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${t.tags.map(g=>`<span style="font-size:11px;padding:3px 8px;border-radius:99px;border:1px solid var(--line);color:var(--muted)">${esc(g)}</span>`).join("")}</div>`:""}
    <label class="lbl" style="margin-top:10px">أسئلة هذا النوع</label>
    <div data-tp-qwrap="${i}">
      ${(t.questions||[]).map((q,qi)=>{
        const kind=(q&&q.kind)||"text"; const opts=(q&&Array.isArray(q.options))?q.options.join(", "):"";
        return `<div data-tp-q="${i}-${qi}" style="border:1px solid var(--line);border-radius:10px;padding:8px;margin-bottom:6px">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <input class="inp" data-tpq-f="q" value="${esc((q&&q.q)||"")}" placeholder="نص السؤال" maxlength="160" style="flex:2;min-width:140px;margin:0" />
            <select class="inp" data-tpq-f="kind" style="width:120px;margin:0">${[["text","نص"],["paragraph","فقرة"],["select","قائمة"],["checkbox","موافقة"]].map(([v,n])=>`<option value="${v}" ${kind===v?"selected":""}>${n}</option>`).join("")}</select>
            <label style="display:flex;gap:6px;align-items:center;font-size:11.5px;color:var(--muted)"><input type="checkbox" data-tpq-f="required" ${(q&&q.required)===false?"":"checked"} /> مطلوب</label>
            <button type="button" class="btn btn-ghost sm" data-tpq-del="${i}-${qi}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b;padding:4px 8px">×</button>
          </div>
          <input class="inp" data-tpq-f="options" value="${esc(opts)}" placeholder="خيارات القائمة (افصل بفاصلة) — تظهر فقط لنوع قائمة" style="margin-top:6px;display:${kind==="select"?"block":"none"}" />
        </div>`;
      }).join("")}
    </div>
    <button type="button" class="btn btn-ghost sm" data-tpq-add="${i}">+ سؤال</button>
  </div>`).join("");
  return `<section class="card pad fade" style="margin-top:18px">
    <b style="font-size:15px">لوحة التذاكر (هذا السيرفر فقط)</b>
    <div class="sub" style="margin:6px 0 12px;font-size:11.5px">شكل لوحة الفتح، ورسالة الترحيب، واستدعاء الرتب، وأنواع التذاكر. الحفظ لا يمسح أي حقل ما عدّلته.</div>
    <label class="lbl">شكل اللوحة</label>
    <div class="tk-actions" style="margin-bottom:10px">${modeBtn("buttons","أزرار")}${modeBtn("select","قائمة منسدلة")}</div>
    <label class="lbl">عنوان اللوحة</label><input class="inp" id="tpTitle" value="${esc(p.title||"")}" maxlength="100" />
    <label class="lbl">وصف اللوحة</label><textarea class="inp" id="tpDesc" rows="2" maxlength="500">${esc(p.description||"")}</textarea>
    ${(!chs.length&&!roles.length)?`<div style="font-size:11.5px;color:#ffb3b3;margin-bottom:6px">قوائم السيرفر ما وصلت (رتب/قنوات).${S.tkAssetsState==="error"?` سبب الرفض: ${esc(S.tkAssetsErr||"غير معروف")}.`:""}${S.tkDenyReason?` (${esc(S.tkDenyReason)})`:""}</div>${S.tkDiagHtml?`<div style="font-size:11.5px;background:#0b1117;border:1px solid var(--line);border-radius:10px;padding:9px;margin-bottom:6px;color:#c9d4e2">${S.tkDiagHtml}</div>`:""}`:""}
    <label class="lbl">قناة نشر اللوحة</label><select class="inp" id="tpChannel">${tkOpts(chs,p.channelId,"— بدون —")}</select>
    <label class="lbl">قناة الأرشيف (HTML عند الإغلاق)</label><select class="inp" id="tpArchive">${tkOpts(chs,(p.settings&&p.settings.archiveChannelId)||"","— بدون — (يستخدم قناة اللوق)")}</select>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px"><input type="checkbox" id="tpWelcomeOn" ${p.welcome&&p.welcome.on?"checked":""} /> رسالة ترحيب داخل التذكرة</label>
      <textarea class="inp" id="tpWelcomeText" rows="4" maxlength="1500" style="margin-top:8px">${esc((p.welcome&&p.welcome.text)||"")}</textarea>
      <div class="sub" style="font-size:11px;margin-top:6px">متغيرات: {user} العضو · {server} السيرفر · {type} نوع التذكرة · {number} رقم التذكرة</div>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px"><input type="checkbox" id="tpPingOn" ${p.pingRoles&&p.pingRoles.on?"checked":""} /> استدعاء رتبة الفريق عند فتح التذكرة</label>
      <select class="inp" id="tpPingRoles" multiple size="4" style="margin-top:8px">${roles.map(r=>`<option value="${esc(r.id)}" ${(p.pingRoles&&(p.pingRoles.roleIds||[]).includes(String(r.id)))?"selected":""}>${esc(r.name)}</option>`).join("")}</select>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">هوية اللوحة</b>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:flex-end">
        <div style="width:110px"><label class="lbl">اللون</label><input class="inp" id="tpColor" type="color" value="${p.identity&&p.identity.color!=null?"#"+Number(p.identity.color).toString(16).padStart(6,"0"):"#00ff5e"}" style="height:40px;padding:4px" /></div>
        <div style="flex:2;min-width:160px"><label class="lbl">التذييل</label><input class="inp" id="tpFooter" value="${esc((p.identity&&p.identity.footer)||"")}" maxlength="120" placeholder="مثال: PromoBot — دعم ٢٤ ساعة" /></div>
        <div style="flex:2;min-width:180px"><label class="lbl">رابط صورة</label><input class="inp" id="tpImage" value="${esc((p.identity&&p.identity.imageUrl)||"")}" placeholder="https://..." /></div>
      </div>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">طلب الإغلاق والتوزيع</b>
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px;margin-top:8px"><input type="checkbox" id="tpCrOn" ${(p.settings&&p.settings.closeRequest&&p.settings.closeRequest.on)?"checked":""} /> السماح للعضو بطلب إغلاق التذكرة</label>
      <div style="width:180px;margin-top:8px"><label class="lbl">مهلة الطلب (دقيقة)</label><input class="inp" id="tpCrMin" type="number" min="1" max="1440" value="${Number((p.settings&&p.settings.closeRequest&&p.settings.closeRequest.timeoutMin)||60)}" /></div>
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px;margin-top:10px"><input type="checkbox" id="tpRrOn" ${(p.settings&&p.settings.roundRobin&&p.settings.roundRobin.on)?"checked":""} /> توزيع دوري على رتب الفريق</label>
      <select class="inp" id="tpRrRoles" multiple size="3" style="margin-top:8px">${roles.map(r=>`<option value="${esc(r.id)}" ${(p.settings&&p.settings.roundRobin&&(p.settings.roundRobin.roleIds||[]).includes(String(r.id)))?"selected":""}>${esc(r.name)}</option>`).join("")}</select>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">تذكيرات</b>
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px;margin-top:8px"><input type="checkbox" id="tpRemOn" ${(p.settings&&p.settings.remindersOn)?"checked":""} /> تفعيل التذكيرات (تحتاج كرون على البوت)</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <div style="flex:1;min-width:150px"><label class="lbl">تحذير قبل الإغلاق التلقائي (دقيقة)</label><input class="inp" id="tpRemWarn" type="number" min="0" max="1440" value="${Number((p.settings&&p.settings.warnBeforeCloseMin)||0)}" /></div>
        <div style="flex:1;min-width:150px"><label class="lbl">تذكير أول رد (دقيقة)</label><input class="inp" id="tpRemFirst" type="number" min="0" max="1440" value="${Number((p.settings&&p.settings.firstReplyRemindMin)||0)}" /></div>
        <div style="flex:1;min-width:150px"><label class="lbl">تذكير تذكرة راكدة (ساعة)</label><input class="inp" id="tpRemStale" type="number" min="0" max="720" value="${Number((p.settings&&p.settings.staleRemindHours)||0)}" /></div>
      </div>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">أنواع التذاكر</b>
      <div style="margin-top:10px">${typeRows||`<div class="sub" style="font-size:12px">ما فيه أنواع — أضف نوعًا.</div>`}</div>
      <button type="button" class="btn btn-ghost sm" id="tpTypeAdd">+ إضافة نوع</button>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">معاينة حية</b>
      <div style="margin-top:10px">${tkPanelPreview()}</div>
    </div>
    <div class="tk-actions"><button class="btn btn-primary" id="tpSave">حفظ</button><button class="btn btn-ghost" id="tpPublish">نشر / تحديث اللوحة</button><span id="tpOut" style="font-size:12px;color:var(--muted)"></span></div>
  </section>`;
}
function guildAdminSel(){
  const g=(S.guilds||[]).find(x=>String(x.id)===String(S.protGuild||""));
  return !!(g && (g.admin || g.manage));
}
function viewAdminTickets(){
  const head=`<div class="head"><div><h2>${t("tickets_admin")}</h2><p>تذاكر السيرفر المحدد فقط — ${esc((((S.guilds||[]).find(x=>String(x.id)===String(S.protGuild)))||{}).name||"—")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  if(!S.protGuild) return head+`<section class="card pad fade">
    <b style="font-size:14px">ما فيه سيرفر محدد الآن</b>
    <div style="font-size:12.5px;color:var(--muted);margin-top:8px;line-height:2">تذاكر الأدمن تعرض تذاكر سيرفر واحد فقط — السيرفر المحدد في الداشبورد. حدّده بهذي الخطوات:</div>
    <div style="margin-top:12px;display:grid;gap:8px">
      <div class="card pad" style="display:flex;gap:10px;align-items:center"><b style="color:var(--neon)">١</b><span style="font-size:12.5px">افتح صفحة «السيرفرات».</span></div>
      <div class="card pad" style="display:flex;gap:10px;align-items:center"><b style="color:var(--neon)">٢</b><span style="font-size:12.5px">اختر سيرفرك واضغط «إدارة».</span></div>
      <div class="card pad" style="display:flex;gap:10px;align-items:center"><b style="color:var(--neon)">٣</b><span style="font-size:12.5px">ارجع إلى «إدارة التذاكر» من القائمة — تظهر تذاكر هذا السيرفر فقط.</span></div>
    </div>
    <div style="margin-top:14px"><a class="btn btn-primary" href="#/servers">اذهب إلى السيرفرات</a></div>
  </section>`;
  if(S.tkDenied) return head+`<div class="card empty" style="text-align:center">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية إدارة (Administrator أو Manage Server) في هذا السيرفر.</p>
    ${(()=>{const r=String(S.tkDenyReason||"");const map={owner:"مالك البوت",guild_owner:"مالك السيرفر",oauth_perms:"صلاحية إدارية من ديسكورد (Administrator/Manage Server)",computed_perms:"صلاحية إدارية محسوبة من البوت",no_admin_perms:"حسابك ما عنده Administrator ولا Manage Server في هذا السيرفر",computed_no_perms:"حسابك ما عنده Administrator ولا Manage Server (فحص البوت)",not_in_guild:"حسابك مو عضو في هذا السيرفر",no_oauth_token:"جلسة ديسكورد قديمة — سجّل دخول من جديد"};const txt=map[r]||(r.indexOf("perm_check_failed")===0?"تعذّر فحص الصلاحيات عبر البوت ("+r+")":r?("سبب الرفض: "+r):"تعذّر تحديد سبب الرفض");return `<p style="color:var(--muted);font-size:11px;margin:0 0 12px">${esc(txt)} · الرمز: ${esc(r||"—")}</p>`;})()}
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a></div>`;
  const st=S.tkStats||{};
  const stats=`<div class="land-stats" style="margin-bottom:12px">
    <div class="card"><b>${fmt(st.open||0)}</b><span>${t("tickets_status_open")}</span></div>
    <div class="card"><b>${fmt(st.claimed||0)}</b><span>${t("tickets_status_claimed")}</span></div>
    <div class="card"><b>${fmt(st.closed||0)}</b><span>${t("tickets_status_closed")}</span></div>
  </div>`;
  const filters=`<section class="card pad fade" style="margin-bottom:12px">
    <div class="tk-type" id="tkFilters">${["","open","claimed","closed"].map(s=>`<button type="button" data-st="${s}" class="${(S.tkFilter||"")===s?"on":""}">${s?t(T_STATUS[s]):t("tickets_all_status")}</button>`).join("")}</div>
    <div style="display:flex;gap:8px;margin-top:10px"><input class="inp" id="tkSearch" placeholder="${esc(t("tickets_search"))}" value="${esc(S.tkQuery||"")}" style="margin:0" />
    <button class="btn btn-ghost sm" id="tkSearchBtn">${t("tickets_search")}</button></div>
  </section>`;
  const rows=(S.tkAdmin||[]).map(x=>`<a class="card fade" href="#/tickets/${esc(x.id)}" style="display:block;text-decoration:none;color:inherit;margin-bottom:8px">
    <div class="tk-row"><div style="min-width:0">
      <div class="tk-t">#${esc(x.num)} · ${esc(x.title)}</div>
      <div class="tk-m">${esc(x.owner_name)} (${esc(x.owner_id)}) · ${esc(x.type_name)} · ${dateStr(x.updated_at)}${x.claimed_by?` · ${esc(x.claimed_by)}`:""}${x.deleted?" · "+t("tickets_deleted"):""}</div>
    </div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${tBadge(x)}${tPrio(x.priority)}</div></div></a>`).join("");
  const list=rows||`<div class="card empty">${t("tickets_empty")}</div>`;
  const c=S.tkCfgFull||{types:[]};
  const types=(c.types||[]).map((ty,ti)=>`
    <div class="card pad fade" style="margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <b style="font-size:14px">${esc(ty.name||"")}</b>
        <button class="mini" data-deltype="${ti}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("tickets_remove_type")}</button>
      </div>
      <label class="lbl">${t("tickets_type_name")}</label><input class="inp" data-type-name="${ti}" value="${esc(ty.name||"")}" />
      <label class="lbl">${t("tickets_category_id")}</label><select class="inp" data-type-cat="${ti}">${tkOpts(tkAssets().categories, ty.categoryId, t("tickets_no_category"))}</select>
      <label class="lbl">${t("tickets_staff_role")}</label><select class="inp" data-type-role="${ti}">${tkOpts(tkAssets().roles, ty.staffRoleId, t("tickets_no_role"))}</select>
      <label class="lbl">${t("tickets_type_welcome")}</label><textarea class="inp" data-type-welcome="${ti}" rows="2" placeholder="${esc(t("tickets_type_welcome_ph"))}">${esc(ty.welcome||"")}</textarea>
      <label class="lbl">${t("tickets_panel_label")}</label><input class="inp" data-type-plabel="${ti}" value="${esc(ty.panelLabel||"")}" placeholder="${esc(t("tickets_panel_label_ph"))}" />
      <label class="lbl">${t("tickets_panel_emoji")}</label><input class="inp" data-type-pemoji="${ti}" value="${esc(ty.panelEmoji||"")}" placeholder="🎫" />
      <label class="lbl">${t("tickets_panel_optdesc")}</label><input class="inp" data-type-pdesc="${ti}" value="${esc(ty.panelDesc||"")}" placeholder="${esc(t("tickets_panel_optdesc_ph"))}" />
      <label class="lbl">${t("tickets_default_prio")}</label>
      <select class="inp" data-type-prio="${ti}">${["low","normal","high","urgent"].map(p=>`<option value="${p}" ${ty.defaultPriority===p?"selected":""}>${t("prio_"+p)}</option>`).join("")}</select>
      <label class="lbl">${t("tickets_questions")}</label>
      ${(ty.questions||[]).map((q,qi)=>`<div style="border:1px solid var(--line);border-radius:12px;padding:10px;margin-bottom:8px">
        <div style="display:flex;gap:6px;align-items:center">
          <input class="inp" data-q-label="${ti}-${qi}" value="${esc(q.q||"")}" placeholder="${esc(t("tickets_question"))}" style="margin:0" />
          <button class="mini" data-delq="${ti}-${qi}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">×</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:8px;align-items:center">
          <select class="inp" data-q-kind="${ti}-${qi}" style="margin:0;max-width:140px">
            <option value="text" ${q.kind!=="select"?"selected":""}>${t("tickets_q_text")}</option>
            <option value="select" ${q.kind==="select"?"selected":""}>${t("tickets_q_select")}</option>
          </select>
          <input class="inp" data-q-opts="${ti}-${qi}" value="${esc((q.options||[]).join(", "))}" placeholder="${esc(t("tickets_q_options"))}" style="margin:0" />
          <label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted);white-space:nowrap"><input type="checkbox" data-q-req="${ti}-${qi}" ${q.required===false?"":"checked"} />${t("tickets_q_required")}</label>
        </div>
      </div>`).join("")}
      <button class="mini" data-addq="${ti}">+ ${t("tickets_add_question")}</button>
    </div>`).join("");
  const assetsState=(S.tkAssetsState||"");
  const ac=(tkAssets().categories||[]).length, ar=(tkAssets().roles||[]).length, ach=(tkAssets().channels||[]).length;
  const assetsBar=`<div class="card pad" style="margin-bottom:10px;font-size:11.5px;color:var(--muted);display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <span>قوائم السيرفر: الفئات ${fmt(ac)} · الرتب ${fmt(ar)} · القنوات ${fmt(ach)}</span>
    ${assetsState==="loading"?"<span style=\"color:var(--gold)\">جاري تحميل القنوات والرتب…</span>":""}
    ${assetsState==="error"?`<span style="color:#ffb3b3">فشل التحميل (${esc(S.tkAssetsErr||"")})</span>`:""}
    <button type="button" class="btn btn-ghost sm" id="tkAssetsReload">إعادة تحميل القوائم</button>
    <button type="button" class="btn btn-ghost sm" id="tkDiagBtn">فحص القوائم</button>
  </div>
  <pre id="tkDiagOut" style="display:none;white-space:pre-wrap;font-size:11px;line-height:1.8;background:#0b1117;border:1px solid var(--line);border-radius:10px;padding:10px;margin:0 0 10px;color:#c9d4e2;direction:ltr;text-align:left"></pre>`;
  const settings=`<section class="card pad fade" style="margin-top:14px">
    <b style="font-size:15px">${t("tickets_settings")}</b>
    ${assetsBar}
    <p style="color:var(--muted);font-size:12px;margin:8px 0 0">${t("tickets_guild_from_dash")}: <b style="color:var(--neon)">${esc(((S.guilds||[]).find(g=>g.id===S.protGuild)||{}).name || S.protGuild || t("tickets_pick_server_short"))}</b></p>
    ${(c.guildId&&S.protGuild&&String(c.guildId)!==String(S.protGuild))?`<p style="color:var(--gold);font-size:12px;margin:6px 0 0">${t("tickets_guild_switch_warn")}: <b>${esc(((S.guilds||[]).find(g=>g.id===c.guildId)||{}).name||c.guildId)}</b> ← <b>${esc(((S.guilds||[]).find(g=>g.id===S.protGuild)||{}).name||S.protGuild)}</b></p>`:""}
    <label class="lbl">${t("tickets_category_id")}</label><select class="inp" id="tkCfgCat">${tkOpts(tkAssets().categories, c.categoryId, t("tickets_no_category"))}</select>
    <label class="lbl">${t("tickets_staff_role")}</label><select class="inp" id="tkCfgRole">${tkOpts(tkAssets().roles, c.staffRoleId, t("tickets_no_role"))}</select>
    <label class="lbl">${t("tickets_log_channel")}</label><select class="inp" id="tkCfgLog">${tkOpts(tkAssets().channels, c.logChannelId, t("tickets_no_log"))}</select>
    <div style="display:flex;gap:8px">
      <div style="flex:1"><label class="lbl">${t("tickets_max_open")}</label><input class="inp" id="tkCfgMax" type="number" min="1" max="20" value="${Number(c.maxOpen)||3}" /></div>
      <div style="flex:1"><label class="lbl">${t("tickets_cooldown_s")}</label><input class="inp" id="tkCfgCool" type="number" min="0" value="${Number(c.cooldownSec)||0}" /></div>
      <div style="flex:1"><label class="lbl">${t("tickets_autoclose_h")}</label><input class="inp" id="tkCfgAuto" type="number" min="0" value="${Number(c.autoCloseHours)||0}" /></div>
    </div>
    <label class="lbl">${t("tickets_name_pattern")}</label><input class="inp" id="tkCfgName" value="${esc(c.namePattern||"ticket-{number}-{user}-{staff}")}" placeholder="ticket-{number}-{user}-{staff}" />
    <div class="sub" style="font-size:11px;margin-top:4px">متغيرات: {number} رقم التذكرة · {user} اسم صاحب التذكرة · {staff} اسم من استلمها (يمتلئ بعد الاستلام، ويُعاد تسمية القناة عنده). الافتراضي: ticket-{number}-{user}-{staff}</div>
    <label class="lbl">${t("tickets_welcome")}</label><textarea class="inp" id="tkCfgWelcome" rows="3">${esc(c.welcome||"")}</textarea>
    <label class="lbl">${t("tickets_blacklist")}</label><textarea class="inp" id="tkCfgBlack" rows="3" placeholder="${esc(t("tickets_blacklist_hint"))}">${esc((c.blacklist||[]).join("\n"))}</textarea>
    <label class="lbl">${t("tickets_quick_replies")}</label>
    <textarea class="inp" id="tkCfgQuick" rows="4" placeholder="${esc(t("tickets_quick_hint"))}">${esc((c.quickReplies||[]).map(q=>q.label+" | "+q.text).join("\n"))}</textarea>
    <label class="lbl">${t("tickets_panel_style")}</label><select class="inp" id="tkCfgPStyle">
      <option value="embed" ${(c.panelStyle||"embed")==="embed"?"selected":""}>${t("tickets_style_embed")}</option>
      <option value="plain" ${c.panelStyle==="plain"?"selected":""}>${t("tickets_style_plain")}</option>
    </select>
    <div style="display:flex;gap:8px;align-items:flex-end">
      <div><label class="lbl">${t("tickets_panel_color")}</label><input class="inp" id="tkCfgPColor" type="color" value="${esc(c.panelColor||"#00ff5e")}" style="width:90px;padding:4px;height:42px" /></div>
      <div style="flex:1"><label class="lbl">${t("tickets_panel_image")}</label><input class="inp" id="tkCfgPImage" value="${esc(c.panelImage||"")}" placeholder="https://…" /></div>
    </div>
    <div style="display:flex;gap:8px">
      <div style="flex:1"><label class="lbl">${t("tickets_panel_thumb")}</label><input class="inp" id="tkCfgPThumb" value="${esc(c.panelThumb||"")}" placeholder="https://…" /></div>
      <div style="flex:1"><label class="lbl">${t("tickets_panel_footer")}</label><input class="inp" id="tkCfgPFooter" value="${esc(c.panelFooter||"")}" /></div>
    </div>
    <label class="lbl">${t("tickets_panel_channel")}</label><select class="inp" id="tkCfgPanel">${tkOpts(tkAssets().channels, c.panelChannelId, t("tickets_no_panel_channel"))}</select>
    <label class="lbl">${t("tickets_panel_mode")}</label><select class="inp" id="tkCfgMode">
      <option value="buttons" ${(c.panelMode||"buttons")==="buttons"?"selected":""}>${t("tickets_mode_buttons")}</option>
      <option value="select" ${c.panelMode==="select"?"selected":""}>${t("tickets_mode_select")}</option>
    </select>
    <label class="lbl">${t("tickets_panel_title")}</label><input class="inp" id="tkCfgPTitle" value="${esc(c.panelTitle||"")}" />
    <label class="lbl">${t("tickets_panel_desc")}</label><textarea class="inp" id="tkCfgPDesc" rows="3">${esc(c.panelDesc||"")}</textarea>
    <div class="tk-actions"><button class="btn btn-primary sm" id="tkCfgSave">${t("save_btn")}</button><button class="btn btn-ghost sm" id="tkPanelPublish">${t("tickets_publish_panel")}</button><button class="btn btn-ghost sm" id="tkTypeAdd">+ ${t("tickets_add_type")}</button></div>
  </section>`;
  return head+viewTkStaffTop()+viewInbox(true,true)+viewTkPanel()+`<div class="head" style="margin-top:18px"><div><h2>${t("tickets_types")}</h2><p>${t("tickets_types_sub")}</p></div></div>`+types+settings;
}
