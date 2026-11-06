class ItineraryPage {
  constructor(page) {
    this.page = page;
    this.orderRows = page.locator('#booking_form table tr');
    this.searchOrderId = page.locator('#order_id_text');
    this.searchButton = page.locator('#search_hotel_id');
    this.logoutButton = page.getByRole('link', { name: 'Logout', exact: true });
    this.logoutMessage = page.getByText('You have successfully logged out.');
  }

  async hasOrder(orderId) {
    await this.searchOrderId.fill(orderId);
    await this.searchButton.click();

    const textMatch = await this.page.getByText(orderId, { exact: true }).first().isVisible().catch(() => false);
    if (textMatch) return true;

    const rowMatch = await this.page.locator('tr').filter({ hasText: orderId }).first().isVisible().catch(() => false);
    if (rowMatch) return true;

    return this.page.locator('input[id^="order_id_"]').evaluateAll(
      (orders, expectedId) => orders.some(order => order.value === expectedId),
      orderId
    );
  }

  async logout() {
    await Promise.all([
      this.page.waitForURL(/Logout\.php/, { waitUntil: 'commit' }),
      this.logoutButton.click()
    ]);
  }
}

export { ItineraryPage };