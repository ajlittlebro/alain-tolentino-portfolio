# Alain Tolentino – Portfolio

My portfolio in German and English, a static site built with [Astro](https://astro.build).

- One typeface ([Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License), one 50 KB variable font file, served from this site
- One accent colour, light and dark theme, usable from 320 px upwards and on paper
- No cookies, no tracking, no third-party requests; everything can be read without JavaScript

## Where things are

| Path | What |
| --- | --- |
| `src/i18n/de.ts`, `src/i18n/en.ts` | All texts, checked against the same type in `types.ts` |
| `src/styles/global.css` | Colours, type sizes, grid and print styles |
| `src/components/diagrams/` | The project diagrams as SVG components |
| `src/config/career.ts` | Availability shown below the name |
| `tests/` | Playwright tests: behaviour, content, WCAG 2.2 AA (axe) |

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + production build into ./dist
npm test         # end-to-end and accessibility tests against the build
```

`public/og-image.png` is rendered from `scripts/og-image.html` with `node scripts/og-image.mjs`.
