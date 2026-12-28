import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  { name: 'Inicio (de)', path: '/', status: 200 },
  { name: 'Inicio (en)', path: '/en/', status: 200 },
  { name: 'Privacidad (de)', path: '/datenschutz/', status: 200 },
  { name: 'Privacidad (en)', path: '/en/privacy/', status: 200 },
  { name: 'Nota layout-shift (de)', path: '/notizen/layout-shift/', status: 200 },
  { name: 'Nota layout-shift (en)', path: '/en/notes/layout-shift/', status: 200 },
  { name: 'Demo spam (de)', path: '/demos/spam-erkennung/', status: 200 },
  { name: 'Demo spam (en)', path: '/en/demos/spam-detection/', status: 200 },
  { name: 'Demo SOC (de)', path: '/demos/soc-regeln/', status: 200 },
  { name: 'Demo SOC (en)', path: '/en/demos/soc-rules/', status: 200 },
  { name: 'Demo Petri (de)', path: '/demos/petri-netz/', status: 200 },
  { name: 'Demo Petri (en)', path: '/en/demos/petri-net/', status: 200 },
  { name: 'Informe QA (de)', path: '/berichte/qa-liste/', status: 200 },
  { name: 'Informe QA (en)', path: '/en/reports/qa-list/', status: 200 },
  { name: '404', path: '/diese-seite-gibt-es-nicht/', status: 404 },
];

const THEMES = ['light', 'dark'] as const;

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const theme of THEMES) {
  test.describe(`a11y axe, tema ${theme}`, () => {
    test.use({ colorScheme: theme, reducedMotion: 'reduce' });

    for (const { name, path, status } of PAGES) {
      test(`${name} ${path} sin violaciones WCAG A/AA (${theme})`, async ({ page }) => {
        await page.addInitScript((t) => {
          try {
            localStorage.setItem('theme', t);
          } catch {
            /* sin almacenamiento */
          }
        }, theme);

        const response = await page.goto(path, { waitUntil: 'load' });
        expect(response, `page.goto(${path}) no devolvio respuesta HTTP`).not.toBeNull();
        expect(
          response!.status(),
          `Estado HTTP inesperado en ${path}: se esperaba ${status} y llego ${response!.status()}`,
        ).toBe(status);

        // goto sigue redirecciones: la URL final debe ser la ruta pedida.
        const finalPath = new URL(page.url()).pathname;
        expect(
          finalPath,
          `Ruta final inesperada: se esperaba ${path} y se recibio ${finalPath} (posible redireccion)`,
        ).toBe(path);

        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

        // Esperar solo animaciones finitas en ejecucion (las infinitas nunca terminan y las pausadas
        // nunca resuelven `finished`) antes de medir el contraste. Limite de 5 s dentro de la pagina.
        const animationsSettled = await page.evaluate(async () => {
          const finite = document.getAnimations().filter((a) => {
            const timing = a.effect?.getComputedTiming();
            return (
              a.playState === 'running' &&
              timing !== undefined &&
              timing.endTime !== Infinity &&
              timing.iterations !== Infinity
            );
          });
          const settled = Promise.all(finite.map((a) => a.finished.catch(() => undefined))).then(() => true);
          const timeout = new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 5000));
          return Promise.race([settled, timeout]);
        });
        expect(
          animationsSettled,
          `Las animaciones finitas no terminaron en 5 s en ${path} (${theme}): analizar a mitad de animacion daria un contraste poco fiable`,
        ).toBe(true);

        const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

        const message = results.violations.length
          ? `${results.violations.length} violacion(es) en ${path} (${theme}):\n` +
            results.violations
              .map((v) => {
                const nodes = v.nodes
                  .map((n) => `    - selector: ${n.target.join(' ')}\n      resumen: ${n.failureSummary ?? ''}`)
                  .join('\n');
                return `* ${v.id} [impacto: ${v.impact ?? 'n/d'}] ${v.help}\n${nodes}`;
              })
              .join('\n')
          : '';

        expect(results.violations, message).toEqual([]);
      });
    }
  });
}
