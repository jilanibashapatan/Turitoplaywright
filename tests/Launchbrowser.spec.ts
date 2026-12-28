import { test, expect } from "@playwright/test";
test("verify page title", async ({page}) => {
  // Test implementation
//fixture  - global variable  : page, browser, context
// to verify page title we need to add one assertion from the expect functon
await page.goto("https://dev.turito.ai/");

 let title: string= await page.title();
console.log("Page title is : "+title);
await expect(page).toHaveTitle("Turito - Find Your Perfect Tutor");

}); 