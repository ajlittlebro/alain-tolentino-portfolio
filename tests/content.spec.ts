import { test, expect } from '@playwright/test';

/**
 * Content consistency: claims on the page must match what a visitor can check.
 * Each test guards a defect that was published once.
 */
const PAGES = [
  { path: '/', demos: 'sieben Live-Demos', estimate: 'Geschätzter Zuwachs', verified: /verifiziert/i },
  { path: '/en/', demos: 'seven live demos', estimate: 'Estimated growth', verified: /\bverified\b/i },
];

for (const { path, demos, estimate, verified } of PAGES) {
  test.describe(`Content consistency ${path}`, () => {
    test('archive entries only describe their own project', async ({ page }) => {
      await page.goto(path);
      const salesCard = page.locator('article[aria-labelledby="arch-sisdon"]');
      await expect(salesCard).toContainText('SISDON');
      await expect(salesCard).toContainText('Windows Forms');
      await expect(salesCard).not.toContainText('LSTM');
      const spamCard = page.locator('article[aria-labelledby="arch-lstm"]');
      await expect(spamCard).toContainText('LSTM');
      await expect(spamCard).toContainText('TensorFlow / Keras');
      await expect(spamCard).not.toContainText('SISDON');
    });

    test('the announced number of live demos matches the linked ones', async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('main')).toContainText(demos);
      const hrefs = await page
        .locator('main a')
        .filter({ hasText: /Live[- ](Demo|Website)/i })
        .evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href));
      expect(new Set(hrefs).size).toBe(7);
    });

    test('the +15 % figure is labelled as an estimate, not as verified', async ({ page }) => {
      await page.goto(path);
      // Scoped to the school's case study: "verified" is correct elsewhere (API tests).
      const figures = page.locator('article[aria-labelledby="case-ajschool"]');
      await expect(figures).toContainText(estimate);
      await expect(figures).not.toContainText(verified);

      // Every sentence on the page that quotes the figure has to say so itself.
      const quotes = await page.locator('main p').filter({ hasText: /15\s?%/ }).allTextContents();
      expect(quotes.length).toBeGreaterThanOrEqual(3);
      for (const quote of quotes) expect(quote).toMatch(/geschätzt|estimated/i);
    });
  });
}

for (const { path, team, others } of [
  { path: '/berichte/qa-liste/', team: /Fünferteam/, others: /Tests und die Reparatur stammen von anderen Teammitgliedern/ },
  { path: '/en/reports/qa-list/', team: /team of five/, others: /tests and the repair were written by other team members/ },
]) {
  test(`the linked list report says who did what ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('main')).toContainText(team);
    await expect(page.locator('main')).toContainText(others);
    await expect(page.locator('main')).not.toContainText(/meine Reparatur|my repair\b/i);
  });
}
