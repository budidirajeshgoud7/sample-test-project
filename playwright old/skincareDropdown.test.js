import { test, expect } from "@playwright/test";

let testVar;

test.beforeAll("before all test", async ({}) => {
  testVar = "its a test variable";
});

test.beforeEach("before each test", async ({ page }) => {
  await page.goto("https://curology.com/");
});

test.afterEach("after each test", async ({}) => {
  localStorage.clear();
});

test.afterAll("after all test", async ({}) => {
  testVar = null;
});

test("Skincare Dropdown Test", async ({ page }) => {
  await page.locator("button[aria-label='Skincare 101'] ").click();

  const allstories = page
    .locator("(//a[@class='css-u1q4pi'][normalize-space()='All stories'])")
    .first();
  await expect(allstories).toBeVisible();

  await allstories.click();

  await page.waitForURL("https://curology.com/blog/");

  const pageNumber = page.locator("//a[normalize-space()='4']");

  await expect(pageNumber).toBeVisible();

  await pageNumber.click();

  const articleLink = page.getByText(
    "What helps clear facial acne? Here’s what we know",
    { exact: true }
  );

  await expect(articleLink).toBeVisible();
  await articleLink.click();

  console.log("1st test");

  await expect(
    page.locator("img[alt='Happy teen girl with braces']")
  ).toBeVisible();
});

test("2nd test", async ({ page }) => {
  console.log("2nd test");
});
