import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
for (const viewport of [
  { width: 1366, height: 768 },
  { width: 390, height: 844 },
  { width: 1920, height: 1080 },
]) {
  await page.setViewportSize(viewport);
  for (const [grade, path, selector] of [
    [6, "dashboard", ".s-logic-rule input"],
    [7, "dashboard", ".s-logic-rule input"],
    [8, "dashboard", ".s-logic-rule input"],
    [9, "careers", '[aria-label="Career 1"]'],
    [10, "careers", '[aria-label="Career 1"]'],
    [11, "notebook", ".s-cause-bar"],
    [12, "dashboard", '[aria-label="10-minute daily exam sprint"] button'],
    [12, "bridge", ".s-bridge-grid select"],
  ]) {
    await page.goto(`${base}/school/${path}?class=${grade}`);
    await page.locator(selector).first().waitFor();
    assert.equal(await page.locator("#school-navigation > a").count(), 4);
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
      `${grade}/${path} must not overflow at ${viewport.width}`,
    );
    const box = await page.locator(selector).first().boundingBox();
    assert.ok(
      box.y < viewport.height,
      `${grade}/${path} primary interaction must start above fold at ${viewport.width}: ${box.y}`,
    );
    const theme = grade <= 8 ? "junior" : grade <= 10 ? "decider" : "senior";
    assert.equal(await page.locator(`.school-app.school-${theme}`).count(), 1);
    assert.ok(await page.locator(".s-buddy-launch small").isVisible());
    assert.equal(
      await page.locator(".s-buddy-launch small").innerText(),
      grade >= 11 ? "EXAM STRATEGIST" : "SOCRATIC COACH",
    );
  }
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + "/school/dashboard?class=9");
await page
  .getByRole("button", { name: "Explore my scenarios", exact: true })
  .click();
await page.locator(".s-radar-refresh[open] .quiz-card").waitFor();
await page.goto(base + "/school/notebook?class=11");
await page
  .getByRole("button", { name: "Fix my first weak spot", exact: true })
  .click();
await page.getByRole("dialog").waitFor();
await page.keyboard.press("Escape");
await page.goto(base + "/school/dashboard?class=12");
await page
  .getByRole("link", { name: "Explore parallel paths", exact: false })
  .click();
await page.waitForURL(base + "/school/parallel");
await page
  .getByRole("heading", {
    name: "One exam is not your whole future.",
    exact: true,
  })
  .waitFor();
await page.goto(base + "/school/interests?class=6");
await page
  .getByRole("button", { name: "Try a curiosity task", exact: true })
  .click();
assert.equal(
  await page.evaluate(() => document.activeElement?.textContent),
  "Try a 30-Second Curiosity Task",
);
const zone = page.locator(".s-curiosity-grid > article").first();
await zone.locator(".s-zone-details summary").click();
await zone
  .getByText("Set up a pretend snack shop and make change.", { exact: true })
  .waitFor();
await page.emulateMedia({ reducedMotion: "reduce" });
assert.equal(
  await page
    .locator(".s-curiosity-stars svg")
    .first()
    .evaluate((el) => getComputedStyle(el).animationName),
  "none",
);
assert.deepEqual(errors, []);
console.log(
  "PASS seven grades at phone/laptop/projector sizes, primary interactions above fold, four visible tabs with routes preserved, no page overflow, adaptive themes, readable Buddy personas, guided focus and quiz expansion, one-click fixer, Parallel Careers shortcut, preserved zone details, reduced motion",
);
await browser.close();
