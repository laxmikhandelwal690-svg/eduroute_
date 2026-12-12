import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5175";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.emulateMedia({ reducedMotion: "reduce" });
for (const grade of [6, 7, 8, 9, 10, 11, 12]) {
  await page.goto(`${base}/school/dashboard?class=${grade}`);
  await page.locator(".s-feature-portals").waitFor();
  assert.equal(await page.locator(".s-feature-portal").count(), 4);
  assert.equal(await page.locator(".s-creation-lab").count(), 0);
  assert.equal(await page.locator(".s-sidebar-active-pill").count(), 1);
  assert.equal(await page.locator(".s-home-stat").count(), 3);
  const dock = await page.locator(".s-header").boundingBox();
  const main = await page.locator(".s-main").boundingBox();
  assert.ok(main.x >= dock.x + dock.width);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  await page
    .getByRole("link", {
      name:
        grade <= 8
          ? "Explore Concept-to-Creation"
          : grade <= 10
            ? "Explore Skill Studio"
            : "Explore Exam Command",
      exact: true,
    })
    .click();
  await page.waitForURL("**/school/lab");
  await page
    .locator(
      grade <= 8
        ? ".s-creation-lab"
        : grade <= 10
          ? ".s-live-stage"
          : ".s-live-workbench",
    )
    .waitFor();
  assert.ok((await page.locator(".s-world-canvas canvas").count()) <= 1);
  if (grade <= 8) {
    await page.goto(base + "/school/notebook");
    await page.waitForURL("**/school/dashboard");
    await page.locator(".s-feature-portals").waitFor();
    assert.equal(await page.locator(".s-mastery-engine").count(), 0);
  }
}
await page.goto(base + "/school/dashboard?class=6");
await page.locator(".s-feature-portals").waitFor();
await page.screenshot({ path: ".cache/dock-desktop.png" });
for (const width of [390, 768]) {
  await page.setViewportSize({ width, height: 844 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  await page
    .getByRole("button", { name: "Open school navigation", exact: true })
    .click();
  await page
    .getByRole("navigation", { name: "School navigation" })
    .getByRole("link", { name: "Skill Lab", exact: true })
    .click();
  await page.waitForURL("**/school/lab");
  await page.locator(".s-creation-lab").waitFor();
  await page
    .getByRole("button", { name: "Open school navigation", exact: true })
    .click();
  await page
    .getByRole("navigation", { name: "School navigation" })
    .getByRole("link", { name: "Dashboard Home", exact: true })
    .click();
  await page.waitForURL("**/school/dashboard");
  await page.locator(".s-feature-portals").waitFor();
}
await page.screenshot({ path: ".cache/dock-mobile.png" });
assert.deepEqual(errors, []);
console.log(
  "PASS seven clean four-portal homes, left dock geometry, single-feature labs, one active pill, grade locks, mobile/tablet menus, no overflow and no runtime errors",
);
await browser.close();
