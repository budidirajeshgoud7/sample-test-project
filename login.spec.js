import { test, expect } from "@playwright/test";

test.describe(" qabrains test", () => {
      let page;

  test.beforeAll("before each", () => {
    console.log("it will be excuted one time before all");
  });

  test.beforeEach(async ({ context }) => {
    console.log("📥 beforeEach: Creating new page");
    page = await context.newPage();
    await page.goto("https://www.tirabeauty.com/");
  });

  test.afterEach(async () => {
    console.log("🧹 afterEach: Closing page");
    await page.close();
  });

  test.afterAll("after each", () => {
    console.log("it will be excuted one time after all");
  });

  test("login", async ( ) => {
    await page
      .locator("div[class='profile-icons profile-logout'] img[title='Profile']")
      .click();

    await page.fill("input[name='mobile-number']", "9441049014");

    await page.locator("img[alt='checkbox']").click();

    await page.getByRole("button", { name: "Send OTP" }).click();

    await expect(
      page.getByText("Please enter the 4 digit OTP that we just sent on")
    ).toBeVisible();
  });
});
