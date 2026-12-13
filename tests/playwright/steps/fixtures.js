// Custom fixtures shared by all step definitions.
const { test: base, createBdd } = require('playwright-bdd');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

const test = base.extend({
  // Per-scenario scratchpad for API steps (last response, last request body, ...).
  apiContext: async ({}, use) => {
    await use({ response: null, body: null, requestBody: null });
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

const { Given, When, Then, Before, After } = createBdd(test);

module.exports = { test, Given, When, Then, Before, After };
