export class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.inventory_details_name');
    this.addToCartBtn = page.locator('button:has-text("Add to cart")');
    this.removeBtn = page.locator('button:has-text("Remove")');
  }

  async verifyProduct(title) {
    await this.title.waitFor();
    return (await this.title.innerText()) === title;
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }

  async verifyAdded() {
    await this.removeBtn.waitFor();
  }
}