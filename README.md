# Mahtab Faramarzpour, personal academic website

Source of <https://mahtabfaramarzpour.github.io/>: a static, bilingual (English / Persian) site with no build step and no external requests (fonts are self-hosted).

## Structure

```
index.html            all content (English is the default text)
assets/css/style.css  layout, light and dark themes, RTL support, animations
assets/js/main.js     language and theme toggles, scroll animations, navigation
assets/js/i18n.js     Persian translations, keyed by data-i18n attributes
assets/img/           photos and figures from my own work
assets/fonts/         Inter, Fraunces, Vazirmatn (SIL Open Font License, see OFL-*.txt)
```

## Editing

- To change English text, edit `index.html`. To change the Persian version of the same text, edit the matching key in `assets/js/i18n.js`.
- `?lang=fa` opens the Persian version directly.
- To preview locally: `python3 -m http.server` in this folder, then open <http://localhost:8000>.

## Licence

Text, photos and figures are © Mahtab Faramarzpour, all rights reserved. The fonts keep their own open licences (see `assets/fonts/`).
