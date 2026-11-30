const { test, expect } = require('@playwright/test');

test('Page navigation test', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/', { timeout: 10000 });
    await page.goto('www.google.com');
    await page.goBack();
    await page.goForward();
    await page.reload();
})

test('vadiate hidden element', async ({ page }) => {
    await page.goto('/AutomationPractice');
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeVisible();
    await page.locator('#hide-textbox').click()
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeHidden({ timeout: 10 * 1000 });
})

test('alert validation', async ({ page }) => {
    await page.goto('/AutomationPractice');
    page.on('dialog', dialog => console.log(dialog.message())); //write without await method so whenever dialog box triggered it will handle
    await page.locator('#confirmbtn').click();
    page.on('dialog', dialog => dialog.accept());
})

test('Mouse events validation', async ({ page }) => {
    await page.goto('/AutomationPractice');
    await page.getByRole('button', { name: 'Mouse Hover' }).hover();
    await expect(page.locator('a[href="#top"]')).toBeVisible();
    const position = await page.locator('a[href="#top"]').boundingBox();
    const x = position.x;
    const y = position.y;
    await page.mouse.down();
    await page.mouse.wheel(x, y);
    await page.getByRole('button', { name: 'Mouse Hover' }).dblclick();
    await page.getByRole('button', { name: 'Mouse Hover' }).click({ button: 'right' })
}
)

test('iframe validation', async({ page }) => {
 await page.goto('/AutomationPractice');
 const homePageIframe = await page.frameLocator('#courses-iframe');
 await homePageIframe.getByRole('link', { name: 'Courses', exact: true }).click();
 await expect(homePageIframe.locator('#heap_product-card-cta_1700591')).toBeVisible({time:10*1000});

})