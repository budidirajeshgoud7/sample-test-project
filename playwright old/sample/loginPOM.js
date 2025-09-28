class loginPOM {
  constructor(page) {
    this.page = page;
  }

  async goTO() {
    await this.page.goto("https://www.saucedemo.com/");
  }

  async loginUser(username, password) {
    await this.page.locator("#user-name").fill(username); //standard_user
    await this.page.locator("#password").fill(password); //secret_sauce
    await this.page.locator("#login-button").click();
  }
}

export default loginPOM;
