"""الأدمن: تسمية عربية لكل أنواع سطر السجل اللي يكتبها الوركر."""
import re

APP = "assets/app.81d8f2cf-1z.js"
t = open(APP, encoding="utf-8").read()
orig = t

OLD = ('const JOBK=k=>JOBM({transfer_blocked:"محاولة تحويل بين أعضاء",credits_spend:"خصم دايموند",'
       'credits_grant:"منح دايموند",prem_grant:"منح بريميوم",project_grant:"منح مشروع",xp_give:"تعديل خبرة",'
       'mail_send:"إرسال بريد",feature_grant:"منح ميزة",code_redeem:"استرداد كود"},k);')

NEW = ('const JOBK=k=>JOBM({transfer_blocked:"محاولة تحويل بين أعضاء",credits_spend:"خصم دايموند",'
       'credits_grant:"منح دايموند",diamonds_grant:"منح دايموند",prem_grant:"منح بريميوم",'
       'project_grant:"منح مشروع",xp_give:"تعديل خبرة",mail_send:"إرسال بريد",feature_grant:"منح ميزة",'
       'code_redeem:"استرداد كود",automod_test:"اختبار أوتومود",dev_role:"رتبة مطوّر",feat_save:"حفظ ميزة",'
       'form_submit:"إرسال استمارة",mod_save:"حفظ إعدادات إشراف",perm_audit:"تدقيق صلاحيات",'
       'remind_add:"إضافة تذكير",remind_del:"حذف تذكير",seller_set:"حالة بائع",shop_buy:"شراء من المتجر",'
       'store_buy:"شراء من المتجر",tax:"ضريبة"},k);')

if OLD in t:
    t = t.replace(OLD, NEW, 1)
    print("JOBK map: extended")
elif NEW in t:
    print("JOBK map: already extended")
else:
    print("JOBK map: NOT FOUND")

if t != orig:
    open(APP, "w", encoding="utf-8").write(t)
    print(APP + ": written")

for page in ["index.html", "ar/index.html", "en/index.html"]:
    h = open(page, encoding="utf-8").read()
    h2 = re.sub(r"(/assets/app\.81d8f2cf-1z\.js\?v=)10\b", r"\g<1>11", h)
    if h2 != h:
        open(page, "w", encoding="utf-8").write(h2)
        print(page + ": app -1z bumped to v11")
    else:
        print(page + ": no bump needed")
