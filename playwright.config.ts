import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests run against the real production build, not the dev server,
 * so what is tested is exactly what gets deployed.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run preview -- --port 4321 --ignore-lock', // --ignore-lock: servidor en primer plano aunque lo lance un agente (Astro 7 lo pasaría a segundo plano y quedaría huérfano)
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
