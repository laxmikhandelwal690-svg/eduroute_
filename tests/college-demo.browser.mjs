import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
const apiRequests = [];
const errors = [];
async function fresh() {
  const page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => {
    if (/\/api\/|\/\.netlify\/functions\/|accounts\.google\.com/.test(r.url()))
      apiRequests.push(r.url());
  });
  return page;
}
for (const [label, path] of [
  ["Student", "/dashboard"],
  ["Faculty", "/faculty"],
  ["Company", "/industry"],
  ["College", "/college/placements"],
  ["Staff / Admin", "/admin/pending-approvals"],
]) {
  const page = await fresh();
  await page.goto(base + "/login");
  await page.getByRole("button", { name: label, exact: true }).click();
  await page.getByPlaceholder("you@college.edu").fill("anything-not-an-email");
  await page.locator("input[type=password]").fill("x");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL(base + path);
  await page.waitForTimeout(300);
  assert.ok(
    await page.evaluate(() =>
      localStorage
        .getItem("eduroute:auth-token")
        .startsWith("college-preview-demo:"),
    ),
  );
  assert.ok(
    !(await page.evaluate(() => JSON.stringify(localStorage))).includes(
      '"password"',
    ),
  );
  await page.reload();
  await page.waitForURL(base + path);
  await page.close();
}
const signup = await fresh();
await signup.goto(base + "/signup");
await signup.getByPlaceholder("Your name").fill("Any Demo Name");
await signup.getByPlaceholder("you@example.com").fill("no-format-check");
await signup.getByPlaceholder("Min 8 characters").fill("1");
await signup.locator("button[type=submit]").click();
await signup.waitForURL(base + "/dashboard");
assert.ok(
  !(await signup.evaluate(() => JSON.stringify(localStorage))).includes(
    '"password"',
  ),
);
await signup.close();
const empty = await fresh();
await empty.goto(base + "/login");
await empty.getByRole("button", { name: "Sign in", exact: true }).click();
await empty.waitForURL(base + "/dashboard");
await empty.close();
const social = await fresh();
await social.goto(base + "/signup");
await social
  .getByRole("button", { name: "Sign up with LinkedIn", exact: true })
  .click();
await social
  .getByText(
    "Social authentication is paused. Use the demo form with any input.",
    { exact: true },
  )
  .waitFor();
await social.close();
const school = await fresh();
await school.goto(base + "/school/dashboard?class=6");
await school
  .getByRole("heading", {
    name: "Where will the little robot turn?",
    exact: true,
  })
  .waitFor();
assert.equal(await school.getByText(/College demo mode/).count(), 0);
assert.equal(
  await school.evaluate(() => localStorage.getItem("eduroute:auth-token")),
  null,
);
assert.deepEqual(apiRequests, []);
assert.deepEqual(errors, []);
console.log(
  "PASS arbitrary/empty credentials, five role dashboards and reload, signup skips validation and verification, passwords not stored, OAuth/Google paused, no College backend requests, School isolation",
);
await browser.close();
