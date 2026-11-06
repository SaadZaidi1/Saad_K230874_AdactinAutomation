class SelectHotelPage {
  constructor(page) {
    this.page = page;
    this.firstHotel = page.locator('input[name="radiobutton_0"]');
    this.continueButton = page.locator('#continue');
    this.hotelNames = page.locator('#select_form table tr td input[name^="radiobutton_"]');
  }

  async selectFirstAndContinue() {
    await this.firstHotel.check();
    await this.continueButton.click();
  }
}

export { SelectHotelPage };