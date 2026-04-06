import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { HomePage } from '../pages/homePage.js';
import { ProductPage } from '../pages/productPage.js';
import { CartPage } from '../pages/cartPage.js';
import data from '../utils/testData.json';

test('Checkout Tests', async ({ page }) => {

  const login = new LoginPage(page);
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await login.goto();
  await login.login(data.user.username, data.user.password);
  await login.verifyLoginSuccess();

  const products = await home.getAllProducts();
  const selected = [products[0].title];

  await home.openProduct(selected[0]);

  expect(await product.verifyProduct(selected[0])).toBeTruthy();

  await product.addToCart();
  await product.verifyAdded();

  await home.goToCart();

  expect(await cart.verifyProducts(selected)).toBeTruthy();

  await cart.goToCheckout();

  await page.fill('#first-name', data.checkout.firstName);
  await page.fill('#last-name', data.checkout.lastName);
  await page.fill('#postal-code', data.checkout.postalCode);

  await page.click('#continue');
  await page.click('#finish');

  await expect(page.locator('.complete-header')).toBeVisible();
});