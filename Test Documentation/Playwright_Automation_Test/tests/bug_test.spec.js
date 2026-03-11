import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.screenshot({ path: 'screenshots/bug_ss/checkout_without_product.png', fullPage: true });
  await page.locator('[data-test="checkout"]').click();
  await page.screenshot({ path: 'screenshots/bug_ss/continue_without_product.png', fullPage: true });
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('randy');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('feliciano');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('4216');
  await page.locator('[data-test="continue"]').click();
  await page.screenshot({ path: 'screenshots/bug_ss/overview_without_product.png', fullPage: true });
  await page.locator('[data-test="finish"]').click();
});