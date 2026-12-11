import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const context = await browser.newContext({ acceptDownloads: true });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const base = process.env.SCHOOL_BASE_URL || "http://localhost:4173";
await page.goto(base + "/school/dashboard?class=6");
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
await page.goto(base + "/school");
await page
  .getByRole("heading", { name: "From School Discovery to College Success." })
  .waitFor();
await page.goto(base + "/school/dashboard");
await page
  .getByRole("heading", {
    name: "Where will the little robot turn?",
    exact: true,
  })
  .waitFor();
await page
  .getByLabel("What surprised you?", { exact: true })
  .fill("Saved while offline.");
await page
  .getByRole("button", { name: "Save reflection", exact: true })
  .click();
await page.reload();
await page
  .getByText("Journey timeline & printable project portfolio (1 entries)", {
    exact: true,
  })
  .click();
await page.getByText("Saved while offline.", { exact: true }).waitFor();
await page.getByRole("link", { name: "6 Interest Zones", exact: true }).click();
await page
  .getByRole("heading", { name: "Follow your curiosity.", exact: true })
  .waitFor();
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("11");
await page
  .getByRole("button", { name: "Build my practice queue", exact: true })
  .click();
await page.getByRole("radio").first().check();
await page
  .getByRole("button", { name: "Check reasoning", exact: true })
  .click();
await page
  .getByRole("button", { name: "Next practice item", exact: true })
  .click();
await page
  .getByText("Session finished. Review your topic history below.", {
    exact: true,
  })
  .waitFor();
await page
  .getByRole("link", { name: "Auto-Error Notebook", exact: true })
  .click();
await page
  .getByRole("heading", {
    name: "Turn mistakes into a recovery plan.",
    exact: true,
  })
  .waitFor();
assert.equal(await page.locator(".s-mastery-records > article").count(), 3);
assert.deepEqual(errors, []);
console.log(
  "PASS production offline installation, offline deep navigation/reload, persisted offline reflection, curiosity content, senior revision without network",
);
await browser.close();
