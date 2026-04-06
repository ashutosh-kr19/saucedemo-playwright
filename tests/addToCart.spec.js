import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { HomePage } from '../pages/homePage.js';
import data from '../utils/testData.json';

test('Add To Cart Test', async ({ page }) => {

  const login = new LoginPage(page);
  const home = new HomePage(page);

  await login.goto();
  await login.login(data.user.username, data.user.password);
  await login.verifyLoginSuccess();

  const products = await home.getAllProducts();

  const selected = [products[0].title, products[1].title];

  for (let p of selected) {
    await home.addProductToCart(p);
  }

  expect(await home.verifyCartCount(2)).toBeTruthy();
});