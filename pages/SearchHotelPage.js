class SearchHotelPage {
  constructor(page) {
    this.page = page;
    this.location = page.locator('#location');
    this.hotel = page.locator('#hotels');
    this.roomType = page.locator('#room_type');
    this.rooms = page.locator('#room_nos');
    this.checkIn = page.locator('#datepick_in');
    this.checkOut = page.locator('#datepick_out');
    this.adults = page.locator('#adult_room');
    this.children = page.locator('#child_room');
    this.searchButton = page.locator('#Submit');
    this.errorSummary = page.locator('#search_form .reg_error, #search_form .error_msg');
  }

  async search(criteria, dates) {
    await this.location.selectOption({ label: criteria.location });
    await this.hotel.selectOption({ label: criteria.hotel });
    await this.roomType.selectOption({ label: criteria.roomType });
    await this.rooms.selectOption(criteria.rooms);
    await this.checkIn.fill(dates.checkIn);
    await this.checkOut.fill(dates.checkOut);
    await this.adults.selectOption(criteria.adults);
    await this.children.selectOption(criteria.children);
    await this.searchButton.click();
  }

  async submitEmptySearch() {
    await this.searchButton.click();
  }
}

export { SearchHotelPage };