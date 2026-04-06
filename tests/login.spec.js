import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import data from '../utils/testData.json';

test.describe('Login Tests', () => {

  test('Valid Login', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login(data.user.username, data.user.password);

    await login.verifyLoginSuccess();
  });

  test('Invalid Login', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('wrong', 'wrong');

    await login.verifyLoginFailure();
  });

});