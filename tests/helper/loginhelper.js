const { expect } = require("@playwright/test");

const email= 'testemail@gamil.com';
const password = 'Test1234@1'

async function loginHelper(page) {
await page.getByPlaceholder('you@email.com').fill(email);
await page.getByPlaceholder('••••••').fill(password);
await page.getByRole('button',{name:'Sign In'}).click();
await expect(page.getByRole('link',{name:'Browse Events →'})).toBeVisible();
}

module.exports = { loginHelper };