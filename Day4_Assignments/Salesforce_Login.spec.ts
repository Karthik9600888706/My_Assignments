import { test, expect } from '@playwright/test';

test('Title Verification', async ({ page }) => {
  await page.goto('https://login.salesforce.com/');
  await page.locator(`#username`).fill('dilipkumar.rajendran@testleaf.com');
  await page.waitForTimeout(2000);
  await page.locator(`#password`).fill('TestLeaf@2025');
  await page.waitForTimeout(2000);
  await page.locator(`#Login`).click();
  await page.waitForTimeout(10000);
    const titleofPage=await page.title()
  console.log(`********The Title of the Page is*********:  ${titleofPage}`);
  await page.waitForTimeout(2000);
  await page.close();
  
});