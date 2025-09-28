const { test, expect } = require("@playwright/test");

test.describe("Add to Cart & Quantity check", () => {
  test("Add to Cart", async ({ page }) => {
    await page.goto("https://curology.com/shop/the-cleanser");

    await page.waitForSelector("//div[contains(text(),'Add to cart')]");

    const inputValue = page.locator("//input[@value='1']");
    inputValue.fill("10");

    await page.click("//div[contains(text(),'Add to cart')]");

    const cartLoaded = await page.waitForSelector("//h1[@id='radix-:rv:']");

    if (!cartLoaded) {
      await page.click("1Cart Sidebar Toggle");
    }

    const currentQuantity = parseInt(
      await page.locator("//input[@max='Infinity']").inputValue()
    );
    const previousSubtotal = await page
      .locator("h3[data-testid='subtotal-value']")
      .textContent();
    const decrementBtn = page.locator("(//button[@title='Decrement'])[2]");
    await decrementBtn.click();
    await decrementBtn.click();

    // await expect(page.locator("//input[@max='Infinity']")).toHaveValue("8");

    await page.waitForFunction(
      (prev) => {
        const el = document.querySelector("h3[data-testid='subtotal-value']");
        return el && el.textContent.trim() !== prev.trim();
      },
      previousSubtotal,
      { timeout: 5000 }
    );

    const cartItemValue = parseInt(
      (
        await page.locator("div[data-testid='cart-item-price']").textContent()
      ).replace(/[^0-9.]/g, "")
    );

    const updatedQuantity = parseInt(
      await page.locator("//input[@max='Infinity']").inputValue()
    );
    expect(currentQuantity - 2).toBe(updatedQuantity);

    const localCalculatedTotalValue = cartItemValue * updatedQuantity;

    const websiteTotalValue = parseInt(
      (
        await page.locator("h3[data-testid='subtotal-value']").textContent()
      ).replace(/[^0-9.]/g, "")
    );

    console.log(
      `localCalculatedTotalValue =>${localCalculatedTotalValue}  and websiteTotalValue =>${websiteTotalValue}`
    );

    expect(localCalculatedTotalValue).toBe(websiteTotalValue);
  });
});
