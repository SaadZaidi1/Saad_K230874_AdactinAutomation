import 'dotenv/config';

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 90000,
  expect: {
    timeout: 15000
  },
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://adactinhotelapp.com/HotelAppBuild2/',
    headless: false,
    launchOptions: { slowMo: 500 },
    screenshot: 'only-on-failure',
    video: 'off',
    trace: 'retain-on-failure'
  }
});