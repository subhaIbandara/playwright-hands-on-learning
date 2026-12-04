import { test, expect } from '@playwright/test';

// Loaded from .env via playwright.config.ts
const TTACART_PASSWORD = process.env.TTACART_PASSWORD;
if (!TTACART_PASSWORD) {
  throw new Error('TTACART_PASSWORD is not set. Add it to your .env file (see .env.example).');
}

test('TTACart - Login, Navigation, Logout, and Invalid Login', async ({ page }) => {

  // 1. Navigate to the TTACart application
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

  // 2. Login with valid credentials
  await page.locator('[data-test="login-credentials"]').click();
  await page.locator('body').press('ControlOrMeta+c');

  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');

  await page.locator('[data-test="login-password"]').click();
  await page.locator('body').press('ControlOrMeta+c');

  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(TTACART_PASSWORD);

  await page.locator('[data-test="login-button"]').click();

  // 3. Verify successful login and Products page
  await page.locator('[data-test="title"]').click();
  await expect(page.locator('[data-test="title"]')).toContainText('Products');

  // 4. Verify application header
  await page.locator('[data-test="primary-header"]').getByText('TTACart').click();
  await expect(page.locator('[data-test="primary-header"] span')).toContainText('TTACart');

  // 5. Verify menu open and close functionality
  await page.locator('[data-test="open-menu"]').click();
  await page.locator('[data-test="close-menu"]').click();

  // 6. Verify sidebar navigation options
  await page.locator('[data-test="open-menu"]').click();

  await expect(page.locator('[data-test="inventory-sidebar-link"]')).toContainText('All Items');
  await expect(page.locator('[data-test="about-sidebar-link"]')).toContainText('About');

  // 7. Logout from the application
  await page.locator('[data-test="logout-sidebar-link"]').click();

  // 8. Attempt login with invalid credentials
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('test');

  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('123');

  await page.locator('[data-test="login-button"]').click();

  // 9. Verify the invalid login error message
  await expect(page.locator('[data-test="error"]')).toContainText(
    'Epic sadface: Username and password do not match any user in this service'
  );
});