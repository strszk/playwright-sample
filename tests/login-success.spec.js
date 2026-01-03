import { test, expect } from '@playwright/test';

test('ログイン成功シナリオ', async ({ page }) => {
  // Given: ログインページを開いている
  await page.goto('https://the-internet.herokuapp.com/login');

  // When: 正しいユーザー名とパスワードを入力してログインボタンを押す
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  // Then: 成功メッセージが表示される
  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});