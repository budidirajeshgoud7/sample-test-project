class SkinConsultationPOM {
  constructor(page) {
    this.page = page;
    this.wrinklesInput = 'input[value="fight_wrinkles_primary"]';
    this.wrinklesLabel = "xpath=following-sibling::label";
    this.skinTextureLocator = "//div[contains(text(),'Improve skin texture')]";
    this.skinIrritationText = "text=My skin is rarely irritated";
    this.skinGoalsImg =
      "//img[@alt='Don’t typically get pimples and want to focus on other skin goals']";
  }

  async selectSkinGoals() {
    await this.page.waitForSelector(this.wrinklesInput);

    await this.page
      .locator(this.wrinklesInput)
      .locator(this.wrinklesLabel)
      .click();

    await this.page.waitForSelector(this.skinTextureLocator);

    await this.page.locator(this.skinTextureLocator).click();

    await this.page.getByRole("button", { name: "Continue" }).click();
  }

  async chooseSkinType() {
    await this.page.locator("text=Combination").click();
  }
  async answerSkinIrritation() {
    await this.page.locator(this.skinIrritationText).click();

    await this.page.waitForSelector(this.skinGoalsImg);

    await this.page.click(this.skinGoalsImg);
  }

  async pickRoutineProducts() {
    await this.page.waitForSelector("text=What products do you use?");

    await this.page.locator("text=Cleanser").click();

    await this.page.locator("text=Moisturizer").click();

    await this.page.locator("text=Sunscreen").click();
    await this.page.getByRole("button", { name: "Continue" }).click();
  }
}

export default SkinConsultationPOM;