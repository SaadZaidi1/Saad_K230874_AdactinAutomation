class BookHotelPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('#first_name');
    this.lastName = page.locator('#last_name');
    this.address = page.locator('#address');
    this.cardNumber = page.locator('#cc_num');
    this.cardType = page.locator('#cc_type');
    this.expiryMonth = page.locator('#cc_exp_month');
    this.expiryYear = page.locator('#cc_exp_year');
    this.cvv = page.locator('#cc_cvv');
    this.bookNowButton = page.locator('#book_now');
    this.cancelButton = page.locator('#cancel');
  }

  async fillBooking(details, payment) {
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.address.fill(details.address);
    await this.cardNumber.fill(payment.creditCardNumber);
    await this.cardType.selectOption({ label: payment.creditCardType });
    await this.expiryMonth.selectOption(payment.expiryMonth);
    await this.expiryYear.selectOption(payment.expiryYear);
    await this.cvv.fill(payment.cvv);
  }

  async book() {
    await this.bookNowButton.click();
  }

  async submitEmptyBooking() {
    await this.bookNowButton.click();
  }
}

export { BookHotelPage };