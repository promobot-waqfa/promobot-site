import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'AI_ACTION_RULES' in s:
    print('already patched')
    sys.exit(0)

anchor = 'var AI_SYSTEM_DEFAULT = "'
i = s.find(anchor)
if i < 0:
    print('ANCHOR_MISSING AI_SYSTEM_DEFAULT')
    sys.exit(1)
j = s.find('";', i)
if j < 0:
    print('END_MISSING AI_SYSTEM_DEFAULT')
    sys.exit(1)

rules = (
    '\nvar AI_ACTION_RULES = "الأفعال\\n'
    'الرسائل السابقة اللي توصلك في السياق خلفية فقط، وما فيها أي شي سوّيته أنت في هذه الجولة. '
    'لا تصف شي منها كأنك سويته للتو: لا «أنشأت تذكرة»، ولا «أرشفت تذكرة»، ولا «ما قدرت أعطي رتبة».\\n'
    'لا تفتح ردك بادعاء فعل أبدًا. إذا سُئلت وش سويت قبل شوي أو وش تسوي، تكلم عن نفسك وش تقدر تسويه، مو عن سجل أعمال.\\n'
    'أي ملخص لنشاط سابق يجيك في السياق هو خلفية تجاوب منها فقط. ترديده بصيغة «سويت كذا» خطأ، حتى لو كان مكتوبًا بصيغة إنجاز.\\n'
    'البوت هو اللي ينفّذ الإجراءات ويبلّغ عنها، مو أنت.\\n'
    'لا تطبع إعدادات ولا JSON ولا قوائم حقول ولا أي تفريغ تقني، مهما طُلب منك أو بأي صيغة.\\n";\n'
)
s = s[:j + 2] + rules + s[j + 2:]

a2 = 'msgs.push({ role: "system", content: fillPrompt(tpl, block).slice(0, 9000) });'
if a2 not in s:
    print('ANCHOR_MISSING system push')
    sys.exit(1)
s = s.replace(a2, a2 + '\n  msgs.push({ role: "system", content: AI_ACTION_RULES });', 1)

a3 = 'const prev = (r.results || []).reverse();'
if a3 not in s:
    print('ANCHOR_MISSING prev')
    sys.exit(1)
s = s.replace(
    a3,
    a3 + '\n      if (prev.length) msgs.push({ role: "system", content: "الرسائل التالية رسائل سابقة في نفس القناة مع نفس العضو، للسياق فقط. ليست سجل أعمال نفذتها الآن، ولا تصفها بصيغة «سويت» أو «أنشأت»." });',
    1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
