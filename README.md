# Test Automation Starter (JavaScript)

API requests + Chrome browser automation with **Playwright**, **CodeceptJS** and **Selenium WebDriver**.

- UI target: https://www.saucedemo.com (public demo shop)
- API target: https://jsonplaceholder.typicode.com (fake REST API)

## Setup

Prerequisites: **Node.js 20+** and **Google Chrome**.

One-step install (reads `requirements.txt`, installs all packages, Playwright's Chromium, and verifies Cypress):

```bash
# Windows
install.bat

# macOS / Linux
chmod +x install.sh && ./install.sh
```

Or manually: `npm install && npx playwright install chromium`

> Cypress is pinned to v13 so it works on Node 20. Cypress 16 needs Node 22+;
> if you're on Node 22, you can bump it in `requirements.txt` and `package.json`.

Google Chrome must be installed for `channel: 'chrome'` (Playwright/CodeceptJS) and for Selenium.
To use Playwright's bundled Chromium instead, remove `channel: 'chrome'` from the configs.

## Run

| Tool | Command |
|---|---|
| Playwright (Gherkin) – all | `npm run pw:test` |
| Playwright – API scenarios | `npm run pw:api` |
| Playwright – UI scenarios, headed Chrome | `npm run pw:ui` |
| Playwright – `@smoke` tag only | `npm run pw:smoke` |
| Playwright – HTML report | `npm run pw:report` |
| Playwright – Cucumber HTML report | `npm run pw:cucumber-report` |
| CodeceptJS – all | `npm run codecept:test` |
| CodeceptJS – API (@api) | `npm run codecept:api` |
| CodeceptJS – UI (@ui) | `npm run codecept:ui` |
| Selenium + axios (Mocha) | `npm run selenium:test` |
| Cypress – interactive runner (Chrome) | `npm run cy:open` |
| Cypress – all, headless Chrome | `npm run cy:run` |
| Cypress – API only | `npm run cy:api` |
| Cypress – UI only | `npm run cy:ui` |
| Everything | `npm run test:all` |

Headless: `HEADLESS=true npm run selenium:test` / `HEADLESS=true npm run codecept:ui`
(Windows PowerShell: `$env:HEADLESS="true"; npm run selenium:test`)

## Layout

```
playwright.config.js                     # playwright-bdd setup; projects: chrome (@ui) + api (@api)
tests/playwright/features/api.feature    # Gherkin API scenarios
tests/playwright/features/login.feature  # Gherkin UI scenarios (Background, Outline, tags)
tests/playwright/steps/fixtures.js       # custom fixtures + Given/When/Then
tests/playwright/steps/api.steps.js      # API step definitions (request fixture)
tests/playwright/steps/ui.steps.js       # UI step definitions
tests/playwright/pages/                  # page objects (LoginPage, InventoryPage)
codeceptjs/codecept.conf.js   # Playwright + REST + JSONResponse helpers
codeceptjs/api_test.js        # REST scenarios
codeceptjs/ui_test.js         # UI scenarios, page object, DataTable
codeceptjs/pages/LoginPage.js # page object
codeceptjs/steps_file.js      # custom I.loginAs()
selenium/ui.test.js           # Selenium WebDriver + Chrome
selenium/api.test.js          # axios API tests
cypress.config.js             # baseUrl, apiUrl, retries
cypress/e2e/api.cy.js         # cy.request GET/POST/PUT/DELETE, fixture payload
cypress/e2e/ui.cy.js          # login, cart, cy.intercept, data-driven users
cypress/support/commands.js   # cy.login(), cy.api()
cypress/fixtures/post.json    # test data
requirements.txt              # all packages + prerequisites
install.sh / install.bat      # one-step installers
```

## Playwright with Gherkin

Playwright tests are written as `.feature` files using [playwright-bdd](https://github.com/vitalets/playwright-bdd).
`bddgen` converts them into Playwright tests in `.features-gen/` (auto-generated, don't edit), and then
`playwright test` runs them, so you keep Playwright's runner, trace viewer, retries and HTML report.
The `pw:*` scripts run both steps for you.

Adding a scenario:
1. Write it in a `.feature` file under `tests/playwright/features/` and tag the feature `@ui` or `@api`
   (the tag decides whether it runs in Chrome or as an API test).
2. Run `npm run pw:gen`. If a step has no definition, bddgen prints a ready-to-paste snippet.
3. Add the step to `tests/playwright/steps/`. Always import `Given/When/Then` from `./fixtures`.

Point the tests at another environment with `API_URL=... UI_URL=... npm run pw:test`.
