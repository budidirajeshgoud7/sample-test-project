
const { test, expect } = require("@playwright/test");

test("removeItemsFromCart", async ({ page }) => {
  page.goto("https://curology.com/shop/hydro-plus-spf-moisturizer");

  await page.waitForSelector("//div[contains(text(),'Add to cart')]");

  await page.click("//div[contains(text(),'Add to cart')]");

  await page.goto("https://curology.com/shop/the-cleanser");

  await page.waitForSelector("//div[contains(text(),'Add to cart')]");

  await page.click("//div[contains(text(),'Add to cart')]");
  await page.goto("https://curology.com/shop/hydro-plus-spf-moisturizer");

  await page.click("(//li[@class='cur-flex cur-items-center'])[7]");

  // await page.waitForSelector("//h1[@id='radix-:rv:']");

  await page.waitForSelector("//ul[@data-testid='cart-line-items-list']");

  const previousSubtotal = await page
    .locator("h3[data-testid='subtotal-value']")
    .textContent();

  const cartItems = page.locator(
    "//ul[@data-testid='cart-line-items-list']/li"
  );
  const count = await cartItems.count();

  for (let i = 0; i < count; i++) {
    const item = cartItems.nth(i);
    const removeBtn = item.locator("button[data-testid^='remove-']");

    if (await removeBtn.isVisible()) {
      await removeBtn.click();
    }
  }

  const emptyMessage = await page
    .locator("text=Your Cart is Empty")
    .isVisible();

  expect(emptyMessage).toBeTruthy();
});
