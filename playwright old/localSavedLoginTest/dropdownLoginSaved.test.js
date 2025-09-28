import { test, expect, chromium } from "@playwright/test";

test("dropdown test", async () => {
  const context = await chromium.launchPersistentContext("", {
    storageState: "storageState.json",
  });

  const page = await context.newPage();

  await page.goto("https://curology.com/");

  await page.click("//a[@aria-label='Back to Homepage']");

  const shopButton = page.getByRole("button", { name: "Shop products" });
  await expect(shopButton).toBeVisible();

  await page.waitForTimeout(2000);

  await shopButton.hover();

  await expect(page.getByRole("link", { name: "Cleansers" })).toBeVisible();

  await page.click("//a[@class='css-1pc2um2'][normalize-space()='Cleansers']");

  const dropdown = page.locator(
    "//select[@id='cur-form-control-:Rpvaflv5ja:']"
  );

  await dropdown.selectOption("4WpmU44lGk1ClMe5O7sCmp");

  await page.click("//button[@data-testid='product-the-cleanser-addToCart']");

  await expect(
    page.locator("(//h1[normalize-space()='Cart'])[1]")
  ).toBeVisible();

  await page.click("//div[normalize-space()='Check out']");
});

//await page.waitForLoadState('networkidle');
