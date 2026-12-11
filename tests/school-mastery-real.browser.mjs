import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.addInitScript(() =>
  localStorage.setItem("eduroute-personal-school-active", "real-mastery"),
);
await page.clock.install({ time: new Date("2026-12-10T12:00:00Z") });
await page.goto(
  (process.env.SCHOOL_BASE_URL || "http://localhost:5174") +
    "/school/dashboard?class=11",
);
await page
  .getByRole("button", { name: "Start 10-Minute Sprint", exact: true })
  .click();
await page.locator(".s-choices button").nth(2).click();
await page.getByRole("button", { name: "Next question", exact: true }).click();
await page.clock.fastForward(54000);
await page.locator(".s-choices button").nth(2).click();
await page.getByRole("button", { name: "Next question", exact: true }).click();
for (const [i, chosen] of [
  [2, 3],
  [3, 0],
  [4, 0],
]) {
  await page.locator(".s-choices button").nth(chosen).click();
  if (i < 4)
    await page
      .getByRole("button", { name: "Next question", exact: true })
      .click();
}
await page.getByRole("button", { name: "Submit Sprint", exact: true }).click();
await page
  .getByRole("link", { name: "Auto-Error Notebook", exact: true })
  .click();
const engine = page.getByRole("region", { name: "Weak-Spot Mastery Engine" });
await engine
  .getByRole("heading", { name: "+8 practice marks", exact: true })
  .waitFor();
assert.equal(await engine.locator(".s-mastery-records > article").count(), 3);
assert.equal(
  await engine
    .getByText("FICTIONAL EXHIBITION SAMPLE", { exact: true })
    .count(),
  0,
);
const first = engine.locator(".s-mastery-records > article").first();
await first
  .getByRole("button", { name: "Formula / Recall Slip", exact: true })
  .waitFor();
assert.equal(
  await first
    .getByRole("button", { name: "Formula / Recall Slip", exact: true })
    .getAttribute("aria-pressed"),
  "true",
);
await first
  .getByRole("button", { name: "Fix This Error", exact: true })
  .click();
const d = page.getByRole("dialog");
await d.getByText("Mv²", { exact: true }).waitFor();
await d
  .getByRole("button", { name: "Show the golden rule", exact: true })
  .click();
await d
  .getByRole("button", {
    name: "Translation + rotation, with ω = v/R",
    exact: true,
  })
  .click();
await d.getByRole("button", { name: "6 J", exact: true }).click();
await d.getByRole("button", { name: "Back to notebook", exact: true }).click();
await engine
  .getByRole("heading", { name: "+4 practice marks", exact: true })
  .waitFor();
await page.reload();
await first.getByText("Reviewing", { exact: true }).waitFor();
const saved = await page.evaluate(() =>
  JSON.parse(
    localStorage.getItem("eduroute-personal-school-real-mastery-session"),
  ),
);
assert.equal(
  saved.sprintErrors.find((e) => e.questionId === "s-motion").stage,
  1,
);
await page.getByRole("link", { name: "Exam Command", exact: true }).click();
await page.locator(".s-solution summary").last().click();
await page
  .getByRole("button", { name: "Guessed / review this again", exact: true })
  .last()
  .click();
await page
  .getByRole("link", { name: "Auto-Error Notebook", exact: true })
  .click();
const calculus = engine
  .locator(".s-mastery-records > article")
  .filter({
    has: page.getByRole("heading", { name: "Power rule", exact: true }),
  });
await calculus.getByText("8", { exact: true }).waitFor();
assert.equal(
  await calculus
    .getByRole("button", { name: "Time-Trap / Guess", exact: true })
    .getAttribute("aria-pressed"),
  "true",
);
await page
  .getByLabel("Practice exam model", { exact: true })
  .selectOption("NEET");
assert.equal(
  await engine
    .getByRole("heading", { name: "Power rule", exact: true })
    .count(),
  0,
);
await engine
  .getByRole("heading", { name: "Mendelian genetics", exact: true })
  .waitFor();
assert.deepEqual(errors, []);
console.log(
  "PASS real sprint distractors/time thresholds, no profile samples, original-choice evidence, persistent redemption and legacy readiness sync, guessed-correct answer capture, JEE/NEET topic isolation",
);
await browser.close();
