import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const b = await launchSchoolBrowser();
const p = await b.newPage();
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
await p.addInitScript(() => localStorage.setItem("eduroute-theme", "light"));
for (let grade = 6; grade <= 12; grade++) {
  await p.goto(`${base}/school/dashboard?class=${grade}`);
  await p.locator(".s-card").first().waitFor();
  const theme = await p.locator(".school-app").evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      scheme: s.colorScheme,
      panel: s.getPropertyValue("--s-panel").trim(),
      text: s.getPropertyValue("--s-text").trim(),
    };
  });
  assert.equal(theme.scheme, "dark");
  assert.equal(theme.panel, "#182338");
  assert.equal(theme.text, "#f1f5f9");
  assert.equal(await p.locator("html").getAttribute("data-theme"), "dark");
}
for (const [role, url] of [
  ["Student", "/dashboard"],
  ["Faculty", "/faculty"],
  ["Company", "/industry"],
  ["College", "/college/placements"],
  ["Staff / Admin", "/admin/pending-approvals"],
]) {
  const page = await b.newPage();
  await page.addInitScript(() =>
    localStorage.setItem("eduroute-theme", "light"),
  );
  await page.goto(base + "/login");
  await page.getByRole("button", { name: role, exact: true }).click();
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL(base + url);
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).colorScheme,
    ),
    "dark",
  );
  await page.close();
}
await p.goto(base + "/school/notebook?class=11");
await p.locator(".s-mastery-engine").waitFor();
await p.evaluate(() => (window.print = () => {}));
await p
  .getByRole("button", {
    name: "Print Pre-Exam Error Cheat Sheet / PDF",
    exact: true,
  })
  .click();
await p.emulateMedia({ media: "print" });
assert.equal(
  await p
    .locator(".s-mastery-engine")
    .evaluate((el) => getComputedStyle(el).backgroundColor),
  "rgb(255, 255, 255)",
);
console.log(
  "PASS seven dark School dashboards, five dark College role entries despite saved light preference, dark native controls, print-friendly white error sheet",
);
await b.close();
