const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('ログイン失敗（パスワード間違い）', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('tomsmith', 'wrongPassword!');

  // 実際のメッセージを取得してログ出力
 await expect(page.locator('#flash'))
  .toContainText('Your password is invalid!');

  // 現状は部分一致で確認（あとで正確な文言に合わせる）
  await expect(page.locator('#flash'))
  .toContainText(/password is invalid/i);
});