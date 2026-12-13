// CodeceptJS UI tests — Playwright helper launches Chrome.
Feature('SauceDemo login @ui');

Before(({ loginPage }) => {
  loginPage.open();
});

Scenario('valid user logs in and adds item to cart', ({ I, loginPage }) => {
  loginPage.login('standard_user', 'secret_sauce');
  I.seeInCurrentUrl('/inventory.html');
  I.see('Products', '.title');

  I.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  I.see('1', '.shopping_cart_badge');
});

Scenario('locked-out user sees an error', ({ I, loginPage }) => {
  loginPage.login('locked_out_user', 'secret_sauce');
  I.see('locked out', loginPage.errorMessage);
});

// Data-driven scenario
const users = new DataTable(['username', 'expectedUrl']);
users.add(['standard_user', '/inventory.html']);
users.add(['performance_glitch_user', '/inventory.html']);

Data(users).Scenario('login works for user types', ({ I, current }) => {
  I.loginAs(current.username);       // custom step from steps_file.js
  I.waitInUrl(current.expectedUrl, 15);
});
