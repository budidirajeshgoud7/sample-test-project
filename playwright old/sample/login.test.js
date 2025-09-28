import { test, expect } from "@playwright/test";

test.describe("checkout multiple users with test.step", async () => {
  const userData = [
    { firstName: "Alice", lastName: "Smith", postalCode: "12345" },
    { firstName: "Bob", lastName: "Johnson", postalCode: "54321" },
    { firstName: "Charlie", lastName: "Brown", postalCode: "67890" },
  ];

  for (const user of userData) {
      test(`Checkout flow for ${user.firstName} ${user.lastName}`, async ({ page }) => {
      // Go to login page
      await page.goto("https://www.saucedemo.com/");

      // Login
      await page.fill("#user-name", "standard_user");
      await page.fill("#password", "secret_sauce");
      await page.click("#login-button");

      // Add product to cart
      await page.click("a[id='item_4_title_link'] div.inventory_item_name");
      await page.click("#add-to-cart");

      // Go to cart
      await page.click(".shopping_cart_link");

      // Proceed to checkout
      await page.click("#checkout");

      // Fill checkout info
      await page.fill("#first-name", user.firstName);
      await page.fill("#last-name", user.lastName);
      await page.fill("#postal-code", user.postalCode);

      await page.click("#continue");

      // Finish checkout
      await page.waitForSelector("#finish");
      await page.click("#finish");

      // Verify order completion
      await expect(page.locator(".complete-header")).toHaveText("Thank you for your order!");
    });
  }
});
