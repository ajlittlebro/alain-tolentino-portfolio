# Alain Tolentino – Portfolio

**Live:** [alain-tolentino-portfolio.vercel.app](https://alain-tolentino-portfolio.vercel.app/) (German) · [/en](https://alain-tolentino-portfolio.vercel.app/en/) (English)

My portfolio in German and English, a static site built with [Astro](https://astro.build) and TypeScript.

- No cookies, no tracking, no third-party requests
- Light and dark theme, usable from 320 px upwards and on paper
- The portfolio itself can be read without JavaScript; only the demos need it
- One typeface for the portfolio ([Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License), served from this site. Each demo has its own design

## Demos in this repository

| Demo | What it does | Code |
| --- | --- | --- |
| [Petri net](https://alain-tolentino-portfolio.vercel.app/en/demos/petri-net/) | A print room as a colored Petri net. Draws the complete state graph and compares two ways of assigning jobs | `src/scripts/petri-*.ts` |
| [SOC simulation](https://alain-tolentino-portfolio.vercel.app/en/demos/soc-rules/) | A fictitious attack in six steps, checked against 14 Wazuh rules | `src/scripts/soc-*` |
| [Spam detection](https://alain-tolentino-portfolio.vercel.app/en/demos/spam-detection/) | A bidirectional LSTM that runs in a web worker, with a movable threshold and its error rates | `src/scripts/spam-*` |

There is also a [test report](https://alain-tolentino-portfolio.vercel.app/en/reports/qa-list/) on repairing a faulty linked list in Java and a [note on layout shift](https://alain-tolentino-portfolio.vercel.app/en/notes/layout-shift/).

## Where things are

| Path | What |
| --- | --- |
| `src/i18n/de.ts`, `src/i18n/en.ts` | All texts, checked against the same type in `types.ts` |
| `src/pages/` | Routes, German at the root and English under `en/` |
| `src/styles/global.css` | Colours, type sizes, grid and print styles of the portfolio; each demo has its own file next to it |
| `src/components/diagrams/` | The project diagrams as SVG components |
| `src/config/career.ts` | Availability shown below the name |
| `tests/` | Playwright tests for behaviour and content, and automated accessibility checks with axe (WCAG 2.2 AA rules) |

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + production build into ./dist
npm test         # end-to-end and accessibility tests against the build
```

GitHub Actions runs the build and all tests on every push to `main` and on pull requests. Vercel publishes `main`.

`public/og-image.png` is rendered from `scripts/og-image.html` with `node scripts/og-image.mjs`.
