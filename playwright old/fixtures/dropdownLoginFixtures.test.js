import { test, expect } from "./fixtures/loginFixtures";

test("dropdown loginFixtures test", async ({ login }) => {
  // await page.click("//a[@aria-label='Back to Homepage']");

    const page=login;
  await page.goto("https://curology.com/");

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
