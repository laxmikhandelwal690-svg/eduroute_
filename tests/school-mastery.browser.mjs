import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
await page.goto(base + "/school/notebook?class=11");
const engine = page.getByRole("region", {
  name: "Weak-Spot Mastery Engine",
  exact: true,
});
await engine
  .getByRole("heading", { name: "Turn mistakes into a recovery plan." })
  .waitFor();
await engine
  .getByRole("heading", { name: "+12 practice marks", exact: true })
  .waitFor();
assert.equal(await engine.locator(".s-mastery-records > article").count(), 3);
assert.equal(await engine.getByRole("meter").count(), 4);
assert.equal(
  await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("eduroute-school-demo-v1")).sprintErrors
        .length,
  ),
  0,
  "samples must not contaminate real errors",
);
const card = engine.locator(".s-mastery-records > article").first();
await card
  .getByRole("button", { name: "Formula / Recall Slip", exact: true })
  .click();
assert.equal(
  await card
    .getByRole("button", { name: "Formula / Recall Slip", exact: true })
    .getAttribute("aria-pressed"),
  "true",
);
await page.reload();
await card
  .getByRole("button", { name: "Formula / Recall Slip", exact: true })
  .waitFor();
assert.equal(
  await card
    .getByRole("button", { name: "Formula / Recall Slip", exact: true })
    .getAttribute("aria-pressed"),
  "true",
);
await card
  .getByRole("button", { name: "Use auto-diagnosis", exact: true })
  .click();
async function fix(micro, twin) {
  await card
    .getByRole("button", { name: "Fix This Error", exact: true })
    .click();
  const d = page.getByRole("dialog");
  await d
    .getByRole("heading", { name: "Step 1 — Why You Missed It", exact: true })
    .waitFor();
  await d.getByText("½Mv²", { exact: true }).waitFor();
  await d
    .getByRole("button", { name: "Show the golden rule", exact: true })
    .click();
  await d.getByRole("button", { name: micro, exact: true }).click();
  await d
    .getByRole("heading", {
      name: "Step 3 — Twin-Concept Redemption",
      exact: true,
    })
    .waitFor();
  await d.getByRole("button", { name: twin, exact: true }).click();
  await d.getByText(/Redemption passed/).waitFor();
  await d
    .getByRole("button", { name: "Back to notebook", exact: true })
    .click();
}
await fix("Translation + rotation, with ω = v/R", "6 J");
await engine
  .getByRole("heading", { name: "+8 practice marks", exact: true })
  .waitFor();
await card.getByText("Reviewing", { exact: true }).waitFor();
await card
  .getByRole("button", { name: "Demo: unlock next review now", exact: true })
  .click();
await fix("Translation + rotation, with ω = v/R", "27 J");
await card
  .getByRole("button", { name: "Demo: unlock next review now", exact: true })
  .click();
await fix("Translation + rotation, with ω = v/R", "4 m/s");
await card.getByText("Mastered ✅", { exact: true }).waitFor();
await engine
  .getByRole("button", { name: "Generate Custom Error Drill", exact: true })
  .click();
const drill = engine.getByRole("region", {
  name: "Sunday custom error drill",
  exact: true,
});
await drill.getByRole("radio", { name: "1.5 mol", exact: true }).check();
await drill
  .getByRole("button", { name: "Check & next drill item", exact: true })
  .click();
await drill.getByRole("radio", { name: "5 N/C", exact: true }).check();
await drill
  .getByRole("button", { name: "Check & next drill item", exact: true })
  .click();
await drill
  .getByText(
    "Drill complete. 2/2 passed. The analytics and review states above have updated.",
    { exact: true },
  )
  .waitFor();
await engine
  .getByRole("heading", { name: "+0 practice marks", exact: true })
  .waitFor();
await page.reload();
await card.getByText("Mastered ✅", { exact: true }).waitFor();
await page.evaluate(() => {
  window.print = () => {};
});
await engine
  .getByRole("button", {
    name: "Print Pre-Exam Error Cheat Sheet / PDF",
    exact: true,
  })
  .click();
await page.emulateMedia({ media: "print" });
assert.equal(await engine.locator(".s-error-print-sheet").isVisible(), true);
assert.equal(await page.locator(".s-header").isVisible(), false);
assert.equal(
  await engine
    .getByRole("heading", { name: "Turn mistakes into a recovery plan." })
    .isVisible(),
  false,
);
const pdf = await page.pdf({
  path: ".cache/mastery-error-sheet.pdf",
  format: "A4",
});
const text = pdf.toString("latin1");
assert.equal(
  (text.match(/\/Type\s*\/Page\b/g) || []).length,
  1,
  "cheat sheet must fit one page",
);
await page.emulateMedia({ media: "screen" });
await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
for (const [stream, boost] of [
  ["Commerce", 6],
  ["Humanities", 3],
  ["Science", 0],
]) {
  await page.getByLabel("Prep stream", { exact: true }).selectOption(stream);
  await engine
    .getByRole("heading", { name: `+${boost} practice marks`, exact: true })
    .waitFor();
  assert.equal(await engine.locator(".s-mastery-records > article").count(), 3);
}
await page
  .getByLabel("Practice exam model", { exact: true })
  .selectOption("NEET");
await page.setViewportSize({ width: 390, height: 844 });
assert.equal(
  await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
  false,
);
await card.getByRole("button", { name: "Fix This Error", exact: true }).click();
await page.getByRole("dialog").waitFor();
await page.keyboard.press("Escape");
assert.equal(await page.getByRole("dialog").count(), 0);
await engine
  .getByRole("button", { name: "Remove exhibition samples", exact: true })
  .click();
await page.reload();
assert.equal(await engine.locator(".s-mastery-records > article").count(), 0);
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("12");
await page
  .getByRole("heading", { name: "Your weak-spot bucket.", exact: true })
  .waitFor();
assert.equal(
  await page
    .getByRole("region", { name: "Weak-Spot Mastery Engine", exact: true })
    .count(),
  0,
);
// A separate personal profile never acquires fictional samples automatically.
const personal = await browser.newPage();
await personal.addInitScript(() => {
  localStorage.setItem("eduroute-personal-school-active", "test-mastery");
});
await personal.goto(base + "/school/notebook?class=11");
await personal
  .getByText("No missed, guessed or >1.5×-benchmark items yet.", {
    exact: false,
  })
  .waitFor();
assert.equal(await personal.locator(".s-mastery-records > article").count(), 0);
assert.deepEqual(errors, []);
console.log(
  "PASS Class 11 sample diagnosis, persistent student refinement, three-step fixer, three spaced demo stages, live score recovery, timed custom drill, one-page print sheet, three-stream seeds, NEET selector, mobile and Escape focus flow, sample removal persistence, Class 12 isolation, personal profile non-seeding",
);
await browser.close();
