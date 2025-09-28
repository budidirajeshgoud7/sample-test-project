const { test, expect } = require("@playwright/test");

test("login locator test", async ({ page }) => {
  await page.goto("https://curology.com/");

  await page.getByRole("button", { name: "Log In" }).click();

  await page.fill("#email--1", "nanitest@yopmail.com");

  await page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

  await page.fill("#password--3", "Qwerty1432");

  await page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

  await expect(page.locator("text=Checkout")).toBeVisible();
});
