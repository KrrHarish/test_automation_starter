// Selenium WebDriver (JavaScript) + Mocha + Chai — launches Chrome.
// Selenium Manager (built into selenium-webdriver 4.6+) downloads a matching chromedriver automatically.
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { expect } = require('chai');

describe('SauceDemo login (Selenium)', function () {
  let driver;

  before(async function () {
    const options = new chrome.Options().addArguments('--window-size=1366,768');
    if (process.env.HEADLESS === 'true') options.addArguments('--headless=new');

    driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    await driver.manage().setTimeouts({ implicit: 0, pageLoad: 30000 });
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  beforeEach(async function () {
    await driver.get('https://www.saucedemo.com');
  });

  async function login(username, password) {
    const user = await driver.wait(until.elementLocated(By.css('[data-test="username"]')), 10000);
    await user.sendKeys(username);
    await driver.findElement(By.css('[data-test="password"]')).sendKeys(password);
    await driver.findElement(By.css('[data-test="login-button"]')).click();
  }

  it('valid user can log in and add an item to cart', async function () {
    await login('standard_user', 'secret_sauce');

    await driver.wait(until.urlContains('inventory.html'), 10000);
    const title = await driver.findElement(By.className('title')).getText();
    expect(title).to.equal('Products');

    await driver.findElement(By.css('[data-test="add-to-cart-sauce-labs-backpack"]')).click();
    const badge = await driver.wait(until.elementLocated(By.className('shopping_cart_badge')), 5000);
    expect(await badge.getText()).to.equal('1');
  });

  it('locked-out user sees an error', async function () {
    await login('locked_out_user', 'secret_sauce');

    const error = await driver.wait(until.elementLocated(By.css('[data-test="error"]')), 5000);
    expect(await error.getText()).to.contain('locked out');
  });

  afterEach(async function () {
    // Screenshot on failure
    if (this.currentTest.state === 'failed') {
      const fs = require('fs');
      fs.mkdirSync('selenium/screenshots', { recursive: true });
      const png = await driver.takeScreenshot();
      fs.writeFileSync(`selenium/screenshots/${this.currentTest.title.replace(/\W+/g, '_')}.png`, png, 'base64');
    }
  });
});
