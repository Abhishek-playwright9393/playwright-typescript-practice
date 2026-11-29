//import { test, expect } from '@playwright/test';
//import { test, expect } from '@playwright/test';

import{test} from '@playwright/test';
import {RedbusPage} from '../Pages/RedbusPage';
import { ReportUtil } from '../utils/reportUtil';

test('Redbus booking',async ({page}) => {
  const redbus = new RedbusPage(page);
  await ReportUtil.logStep('Navigate to Redbus page', page, async () => {
  
    await redbus.navigate();
  });
  await ReportUtil.logStep('Select from location', page, async () => {
    await redbus.selectSource('Gooty');
  });
  await ReportUtil.logStep('Select To location', page, async () => {
    await redbus.selectDestination('Bangalore');
  });
  await ReportUtil.logStep('Select Date', page, async () => {
    await redbus.selectDate('Monday, June 8,');
  });
  await ReportUtil.logStep('Click on search', page, async () => {
    await redbus.searchBus();
  });
});

/*
test('Redbus booking', async ({ page }) => {
  await page.goto('https://www.redbus.in/');
  await page.locator('div').filter({ hasText: /^From$/ }).nth(1).click();
  await page.getByRole('combobox', { name: 'From' }).fill('banga');
  await page.getByRole('heading', { name: 'Bangalore' }).first().click();
  await page.getByRole('combobox', { name: 'To' }).click();
  await page.getByRole('combobox', { name: 'To' }).fill('gooty');
  await page.getByRole('heading', { name: 'Gooty', exact: true }).click();
  await page.getByRole('combobox', { name: 'Select Date of Journey.' }).click();
  await page.getByRole('button', { name: 'Saturday, June 6,' }).click();
  await page.getByRole('button', { name: 'Search buses' }).click();
  await page.locator('div').filter({ hasText: /^All buses$/ }).nth(3).click();
  await page.getByRole('button', { name: 'Show buses' }).nth(1).click();
  await page.getByRole('button', { name: 'View seats for APSRTC - 52270' }).click();
  await page.getByLabel('00:30 Majestic (Kempegowda').click();
  await page.locator('div').filter({ hasText: 'General PublicAge below 60' }).nth(4).click();
  await page.getByLabel('Proceed').click();
  await page.getByRole('button', { name: 'Seat number 7, lower deck,' }).click();
});
*/

