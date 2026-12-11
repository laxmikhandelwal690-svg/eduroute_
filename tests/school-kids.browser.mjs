import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
for (const grade of [6, 7, 8]) {
  await page.goto(`${base}/school/dashboard?class=${grade}`);
  await page.locator(".s-kid-welcome").waitFor();
  assert.equal(
    await page
      .locator(".s-kid-welcome-tags")
      .innerText()
      .then((t) => t.includes("0 / 6")),
    true,
  );
  assert.equal(await page.locator(".s-kid-illustration").count(), 1);
  await page.goto(base + "/school/interests");
  await page.locator(".s-kid-zone-cover").first().waitFor();
  assert.equal(await page.locator(".s-kid-zone-cover").count(), 6);
  await page.getByRole("button", { name: "Hinglish", exact: true }).click();
  await page
    .getByRole("heading", {
      name: "Apni curiosity ke peeche chalo.",
      exact: true,
    })
    .waitFor();
}
await page.goto(base + "/school/dashboard?class=6");
await page.locator(".s-kid-welcome").waitFor();
await page.screenshot({ path: ".cache/kids-desktop.png" });
await page.goto(base + "/school/interests");
await page.locator(".s-kid-zone-cover").first().waitFor();
await page.screenshot({ path: ".cache/kids-zones.png" });
for (const path of ["dashboard", "interests", "games"]) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + "/school/" + path);
  await page.locator(".s-card").first().waitFor();
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
}
await page.goto(base + "/school/dashboard?class=11");
await page.locator(".s-live-workbench").waitFor();
assert.equal(await page.locator(".s-kid-welcome").count(), 0);
assert.equal(
  await page
    .locator(".school-app")
    .evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--s-accent").trim(),
    ),
  "#1766cb",
);
assert.deepEqual(errors, []);
console.log(
  "PASS Class 6–8 clubhouse, honest zero stars, six illustrated zones, Hinglish, junior mobile routes, senior style isolation and no runtime errors",
);
await browser.close();
