import { test, expect } from '@playwright/test';

test.describe("checking testing", () => {

  test("amazon test", async ({ page }) => {
    await page.goto("https://www.amazon.in/");

    const title = await page.title();
    console.log("Title:", title);

    // Click on "Sign in" container
    await page.locator(".nav-line-1-container").click();

    // Verify redirect to Sign-In page
    await expect(page).toHaveURL(/signin/);

    // Fill in email
    await page.locator("#ap_email_login").fill("rajesh@yopmail.com");

    // Click Continue
    await page.locator("input#continue").click();

    // Fill in password
    await page.locator("#ap_password_login").fill("rajesh@yopmail.com");

    // Click Sign-In
    await page.locator("input#signInSubmit").click();
  });

  test("slow amazon load test",{tag:'@fast'}, async ({ page }) => {
    // Simulating a slow test
    test.info().setTimeout(60_000); // Set timeout if needed

    await page.goto("https://www.amazon.in/");
    const title = await page.title();
    console.log("Slow test title:", title);
  });

});
