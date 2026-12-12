import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5175";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
for (const grade of [6, 7, 8]) {
  await page.goto(`${base}/school/dashboard?class=${grade}`);
  await page.locator(".s-junior-portal-slot").first().waitFor();
  await page.evaluate(() =>
    Promise.all([
      document.fonts.load("700 20px Gabarito"),
      document.fonts.load("400 16px Kalam"),
    ]),
  );
  assert.equal(await page.locator(".s-feature-portal").count(), 4);
  assert.equal(await page.locator(".s-desk-pink-slip").count(), 1);
  assert.equal(await page.locator(".s-home-world .s-living-world").count(), 1);
  assert.equal(
    await page
      .locator(".school-app")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
    "rgb(250, 247, 240)",
  );
  assert.equal(
    await page
      .locator(".s-feature-portal")
      .first()
      .evaluate((el) => getComputedStyle(el).borderTopWidth),
    "2px",
  );
}
await page.waitForFunction(() =>
  [...document.querySelectorAll(".s-junior-portal-slot")].every(
    (el) => getComputedStyle(el).opacity === "1",
  ),
);
const card = page.locator(".s-junior-portal-slot").first();
const rect = await card.boundingBox();
await page.mouse.move(rect.x + rect.width * 0.8, rect.y + rect.height * 0.2);
assert.notEqual(
  await card.evaluate((el) => el.style.getPropertyValue("--desk-tilt-x")),
  "",
);
await page.mouse.move(10, 10);
assert.equal(
  await card.evaluate((el) => el.style.getPropertyValue("--desk-tilt-x")),
  "0deg",
);
await page
  .getByRole("group", { name: "School language", exact: true })
  .getByRole("button", { name: "Hinglish", exact: true })
  .click();
await page.getByText("Koi exam nahi!", { exact: true }).waitFor();
await page
  .getByRole("group", { name: "School language", exact: true })
  .getByRole("button", { name: "English", exact: true })
  .click();
await page.screenshot({ path: ".cache/stationery-home.png" });
for (const path of ["lab", "interests", "games", "badges"]) {
  await page.goto(base + "/school/" + path);
  await page.locator(".s-creation-lab,.s-card").first().waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
}
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(base + "/school/dashboard");
await page.locator(".s-junior-card-tilt").first().waitFor();
assert.equal(
  await page
    .locator(".s-junior-card-tilt")
    .first()
    .evaluate((el) => getComputedStyle(el).transform),
  "none",
);
await page.setViewportSize({ width: 390, height: 844 });
await page
  .getByRole("button", { name: "Open school navigation", exact: true })
  .click();
await page
  .getByRole("group", { name: "School language", exact: true })
  .getByRole("button", { name: "Hinglish", exact: true })
  .click();
assert.equal(
  await page
    .getByRole("group", { name: "School language", exact: true })
    .getByRole("button", { name: "Hinglish", exact: true })
    .getAttribute("aria-pressed"),
  "true",
);
await page.goto(base + "/school/dashboard?class=11");
await page.locator(".s-feature-portals").waitFor();
assert.equal(await page.locator(".s-junior-portal-slot").count(), 0);
assert.equal(await page.locator(".s-desk-pink-slip").count(), 0);
assert.notEqual(
  await page
    .locator(".school-app")
    .evaluate((el) => getComputedStyle(el).backgroundColor),
  "rgb(250, 247, 240)",
);
assert.deepEqual(errors, []);
console.log(
  "PASS junior stationery palette, local fonts, four hopping/tilting cards, pointer reset, bilingual desk/menu, four subpages/mobile, reduced-motion fallback, existing world and senior isolation",
);
await browser.close();
