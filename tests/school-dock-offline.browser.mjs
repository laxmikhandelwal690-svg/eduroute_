import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const context = await browser.newContext();
const page = await context.newPage();
const base = process.env.SCHOOL_BASE_URL || "http://localhost:4173";
await page.goto(base + "/school/portfolio?class=6");
await page
  .getByText(
    "Device tools · profiles, backup, accessibility & content feedback",
    { exact: true },
  )
  .click();
await page
  .getByRole("button", { name: "Save School for offline use", exact: true })
  .click();
await page
  .getByText("Ready: School core activities are saved for offline use.", {
    exact: true,
  })
  .waitFor();
assert.equal(
  await page.evaluate(() => !!navigator.serviceWorker.controller),
  true,
);
await context.setOffline(true);
await page.goto(base + "/school/dashboard");
await page.locator(".s-feature-portals").waitFor();
await page.goto(base + "/school/lab");
const lab = page.getByRole("region", { name: "Concept-to-Creation Skill Lab" });
await lab.locator(".s-creation-predictions button").first().click();
await lab.locator(".s-creation-controls").waitFor();
await page.goto(base + "/school/portfolio");
await page
  .getByLabel("What surprised you?", { exact: true })
  .fill("Dock offline reflection");
await page
  .getByRole("button", { name: "Save reflection", exact: true })
  .click();
await page.reload();
await page
  .getByText("Journey timeline & printable project portfolio (1 entries)", {
    exact: true,
  })
  .click();
await page.getByText("Dock offline reflection", { exact: true }).waitFor();
console.log(
  "PASS production offline install, clean home, dedicated prediction lab, deep reload and saved portfolio reflection",
);
await browser.close();
