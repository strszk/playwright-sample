const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test.setTimeout(60_000);  // ← 個別テストにゆとりを持たせる（60秒）

test('ログイン成功後にWelcomeメッセージが表示される', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('https://the-internet.herokuapp.com/login');
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  const dashboardPage = new DashboardPage(page);
  const message = await dashboardPage.getFlashMessage();
  await expect(message).toContain('You logged into a secure area!');
});