import { test, expect } from '@playwright/test';

// Loaded from .env via playwright.config.ts
const TTACART_PASSWORD = process.env.TTACART_PASSWORD;

if (!TTACART_PASSWORD) {
  throw new Error('TTACART_PASSWORD is not set. Add it to your .env file (see .env.example).');
}

// Test 1: Verify successful login
test('should login successfully with valid credentials', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

  await page.locator('[data-test="login-credentials"]').click();
  await page.locator('body').press('ControlOrMeta+c');

  await page.locator('[data-test="username"]').fill('standard_user');

  await page.locator('[data-test="login-password"]').click();
  await page.locator('body').press('ControlOrMeta+c');

  await page.locator('[data-test="password"]').fill(TTACART_PASSWORD);
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="title"]')).toContainText('Products');
});

/**
 * Test 2: Verify application header
 * test.skip() marks a test to be skipped. 
 * Playwright does not execute the test and reports it as skipped.
 * Other tests continue running normally.
 */

test.skip('should display the TTACart application header', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill(TTACART_PASSWORD);
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="primary-header"] span')).toContainText('TTACart');
});

/**
 * Test 3: Verify menu open and close functionality
 * test.fixme() marks a test as needing a fix. 
 * Playwright does not execute the test and reports it as skipped.
 */
test.fixme('should open and close the sidebar menu', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill(TTACART_PASSWORD);
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="open-menu"]').click();
  await page.locator('[data-test="close-menu"]').click();
});

/**
 * Test 4: Verify sidebar navigation options
 * test.only() runs only the selected test and skips all other tests in the same test run.
 */
test.only('should display sidebar navigation options', async ({ page }) => {

  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill(TTACART_PASSWORD);
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="open-menu"]').click();

  await expect(page.locator('[data-test="inventory-sidebar-link"]')).toContainText('All Items');
  await expect(page.locator('[data-test="about-sidebar-link"]')).toContainText('About');
});

/**
 * Test 5: Verify logout functionality
 * test.slow() increases the test timeout to three times the default duration, 
 * giving slower tests more time to complete.
 * If the normal timeout is 30 seconds, test.slow() increases it to 90 seconds.
 */
test.only('should logout successfully', async ({ page }) => {

  test.slow(); // Increases the allowed test execution time to 3 times the default timeout.
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill(TTACART_PASSWORD);
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="open-menu"]').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();

  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});

// Test 6: Verify error message for invalid login
test('should display an error for invalid login credentials', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');

  await page.locator('[data-test="username"]').fill('test');
  await page.locator('[data-test="password"]').fill('123');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toContainText(
    'Epic sadface: Username and password do not match any user in this service'
  );
});

/**
 * Test 7: Verify expected failure for invalid login
 * test.fail() marks a test as expected to fail. 
 * Playwright runs the test and checks whether it fails as expected.
 */
test.fail('should show an error for invalid login', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('[data-test="username"]').fill('wrong_user');
  await page.locator('[data-test="password"]').fill('wrong_password');
  await page.locator('[data-test="login-button"]').click();
});