export class CartPage {
  constructor(page) {
    this.page = page;
    this.items = page.locator('.cart_item');
    this.checkoutBtn = page.locator('#checkout');
  }

  async verifyProducts(expectedProducts) {
    const count = await this.items.count();
    if (count !== expectedProducts.length) return false;

    for (let i = 0; i < count; i++) {
      const name = await this.items.nth(i).locator('.inventory_item_name').innerText();
      if (!expectedProducts.includes(name)) return false;
    }
    return true;
  }

  async goToCheckout() {
    await this.checkoutBtn.click();
  }
}