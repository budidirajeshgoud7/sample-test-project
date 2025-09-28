const { test, expect } = require("@playwright/test");
const { default: StartSkinConsulationPOM } = require("./startSkinPOM");
const { default: SkinConsultationPOM } = require("./skinConsultationPOM");
const { default: HealthPOM } = require("./healthPOM");

test("startSkinConsulation", async ({ page }) => {
  test.step("StartSkinConsulationBasicSteps", async () => {
    const startSkinConsultation = new StartSkinConsulationPOM(page);
    await startSkinConsultation.startSkinConsulation();

  const checkBox = page.locator("//input[@id='cur-checkbox-:r2:']");
  await expect(checkBox).toBeChecked();

  await page.click("//div[normalize-space()='Next']");
  });

  // await page.getByLabel("Email").fill("hello1234@yopmail.com");
  // await page.getByLabel("Password").fill("Qwerty1432@");
  // await page.getByText("See your routine", { exact: true }).click();

  test.step("", asn)

  const skinConsultation = new SkinConsultationPOM(page);

  await skinConsultation.selectSkinGoals();
  await skinConsultation.chooseSkinType();
  await skinConsultation.answerSkinIrritation();
  await skinConsultation.pickRoutineProducts();

  const health = new HealthPOM(page);

  await health.start();

  await page.getByLabel("Email").fill("hello1234@yopmail.com");
  await page.getByLabel("Password").fill("Qwerty1432@");

  await page.getByText("See your routine", { exact: true }).click();
  await page.waitForSelector("text=Check out", { timeout: 60000 });

  const checkOutBtn = page.getByRole("button", { name: "Check out now" });

  expect(checkOutBtn).toBeVisible();
});
