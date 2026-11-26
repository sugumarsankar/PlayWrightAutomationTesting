const {test, expect} = require('@playwright/test');

test('multi window handle', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('loginpagePractise');

  const [newPage] = await Promise.all([
     context.waitForEvent('page'),
     page.locator('[href*="qa-career"]').click()
  ]);
  const [newPage2] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('[href*="documents-request"]').click()
  ]);

  newPage.waitForLoadState();
  newPage2.waitForLoadState();
  expect(await newPage.title()).toBe('QA Career Accelerator | Get Hired in 90 Days | Rahul Shetty');
  expect(await newPage.url()).toBe('https://rahulshettyacademy.com/qa-career-accelerator-job-ready');
  expect(await newPage2.title()).toBe('RS Academy');
  expect(await newPage2.url()).toBe('https://rahulshettyacademy.com/documents-request');

const page1 = await context.newPage();
const page2 = await context.newPage();

await page1.goto('https://example.com');
expect(await page1.title()).toBe('Example Domain');
await page2.goto('https://playwright.dev');
expect(await page2.title()).toBe('Fast and reliable end-to-end testing for modern web apps | Playwright');
})