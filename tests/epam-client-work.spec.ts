import { test, expect } from '@playwright/test';

test('navigate from Services to EPAM Client Work', async ({ page }) => {
  // Open the EPAM homepage.
  await page.goto('https://www.epam.com/');

  // Use the Services header navigation to open the Services landing page.
  // The homepage carousel can overlap the header hit area, so force the
  // Services link click while retaining the accessible role/name locator.
  await page.getByRole('link', { name: 'Services', exact: true }).click({ force: true });
  await expect(page).toHaveURL(/\/services\/?$/);

  // Follow the prominent link to the Client Work page.
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Confirm the destination page is loaded and its title is visible.
  await expect(page).toHaveURL(/\/services\/client-work\/?$/);
  await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
});
