import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const PATHS = [
  '/',
  '/en/',
  '/datenschutz/',
  '/en/privacy/',
  '/notizen/layout-shift/',
  '/en/notes/layout-shift/',
  '/demos/spam-erkennung/',
  '/en/demos/spam-detection/',
  '/demos/soc-regeln/',
  '/en/demos/soc-rules/',
  '/demos/petri-netz/',
  '/en/demos/petri-net/',
  '/berichte/qa-liste/',
  '/en/reports/qa-list/',
];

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
      'Zeilen Tests',
      'Endpoint-Sensorik',
      'dokumentierter Fall',
      'Produktbilder',
      'Farbe A',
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
    await page.getByRole('link', { name: /^English$/ }).first().click();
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
    for (const path of PATHS) {
      await page.goto(path);
      await expect(page.locator('h1'), `${path} must have one h1`).toHaveCount(1);
    }
  });

  test('the two navigations have distinct accessible names', async ({ page }) => {
    await page.goto('/');
    const names = await page.locator('nav[aria-label]').evaluateAll((nodes) =>
      nodes.map((n) => n.getAttribute('aria-label')),
    );
    expect(names.length, 'the page needs a named navigation').toBeGreaterThan(0);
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
    for (const path of PATHS) {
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
    for (const path of PATHS) {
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
  test('no page scrolls sideways, from small phones to wide screens', async ({ page }) => {
    for (const width of [320, 375, 768, 900, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of PATHS) {
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${path} at ${width}px`).toBe(0);
      }
    }
  });

  test('a first visit on a slow connection already shows the real typeface', async ({ page, context }) => {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 90_000 });
    await page.goto('/');
    const [shown, fallback] = await page.evaluate(() => {
      // Width of the name as painted, compared with the same text in the fallback font.
      const name = document.querySelector<HTMLElement>('h1 span')!;
      const width = () => {
        const range = document.createRange();
        range.selectNodeContents(name.firstChild!);
        return range.getBoundingClientRect().width;
      };
      const before = width();
      name.style.fontFamily = "'Helvetica Neue', Arial, sans-serif";
      return [before, width()];
    });
    expect(Math.abs(shown - fallback), 'the name is painted in the system font').toBeGreaterThan(3);
  });

  test('the portrait never covers the name or the introduction', async ({ page }) => {
    await page.goto('/');
    for (const width of [320, 375, 430, 599, 601, 700, 768, 820, 899, 901, 1024, 1240, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const covered = await page.evaluate(() => {
        const photo = document.querySelector('header img')!.getBoundingClientRect();
        // Measure the text nodes: the elements around them span the full width.
        const texts = document.createTreeWalker(document.querySelector('header img')!.closest('header')!, NodeFilter.SHOW_TEXT);
        while (texts.nextNode()) {
          if (!texts.currentNode.parentElement!.closest('h1, p')) continue;
          const range = document.createRange();
          range.selectNodeContents(texts.currentNode);
          for (const r of range.getClientRects()) {
            if (r.width > 1 && r.right > photo.left && r.left < photo.right && r.bottom > photo.top && r.top < photo.bottom) return true;
          }
        }
        return false;
      });
      expect(covered, `portrait overlaps text at ${width}px`).toBe(false);
    }
  });

  test('the language link keeps the current section', async ({ page }) => {
    await page.goto('/#kontakt');
    await page.getByRole('link', { name: /^English$/ }).first().click();
    await expect(page).toHaveURL(/\/en\/?#contact$/);
  });

  test('content stays visible when JavaScript is unavailable', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Nothing may depend on a script to appear …
    const blocks = page.locator('main section, main article, main h2');
    expect(await blocks.count()).toBeGreaterThan(10);
    for (const block of await blocks.all()) {
      await expect(block).toBeVisible();
      await expect(block).toHaveCSS('opacity', '1');
    }
    // … and controls that cannot work without one are not offered.
    for (const control of await page.locator('button').all()) await expect(control).toBeHidden();
    await context.close();
  });
});
