// Renders scripts/og-image.html to public/og-image.png.
import { chromium } from '@playwright/test';

const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL('og-image.html', import.meta.url).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og-image.png' });
await browser.close();
