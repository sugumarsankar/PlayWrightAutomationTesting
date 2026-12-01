const { test, expect, request, chromium } = require('@playwright/test')
const { futureDateValue } = require('../helper/datehelper.js')
const loginRequestBody = { email: "test1234@gamil.com", password: "Test1234@1" }
const { faker } = require('@faker-js/faker')


let token;
let eventTitle = faker.person.jobTitle();

test.beforeAll('API Testing', async ({ }) => {
    const requestContext = await request.newContext();
    const responseBody = await requestContext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login', { data: loginRequestBody });
    await expect(responseBody.ok()).toBeTruthy();
    const jsonResponse = await responseBody.json();
    token = jsonResponse.token;
    await console.log(token)

    const eventResponse = await requestContext.post('https://api.eventhub.rahulshettyacademy.com/api/events',
        {
            data: {
                title: eventTitle,
                description: "test",
                category: "Sports",
                venue: "test",
                city: "Chennai",
                eventDate: "2026-12-06T04:30:00.000Z",
                price: 1000,
                totalSeats: 5000
            }, headers: { 'Content-Type': 'application/json', 'authorization': `Bearer ${token}` }
        });
    await expect(eventResponse.ok()).toBeTruthy();
    const eventResponseJson = await eventResponse.json();
    const OrderId = eventResponseJson.data.id;
    await console.log(eventResponseJson)
})

test('Login API validation', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('eventhub_token', value);
    }, token)

    await page.goto('https://eventhub.rahulshettyacademy.com/');
    await page.getByTestId('nav-events').click();
    await expect(page.getByTestId('event-card').filter({ hasText: eventTitle })).toBeVisible({ timeout: 10000 });
    const eventTitleAfterCreation = await page.getByTestId('event-card').filter({ hasText: eventTitle }).locator('h3').textContent();
    await expect(eventTitle).toEqual(eventTitleAfterCreation);


})