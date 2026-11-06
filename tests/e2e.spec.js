import { test, expect } from '@playwright/test';
import testData from '../test-data/testData.json' with { type: 'json' };
import { getStayDates, randomBookingDetails, hasCredentials } from '../utils/helpers.js';
import { LoginPage } from '../pages/LoginPage.js';
import { SearchHotelPage } from '../pages/SearchHotelPage.js';
import { SelectHotelPage } from '../pages/SelectHotelPage.js';
import { BookHotelPage } from '../pages/BookHotelPage.js';
import { ConfirmationPage } from '../pages/ConfirmationPage.js';

test('TC_E2E_01: complete hotel booking and logout', async ({ page }) => {
  test.skip(!hasCredentials(), 'Set APP_USERNAME and APP_PASSWORD in .env to run authenticated booking tests.');

  const login = new LoginPage(page);
  const search = new SearchHotelPage(page);
  const selectHotel = new SelectHotelPage(page);
  const booking = new BookHotelPage(page);
  const confirmation = new ConfirmationPage(page);

  await login.open();
  await expect(page).toHaveTitle('Adactin.com - Hotel Reservation System', { message: 'Build 2 login page title should be shown.' });
  await login.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);
  await expect(page.locator('#location')).toBeVisible({ message: 'Successful login should open hotel search.' });

  await search.search(testData.search, getStayDates());
  await expect(page).toHaveURL(/SelectHotel\.php/, { message: 'Valid search should navigate to hotel selection.' });
  await expect(selectHotel.firstHotel).toBeVisible({ message: 'At least one hotel should be available.' });

  await selectHotel.selectFirstAndContinue();
  await expect(page).toHaveURL(/BookHotel\.php/, { message: 'Continuing should open the booking form.' });
  await expect(booking.bookNowButton).toBeEnabled({ message: 'Book Now should be enabled for a valid selection.' });
  await booking.fillBooking(randomBookingDetails(), testData.booking);
  await booking.book();

  await expect(page).toHaveURL(/BookingConfirm\.php/, { message: 'Booking should reach confirmation.' });
  await expect(confirmation.orderNumber).toBeVisible({ message: 'Confirmation should display the generated order number.' });
  expect(await confirmation.getOrderNumber(), 'Generated order number should be 10 uppercase letters or digits.').toMatch(/^[A-Z0-9]{10}$/);

  await expect(confirmation.logoutButton).toBeVisible({ message: 'The confirmation page should offer logout.' });
  await confirmation.logoutButton.click();
  await expect(page).toHaveURL(/Logout\.php/, { message: 'Logout should navigate to the logout confirmation.' });
  await expect(page.getByText('You have successfully logged out.')).toBeVisible({ message: 'The site should confirm successful logout.' });
});