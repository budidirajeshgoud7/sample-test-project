import test from "@playwright/test";
import { chromium } from "playwright";


test("login state save to local", 
async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://curology.com/");

  await page.getByRole("button", { name: "Log In" }).click();

  await page.fill("#email--1", "nanitest@yopmail.com");

  await page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

  await page.fill("#password--3", "Qwerty1432");

  await page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

  await page.context().storageState({ path: "storageState.json" });

  await page.close();
}
)