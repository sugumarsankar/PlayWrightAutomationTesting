import { test, expect } from "@playwright/test";
import { envConfig } from "../env-config.js";

test("should display the correct title", async ({page}) => {
//    const context = await browser.newContext();
//    const page = await context.newPage();
  await page.goto(envConfig.url);
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  const dropDown = page.locator("select[data-style='btn-info']");
  await dropDown.selectOption("consult");
  await expect(dropDown).toHaveValue("consult");
  await dropDown.selectOption("teach");
  await expect(dropDown).toHaveValue("teach");
  await dropDown.selectOption({label: "Student"});
  await expect(dropDown).toHaveValue("stud");
  await dropDown.selectOption({index: 2});
  await expect(dropDown).toHaveValue("consult");
}); 