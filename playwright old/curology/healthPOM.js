class HealthPOM {
  constructor(page) {
    this.page = page;

     this.letsGoText = "text=Let’s go over your health history";
    this.nextBtn = this.page.getByRole("button", { name: "Next" });
    this.genderIdentityOption = "text=Cisgender man";
    this.sexAtBirthOption = 'label[for="sq_193i_0"]';
    this.retinolAnswer = this.page.getByText("No", { exact: true });

    this.prescriptionTopicalsQuestion =
      "text=Have you ever used any prescription topicals (creams, gels, etc.) for acne, skin aging, dark spots, or rosacea?";
    this.prescriptionPillsQuestion =
      "text=Have you taken (or are you currently taking) any prescription pills for acne or rosacea?";
    this.allergiesQuestion = "text=Do you have any allergies?";
    this.noAllergiesOption = "text=No, I don't have allergies";

    this.medicationsQuestion =
      "text=Are you using any prescription or over-the-counter medications?";
    this.conditionsQuestion = "text=Any medical conditions or surgeries?";
    this.anythingElseQuestion =
      "text=Anything else you’d like to share with your provider?";
    this.imAllSetBtn = "text=I'm all set";
  }

  async start() {
    await this.page.waitForSelector(this.letsGoText);
    await this.nextBtn.click();

    await this.page.waitForSelector(this.genderIdentityOption);
    await this.page.locator(this.genderIdentityOption).click();

    await this.page.waitForSelector(this.sexAtBirthOption);
    await this.page.locator(this.sexAtBirthOption).click();

    await this.page.waitForSelector("text=Have you ever used retinol?");
    await this.retinolAnswer.click();

    await this.page.waitForSelector(this.prescriptionTopicalsQuestion);
    await this.retinolAnswer.click();

    await this.page.waitForSelector(this.prescriptionPillsQuestion);
    await this.retinolAnswer.click();

    await this.page.waitForSelector(this.allergiesQuestion);
    await this.page.locator(this.noAllergiesOption).click();

    await this.page.waitForSelector(this.medicationsQuestion);
    await this.retinolAnswer.click();

    await this.page.waitForSelector(this.conditionsQuestion);
    await this.retinolAnswer.click();

    await this.page.waitForSelector(this.anythingElseQuestion);
    await this.page.locator(this.imAllSetBtn).click();
  }
}

export default HealthPOM;
