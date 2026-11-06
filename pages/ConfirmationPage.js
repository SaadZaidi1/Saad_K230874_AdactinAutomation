class ConfirmationPage {
  constructor(page) {
    this.page = page;
    this.orderNumber = page.locator('#order_no');
    this.myItineraryButton = page.locator('#my_itinerary');
    this.logoutButton = page.getByRole('link', { name: 'Logout', exact: true });
  }

  async getOrderNumber() {
    return (await this.orderNumber.inputValue()).trim();
  }

  async openItinerary() {
    await this.myItineraryButton.click();
  }
}

export { ConfirmationPage };