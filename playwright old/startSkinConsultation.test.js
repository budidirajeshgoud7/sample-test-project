const { test, expect } = require("@playwright/test");

test("startSkinConsulation", async ({ page }) => {
  await page.goto("https://curology.com");

  await page.click(
    "(//span[normalize-space()='Start your skin consultation'])"
  );

  await page.click("//select[@id='state']");

  await page.selectOption("#state", "KS");

  await page.click("//input[@id='birthdate']");

  await page.fill("//input[@id='birthdate']", "01/01/2000");

  const checkBox = page.locator("//input[@id='cur-checkbox-:r2:']");
  await checkBox.check();
  await expect(checkBox).toBeChecked();

  await page.click("//div[normalize-space()='Next']");

  // await page.getByLabel("Email").fill("hello1234@yopmail.com");
  // await page.getByLabel("Password").fill("Qwerty1432@");

  // await page.getByText("See your routine", { exact: true }).click();

  await page.waitForSelector('input[value="fight_wrinkles_primary"]');

  await page
    .locator('input[value="fight_wrinkles_primary"]')
    .locator("xpath=following-sibling::label")
    .click();

  await page.waitForSelector("//div[contains(text(),'Improve skin texture')]");

  await page.locator("//div[contains(text(),'Improve skin texture')]").click();

  await page.getByRole("button", { name: "Continue" }).click();
  await page.locator("text=Combination").click();

  await page.locator("text=My skin is rarely irritated").click();

  await page.waitForSelector(
    "//img[@alt='Don’t typically get pimples and want to focus on other skin goals']"
  );

  await page.click(
    "//img[@alt='Don’t typically get pimples and want to focus on other skin goals']"
  );

  await page.waitForSelector("text=What products do you use?");

  await page.locator("text=Cleanser").click();

  await page.locator("text=Moisturizer").click();

  await page.locator("text=Sunscreen").click();
  await page.getByRole("button", { name: "Continue" }).click();

  await page.waitForSelector("text=Let’s go over your health history");

  await page.getByRole("button", { name: "Next" }).click();

  await page.waitForSelector("text=What is your gender identity?");
  await page.locator("text=Cisgender man").click();

  await page.waitForSelector("text=What is your assigned sex at birth?");
  await page.locator('label[for="sq_193i_0"]').click();

  await page.waitForSelector("text=Have you ever used retinol?");
  await page.getByText("No", { exact: true }).click();

  await page.waitForSelector(
    "text=Have you ever used any prescription topicals (creams, gels, etc.) for acne, skin aging, dark spots, or rosacea?"
  );
  await page.getByText("No", { exact: true }).click();

  await page.waitForSelector(
    "text=Have you taken (or are you currently taking) any prescription pills for acne or rosacea?"
  );
  await page.getByText("No", { exact: true }).click();

  await page.waitForSelector("text=Do you have any allergies?");
  await page.locator("text=No, I don't have allergies").click();

  await page.waitForSelector(
    "text=Are you using any prescription or over-the-counter medications?"
  );
  await page.getByText("No", { exact: true }).click();

  await page.waitForSelector( "text=Any medical conditions or surgeries?");
  await page.getByText("No", { exact: true }).click();

  
  await page.waitForSelector( "text=Anything else you’d like to share with your provider?");
  await page.getByText("I'm all set").click();

  await page.getByLabel("Email").fill("hello1234@yopmail.com");
  await page.getByLabel("Password").fill("Qwerty1432@");

  await page.getByText("See your routine", { exact: true }).click(); 
  await page.waitForSelector('text=Check out', {timeout:60000} );

const checkOutBtn=  page.getByRole('button', {name: 'Check out now'});

expect(checkOutBtn).toBeVisible();
});
