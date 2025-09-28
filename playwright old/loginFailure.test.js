const { test, expect } = require("@playwright/test");

test("loginFailure", async ({ page }) => {
  await page.goto("https://curology.com/");

  await page.getByRole("button", { name: "Log In" }).click();

  await page.fill("#email--1", "test2233@yopmail.com");

  await page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

  await page.fill("#password--3", "Qwerty1432");

  await page.screenshot();

  await page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

  const loginError = page.locator("output[role='alert']");

  await loginError.waitFor({ state: "visible", timeout: 5000 });

  console.log("login error", loginError);

  const loginErrorVisible = await loginError.isVisible();

  await expect(loginErrorVisible).toBe(true);
});
