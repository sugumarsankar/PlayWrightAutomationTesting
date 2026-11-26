const { test, expect } = require('@playwright/test');

test('Different type of assertions in Playwright', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    await expect(page.url()).toContain('loginpagePractise'); 
    const userNameAndPasswordText = await page.locator('div.form-group');
    await expect(userNameAndPasswordText.last()).toHaveText('(username is rahulshettyacademy and Password is Learning@830$3mK2)');
    await expect(userNameAndPasswordText).toHaveCount(6);
    await expect(userNameAndPasswordText.last()).toBeVisible();
    await expect(userNameAndPasswordText.last()).toBeEnabled(); 
    await expect(page.locator('input#username')).toBeEditable();
    //await expect(page.locator('h2')).toBeDisabled();
    await expect(page.locator('div.alert')).toBeHidden();
    await expect(page.locator('span.radiotextsty').first()).toBeChecked();
    await expect(page.locator('span.radiotextsty').last()).not.toBeChecked();
    await expect(page.locator('span.radiotextsty').first()).toHaveClass(/radiotextsty/);
    //await expect(page.locator('span.radiotextsty').last()).not.toHaveClass(/radiotextsty/);
    await expect(page.locator('#username')).toBeEmpty();
    await expect(page.locator('#username')).toHaveAttribute('name', 'username');
})
