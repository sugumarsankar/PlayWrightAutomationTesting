/***
 * @param  futureDays - How many days need to add with todays date
 * @param time - enter value in numeric ex: 1000 - 10 clock & 1200 - 12 clock
 */
async function futureDateValue(page,futureDays,time){
const today = new Date();
today.setDate(today.getDate() + futureDays); // Change 30 to 60 for 60 days
const pad = (n) => String(n).padStart(2, '0');
console.log(today.getDate());
console.log(today.getMonth());
console.log(today.getFullYear());
const formatted = `${pad(today.getDate())}${pad(today.getMonth() + 1)}${today.getFullYear()}`;
await page.getByLabel('Event Date & Time').pressSequentially(formatted);
await page.keyboard.press('Tab');
await page.getByLabel('Event Date & Time').pressSequentially(String(time));
}




module.exports = {futureDateValue}