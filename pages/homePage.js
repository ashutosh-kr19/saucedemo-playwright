export class HomePage {
  constructor(page) {
    this.page = page;
    this.products = page.locator('.inventory_item');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async getAllProducts() {
    const count = await this.products.count();
    let list = [];

    for (let i = 0; i < count; i++) {
      const item = this.products.nth(i);
      const title = await item.locator('.inventory_item_name').innerText();
      const price = await item.locator('.inventory_item_price').innerText();
      list.push({ title, price });
    }

    return list;
  }

  async openProduct(productName) {
    await this.page.locator(`text=${productName}`).click();
  }

  async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item', {
      has: this.page.locator(`text=${productName}`)
    });

    await product.locator('button').click();
  }

  async verifyCartCount(count) {
    await this.cartBadge.waitFor();
    return (await this.cartBadge.innerText()) === String(count);
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}