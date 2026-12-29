import { test, expect, type Page } from '@playwright/test';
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
  { path: '/demos/spam-erkennung/', label: 'Englische Nachricht', button: 'Prüfen', spam: 'Klingt nach Spam', ham: 'Klingt nicht nach Spam', decimal: ',' },
  { path: '/en/demos/spam-detection/', label: 'English message', button: 'Check', spam: 'Sounds like spam', ham: 'Does not sound like spam', decimal: '.' },
];

const messages = (page: Page) => page.getByRole('log').locator('.message');
/** Opens the page and waits for the worked example it starts with. */
const open = async (page: Page, path: string) => {
  await page.goto(path);
  await expect(messages(page)).toHaveCount(1);
};

for (const t of PAGES) {
  test.describe(`Spam demo ${t.path}`, () => {
    test('the examples get the verdict and score of the original model', async ({ page }) => {
      await open(page, t.path);
      const examples = page.locator('[data-example]');
      await expect(examples).toHaveCount(KERAS.length);
      for (const [i, expected] of KERAS.entries()) {
        await examples.nth(i).click();
        await expect(messages(page)).toHaveCount(i + 2);
        const last = messages(page).last();
        await expect(last.locator('[data-bubble]')).toHaveText((await examples.nth(i).getAttribute('data-example'))!);
        await expect(last.locator('[data-verdict]')).toHaveText(expected.spam ? t.spam : t.ham);
        await expect(last.locator('[data-score]')).toContainText(expected.score.toFixed(3).replace('.', t.decimal));
      }
    });

    test('typed text is checked by keyboard and never leaves the browser', async ({ page }) => {
      const requests: string[] = [];
      await open(page, t.path);
      await page.waitForLoadState('networkidle');
      page.on('request', (r) => requests.push(r.url()));
      const input = page.getByLabel(t.label);
      await input.fill('WINNER! Text WIN to 80000 for a free holiday');
      await page.keyboard.press('Tab');
      await expect(page.getByRole('button', { name: t.button, exact: true })).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(messages(page)).toHaveCount(2);
      await expect(messages(page).last().locator('[data-verdict]')).toHaveText(t.spam);
      await expect(messages(page).last().locator('mark.towards').first()).toBeVisible();
      await expect(input).toHaveValue('');
      expect(requests, 'checking a message must not cause any request').toEqual([]);
      expect(await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie]))).not.toContain('WINNER');
    });

    test('Enter sends with a real keyboard, Shift+Enter starts a new line', async ({ page, isMobile }) => {
      await open(page, t.path);
      const input = page.getByLabel(t.label);
      await input.pressSequentially('See you');
      await input.press('Shift+Enter');
      await input.pressSequentially('at lunch');
      await expect(input).toHaveValue('See you\nat lunch');
      await input.press('Enter');
      if (isMobile) {
        await expect(input).toHaveValue('See you\nat lunch\n');
        return;
      }
      await expect(messages(page)).toHaveCount(2);
      await expect(messages(page).last().locator('[data-verdict]')).toHaveText(t.ham);
      await expect(input).toBeFocused();
    });

    test('markup in a message is shown as text', async ({ page }) => {
      await open(page, t.path);
      const attack = '<img src=x onerror="document.title=1"> free <b>call</b> now';
      await page.getByLabel(t.label).fill(attack);
      await page.getByRole('button', { name: t.button, exact: true }).click();
      await expect(messages(page)).toHaveCount(2);
      await expect(messages(page).last().locator('[data-bubble]')).toHaveText(attack);
      await expect(messages(page).last().locator('img, b')).toHaveCount(0);
    });

    test('empty, unreadable and foreign-language messages are answered honestly', async ({ page }) => {
      await open(page, t.path);
      const button = page.getByRole('button', { name: t.button, exact: true });
      const verdict = messages(page).last().locator('[data-verdict]');
      await button.click();
      await expect(messages(page)).toHaveCount(2);
      const empty = (await verdict.textContent())!;
      expect(empty).not.toBe('');
      await page.getByLabel(t.label).fill('Привет');
      await button.click();
      await expect(messages(page)).toHaveCount(3);
      await expect(verdict).not.toHaveText(empty);
      await expect(messages(page).last().locator('[data-score]')).toHaveCount(0);
      await page.getByLabel(t.label).fill('Kostenloser Gutschein! Jetzt anrufen und gewinnen!');
      await button.click();
      await expect(messages(page).last().locator('[data-note]')).toContainText('6');
    });

    test('marks stay in place when the text contains an HTML entity', async ({ page }) => {
      await open(page, t.path);
      const message = 'Tom &amp; Ann: call 08001234567 now to claim your free prize';
      await page.getByLabel(t.label).fill(message);
      await page.getByRole('button', { name: t.button, exact: true }).click();
      await expect(messages(page)).toHaveCount(2);
      await expect(messages(page).last().locator('[data-bubble]')).toHaveText(message);
      await expect(messages(page).last().locator('mark.towards', { hasText: /^claim$/ })).toBeVisible();
    });

    test('a failed download is reported, keeps the text, and the next attempt works', async ({ page }) => {
      await page.route('**/*.bin', (route) => route.abort());
      await page.goto(t.path, { waitUntil: 'networkidle' });
      await expect(messages(page)).toHaveCount(0);
      const input = page.getByLabel(t.label);
      const button = page.getByRole('button', { name: t.button, exact: true });
      await input.fill('WINNER! Text WIN to 80000 for a free holiday');
      await button.click();
      await expect(messages(page)).toHaveCount(1);
      await expect(input).toHaveValue(/^WINNER/);
      await input.fill('My own draft');
      await button.click();
      await expect(messages(page)).toHaveCount(2);
      await expect(input).toHaveValue('My own draft');
      await input.fill('WINNER! Text WIN to 80000 for a free holiday');
      await page.unroute('**/*.bin');
      await button.click();
      await expect(messages(page).last().locator('[data-verdict]')).toHaveText(t.spam);
    });

    test('a thread that does not start is reported and replaced', async ({ page }) => {
      await page.route('**/spam-worker*', (route) => route.abort());
      await page.goto(t.path, { waitUntil: 'networkidle' });
      const button = page.getByRole('button', { name: t.button, exact: true });
      await page.getByLabel(t.label).fill('WINNER! Text WIN to 80000 for a free holiday');
      await button.click();
      await expect(messages(page)).toHaveCount(1);
      await expect(messages(page).last()).toHaveClass(/plain/);
      await page.unroute('**/spam-worker*');
      await button.click();
      await expect(messages(page).last().locator('[data-verdict]')).toHaveText(t.spam);
    });

    test('on a phone the verdict is on screen after checking', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await open(page, t.path);
      await page.getByLabel(t.label).fill('See you at lunch');
      await page.getByRole('button', { name: t.button, exact: true }).click();
      await expect(messages(page)).toHaveCount(2);
      await expect(messages(page).last().locator('[data-verdict]')).toBeInViewport({ ratio: 1 });
      await page.getByLabel(t.label).fill(`See you${'\n'.repeat(25)}at lunch`);
      await page.getByRole('button', { name: t.button, exact: true }).click();
      await expect(messages(page)).toHaveCount(3);
      await expect(messages(page).last().locator('[data-verdict]')).toBeInViewport({ ratio: 1 });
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

    test('the limit starts where it was measured and moves both sections', async ({ page }) => {
      await open(page, t.path);
      const [first, second] = [page.locator('#limit-test'), page.locator('#limit-recent')];
      const counts = () => page.locator('.counts li b').allTextContents();
      const dots = () => page.evaluate(() => ['.over .spam-dot', '.over .ham-dot', ':not(.over) > .spam-dot', ':not(.over) > .ham-dot'].map((s) => [...document.querySelectorAll(`[data-column]${s}`)].reduce((n, p) => n + (p.getAttribute('d')!.match(/M/g)?.length ?? 0), 0)));
      expect(await counts()).toEqual(['62', '6', '5', '664']);
      expect(await dots()).toEqual([62, 6, 5, 664]);
      await expect(page.locator('[data-bar="recent"] [data-share]')).toHaveText(/^60/);

      await first.focus();
      for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowLeft');
      expect(await counts()).toEqual(['64', '34', '3', '636']);
      expect(await dots()).toEqual([64, 34, 3, 636]);
      await expect(second).toHaveValue('-8');
      await expect(second).toHaveAttribute('aria-valuetext', /64 .* 67 .*34 .* 670 .*85/);

      await second.focus();
      await page.keyboard.press('End');
      expect(await counts()).toEqual(['0', '0', '67', '670']);
      await page.keyboard.press('Home');
      expect(await counts()).toEqual(['67', '670', '0', '0']);
      await page.locator('[data-reset]').last().click();
      expect(await counts()).toEqual(['62', '6', '5', '664']);
      await expect(second).toBeFocused();
      await expect(page.locator('[data-reset]').first()).toBeDisabled();
    });

    test('the line in the diagram stands above the thumb of the slider', async ({ page }) => {
      for (const width of [375, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        await open(page, t.path);
        const slider = page.locator('#limit-test');
        for (const value of [-25, 0, 20]) {
          await slider.fill(`${value}`);
          const gap = await page.evaluate((v) => {
            const box = document.querySelector('#limit-test')!.getBoundingClientRect();
            const thumb = 28;
            const center = box.left + thumb / 2 + ((v + 25) / 45) * (box.width - thumb);
            return Math.abs(center - document.querySelector('.folder')!.getBoundingClientRect().left);
          }, value);
          expect(gap).toBeLessThan(1);
        }
      }
    });

    test('the page stays responsive while a long message is checked', async ({ page }) => {
      await open(page, t.path);
      const words = 'free call now claim prize text win cash mobile phone week award guaranteed reply stop customer service urgent holiday tone chat dating contact offer latest video camera delivery tomorrow account';
      await page.getByLabel(t.label).fill(`${words} ${words}`.slice(0, 480));
      const longest = await page.evaluate(async () => {
        let worst = 0;
        let last = performance.now();
        const count = document.querySelectorAll('.message').length;
        document.querySelector<HTMLFormElement>('[data-chat] form')!.requestSubmit();
        while (document.querySelectorAll('.message').length === count) {
          await new Promise((r) => setTimeout(r));
          worst = Math.max(worst, performance.now() - last);
          last = performance.now();
        }
        return worst;
      });
      expect(longest).toBeLessThan(200);
      await expect(messages(page).last().locator('[data-verdict]')).toHaveText(t.spam);
    });

    for (const theme of ['light', 'dark'] as const) {
      test(`the conversation meets WCAG A/AA and does not overflow (${theme})`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
        await page.setViewportSize({ width: 320, height: 800 });
        await open(page, t.path);
        await page.locator('[data-example]').nth(3).click();
        await expect(messages(page)).toHaveCount(2);
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        expect(results.violations).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
      });
    }
  });
}
