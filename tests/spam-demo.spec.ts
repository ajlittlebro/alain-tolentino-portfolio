import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** Scores computed with the original Keras model, in the order of the examples on the page. */
const KERAS = [
  { spam: true, score: 0.99788 },
  { spam: false, score: 0.00069 },
  { spam: false, score: 0.00143 },
  { spam: false, score: 0.0495 },
  { spam: false, score: 0.0018 },
];
const PAGES = [
  { path: '/demos/spam-erkennung/', label: 'Englische Nachricht', button: 'Nachricht prüfen', spam: 'Klingt nach Spam', ham: 'Klingt nicht nach Spam', decimal: ',' },
  { path: '/en/demos/spam-detection/', label: 'English message', button: 'Check message', spam: 'Sounds like spam', ham: 'Does not sound like spam', decimal: '.' },
];

for (const t of PAGES) {
  test.describe(`Spam demo ${t.path}`, () => {
    test('the examples get the verdict and score of the original model', async ({ page }) => {
      await page.goto(t.path);
      const examples = page.locator('[data-example]');
      await expect(examples).toHaveCount(KERAS.length);
      for (const [i, expected] of KERAS.entries()) {
        await examples.nth(i).click();
        await expect(page.getByRole('textbox')).toHaveValue((await examples.nth(i).getAttribute('data-example'))!);
        await expect(page.locator('[data-verdict]')).toHaveText(expected.spam ? t.spam : t.ham);
        const shown = expected.score.toFixed(3).replace('.', t.decimal);
        await expect(page.locator('[data-score]')).toContainText(shown);
      }
    });

    test('typed text is checked by keyboard and never leaves the browser', async ({ page }) => {
      const requests: string[] = [];
      await page.goto(t.path, { waitUntil: 'networkidle' });
      page.on('request', (r) => requests.push(r.url()));
      await page.getByLabel(t.label).fill('WINNER! Text WIN to 80000 for a free holiday');
      await page.keyboard.press('Tab');
      await expect(page.getByRole('button', { name: t.button })).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('[data-verdict]')).toHaveText(t.spam);
      expect(requests, 'checking a message must not cause any request').toEqual([]);
      expect(await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie]))).not.toContain('WINNER');
    });

    test('an empty or foreign-language message is answered honestly', async ({ page }) => {
      await page.goto(t.path);
      await page.getByRole('button', { name: t.button }).click();
      await expect(page.locator('[data-verdict]')).not.toBeEmpty();
      await expect(page.locator('[data-details]')).toBeHidden();
      await page.getByLabel(t.label).fill('Kostenloser Gutschein! Jetzt anrufen und gewinnen!');
      await page.getByRole('button', { name: t.button }).click();
      await expect(page.locator('[data-spam-result] [data-note]')).toContainText('6');
      // Editing the text withdraws the verdict that belonged to the old one.
      await page.getByLabel(t.label).press('End');
      await page.keyboard.type(' ok');
      await expect(page.locator('[data-spam-result]')).toBeHidden();
    });

    test('text without Latin letters is not mistaken for an empty message', async ({ page }) => {
      await page.goto(t.path);
      const button = page.getByRole('button', { name: t.button });
      await button.click();
      await expect(page.locator('[data-verdict]')).not.toBeEmpty();
      const empty = (await page.locator('[data-verdict]').textContent())!;
      await page.getByLabel(t.label).fill('Привет');
      await button.click();
      await expect(page.locator('[data-verdict]')).toBeVisible();
      await expect(page.locator('[data-verdict]')).not.toHaveText(empty);
    });

    test('on a phone the verdict is on screen after checking', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(t.path);
      await page.getByLabel(t.label).fill('See you at lunch');
      await page.getByRole('button', { name: t.button }).click();
      await expect(page.locator('[data-verdict]')).toBeInViewport({ ratio: 1 });
    });

    test('a failed download is reported and the next attempt works', async ({ page }) => {
      await page.route('**/*.bin', (route) => route.abort());
      await page.goto(t.path, { waitUntil: 'networkidle' });
      await page.locator('[data-example]').first().click();
      await expect(page.locator('[data-verdict]')).not.toBeEmpty();
      await expect(page.locator('[data-details]')).toBeHidden();
      await page.unroute('**/*.bin');
      await page.locator('[data-example]').first().click();
      await expect(page.locator('[data-verdict]')).toHaveText(t.spam);
    });

    test('without JavaScript the page explains itself and offers no dead controls', async ({ browser }) => {
      const context = await browser.newContext({ javaScriptEnabled: false });
      const page = await context.newPage();
      await page.goto(t.path);
      await expect(page.locator('main noscript')).toBeVisible();
      for (const control of await page.locator('main button, main textarea').all()) await expect(control).toBeHidden();
      await expect(page.locator('main table')).toBeVisible();
      await context.close();
    });

    for (const theme of ['light', 'dark'] as const) {
      test(`a shown result meets WCAG A/AA and does not overflow (${theme})`, async ({ page }) => {
        await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
        await page.setViewportSize({ width: 320, height: 800 });
        await page.goto(t.path);
        await page.locator('[data-example]').nth(3).click();
        await expect(page.locator('[data-details]')).toBeVisible();
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        expect(results.violations).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
      });
    }
  });
}
