import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const context = await browser.newContext();
const page = await context.newPage();
const base = process.env.SCHOOL_BASE_URL || "http://localhost:4173";
await page.goto(base + "/school/portfolio?class=6");
await page
  .getByText(
    "Device tools · profiles, backup, accessibility & content feedback",
    { exact: true },
  )
  .click();
await page
  .getByRole("button", { name: "Save School for offline use", exact: true })
  .click();
await page
  .getByText("Ready: School core activities are saved for offline use.", {
    exact: true,
  })
  .waitFor();
await context.setOffline(true);
await page.goto(base + "/school/lab");
const lab = page.getByRole("region", {
  name: "Ask Any Topic Visual and Voice Lab",
});
await lab
  .getByRole("button", {
    name: "How does a black hole bend light?",
    exact: true,
  })
  .click();
await lab
  .getByRole("heading", { name: "How a black hole bends light", exact: true })
  .waitFor();
await lab
  .getByText("Live AI unavailable · curated offline topic lesson", {
    exact: true,
  })
  .waitFor();
await lab.locator(".s-story-progress button").nth(2).click();
assert.equal(
  await lab
    .locator(".s-story-progress button")
    .nth(2)
    .getAttribute("aria-current"),
  "step",
);
await lab
  .getByRole("button", { name: "Test Yourself on This Chapter →", exact: true })
  .click();
await lab.locator(".s-topic-quiz button").nth(1).click();
await lab.getByText(/That’s it!/).waitFor();
await page.reload();
await lab
  .getByRole("heading", {
    name: "Why droplets form on a cool lid",
    exact: true,
  })
  .waitFor();
console.log(
  "PASS production-installed offline topic request, labelled cached visual lesson, interactive stages/quiz and deep reload",
);
await browser.close();
