//import { test, expect } from '@playwright/test';

import { Page } from 'playwright/test';

//import { test, expect } from '@playwright/test';

export class RedbusPage{

  constructor(private page: Page) {}
  async navigate() {
    await this.page.goto('https://www.redbus.in/');
  }
  async selectSource(city: string){
    await this.page.getByRole('combobox', { name: 'From' }).fill(city);
    await this.page.getByRole('heading', { name: city }).first().click();
  }
  async selectDestination(city: string){  
    await this.page.getByRole('combobox', { name: 'To' }).fill(city);
    await this.page.getByRole('heading', { name: city, exact: true }).click();

  }
  async selectDate(Date:string){
  await this.page.getByRole('combobox', { name: 'Select Date of Journey.' }).click();
  await this.page.getByRole('button', { name: Date }).click();    
  }
  async searchBus(){
    await this.page.getByRole('button', { name: 'Search buses' }).click();
  }
}

/*test('Redbus booking', async ({ page }) => {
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

