"""الأدمن: بلايسهولدر عربي لحقل آيدي الحساب، وسطر السجل بتسمية عربية وفاصل."""
import re

APP = "assets/app.81d8f2cf-1z.js"

t = open(APP, encoding="utf-8").read()
orig = t

# 1) حقل آيدي الحساب في كرت البريميوم: بلا رقم محقون، بلايسهولدر عربي
old_in = '<input class="inp" id="apUser" inputmode="numeric" autocomplete="off" placeholder="123456789012345678" />'
new_in = '<input class="inp" id="apUser" inputmode="numeric" autocomplete="off" placeholder="الصق آيدي الحساب" />'
if old_in in t:
    t = t.replace(old_in, new_in, 1)
    print("apUser placeholder: replaced")
elif new_in in t:
    print("apUser placeholder: already done")
else:
    print("apUser placeholder: NOT FOUND")

# 2) سطر آخر العمليات: تسمية عربية + فاصل + سبب عربي
old_row = '<span>${j.kind}</span><b style="font-size:11px;color:${j.status==="failed"?"var(--danger)":(j.status==="done"?"var(--neon)":"var(--muted)")}">${j.status}${j.error?" · "+j.error:""}</b>'
new_row = '<span>${JOBK(j.kind)}</span><b style="font-size:11px;color:${j.status==="failed"||j.status==="blocked"?"var(--danger)":(j.status==="done"?"var(--neon)":"var(--muted)")}">— ${JOBS(j.status)}${j.error?" ("+JOBE(j.error)+")":""}</b>'

helpers = (
    'const JOBM=(m,k)=>m[k]||k;'
    'const JOBK=k=>JOBM({transfer_blocked:"محاولة تحويل بين أعضاء",credits_spend:"خصم دايموند",'
    'credits_grant:"منح دايموند",prem_grant:"منح بريميوم",project_grant:"منح مشروع",xp_give:"تعديل خبرة",'
    'mail_send:"إرسال بريد",feature_grant:"منح ميزة",code_redeem:"استرداد كود"},k);'
    'const JOBS=s=>JOBM({done:"تمّت",failed:"فشلت",blocked:"مرفوضة",pending:"بالانتظار",queued:"بالانتظار",running:"جارية"},s);'
    'const JOBE=e=>JOBM({member_transfer_not_supported:"غير مدعومة بعد",insufficient:"الرصيد ما يكفي",'
    'bot_unreachable:"البوت ما رد"},e);'
)

if old_row in t:
    t = t.replace(old_row, new_row, 1)
    t = t.replace("  const jobs=(S.adminJobs||[])", "  " + helpers + "\n  const jobs=(S.adminJobs||[])", 1)
    print("jobs row: replaced")
elif "JOBK(j.kind)" in t:
    print("jobs row: already done")
else:
    print("jobs row: NOT FOUND")

if t != orig:
    open(APP, "w", encoding="utf-8").write(t)
    print(APP + ": written")

# 3) رفع نسخة الملف في الصفحات الثلاث
for page in ["index.html", "ar/index.html", "en/index.html"]:
    h = open(page, encoding="utf-8").read()
    h2 = re.sub(r"(/assets/app\.81d8f2cf-1z\.js\?v=)9\b", r"\g<1>10", h)
    if h2 != h:
        open(page, "w", encoding="utf-8").write(h2)
        print(page + ": app -1z bumped to v10")
    else:
        print(page + ": no bump needed")
