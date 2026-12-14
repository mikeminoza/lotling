# Fonts

Cut down from Google Fonts' Latin files, so the page loads 65 KB of fonts instead of 138 KB:

| File | From | Kept |
| --- | --- | --- |
| `archivo-800-wide.woff2` | Archivo (variable: weight 100–900, width 62–125%) | weight 800, width 125%: `.display` |
| `archivo-700-semiwide.woff2` | the same | weight 700, width 112%: `.h3` |
| `inter-variable-400-700.woff2` | Inter (variable: weight 100–900) | weights 400–700, still variable |

They were made with [fontTools](https://github.com/fonttools/fonttools)' instancer from the Latin `.woff2` files
`next/font/google` downloads:

```python
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

def save(font, path):
    font.flavor = 'woff2'
    font.save(path)

save(instantiateVariableFont(TTFont('archivo-latin.woff2'), {'wght': 800, 'wdth': 125}), 'archivo-800-wide.woff2')
save(instantiateVariableFont(TTFont('archivo-latin.woff2'), {'wght': 700, 'wdth': 112}), 'archivo-700-semiwide.woff2')
save(instantiateVariableFont(TTFont('inter-latin.woff2'), {'wght': (400, 700)}), 'inter-variable-400-700.woff2')
```

To use another weight or width, make a new file the same way and add it in `app/layout.tsx`.

Archivo (Copyright 2017 The Archivo Project Authors) and Inter (Copyright 2016 The Inter Project Authors) are
licensed under the [SIL Open Font License 1.1](https://openfontlicense.org), which allows changing and serving them.
