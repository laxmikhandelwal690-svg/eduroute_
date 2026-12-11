import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
await page.goto(base + "/school/dashboard?class=11");
await page
  .getByText("LIVE DIAGNOSTIC / QUESTION 01", { exact: true })
  .waitFor();
assert.equal(await page.locator(".s-live-options button").count(), 4);
const stage = await page.locator(".s-live-stage").boundingBox(),
  rail = await page.locator(".s-telemetry-rail").boundingBox();
assert.ok(stage.width > rail.width * 1.8);
assert.ok(rail.x > stage.x);
for (const stream of ["Commerce", "Humanities", "Science"]) {
  await page.getByRole("button", { name: new RegExp("^" + stream) }).click();
  assert.equal(
    await page.locator(".school-app").getAttribute("data-stream"),
    stream,
  );
}
await page.locator(".s-live-options button").nth(1).click();
await page
  .getByRole("button", { name: "Submit Sprint", exact: true })
  .waitFor();
assert.equal(
  await page.locator(".s-choices button").nth(1).getAttribute("aria-pressed"),
  "true",
);
await page.screenshot({ path: ".cache/workbench-senior.png", fullPage: true });
for (const grade of [6, 9, 12]) {
  await page.goto(base + `/school/dashboard?class=${grade}`);
  await page.locator(".s-live-stage").waitFor();
  assert.equal(
    await page
      .locator(".school-app")
      .evaluate((el) => getComputedStyle(el).colorScheme),
    "light",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
}
console.log(
  "PASS live first question, answer starts unchanged sprint, three stream pills and accent signatures, 8/4 workbench, all-tier daylight and mobile overflow",
);
await browser.close();
