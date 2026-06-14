import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  // 1. Navigate to the website
  await page.goto('https://playwright.dev/');

  // 2. Expect the title to contain "Playwright"
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  // 1. Navigate to the website
  await page.goto('https://playwright.dev/');

  // 2. Locate the "Get started" link and click it
  await page.getByRole('link', { name: 'Get started' }).click();

  // 3. Expect the page to have a heading named "Installation"
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
