class StartSkinConsulationPOM {
  constructor(page) {
    this.page = page;
    this.startBtn =
      "(//span[normalize-space()='Start your skin consultation'])";
  }

  async startSkinConsulation() {
    await this.page.goto("https://curology.com");

    await this.page.click(this.startBtn);

    
  await this.page.click("//select[@id='state']");

  await this.page.selectOption("#state", "KS");

  await this.page.click("//input[@id='birthdate']");

  await this.page.fill("//input[@id='birthdate']", "01/01/2000");

  const checkBox = this.page.locator("//input[@id='cur-checkbox-:r2:']");
  await checkBox.check();
  }


}


export default StartSkinConsulationPOM;