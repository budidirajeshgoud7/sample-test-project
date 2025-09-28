import { test as base, expect } from "@playwright/test";
import { loginPagePOM } from "../loginPagePOM";

export const test = base.extend({
  login: async ({ page }, use) => {
    const loginPage = new loginPagePOM(page);

    await loginPage.goToLoginPage();

    await loginPage.loginUser("nanitest@yopmail.com", "Qwerty1432");

    await use(page);
  },
});

export { expect };
