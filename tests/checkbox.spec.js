const {test,expect} =  require("@playwright/test");

test("checkbox validation", async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await expect(page.url()).toContain('loginpagePractise');
    const lastCheckBox = page.locator('span.checkmark').last();
    await lastCheckBox.check();
    await page.locator('#okayBtn').click();
    await expect(lastCheckBox).toBeChecked();
    const firstCheckBox = page.locator('span.checkmark').first();
    await firstCheckBox.check();
    await expect(firstCheckBox).toBeChecked();
    await expect(lastCheckBox).not.toBeChecked();

    const termsCheckBox = page.locator('#terms');
    await termsCheckBox.check();
    await expect(termsCheckBox).toBeChecked();
    expect(await page.locator('#terms').isChecked()).toBeTruthy();
    await termsCheckBox.uncheck();
    await expect(termsCheckBox).not.toBeChecked();
    expect(await page.locator('#terms').isChecked()).toBeFalsy();

})