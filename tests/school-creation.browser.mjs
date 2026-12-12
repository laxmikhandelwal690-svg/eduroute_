import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.emulateMedia({ reducedMotion: "reduce" });
for (const grade of [6, 7, 8]) {
  await page.goto(base + `/school/dashboard?class=${grade}`);
  const lab = page.getByRole("region", {
    name: "Concept-to-Creation Skill Lab",
    exact: true,
  });
  await lab.waitFor();
  assert.equal(await lab.locator(".s-creation-controls").count(), 0);
  await lab.locator(".s-creation-predictions button").nth(1).click();
  await lab.locator(".s-creation-controls").waitFor();
  if (grade === 6) {
    await lab.locator("button.s-button").click();
    await lab.getByText(/A missing safeguard left/).waitFor();
    assert.equal(
      await lab
        .getByText("30 XP · 1 Mastery Crystal saved", { exact: true })
        .count(),
      0,
    );
    await lab.locator("input[type=checkbox]").first().check();
    await lab.getByRole("button", { name: "Hinglish", exact: true }).click();
    assert.equal(
      await lab.locator("input[type=checkbox]").first().isChecked(),
      true,
    );
    await lab.getByRole("button", { name: "English", exact: true }).click();
    await lab.locator("input[type=checkbox]").nth(1).check();
    await lab.locator("input[type=checkbox]").nth(2).check();
  }
  if (grade === 7) {
    assert.equal(await lab.locator("input[type=range]").count(), 3);
  }
  if (grade === 8) {
    for (let i = 0; i < 3; i++)
      await lab
        .getByRole("button", { name: "Move up Hospital ICU", exact: true })
        .click();
    for (let i = 0; i < 2; i++)
      await lab
        .getByRole("button", { name: "Move up Metro Transit", exact: true })
        .click();
  }
  await lab.locator("button.s-button").click();
  await lab
    .getByText("30 XP · 1 Mastery Crystal saved", { exact: true })
    .waitFor();
  await lab.locator("button.s-button").click();
  await lab
    .getByText("30 XP · 1 Mastery Crystal saved", { exact: true })
    .waitFor();
  assert.equal(
    await page.evaluate(
      (g) =>
        Object.entries(localStorage)
          .filter(([k]) => k.includes("journey"))
          .flatMap(([, v]) => {
            try {
              return JSON.parse(v);
            } catch {
              return [];
            }
          })
          .filter((e) => e.id === `creation-crystal:v1:${g}`).length,
      grade,
    ),
    1,
  );
  await page.reload();
  await page
    .getByText("30 XP · 1 Mastery Crystal saved", { exact: true })
    .waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  await page.setViewportSize({ width: 1366, height: 900 });
}
await page.screenshot({ path: ".cache/creation-city.png" });
assert.ok((await page.locator(".s-world-canvas canvas").count()) <= 1);
if (await page.locator(".s-world-canvas canvas").count()) {
  await page
    .locator(".s-world-canvas canvas")
    .dispatchEvent("webglcontextlost");
  await page.locator(".s-living-world.is-fallback").waitFor();
}

const fallback = await browser.newPage();
await fallback.addInitScript(() => {
  HTMLCanvasElement.prototype.getContext = function () {
    return null;
  };
});
await fallback.goto(base + "/school/dashboard?class=6");
await fallback.locator(".s-living-world.is-fallback").waitFor();
await fallback
  .getByRole("region", { name: "Concept-to-Creation Skill Lab" })
  .locator(".s-creation-predictions button")
  .first()
  .click();
await fallback.locator(".s-creation-controls").waitFor();
await page.goto(base + "/school/dashboard?class=11");
await page.locator(".s-live-workbench").waitFor();
assert.equal(await page.locator(".s-creation-lab").count(), 0);
assert.deepEqual(errors, []);
console.log(
  "PASS three prediction-gated labs, language preserves controls, successful simulations, idempotent portfolio rewards and reload, mobile, forced WebGL fallback, senior isolation",
);
await browser.close();
