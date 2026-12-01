const {test,expect} = require('@playwright/test')

test('expect timeout',async({page})=>{
test.setTimeout(10000) //for this particular test test timeout will be 10000;
//test.slow(); // default timeout x 3
const slowExpect = expect.configure({timeout:10 * 1000});
await page.goto('',{timeout:10000});
await slowExpect(page.url()).toContain('rahul');
await expect(page.locator('h1')).toBeVisible({timeout:10_000});
await page.locator('h1').waitFor({timeout:10000});
})