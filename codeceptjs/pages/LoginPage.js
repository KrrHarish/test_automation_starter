// Page Object for the SauceDemo login page.
const { I } = inject();

module.exports = {
  fields: {
    username: '[data-test="username"]',
    password: '[data-test="password"]',
  },
  loginButton: '[data-test="login-button"]',
  errorMessage: '[data-test="error"]',

  open() {
    I.amOnPage('/');
    I.waitForElement(this.loginButton, 10);
  },

  login(username, password) {
    I.fillField(this.fields.username, username);
    I.fillField(this.fields.password, secret(password));
    I.click(this.loginButton);
  },
};
