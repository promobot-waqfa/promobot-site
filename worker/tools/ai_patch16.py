import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

if 'لا «ما تقدر أعطيك»' in s:
    print('already patched')
    sys.exit(0)

a = 'صيغ الأفعال صحيحة ومتصلة: «ما أقدر أعطيك»، «ما تقدر تسوي». لا تلصق كلمتين بلا مسافة.\\n";'
if a not in s:
    print('ANCHOR_MISSING verb line')
    sys.exit(1)

b = ('صيغ الأفعال صحيحة ومتصلة: «ما أقدر أعطيك»، «ما تقدر تسوي». لا تلصق كلمتين بلا مسافة.\\n'
     'إذا كنت تتكلم عن نفسك قل «ما أقدر» و«أقدر»، وإذا تتكلم عن العضو قل «ما تقدر» و«تقدر».\\n'
     'مثال: «ما أقدر أعطيك إعداداتي»، لا «ما تقدر أعطيك». و«ما أقدر أساعدك في هذا»، لا «ما تقدر أساعدك».\\n";')
s = s.replace(a, b, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
