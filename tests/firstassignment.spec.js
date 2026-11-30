const {test,expect} = require('@playwright/test');
const { loginHelper } = require('../helper/loginhelper.js');
const {faker} = require('@faker-js/faker');
const {futureDateValue} = require('../helper/datehelper.js');
const { parse } = require('node:path');

const eventName= `Test Event ${Date.now()}`;
const description = faker.person.jobDescriptor();
const address =faker.location.streetAddress();
const fullName = faker.person.fullName();
const email = faker.internet.email();
const phoneNumebr = faker.phone.number({style:"mobile"});

test('Checking create event and booking functionality', async({page}) =>{
await page.goto('https://eventhub.rahulshettyacademy.com/login');
await loginHelper(page);

//Step 2 — Create a new event
await page.getByText('Manage Events').click();
await page.locator('#event-title-input').fill(eventName);
await page.locator('#admin-event-form textarea').fill(description);
await page.getByLabel('City').fill('Chennai');
await page.getByLabel('Venue').fill(address);
await futureDateValue(page,60,1200);
await page.getByLabel('Price ($)').fill('1000');
await page.getByLabel('Total Seats').fill('50');
await page.locator('#add-event-btn').click();
await expect(page.getByText('✓Event created!×')).toBeVisible();

//Step 3 — Find the event card and capture seats
await page.getByTestId('nav-events').click();
const allEventCards = await page.getByTestId('event-card').all();
await page.getByTestId('event-card').first().waitFor();
expect(page.url()).toContain('/events');
await expect(page.getByTestId('event-card').filter({hasText:eventName})).toBeVisible({timeout:5000});
const seatsText = await page.getByTestId('event-card').filter({hasText:eventName}).getByText(' seats available').textContent();
const seatsBeforeBookingString = seatsText.split(' ').at(0);
const seatsBeforeBooking = parseInt(seatsBeforeBookingString);
console.log(seatsBeforeBooking);

//Step 4 — Start booking
await page.getByTestId('event-card').filter({hasText:eventName}).getByTestId('book-now-btn').click();
await expect(page.locator('h1')).toHaveText(eventName);

//Step 5 — Fill booking form
await page.getByLabel('Full Name').fill(fullName);
await page.locator(' #customer-email').fill(email);
await page.getByPlaceholder('+91 98765 43210').fill(phoneNumebr);
await console.log(phoneNumebr)
await page.locator('.confirm-booking-btn').click();

//Step 6 — Verify booking confirmation
await expect(page.locator('.booking-ref')).toBeVisible({timeout:2000});
const bookingRef = await page.locator('.booking-ref').textContent();

//Step 7 — Verify in My Bookings
await page.getByRole('button', { name: 'View My Bookings' }).click();
await expect(page.url()).toEqual('https://eventhub.rahulshettyacademy.com/bookings');
await page.locator('#booking-card').first().waitFor();
await expect(page.locator('#booking-card').filter({hasText:bookingRef})).toBeVisible();
await expect(page.locator('#booking-card').filter({hasText:bookingRef}).locator('h3')).toHaveText(eventName);

//Step 8 — Verify seat reduction
await page.getByTestId('nav-events').click();
await page.getByTestId('event-card').first().waitFor();
await expect(page.url()).toContain('/events');
await expect(page.getByTestId('event-card').filter({hasText:eventName})).toBeVisible({timeout:5000});
await expect(page.getByTestId('event-card').filter({hasText:eventName}).getByText(' seats available')).toHaveText(`${seatsBeforeBooking-1} seats available `);
})