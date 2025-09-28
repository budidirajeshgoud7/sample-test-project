import { test, expect } from "@playwright/test";

test("dropdown test", async ({ page }) => {
  await page.goto("https://curology.com/");

  await page.getByRole("button", { name: "Log In" }).click();

  await page.fill("#email--1", "nanitest@yopmail.com");

  await page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

  await page.fill("#password--3", "Qwerty1432");

  await page.screenshot();
  await page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");
  await page.screenshot();

  //   await expect(page.locator("text=Checkout")).toBeVisible();

  await page.click("//a[@aria-label='Back to Homepage']");
 
  const shopButton = page.getByRole("button", { name: "Shop products" });
  await expect(shopButton).toBeVisible();

  await page.waitForTimeout(2000);

  await shopButton.hover();

  await expect(page.getByRole("link", { name: "Cleansers" })).toBeVisible();

  await page.click("//a[@class='css-1pc2um2'][normalize-space()='Cleansers']");

  const options = page.locator(
    "//select[@id='cur-form-control-:Rpvaflv5ja:']"
  );

  await options.selectOption("4WpmU44lGk1ClMe5O7sCmp");

  await page.click("//button[@data-testid='product-the-cleanser-addToCart']");

  await expect(
    page.locator("(//h1[normalize-space()='Cart'])[1]")
  ).toBeVisible();

  await page.click("//div[normalize-space()='Check out']");
});

//await page.waitForLoadState('networkidle');  