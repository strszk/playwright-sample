import { test, expect } from '@playwright/test';

test('複数のタスクを追加できること', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  // 1つ目のタスク
  await page.fill('.new-todo', '読書する');
  await page.press('.new-todo', 'Enter');

  // 2つ目のタスク
  await page.fill('.new-todo', '運動する');
  await page.press('.new-todo', 'Enter');

  // 3つ目のタスク
  await page.fill('.new-todo', 'Playwright練習');
  await page.press('.new-todo', 'Enter');

  // 確認（3つともリストに入っているか）
  await expect(page.locator('.todo-list li')).toContainText(['読書する', '運動する', 'Playwright練習']);
});