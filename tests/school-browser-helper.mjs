// Optional browser dependencies: npm install --no-save @playwright/test
// then npx playwright install chromium. In serverless sandboxes, install
// @sparticuz/chromium as well and set USE_SERVERLESS_CHROMIUM=1.
import { chromium as playwright } from "@playwright/test";
export async function launchSchoolBrowser() {
  if (process.env.USE_SERVERLESS_CHROMIUM === "1") {
    const { default: chromium } = await import("@sparticuz/chromium");
    return playwright.launch({
      executablePath: await chromium.executablePath(),
      args: chromium.args,
      headless: true,
    });
  }
  return playwright.launch({ headless: true });
}
