import { test, expect } from '@playwright/test';

test("Verify", async({page})=>{});

/**
 * Test 2: Verify application header
 * test.skip() marks a test to be skipped.
 * Playwright does not execute the test and reports it as skipped.
 * Other tests continue running normally.
 */
test.skip('checkout with PayPal', async ({ page }) => {
  // never executes
});

/**
 * test.only() runs only the selected test and skips all other tests in the same test run.
 * Use test.only(...) temporarily to focus a test; remove .only before committing.
 */
// test.only('login as Subha', async ({ page }) => {
//   // This runs with the rest of the suite, including on CI.
// });

/**
 * test.fail() marks a test as expected to fail.
 * Playwright runs the test and checks whether it fails as expected.
 */
test.fail('cart total is wrong, BUG-451', async () => {
  expect(90).toBe(100);   // actually returns 90
});

/**
 * test.fixme() marks a test as needing a fix.
 * Playwright does not execute the test and reports it as skipped.
 */
test.fixme('upload 2GB file', async () => {
  // skipped, but flagged as "needs fixing"
  console.log("This is test.fixme")
});

/**
 * test.slow() increases the test timeout to three times the default duration,
 * giving slower tests more time to complete.
 * If the normal timeout is 30 seconds, test.slow() increases it to 90 seconds.
 */
test('full regression report', async () => {
  test.slow(); // Increases the allowed test execution time to 3 times the default timeout.
  console.log(test.info().timeout);   // 90000 instead of 30000
});

test('mobile layout', async ({ page, browserName }) => {
  test.fixme(browserName === 'webkit', 'Safari renders menu wrong'); // skip a test only when running on WebKit (Safari).

  await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
});