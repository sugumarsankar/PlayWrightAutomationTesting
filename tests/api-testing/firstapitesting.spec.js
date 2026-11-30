const { test, expect, request, chromium } = require('@playwright/test')
const {futureDateValue} = require('../helper/datehelper.js')
const loginRequestBody = {email:"test1234@gamil.com",password:"Test1234@1"}


let token;

test.beforeAll('API Testing', async ({}) => {
    const requestContext = await request.newContext();
    const responseBody = await requestContext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login', { data: loginRequestBody });
    await expect(responseBody.ok()).toBeTruthy();
    const jsonResponse = await responseBody.json();
    token = jsonResponse.token;
    console.log(token)
})

test('Login API validation', async ({ page }) => {

await page.addInitScript(value => {
    window.localStorage.setItem('eventhub_token',value);
},token)

await page.goto('https://eventhub.rahulshettyacademy.com/');
await page.getByText('Manage Events').click();
await page.locator('#event-title-input').fill('test');
await page.locator('#admin-event-form textarea').fill('dummy event');
await page.getByLabel('City').fill('Chennai');
await page.getByLabel('Venue').fill('india');
await futureDateValue(page,60,1200);
await page.getByLabel('Price ($)').fill('1000');
await page.getByLabel('Total Seats').fill('50');
await page.locator('#add-event-btn').click();
await expect(page.getByText('✓Event created!×')).toBeVisible();

})