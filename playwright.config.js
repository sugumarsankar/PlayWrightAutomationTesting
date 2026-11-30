// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { envConfig } from './env-config';

export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  timeout: 10 * 1000,
  expect: {
    timeout: 5000
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 2,
  use: {
    baseURL: envConfig.url,
    actionTimeout: 5 * 1000,
    navigationTimeout: 5 * 1000,
    browserName: 'chromium',
    headless: false,
    screenshot:'only-on-failure',
    video: "retain-on-failure",
    viewport: { width: 1920, height: 1080 },
    trace:'retain-on-failure',
  },
});
