import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5175";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
for (const grade of [6, 7, 8]) {
  await page.goto(base + `/school/dashboard?class=${grade}`);
  await page.locator(".s-feature-portals").waitFor();
  await page
    .locator(".s-world-canvas canvas,.s-living-world.is-fallback")
    .first()
    .waitFor();
  assert.equal(
    await page
      .locator(".s-feature-portal")
      .first()
      .evaluate((el) => getComputedStyle(el).borderTopWidth),
    "1px",
  );
  assert.equal(
    await page
      .locator(".school-app")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
    "rgb(250, 248, 245)",
  );
  await page
    .locator(
      '.s-living-world[data-render-state="ready"],.s-living-world[data-render-state="unavailable"]',
    )
    .waitFor();
  if (await page.locator(".s-world-canvas canvas").count()) {
    const expected = {
      6: "console rocket book",
      7: "drone book rocket",
      8: "vr atom drone",
    };
    assert.equal(
      await page
        .locator(".s-world-canvas [data-toys]")
        .getAttribute("data-toys"),
      expected[grade],
    );
    await page
      .locator(".s-world-canvas canvas")
      .dispatchEvent("webglcontextlost");
    await page
      .locator('.s-living-world[data-render-state="unavailable"]')
      .waitFor();
  }
  const toggle = page.getByRole("switch", {
    name: "Toggle 3D Effects",
    exact: true,
  });
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-checked"), "false");
  assert.equal(await page.locator(".s-world-canvas canvas").count(), 0);
  await page.reload();
  assert.equal(
    await page
      .getByRole("switch", { name: "Toggle 3D Effects", exact: true })
      .getAttribute("aria-checked"),
    "false",
  );
  await page
    .getByRole("switch", { name: "Toggle 3D Effects", exact: true })
    .click();
}
await page
  .locator(
    '.s-living-world[data-render-state="ready"],.s-living-world[data-render-state="unavailable"]',
  )
  .first()
  .waitFor();
await page.waitForFunction(() =>
  [...document.querySelectorAll(".s-junior-portal-slot")].every(
    (el) => getComputedStyle(el).opacity === "1",
  ),
);
await page.screenshot({ path: ".cache/junior-soft-home.png" });
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(base + "/school/lab?class=6");
await page.getByRole("button", { name: /Try it yourself: Monsoon/ }).click();
const lab = page.getByRole("region", { name: "Concept-to-Creation Skill Lab" });
await lab.waitFor();
assert.equal(
  await page
    .getByRole("group", { name: "School language", exact: true })
    .count(),
  1,
);
assert.equal(
  await page
    .getByRole("group", { name: "Mission language", exact: true })
    .count(),
  0,
);
assert.equal(
  await page
    .getByRole("group", { name: "Tutor language", exact: true })
    .count(),
  0,
);
const steps = lab
  .getByRole("list", { name: "Mission steps" })
  .getByRole("button");
assert.equal(await steps.count(), 4);
assert.equal(await steps.nth(1).isDisabled(), true);
assert.equal(await steps.nth(2).isDisabled(), true);
assert.equal(await steps.nth(3).isDisabled(), true);
await lab.locator(".s-creation-predictions button").nth(1).click();
await steps.nth(1).click();
assert.equal(await steps.nth(1).getAttribute("aria-current"), "step");
await lab.locator("input[type=checkbox]").first().check();
await page
  .getByRole("group", { name: "School language", exact: true })
  .getByRole("button", { name: "Hinglish", exact: true })
  .click();
assert.equal(
  await lab.locator("input[type=checkbox]").first().isChecked(),
  true,
);
await page
  .getByRole("group", { name: "School language", exact: true })
  .getByRole("button", { name: "English", exact: true })
  .click();
await lab.locator("input[type=checkbox]").nth(1).check();
await lab.locator("input[type=checkbox]").nth(2).check();
await lab.locator("button.s-button").click();
await lab.getByText(/30 XP · 1 Mastery Crystal saved/).waitFor();
await steps.nth(2).click();
assert.equal(await steps.nth(2).getAttribute("aria-current"), "step");
await steps.nth(3).click();
assert.equal(await steps.nth(3).getAttribute("aria-current"), "step");
for (const path of ["dashboard", "lab", "interests", "games", "badges"]) {
  await page.goto(base + "/school/" + path);
  await page.locator(".s-header").waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
}
await page.goto(base + "/school/dashboard?class=11");
await page.locator(".s-feature-portals").waitFor();
assert.equal(
  await page.getByRole("switch", { name: "Toggle 3D Effects" }).count(),
  0,
);
assert.equal(await page.locator(".s-junior-portal-slot").count(), 0);
const fallback = await browser.newPage();
fallback.on("pageerror", (e) => errors.push(e.message));
await fallback.addInitScript(() => {
  HTMLCanvasElement.prototype.getContext = function () {
    return null;
  };
});
await fallback.goto(base + "/school/dashboard?class=6");
await fallback
  .locator('.s-living-world[data-render-state="unavailable"]')
  .waitFor();
await fallback
  .getByRole("switch", { name: "Toggle 3D Effects", exact: true })
  .click();
assert.equal(await fallback.locator("canvas").count(), 0);
assert.deepEqual(errors, []);
console.log(
  "PASS soft junior palette, three R3F grade worlds/fallbacks, persisted 3D switch, single language control, gated interactive stepper, unchanged successful reward, mobile routes and senior isolation",
);
await browser.close();
