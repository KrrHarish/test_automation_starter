// Custom steps available on `I`.
module.exports = function () {
  return actor({
    loginAs(username, password = 'secret_sauce') {
      this.amOnPage('/');
      this.fillField('[data-test="username"]', username);
      this.fillField('[data-test="password"]', password);
      this.click('[data-test="login-button"]');
    },
  });
};
