// Step definitions for login.feature (Chrome UI).
const { expect } = require('@playwright/test');
const { Given, When, Then } = require('./fixtures');

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.open();
  await expect(loginPage.loginButton).toBeVisible();
});

When('I log in as {string} with password {string}', async ({ loginPage }, username, password) => {
  await loginPage.login(username, password);
});

Then('I should be on the products page', async ({ page }) => {
  await expect(page).toHaveURL(/inventory\.html/);
});

Then('the page title should be {string}', async ({ inventoryPage }, title) => {
  await expect(inventoryPage.title).toHaveText(title);
});

When('I add {string} to the cart', async ({ inventoryPage }, productId) => {
  await inventoryPage.addToCart(productId);
});

Then('the cart badge should show {int}', async ({ inventoryPage }, count) => {
  await expect(inventoryPage.cartBadge).toHaveText(String(count));
});

Then('I should see the error {string}', async ({ loginPage }, text) => {
  await expect(loginPage.error).toContainText(text);
});

Then('I should see the {string} result', async ({ page, loginPage }, result) => {
  if (result === 'products') {
    await expect(page).toHaveURL(/inventory\.html/, { timeout: 15000 });
  } else {
    await expect(loginPage.error).toBeVisible();
  }
});
