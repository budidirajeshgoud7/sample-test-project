import { test as base, expect } from "@playwright/test";
import loginPOM from "./loginPOM";

export const test = base.extend({
  page: async ({ page }, use) => {
    const loginPom = new loginPOM(page);

    await loginPom.goTO();

    await loginPom.loginUser("standard_user", "secret_sauce");

    await use(page);
    await page.close();
  },
});

export { expect };
 