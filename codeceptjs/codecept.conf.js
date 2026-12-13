// CodeceptJS config — Playwright helper drives Chrome, REST + JSONResponse helpers handle API tests.
exports.config = {
  tests: './*_test.js',
  output: './output',
  helpers: {
    Playwright: {
      url: 'https://www.saucedemo.com',
      browser: 'chromium',
      show: process.env.HEADLESS !== 'true',   // HEADLESS=true npm run codecept:ui
      chromium: { channel: 'chrome' },         // real Chrome; remove for bundled Chromium
      waitForNavigation: 'load',
      waitForTimeout: 10000,
    },
    REST: {
      endpoint: 'https://jsonplaceholder.typicode.com',
      defaultHeaders: { 'Content-Type': 'application/json', Accept: 'application/json' },
      timeout: 10000,
    },
    JSONResponse: {},
  },
  include: {
    I: './steps_file.js',
    loginPage: './pages/LoginPage.js',
  },
  plugins: {
    screenshotOnFail: { enabled: true },
    retryFailedStep: { enabled: true },
  },
  name: 'test-automation-starter',
};
