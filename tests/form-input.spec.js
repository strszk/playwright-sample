import { test, expect } from '@playwright/test';

test('フォームにタスクを入力できること', async ({ page }) => {
  // サイトを開く
  await page.goto('https://demo.playwright.dev/todomvc');

  // 入力欄に文字を入れる
  await page.fill('.new-todo', 'Playwrightの勉強');

  // Enterキーを押す
  await page.press('.new-todo', 'Enter');

  // 入力した内容がリストに追加されたか確認
  await expect(page.locator('.todo-list li')).toContainText('Playwrightの勉強');
});