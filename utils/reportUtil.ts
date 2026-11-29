// utils/reportUtil.ts
import { test } from '@playwright/test';
import { allure } from 'allure-playwright';

export class ReportUtil {
  static async logStep(
    stepName: string,
    page: any,
    action: () => Promise<void>
  ) {
    await test.step(stepName, async () => {
      console.log(`➡️ Starting step: ${stepName}`);

      // Run the action
      await action();

      // Capture screenshot *inside* the step
      const screenshot = await page.screenshot({ fullPage: true });

      // Attach screenshot directly to the same step in Allure
      allure.attachment(`${stepName} screenshot`, screenshot, 'image/png');

      console.log(`✅ Completed step: ${stepName}`);
    });
  }
}
