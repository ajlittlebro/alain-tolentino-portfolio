import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { evaluate } from '../src/scripts/soc-engine.js';

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const data = read('../src/assets/soc/soc.json');
/** What the real wazuh-analysisd answered for every test event, see export.py in the rules project. */
const checks: { id: string; source: string; fields: Record<string, string>; original: number | null; corrected: number | null }[] = read('./soc-checks.json');

const PAGES = [
  { path: '/demos/soc-regeln/', fires: (id: number) => `Regel ${id} schlägt an`, none: 'Keine Regel schlägt an', original: '2025', reset: 'Werte zurücksetzen', explorer: 'Einzelne Ereignisse prüfen', next: 'Nächster Schritt', dodge: 'Überall ausweichen', restore: 'Ursprünglicher Angriff' },
  { path: '/en/demos/soc-rules/', fires: (id: number) => `Rule ${id} fires`, none: 'No rule fires', original: '2025', reset: 'Reset values', explorer: 'Check single events', next: 'Next step', dodge: 'Dodge at every step', restore: 'Original attack' },
];

test('the evaluation in the browser agrees with the real Wazuh engine', () => {
  expect(checks.length).toBe(data.tested);
  for (const c of checks) {
    expect(evaluate(data, data.rules, c).fired?.rule.id ?? null, `${c.id}, corrected rules`).toBe(c.corrected);
    expect(evaluate(data, data.original, c).fired?.rule.id ?? null, `${c.id}, rules of 2025`).toBe(c.original);
  }
});

const verdict = (page: Page) => page.locator('[data-verdict] h3');
/** The single events are folded away below the incident. */
const openEvents = async (page: Page, t: { path: string; explorer: string }) => {
  await page.goto(t.path, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: t.explorer }).click();
};
const answer = (id: string) => checks.find((c) => c.id === id)!;

