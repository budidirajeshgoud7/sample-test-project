export class loginPagePOM {

  constructor(page) {
    this.page = page;
  }

  async goToLoginPage() {
    await this.page.goto("https://curology.com/");

    await this.page.getByRole("button", { name: "Log In" }).click();
  }

  async loginUser(email, password) {
    await this.page.fill("#email--1", email);

    await this.page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

    await this.page.fill("#password--3", password);

    await this.page.click(".css-1bbvlsv-ButtonContents.e1o6r7v81");

    // await expect( this.page.locator("text=Checkout")).toBeVisible();
  }
}
