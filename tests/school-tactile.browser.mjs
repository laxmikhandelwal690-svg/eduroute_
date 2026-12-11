import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const b = await launchSchoolBrowser();
const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
await p.goto(base + "/school/dashboard?class=6");
await p.locator(".s-flow-strip").first().waitFor();
assert.equal(await p.locator(".quiz-card .s-flow-strip li").count(), 3);
assert.equal(await p.locator(".s-mini-lab .s-flow-strip li").count(), 3);
assert.equal(
  await p
    .getByRole("img", { name: "Suggested journey stage: 1 of 3", exact: true })
    .count(),
  1,
);
const toggle = p.locator(".s-logic-rule input").first();
await toggle.focus();
await p.keyboard.press("Space");
assert.equal(await toggle.isChecked(), true);
assert.equal(
  await p.evaluate(
    () =>
      JSON.parse(localStorage.getItem("eduroute-school-demo-v1")).labCompleted
        .logic,
  ),
  false,
);
await p.getByRole("link", { name: "6 Interest Zones", exact: true }).click();
const zone = p.locator(".s-curiosity-grid > article").first();
await zone
  .getByRole("img", { name: "Activity level 1 of 5", exact: true })
  .waitFor();
await zone
  .getByRole("button", { name: "Try a 30-Second Curiosity Task", exact: true })
  .click();
await zone.getByRole("button", { name: "₹8", exact: true }).click();
await zone.getByText("STAR EARNED", { exact: true }).waitFor();
const finance = p.getByRole("meter", {
  name: "Finance interest signal",
  exact: true,
});
assert.equal(await finance.getAttribute("aria-valuenow"), "21");
assert.equal(
  await p
    .locator(".s-score-list > span")
    .filter({ hasText: "Finance" })
    .textContent(),
  "Finance 21",
);
await p
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("9");
const price = p.getByRole("slider", { name: "Ticket Price", exact: true });
await price.focus();
await p.keyboard.press("ArrowRight");
assert.equal(await price.inputValue(), "35");
await p.waitForTimeout(250);
const bubble = price.locator("..").locator(".s-range-bubble");
assert.equal(await bubble.innerText(), "₹35");
assert.equal(await bubble.evaluate((el) => getComputedStyle(el).opacity), "1");
assert.ok(
  (await price.locator("..").getAttribute("style")).includes(
    "s-range-position",
  ),
);
await p
  .getByRole("checkbox", {
    name: "Parent vs. Student Reality-Check",
    exact: true,
  })
  .check();
await p
  .getByRole("meter", { name: "Student current interest signal", exact: true })
  .waitFor();
await p
  .getByRole("meter", {
    name: "Interest signal for parent-preferred stream",
    exact: true,
  })
  .waitFor();
await p.getByRole("link", { name: "Career Explorer", exact: true }).click();
await p
  .getByRole("combobox", { name: "Career 1", exact: true })
  .selectOption("Doctor");
assert.equal(
  await p
    .locator(".s-comparison-table .s-career-signal-mini .s-visual-meter")
    .count(),
  4,
);
await p
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("11");
await p.getByRole("link", { name: "Auto-Error Notebook", exact: true }).click();
await p
  .getByRole("heading", { name: "+12 practice marks", exact: true })
  .waitFor();
assert.equal(
  await p.locator(".s-mastery-engine > .s-flow-strip li").count(),
  3,
);
await p.emulateMedia({ reducedMotion: "reduce" });
assert.equal(
  await p
    .locator(".s-countup")
    .first()
    .evaluate((el) => getComputedStyle(el, "::after").display),
  "none",
);
assert.notEqual(
  await p
    .locator(".s-count-value")
    .first()
    .evaluate((el) => getComputedStyle(el).color),
  "rgba(0, 0, 0, 0)",
);
await p
  .getByRole("link", { name: "Verified College Bridge", exact: true })
  .click();
await p.getByText("Anti-Spam College Match", { exact: true }).waitFor();
await p.getByText("Fictional samples · no calls", { exact: true }).waitFor();
assert.equal(await p.locator(".s-flow-strip li").count(), 3);
assert.deepEqual(errors, []);
console.log(
  "PASS visual flows and ring, native keyboard switch behaviour, no premature rewards, real star/radar values, live slider bubble and original handler, honest parent/career mini-metrics, accessible mark counter, reduced-motion static values, clearly fictional green-shield match",
);
await b.close();
