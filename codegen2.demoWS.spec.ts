import { test, expect,chromium } from '@playwright/test';

test('test', async ({ page }) => {
    const browser = await chromium.launch({headless:false});
    const context = await browser.newContext({
        recordVideo: {
            dir: './videos/'
        }
    });
  await page.goto('https://demowebshop.tricentis.com/');
  await page.waitForTimeout(1000);
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Email:' }).fill('vijayalakshmieevuri@gmail.com');
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('textbox', { name: 'Password:' }).fill('Vijaya@2108');
  await page.waitForTimeout(1000);
  await page.getByText('Remember me?').click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('link', { name: 'Books' }).first().click();
  await page.waitForTimeout(1000);
  await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
  await page.waitForTimeout(1000);
});
