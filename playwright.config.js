// @ts-check
// Playwright + Gherkin (playwright-bdd).
// `bddgen` turns tests/playwright/features/*.feature into Playwright tests in .features-gen/,
// then the normal Playwright runner executes them. `npm run pw:test` does both.
const { defineConfig, devices } = require('@playwright/test');
const { defineBddConfig, cucumberReporter } = require('playwright-bdd');

const testDir = defineBddConfig({
  features: 'tests/playwright/features/**/*.feature',
  steps: 'tests/playwright/steps/**/*.js',
});

module.exports = defineConfig({
  testDir,
  timeout: 30_000,
  retries: process.env.CI ? 2 : 0,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    cucumberReporter('html', { outputFile: 'cucumber-report/index.html' }),
    cucumberReporter('json', { outputFile: 'cucumber-report/report.json' }),
  ],

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      // UI scenarios tagged @ui run in real Google Chrome.
      // Remove `channel: 'chrome'` to use Playwright's bundled Chromium.
      name: 'chrome',
      grep: /@ui/,
      use: { ...devices['Desktop Chrome'], channel: 'chrome', baseURL: process.env.UI_URL || 'https://www.saucedemo.com' },
    },
    {
      // API scenarios tagged @api: steps only use the `request` fixture, so no browser opens.
      name: 'api',
      grep: /@api/,
      use: {
        baseURL: process.env.API_URL || 'https://jsonplaceholder.typicode.com',
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
