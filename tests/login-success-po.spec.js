import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('ログイン成功（Page Object版）', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Given
  await loginPage.goto();

  // When
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  // Then
  await expect(await loginPage.getFlashMessage())
    .toContainText('You logged into a secure area!');
});