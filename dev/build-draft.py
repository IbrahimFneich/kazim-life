# python3 dev/build-draft.py -> proto/preview/kazim-life-draft.html (fragment; the publish skeleton wraps it) + dev-index.html (local doctype wrapper)
# CSS is Sadiq Life's draft CSS re-keyed to olive; body = _body.html; script = _script.js
import pathlib
D = pathlib.Path(__file__).resolve().parent.parent / 'proto' / 'preview'
src = (pathlib.Path.home() / 'Desktop/projects/sadiq-life/proto/preview/sadiq-life-draft.html').read_text(encoding='utf-8').split('\n')
css = '\n'.join(src[5:225]); assert css.startswith('<style>') and css.rstrip().endswith('</style>')
i = css.find('/* Layout'); j = css.find('*/', i) + 2
css = css[:i] + """/* Layout: one RTL scroll film in the grammar of the seven sister sites: night bands carry pinned canvas scenes,
   vellum bands carry the reading. Re-keyed for al-Kazim (ع): an olive night with the dry green of the barley in
   «هذا زرعُك على حاله» (al-Irshad 2:233), gold for verses and the disc. His cloak is a new olive (holy.js 'kazim').
   Single committed dark look, like its sisters. */""" + css[j:]
R = [('--night: #080b0f', '--night: #0a0b08'), ('--night2: #0d1217', '--night2: #0f110c'), ('--night3: #131b22', '--night3: #161a12'),
     ('--teal: #2a7f86', '--acc: #6e7a34'), ('--teal-hi: #93d4cc', '--acc-hi: #c3cf8c'), ('--teal-deep: #10272b', '--acc-deep: #1a1f10'), ('--plum: #5a3d63', '--cloak: #555c34'),
     ('--paper: #ebe3cf', '--paper: #ece4cf'), ('--on-paper: #1a1b1e', '--on-paper: #1b1c17'), ('--on-paper-dim: #545a5e', '--on-paper-dim: #575a4c'),
     ('--paper-line: rgba(42, 127, 134, .32)', '--paper-line: rgba(110, 122, 52, .34)'), ('--paper-acc: #1f5f66', '--paper-acc: #4f5a22'),
     ('--teal-hi', '--acc-hi'), ('--teal-deep', '--acc-deep'), ('--teal', '--acc'), ('--plum', '--cloak'),
     ('rgba(147, 212, 204,', 'rgba(195, 207, 140,'), ('rgba(42, 127, 134,', 'rgba(110, 122, 52,'), ('rgba(8, 11, 15,', 'rgba(10, 11, 8,'), ('#15262a', '#1c2113')]
for a, b in R: css = css.replace(a, b)
assert 'teal' not in css and 'plum' not in css
css = css.replace('.facts-src { margin-top: .4rem; }', '.facts-src { margin-top: .4rem; }\n.facts b.sm { font-size: 1.45rem; padding-top: .45rem; }')
head = '\n'.join(src[:5]).replace('مسودة سيرة الصادق (ع)', 'مسودة سيرة الكاظم (ع)')
body = (D / '_body.html').read_text(encoding='utf-8').replace('ثلاثة وعشرون فصلاً بترتيب الزمن', 'واحدٌ وعشرون فصلاً بترتيب الزمن')
js = (D / '_script.js').read_text(encoding='utf-8')
frag = head + '\n' + css + '\n\n' + body + '\n<script src="holy.js"></script>\n<script>\n' + js + '</script>\n'
(D / 'kazim-life-draft.html').write_text(frag, encoding='utf-8')
(D / 'dev-index.html').write_text('<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n' + frag + '\n</body>\n</html>\n', encoding='utf-8')
print('draft', len(frag), 'bytes')
