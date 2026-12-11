import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
for (const grade of [9, 10, 11, 12]) {
  await page.goto(`${base}/school/dashboard?class=${grade}`);
  await page.locator(".s-studio-welcome").waitFor();
  assert.equal(await page.locator(".s-studio-art").count(), 1);
  assert.equal(await page.locator(".s-kid-welcome").count(), 0);
  await page.screenshot({ path: `.cache/studio-class-${grade}.png` });
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 1000 },
  ]) {
    await page.setViewportSize(viewport);
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
  }
}
const colors = [];
for (const stream of ["Science", "Commerce", "Humanities"]) {
  await page.getByRole("button", { name: new RegExp("^" + stream) }).click();
  colors.push(
    await page
      .locator(".s-studio-welcome")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  );
}
assert.equal(new Set(colors).size, 3);
await page.locator(".s-live-options button").first().click();
assert.equal(
  await page.locator(".s-choices button").first().getAttribute("aria-pressed"),
  "true",
);
await page.goto(base + "/school/dashboard?class=6");
await page.locator(".s-kid-welcome").waitFor();
assert.equal(await page.locator(".s-studio-welcome").count(), 0);
assert.equal(
  await page
    .locator(".school-app")
    .evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--s-accent").trim(),
    ),
  "#7445c8",
);
assert.deepEqual(errors, []);
console.log(
  "PASS four illustrated grade dashboards, three stream palettes, live first answer, mobile/tablet overflow, junior isolation and no runtime errors",
);
await browser.close();
