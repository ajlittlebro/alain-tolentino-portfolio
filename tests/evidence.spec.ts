import { test, expect } from '@playwright/test';

/** The test report and the recording: figures that must agree with each other, and media that must load. */
for (const { path, totals, pass } of [
  { path: '/berichte/qa-liste/', totals: ['1 von 9', '4 von 9', '9 von 9'], pass: 'bestanden' },
  { path: '/en/reports/qa-list/', totals: ['1 of 9', '4 of 9', '9 of 9'], pass: 'passed' },
]) {
  test(`the totals in ${path} match the rows, and every entry in the contents leads somewhere`, async ({ page }) => {
    await page.goto(path);
    const table = page.locator('.results');
    await expect(table.locator('tbody tr')).toHaveCount(9);
    await expect(table.locator('tfoot td')).toHaveText(totals);
    for (const [i, total] of totals.entries()) {
      const cells = await table.locator(`tbody td:nth-of-type(${i + 1})`).allTextContents();
      expect(cells.filter((c) => c === pass).length).toBe(Number(total[0]));
    }
    for (const href of await page.locator('nav a').evaluateAll((a) => a.map((x) => x.getAttribute('href')!))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    // The class belongs to the university: no source code on the page.
    await expect(page.locator('code, pre')).toHaveCount(0);
    // Printed from the dark theme, the text is still black on white.
    await page.emulateMedia({ media: 'print', colorScheme: 'dark' });
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('body')).toHaveCSS('color', 'rgb(17, 17, 17)');
  });
}

for (const { path, lang, first } of [
  { path: '/', lang: 'de', first: 'Alle Daten im Video sind erfunden' },
  { path: '/en/', lang: 'en', first: 'All data in this video is made up' },
]) {
  test(`the recording on ${path} loads only on demand and has captions in both languages`, async ({ page, request }) => {
    const requests: string[] = [];
    page.on('request', (r) => requests.push(r.url()));
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(requests.filter((u) => u.endsWith('.mp4'))).toEqual([]);

    const video = page.locator('article[aria-labelledby="arch-sisdon"] video');
    await expect(video).toHaveAttribute('aria-label', /SISDON/);
    await expect(video.locator('track[default]')).toHaveAttribute('srclang', lang);
    for (const l of ['de', 'en']) {
      const captions = await request.get(`/media/sisdon.${l}.vtt`);
      expect(captions.ok()).toBe(true);
      const cues = [...(await captions.text()).matchAll(/([\d:.]+) --> ([\d:.]+)/g)];
      expect(cues.length).toBe(11);
      for (let i = 1; i < cues.length; i++) expect(cues[i][1], 'no gap and no overlap').toBe(cues[i - 1][2]);
    }
    const media = await request.get('/media/sisdon.mp4');
    expect(media.headers()['content-type']).toBe('video/mp4');
    await expect(page.locator('article[aria-labelledby="arch-sisdon"] details')).toContainText(first);
  });
}
