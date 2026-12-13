class InventoryPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  addToCart(productId) {
    return this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }
}

module.exports = { InventoryPage };
