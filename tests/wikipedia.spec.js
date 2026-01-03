import { test, expect } from '@playwright/test';

test('Wikipediaのタイトルを確認', async ({ page }) => {
  await page.goto('https://www.wikipedia.org/');
  await expect(page).toHaveTitle(/Wikipedia/);
});