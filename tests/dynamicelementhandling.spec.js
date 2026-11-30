const {test,expect} = require('@playwright/test');
const {faker} = require('@faker-js/faker');

test('Dynamic Element Handling', async ({ page }) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const emailAddress = faker.internet.email();
    const mobileNumber = Math.random().toString().slice(2, 12).replaceAll('0','5');
    const financeCreditCardNumber = faker.finance.creditCardNumber('####-####-####-####');
    const cvvNumber = faker.finance.creditCardCVV();
    const fullName = `${firstName} ${lastName}`;
    const cardDetails = [financeCreditCardNumber,cvvNumber,fullName]

    await page.goto('/client/#/auth/login');
    await page.getByText('Register here').click();
    console.log(await page.title());
    expect(await page.locator('.login-title')).toHaveText("Register");
    await page.getByText('First Name').fill(firstName);
    await page.getByText('Last Name').fill(lastName);
    await page.locator('input#userEmail').fill(emailAddress);
    await page.locator('input#userMobile').fill(mobileNumber);
    await page.locator('select[formcontrolname="occupation"]').selectOption('4: Scientist');
    await page.locator('input[value="Male"]').check();
    await page.locator('#userPassword').fill('Test@123');
    await page.locator('#confirmPassword').fill('Test@123');
    await page.locator("[type='checkbox']").check();
    await page.locator('#login').click();

    await page.waitForLoadState('networkidle');
    expect(await page.locator('.headcolor')).toHaveText("Account Created Successfully");
    await page.locator('.btn').click();


    await page.locator('#userEmail').fill(emailAddress);
    await page.locator('#userPassword').fill('Test@123');
    await page.locator('#login').click();
    //await page.waitForLoadState('domcontentloaded');
    //const logoText = await page.locator('.logo-holder').textContent();
    expect(await page.getByText('Automation Practice')).toHaveText('Automation Practice');
    await page.locator('.card-body').first().waitFor();
    const cardBody = await page.locator('.card-body b');
    const cardBodyCount = await cardBody.count();
    for (let i = 0; i < cardBodyCount; i++) {
        if(await cardBody.nth(i).textContent() === 'ZARA COAT 3' || await cardBody.nth(i).textContent() === 'ADIDAS ORIGINAL') {
                await page.locator('button.w-10').nth(i).click();
        }
    }
    await page.locator('button.btn[routerlink="/dashboard/cart"]').click();
    await page.locator('div li').last().waitFor();
    expect(await page.url()).toContain('/client/#/dashboard/cart');
    const coatVisibility = await page.locator('h3:has-text("ZARA COAT 3")').isVisible(); //playwright provided new locator to compare tagname has text
    await expect(coatVisibility).toBeTruthy();

    await page.locator('//button[text()="Checkout"]').click();
    await page.locator('input[type="text"]').first().waitFor();
    const creditCardTextFieldCoutn = await page.locator('input[type="text"]').count();
    for(let i = 0; i<creditCardTextFieldCoutn-2;i++){
        await page.locator('input[type="text"]').nth(i).fill('');
        await page.locator('input[type="text"]').nth(i).fill(cardDetails[i]);
    }
    await page.getByRole('textbox', { name: 'Select Country' }).pressSequentially('ind',{delay:150});
    await page.locator('section.list-group').waitFor();
    const listCount = await page.locator('section.list-group button').count();
    for(let i = 0; i<listCount;i++){
        let text = await page.locator('section.list-group button').nth(i).textContent()
        if (text === ' India'){
           await page.locator('section.list-group button').nth(i).click();
           break;
        }
    }
    await page.getByRole('combobox').first().selectOption('10');
    await page.getByRole('combobox').last().selectOption('30');
    await page.getByText('Place Order').click();
    await page.locator('label.ng-star-inserted').first().waitFor();
    const orderId = await page.locator('label.ng-star-inserted').first().textContent();
    const orderIdExtraction = orderId.split(' ');
    const exactOrderId = orderIdExtraction[2];
    console.log(exactOrderId)
    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    await page.locator('tbody').waitFor();
    const pageNavigation = await page.locator('h1.ng-star-inserted');
    await expect(pageNavigation).toHaveText('Your Orders');
    const tableData = await page.locator('tbody tr');
    for(let i = 0; i< await tableData.count();i++){
      const orderIdFromTable = await tableData.locator('th').nth(i).textContent();
      console.log(orderIdFromTable);
      if(orderIdFromTable === exactOrderId){
        await tableData.nth(i).locator('button').nth(0).click();
        break
      }
    }
    await expect(page.locator('div.col-text')).toHaveText(exactOrderId);
})