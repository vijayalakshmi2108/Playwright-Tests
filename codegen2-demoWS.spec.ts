import { test, expect, chromium } from '@playwright/test';

test('test', async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('vijayalakshmieevuri@gmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Vijaya@2108');
  await page.getByText('Remember me?').click();
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Books' }).first().click();
  await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
  await browser.close();
});
