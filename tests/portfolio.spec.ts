import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

/** Reads the gitignored list of strings that must never appear on the site. */
function readLocalList(): string | undefined {
  try {
    return readFileSync(new URL('./private-strings.local.json', import.meta.url), 'utf8');
  } catch {
    return undefined;
  }
}

/**
 * Behavioural test suite for the portfolio.
 *
 * Covers the four things that actually break on a static bilingual site:
 * language parity, keyboard accessibility, theme persistence and the
 * no-JavaScript fallback. Every assertion maps to a defect that was either
 * found in review or is cheap to reintroduce.
 */

test.describe('Language parity', () => {
  test('the English page contains no leftover German UI strings', async ({ page }) => {
    await page.goto('/en/');
    const html = await page.content();

    // Regression guard: SVG diagram labels used to be hard-coded in German
    // and were rendered on the English page as well.
    const germanOnly = [
      'DETEKTIONS',
      'RAHMENWERKE',
      'MAVEN-PIPELINE',
      'TESTUMFANG',
      'Zeilen Testcode',
      'Eckdaten für die Personalabteilung',
      'Verfügbarkeit',
    ];
    for (const needle of germanOnly) {
      expect(html, `"${needle}" must not appear on the English page`).not.toContain(needle);
    }
  });

  test('both languages declare the correct lang attribute', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('the language switch leads to the matching page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /^EN$/ }).first().click();
    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test.describe('Accessibility', () => {
  test('the skip link is the first focusable element and reaches main', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toHaveAttribute('href', '#main');
    await focused.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('every page has exactly one h1', async ({ page }) => {
    for (const path of ['/', '/en/', '/datenschutz/', '/en/privacy/', '/notizen/layout-shift/', '/en/notes/layout-shift/']) {
      await page.goto(path);
      await expect(page.locator('h1'), `${path} must have one h1`).toHaveCount(1);
    }
  });

  test('the two navigations have distinct accessible names', async ({ page }) => {
    await page.goto('/');
    const names = await page.locator('nav[aria-label]').evaluateAll((nodes) =>
      nodes.map((n) => n.getAttribute('aria-label')),
    );
    expect(new Set(names).size, 'nav aria-labels must be unique').toBe(names.length);
  });

  test('images expose alternative text', async ({ page }) => {
    await page.goto('/');
    const missing = await page.locator('img:not([alt])').count();
    expect(missing, 'every img needs an alt attribute').toBe(0);
  });
});

test.describe('Theme', () => {
  test('the toggle switches and persists the theme', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    const before = await html.getAttribute('data-theme');

    await page.locator('[data-theme-toggle], button[aria-label*="Design"], button[aria-label*="theme"]').first().click();
    const after = await html.getAttribute('data-theme');
    expect(after, 'theme must change on click').not.toBe(before);

    await page.reload();
    await expect(html, 'theme must survive a reload').toHaveAttribute('data-theme', after!);
  });
});

test.describe('SEO and indexing', () => {
  test('the 404 page is not indexable and claims no canonical URL', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    expect(response?.status()).toBe(404);
    const html = await page.content();
    expect(html).toContain('noindex');
    expect(html, '404 must not declare itself canonical').not.toContain('rel="canonical"');
  });

  test('indexable pages declare a canonical URL and a unique description', async ({ page }) => {
    const seen = new Set<string>();
    for (const path of ['/', '/en/', '/datenschutz/', '/en/privacy/', '/notizen/layout-shift/', '/en/notes/layout-shift/']) {
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc, `${path} needs a description`).toBeTruthy();
      expect(seen.has(desc!), `${path} reuses another page's description`).toBe(false);
      seen.add(desc!);
    }
  });
});

test.describe('Privacy', () => {
  /**
   * The strings to look for are personal data, so they are never committed.
   * They come from PRIVATE_STRINGS (a JSON array), set locally in
   * tests/private-strings.local.json or in CI as a repository secret.
   * Without them the check is skipped rather than silently passing.
   */
  const raw = process.env.PRIVATE_STRINGS ?? readLocalList();
  const forbidden: string[] = raw ? JSON.parse(raw) : [];

  test('no private or third-party personal data is published', async ({ page }) => {
    test.skip(forbidden.length === 0, 'PRIVATE_STRINGS not configured – nothing to check against');
    for (const path of ['/', '/en/', '/datenschutz/', '/en/privacy/', '/notizen/layout-shift/', '/en/notes/layout-shift/']) {
      await page.goto(path);
      const html = await page.content();
      for (const needle of forbidden) {
        // The needle itself is never printed, so a failure cannot leak it either.
        expect(html.includes(needle), `${path} exposes a value from the private list`).toBe(false);
      }
    }
  });
});

test.describe('Resilience', () => {
  test('content stays visible when JavaScript is unavailable', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');
    // Sections animate in via IntersectionObserver; without JS they must not stay hidden.
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const hidden = await page.locator('.reveal').evaluateAll((nodes) =>
      nodes.filter((n) => Number(getComputedStyle(n).opacity) === 0).length,
    );
    expect(hidden, 'no .reveal section may stay invisible without JS').toBe(0);
    await context.close();
  });
});
