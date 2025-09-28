const { test, expect } = require('@playwright/test');

test('Find your treatment button is visible and clickable', async ({ page }) => {
  await page.goto('https://curology.com/');

  const trialButton = page.getByRole('button', { name: /Find your treatment/i });

  await expect(trialButton).toBeVisible();

  await trialButton.click();
  await expect(page).toHaveURL(/start/i); 
});
