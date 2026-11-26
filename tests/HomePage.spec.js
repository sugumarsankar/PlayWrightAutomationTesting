import{test, expect, firefox} from "@playwright/test";


test("homepage has title and links to intro page", async ({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await expect(page.locator('//section/child::h1[text()="Practice Website for "]')).toHaveText('Practice Website for Rahul Shetty Academy Students')
})

test("homepage has title and links to intro page in Firefox", async () => {
    const browser = await firefox.launch({ headless: false })
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await expect(page.locator('//section/child::h1[text()="Practice Website for "]')).toHaveText('Practice Website for Rahul Shetty Academy Students')
    await page.locator('//label').all().then(async (labels) => {
        for (const label of labels) {
            const text = await label.textContent()
            console.log(text)
        }
    })
    await page.$$('//label').then(async (labels) => {
        for (const label of labels) {
            const text = await label.textContent()
            console.log(text)
        }
    })
})

test("login with valid credentials", async ({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.getByRole('textbox', { name: 'email@example.com' }).fill('test@gmail.com')
    await page.getByPlaceholder('enter your passsword').fill('Test@123')
    await page.locator('#login').click()
})

test.describe("login with valid credentials in Firefox", () => {
    test("login with valid credentials", async ({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.getByRole('textbox', { name: 'email@example.com' }).fill('test@gmail.com')
    await page.getByPlaceholder('enter your passsword').fill('Test@123')
    await page.locator('#login').click()
})
test("login with valid credentials - 2", async ({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.getByRole('textbox', { name: 'email@example.com' }).fill('test@gmail.com')
    await page.getByPlaceholder('enter your passsword').fill('Test@123')
    await page.locator('#login').click()
    const alert = page.getByRole('alert')
    await expect(alert).toBeVisible()
    await expect(alert).toContainText('Incorrect email or password.')
})
})