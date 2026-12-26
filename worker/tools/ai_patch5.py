#!/usr/bin/env python3
"""PromoBot AI: Arabic-only + banned endings in the prompt, temperature 0.6, ticket number instruction."""
PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
n = 0

def rep(old, new):
    global src, n
    if old in src:
        src = src.replace(old, new, 1); n += 1; print("ok:", old[:40])
    else:
        print("MISS:", old[:40])

rep(r'لا تخلط لهجتين في جملة واحدة، والكلمات التقنية تبقى إنجليزية داخل العربي (webhook، API).',
    r'لا تخلط لهجتين في جملة واحدة، والكلمات التقنية تبقى إنجليزية داخل العربي (webhook، API).\nاكتب بالعربية فقط. ممنوع أي كلمة من لغة ثانية إلا المصطلح التقني الإنجليزي (webhook، API).')

rep(r'سؤال واحد كحد أقصى، في آخر الرسالة، وفقط إذا كان يقدّم شيئًا. ولا تنهِ بـ«هل تحتاج شي ثاني؟».',
    r'سؤال واحد كحد أقصى، في آخر الرسالة، وفقط إذا كان يقدّم شيئًا. ومسموح تنتهي بلا سؤال أصلًا، أو بسؤال يحرّك الشيء نفسه خطوة (مثل «أرسل لي رقم الطلب» أو «افتح صفحة الدفع وأكمل معك»).\nممنوع تنتهي بهذي الأشكال: «هل تحتاج شي ثاني»، «هل فيه شي إضافي»، «هل تبي تفاصيل أكثر»، «إذا تحتاج مساعدة أنا موجود»، «هل تبي تسوي شي بعد».')

rep(r'اقرأ آخر رسائل التذكرة قبل أن تجيب."',
    r'اقرأ آخر رسائل التذكرة قبل أن تجيب.\nإذا كنت داخل تذكرة، اذكر رقمها (#" + num + ") في أول رد لك على الأقل. ولا تدّعي معرفة تفاصيل ما شفتها في الرسائل."')

rep('res = await env.AI.run(name, { messages: messages, max_tokens: mt });',
    'res = await env.AI.run(name, { messages: messages, max_tokens: mt, temperature: 0.6 });')
rep('const body = { contents: parts, generationConfig: { maxOutputTokens: mt } };',
    'const body = { contents: parts, generationConfig: { maxOutputTokens: mt, temperature: 0.6 } };')
rep('body: JSON.stringify({ model: model.model, messages: messages, max_tokens: mt }),',
    'body: JSON.stringify({ model: model.model, messages: messages, max_tokens: mt, temperature: 0.6 }),')

open(PATH, "w", encoding="utf-8").write(src)
print("edits:", n, "bytes:", len(src))
