export class ShoppingPOM {
  constructor(page) {
    this.page = page;
    this.men = "Men";
    this.beard = "Beard & Moustache Oil";
  }

  async loadMenBeardProducts() {
    await this.page.goto("https://www.tirabeauty.com/");

    await this.page.getByRole("link", { name: this.men }).first().hover();
 
    await this.page.getByRole("link", { name: this.beard }).first().click();
   }
}