for (const t of PAGES) {
  test.describe(`SOC demo ${t.path}`, () => {
    test('every step and both ways of the attacker show the result of the real engine', async ({ page }) => {
      await page.goto(t.path);
      const steps = page.locator('[data-step]');
      const shown = page.locator('[data-answer] h3');
      await expect(steps).toHaveCount(data.steps.length);
      for (const [i, ways] of data.steps.entries()) {
        await steps.nth(i).click();
        for (const [w, id] of ways.entries()) {
          await page.locator('[name="way"]').nth(w).check();
          const expected = answer(id).corrected;
          await expect(shown).toHaveText(expected ? t.fires(expected) : t.none);
          await expect(steps.nth(i).locator('[data-seen]')).toContainText(expected ? `${expected}` : /keine Meldung|no alert/);
        }
      }
    });

    test('the summary counts the alerts of the attack, the dodged attack and the rules of 2025', async ({ page }) => {
      await page.goto(t.path);
      const summary = page.locator('[data-summary]');
      const count = (way: number) => data.steps.filter((ids: string[]) => answer(ids[way]).corrected).length;
      await expect(summary).toHaveText(new RegExp(`^${count(0)} .* 6 .*1.* 15\\.$`));
      await page.getByRole('button', { name: t.dodge }).click();
      await expect(summary).toHaveText(new RegExp(`^${count(1)} .* 6 .*2.* 15\\.$`));
      await page.getByRole('radio', { name: t.original }).check();
      await expect(summary).toHaveText(/^0 /);
      await expect(page.locator('.seen.silent')).toHaveCount(6);
      await page.getByRole('button', { name: t.restore }).click();
      await expect(summary).toHaveText(/^0 /);
      await page.getByRole('radio', { name: t.original }).focus();
      await page.keyboard.press('ArrowRight');
      await expect(summary).toHaveText(new RegExp(`^${count(0)} `));
    });

    test('the next button walks through the attack and starts over', async ({ page }) => {
      await page.goto(t.path);
      const next = page.locator('[data-next]');
      await expect(next).toHaveText(t.next);
      for (const i of [1, 2, 3, 4, 5, 0]) {
        await next.press('Enter');
        await expect(page.locator('[data-step]').nth(i)).toHaveAttribute('aria-pressed', 'true');
      }
      // Where the button stands below the result, the page goes back up to the new step.
      const narrow = await page.evaluate(() => innerWidth <= 960);
      await expect(narrow ? page.locator('[data-title]') : next).toBeFocused();
      const [bar, title] = await Promise.all([page.locator('.bar').boundingBox(), page.locator('[data-title]').boundingBox()]);
      expect(title!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
      await expect(page.locator('[data-title]')).toBeInViewport();
    });

    test('the printed page contains the explanation of every rule', async ({ page }) => {
      await page.goto(t.path);
      await expect(page.locator('.rules details > dl').first()).toBeHidden();
      await page.emulateMedia({ media: 'print' });
      await expect(page.locator('.rules details > dl').first()).toBeVisible();
    });

    test('every listed event shows the result of the real engine', async ({ page }) => {
      await openEvents(page, t);
      const events = page.locator('[data-event]');
      await expect(events).toHaveCount(data.events.length);
      for (const [i, { id }] of data.events.entries()) {
        const expected = checks.find((c) => c.id === id)!.corrected;
        await events.nth(i).click();
        await expect(events.nth(i)).toHaveAttribute('aria-pressed', 'true');
        await expect(verdict(page)).toHaveText(expected ? t.fires(expected) : t.none);
        await expect(events.nth(i)).toHaveAccessibleName(expected ? new RegExp(t.fires(expected)) : new RegExp(t.none));
      }
    });

    test('an edited value is checked at once, marked, and can be reset', async ({ page }) => {
      const requests: string[] = [];
      await openEvents(page, t);
      page.on('request', (r) => requests.push(r.url()));
      await page.locator('[data-event]').nth(data.events.findIndex((e: { id: string }) => e.id === 'service-query')).click();
      const reset = page.getByRole('button', { name: t.reset });
      await expect(reset).toBeHidden();
      const field = page.getByLabel('commandLine');
      await field.fill('sc.exe stop W3SVC <b>now</b>');
      await expect(verdict(page)).toHaveText(t.fires(100031));
      // Typed markup stays text, and the marks sit on the words that matched.
      await expect(page.locator('[data-verdict] .value').last()).toHaveText('sc.exe stop W3SVC <b>now</b>');
      await expect(page.locator('[data-verdict] .value').last().locator('mark')).toHaveText(['stop', 'W3SVC']);
      await expect(page.getByRole('status')).toContainText(t.fires(100031));
      await field.fill('sc.exe stop\nW3SVC');
      await expect(field).toHaveValue('sc.exe stop W3SVC');
      await expect(verdict(page)).toHaveText(t.fires(100031));
      await reset.click();
      await expect(field).toHaveValue('sc.exe query W3SVC');
      await expect(verdict(page)).toHaveText(t.none);
      await expect(reset).toBeHidden();
      expect(requests).toEqual([]);
    });

    test('the first version of the rules detects nothing', async ({ page }) => {
      await openEvents(page, t);
      await page.getByRole('radio', { name: t.original }).check();
      await expect(page.locator('[data-count]')).toContainText('0');
      await expect(page.locator('[data-tag]')).toHaveText(data.events.map(() => '–'));
      await expect(verdict(page)).toHaveText(t.none);
      await expect(page.getByRole('status')).toContainText('23');
    });

    test('works with the keyboard and brings the result into view', async ({ page }) => {
      await openEvents(page, t);
      await page.locator('[data-event]').nth(1).focus();
      await page.keyboard.press('Enter');
      await expect(verdict(page)).toHaveText(t.fires(100011));
      await expect(page.locator('#event')).toBeInViewport();
      // The sticky bar must not cover the heading.
      const [bar, heading] = await Promise.all([page.locator('.bar').boundingBox(), page.locator('#event').boundingBox()]);
      expect(heading!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
      // Where the page scrolls to the result, the focus moves along.
      const focused = (await page.evaluate(() => innerWidth <= 960)) ? page.locator('#event') : page.locator('[data-event]').nth(1);
      await expect(focused).toBeFocused();
      await page.getByLabel('commandLine').focus();
      await page.keyboard.press('Enter');
      await expect(page.getByLabel('commandLine')).not.toHaveValue(/\n/);
    });

    test('fits narrow and wide screens, also with long values', async ({ page }) => {
      for (const width of [320, 375, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        await openEvents(page, t);
        await page.getByLabel('commandLine').fill('x'.repeat(400));
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width} px`).toBeLessThanOrEqual(width);
      }
    });
  });

  test.describe(`SOC demo without JavaScript ${t.path}`, () => {
    test.use({ javaScriptEnabled: false });
    test('explains the rules instead of showing a dead console', async ({ page }) => {
      await page.goto(t.path);
      await expect(page.locator('[data-console]')).toBeHidden();
      await expect(page.locator('.noscript')).toBeVisible();
      await page.locator('.rules summary').first().click();
      await expect(page.locator('pre').first()).toContainText('<if_sid>657</if_sid>');
    });
  });
}
