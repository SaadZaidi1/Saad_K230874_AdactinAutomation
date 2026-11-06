import { test, expect } from '@playwright/test';
import testData from '../test-data/testData.json' with { type: 'json' };
import { getStayDates, randomBookingDetails, hasCredentials } from '../utils/helpers.js';
import { LoginPage } from '../pages/LoginPage.js';
import { SearchHotelPage } from '../pages/SearchHotelPage.js';
import { SelectHotelPage } from '../pages/SelectHotelPage.js';
import { BookHotelPage } from '../pages/BookHotelPage.js';
import { ConfirmationPage } from '../pages/ConfirmationPage.js';

test.beforeEach(async ({ page }) => {
  test.skip(!hasCredentials(), 'Set APP_USERNAME and APP_PASSWORD in .env to run authenticated tests.');
  const login = new LoginPage(page);
  await login.open();
  await expect(page).toHaveTitle('Adactin.com - Hotel Reservation System');
  await login.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);
  await expect(page.locator('#location')).toBeVisible({ message: 'Login should open the search form.' });
});

test('TC_POS_01: successful login with valid credentials', async ({ page }) => {
  await expect(page).toHaveURL(/SearchHotel\.php/);
  await expect(page.locator('#Submit')).toBeEnabled({ message: 'Search button should be enabled after login.' });
  await expect(page.locator('#location')).toBeVisible();
});

test('TC_POS_02: valid hotel search with correct filters', async ({ page }) => {
  const search = new SearchHotelPage(page);
  await search.search(testData.search, getStayDates());
  await expect(page).toHaveURL(/SelectHotel\.php/);
  await expect(page.locator('input[name="radiobutton_0"]')).toBeVisible({ message: 'Search results should offer a hotel to select.' });
  await expect(page.locator('#continue')).toBeEnabled();
});

test('TC_POS_03: successful hotel selection and booking', async ({ page }) => {
  const search = new SearchHotelPage(page);
  const selectHotel = new SelectHotelPage(page);
  const booking = new BookHotelPage(page);
  await search.search(testData.search, getStayDates());
  await selectHotel.selectFirstAndContinue();
  await expect(page).toHaveURL(/BookHotel\.php/);
  await expect(booking.firstName).toBeVisible({ message: 'Selected hotel should lead to the booking form.' });
  await booking.fillBooking(randomBookingDetails(), testData.booking);
  await expect(booking.bookNowButton).toBeEnabled();
  await booking.book();
  await expect(page).toHaveURL(/BookingConfirm\.php/);
});

test('TC_POS_04: booking confirmation generates an order number', async ({ page }) => {
  const search = new SearchHotelPage(page);
  const selectHotel = new SelectHotelPage(page);
  const booking = new BookHotelPage(page);
  const confirmation = new ConfirmationPage(page);
  await search.search(testData.search, getStayDates());
  await selectHotel.selectFirstAndContinue();
  await booking.fillBooking(randomBookingDetails(), testData.booking);
  await booking.book();
  await expect(confirmation.orderNumber).toBeVisible();
  expect(await confirmation.getOrderNumber(), 'Order number should be 10 uppercase letters or digits.').toMatch(/^[A-Z0-9]{10}$/);
  await expect(confirmation.myItineraryButton).toBeVisible();
});

test('TC_POS_05: successful logout after booking', async ({ page }) => {
  const search = new SearchHotelPage(page);
  const selectHotel = new SelectHotelPage(page);
  const booking = new BookHotelPage(page);
  const confirmation = new ConfirmationPage(page);
  await search.search(testData.search, getStayDates());
  await selectHotel.selectFirstAndContinue();
  await booking.fillBooking(randomBookingDetails(), testData.booking);
  await booking.book();
  await expect(confirmation.logoutButton).toBeVisible();
  await confirmation.logoutButton.click();
  await expect(page).toHaveURL(/Logout\.php/);
  await expect(page.getByText('You have successfully logged out.')).toBeVisible();
});