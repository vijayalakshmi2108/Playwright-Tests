import { test, expect, chromium } from '@playwright/test';

test('test', async ({ page }) => {
    const browser = await chromium.launch({
      headless: false
    });
    //opened the application
  await page.goto('https://www.flipkart.com/');
  //clicked on login button
  await page.getByRole('link', { name: 'Login Login' }).click();
  //clicked on signup button                                
  await page.getByText('Sign Up').click();
  //clicked on email or mobile text field
  await page.locator('form').filter({ hasText: 'Enter Email/Mobile numberBy' }).getByRole('textbox').click();
  //filled mobile number
  await page.locator('form').filter({ hasText: 'Enter Email/Mobile numberBy' }).getByRole('textbox').fill('9391838257');
  //clicked on request otp button
  await page.getByRole('button', { name: 'Request OTP' }).click();
  //filled the otp
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('6');
  await page.getByRole('textbox').nth(2).fill('2');
  await page.getByRole('textbox').nth(3).fill('4');
  await page.getByRole('textbox').nth(4).fill('6');
  await page.getByRole('textbox').nth(5).fill('8');
  //clicked on one item
  await page.getByRole('link', { name: 'Image Portable laptop table from ₹' }).click();
  //waited for the popup page to load
  const page1Promise = page.waitForEvent('popup');
  //selected one item 
  await page.getByRole('link', { name: 'KHODAL ARTH US BIDING Black Flower COATED Laptop Study Table Wood Portable' }).click();
  const page1 = await page1Promise;
  //clicked on the add to cart button
  await page1.getByRole('button', { name: 'Add to cart', exact: true }).click();
});
  