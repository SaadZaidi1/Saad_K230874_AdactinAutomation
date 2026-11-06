import { test, expect } from '@playwright/test';
import testData from '../test-data/testData.json' with { type: 'json' };
import { getStayDates, hasCredentials } from '../utils/helpers.js';
import { LoginPage } from '../pages/LoginPage.js';
import { SearchHotelPage } from '../pages/SearchHotelPage.js';
import { SelectHotelPage } from '../pages/SelectHotelPage.js';
import { BookHotelPage } from '../pages/BookHotelPage.js';

test('TC_NEG_01: invalid username and password are rejected', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await expect(page).toHaveTitle('Adactin.com - Hotel Reservation System');
  await expect(login.loginButton).toBeEnabled();
  await login.login(testData.invalidLogin.username, testData.invalidLogin.password);
  await expect(login.errorMessage).toContainText(testData.expectedErrors.invalidLogin, {
    message: 'The site should show its exact invalid-login message.'
  });
  await expect(page).toHaveURL(/index\.php/);
});

test('TC_NEG_02: hotel search without mandatory selections shows validation', async ({ page }) => {
  test.skip(!hasCredentials(), 'Set APP_USERNAME and APP_PASSWORD in .env to reach hotel search.');
  const login = new LoginPage(page);
  const search = new SearchHotelPage(page);
  await login.open();
  await login.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);
  await expect(search.searchButton).toBeVisible();
  await search.submitEmptySearch();
  await expect(page.getByText('Please Select a Location', { exact: true })).toBeVisible({
    message: 'The site should require a location before searching.'
  });
  await expect(search.location).toBeVisible();
});

test('TC_NEG_03: booking without personal details shows required-field errors', async ({ page }) => {
  test.skip(!hasCredentials(), 'Set APP_USERNAME and APP_PASSWORD in .env to reach the booking form.');
  const login = new LoginPage(page);
  const search = new SearchHotelPage(page);
  const selectHotel = new SelectHotelPage(page);
  const booking = new BookHotelPage(page);
  await login.open();
  await login.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);
  await search.search(testData.search, getStayDates());
  await selectHotel.selectFirstAndContinue();
  await expect(booking.bookNowButton).toBeEnabled();
  await booking.submitEmptyBooking();
  await expect(page.getByText(testData.expectedErrors.missingBooking.firstName, { exact: true })).toBeVisible();
  await expect(page.getByText(testData.expectedErrors.missingBooking.lastName, { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/BookHotel\.php/);
});

test('TC_NEG_04: invalid credit card details are rejected', async ({ page }) => {
  test.skip(!hasCredentials(), 'Set APP_USERNAME and APP_PASSWORD in .env to reach the payment form.');
  const login = new LoginPage(page);
  const search = new SearchHotelPage(page);
  const selectHotel = new SelectHotelPage(page);
  const booking = new BookHotelPage(page);
  await login.open();
  await login.login(process.env.APP_USERNAME, process.env.APP_PASSWORD);
  await search.search(testData.search, getStayDates());
  await selectHotel.selectFirstAndContinue();
  await booking.firstName.fill(testData.invalidBooking.firstName);
  await booking.lastName.fill(testData.invalidBooking.lastName);
  await booking.address.fill(testData.booking.address);
  await booking.cardNumber.fill(testData.invalidBooking.creditCardNumber);
  await booking.cardType.selectOption({ label: testData.booking.creditCardType });
  await booking.expiryMonth.selectOption(testData.booking.expiryMonth);
  await booking.expiryYear.selectOption(testData.booking.expiryYear);
  await booking.cvv.fill(testData.booking.cvv);
  await booking.book();
  await expect(page.getByText(testData.expectedErrors.missingBooking.cardNumber, { exact: true })).toBeVisible({
    message: 'The site should reject a card number shorter than 16 digits.'
  });
  await expect(booking.cardNumber).toBeVisible();
  await expect(booking.bookNowButton).toBeEnabled();
});

test('TC_NEG_05: direct logout visit while logged out shows logout confirmation', async ({ page }) => {
  await page.goto('Logout.php');
  await expect(page).toHaveTitle('Adactin.com - Logout');
  await expect(page).toHaveURL(/Logout\.php/);
  await expect(page.getByText('You have successfully logged out.')).toBeVisible({
    message: 'The site should show its logout confirmation on a direct logged-out visit.'
  });
});