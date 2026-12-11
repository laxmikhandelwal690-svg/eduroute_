import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
const browser = await launchSchoolBrowser();
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  acceptDownloads: true,
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5174";
await page.goto(base + "/school/dashboard?class=6");
await page
  .getByRole("heading", { name: "Small discoveries. A growing story." })
  .waitFor();
await page
  .getByLabel("What surprised you?", { exact: true })
  .fill("I changed one thing and observed the result.");
await page
  .getByRole("button", { name: "Save reflection", exact: true })
  .click();
await page
  .getByLabel("Project / build takeaway")
  .fill("Built a paper bridge and tested two folds.");
await page
  .getByRole("button", { name: "Add to portfolio", exact: true })
  .click();
await page
  .getByLabel("This doesn’t feel like me")
  .fill("I prefer drawing and explaining.");
await page
  .getByRole("button", { name: "Save my preference", exact: true })
  .click();
await page
  .getByText("Journey timeline & printable project portfolio (3 entries)", {
    exact: true,
  })
  .click();
await page
  .getByText("Built a paper bridge and tested two folds.", { exact: true })
  .waitFor();
await page
  .getByText("Experiment Studio · Build → Test → Improve", { exact: true })
  .click();
await page
  .getByLabel("Predict before testing")
  .fill("Rain will raise water by 20 percent.");
await page
  .getByRole("button", { name: "Test my prediction", exact: true })
  .click();
await page
  .getByText(/Water: 50% → 70%/)
  .first()
  .waitFor();
assert.equal(
  await page.getByRole("img", { name: "Water level 70 percent" }).count(),
  1,
);
await page.reload();
await page
  .getByText("Journey timeline & printable project portfolio (4 entries)", {
    exact: true,
  })
  .click();
await page
  .getByText("Built a paper bridge and tested two folds.", { exact: true })
  .waitFor();
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("7");
await page
  .getByText("Journey timeline & printable project portfolio (0 entries)", {
    exact: true,
  })
  .waitFor();
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("8");
await page
  .getByText("Experiment Studio · Build → Test → Improve", { exact: true })
  .click();
await page.getByLabel("Fire alarm", { exact: true }).check();
await page
  .getByLabel("Predict before testing")
  .fill("Alarm overrides daylight.");
await page
  .getByRole("button", { name: "Test my prediction", exact: true })
  .click();
await page
  .getByText(/Safety-priority output: lights ON/)
  .last()
  .waitFor();
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("10");
await page
  .getByText("Experiment Studio · Build → Test → Improve", { exact: true })
  .click();
await page
  .getByLabel("Predict before testing")
  .fill("Some stock will be sold.");
await page
  .getByRole("button", { name: "Test my prediction", exact: true })
  .click();
await page
  .getByText(/Round 1: Normal lunch break/)
  .last()
  .waitFor();
await page.getByRole("combobox", { name: "Choose a role" }).selectOption("1");
await page
  .getByRole("button", {
    name: "Sales rose 5%; the cropped axis exaggerates the visual jump",
    exact: true,
  })
  .click();
await page
  .getByLabel("Did you enjoy the task?")
  .selectOption("Yes, I want a deeper challenge");
await page
  .getByRole("button", { name: "Save experience", exact: true })
  .click();
await page
  .getByRole("button", { name: "Saved to journey", exact: true })
  .waitFor();
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("11");
await page
  .getByRole("button", { name: "Build my practice queue", exact: true })
  .click();
await page.getByRole("radio").first().check();
await page
  .getByRole("checkbox", {
    name: "Guessed / not confident—even if correct",
    exact: true,
  })
  .check();
await page
  .getByRole("button", { name: "Check reasoning", exact: true })
  .click();
await page
  .getByRole("button", { name: "Next practice item", exact: true })
  .click();
await page
  .getByText("Session finished. Review your topic history below.", {
    exact: true,
  })
  .waitFor();
await page
  .getByRole("button", { name: "Build another queue", exact: true })
  .click();
await page.getByText(/Question 1\/2/).waitFor();
await page
  .getByText(
    "Device tools · profiles, backup, accessibility & content feedback",
    { exact: true },
  )
  .click();
await page.getByLabel("Larger text", { exact: true }).check();
await page.getByLabel("Reduce animation", { exact: true }).check();
await page.getByLabel("Higher contrast", { exact: true }).check();
assert.equal(
  await page.evaluate(() =>
    document.documentElement.classList.contains("school-large-text"),
  ),
  true,
);
await page
  .getByLabel("Report a confusing question", { exact: true })
  .fill("Please explain the rolling motion example more clearly.");
let downloadPromise = page.waitForEvent("download");
await page
  .getByRole("button", { name: "Save / download feedback", exact: true })
  .click();
await downloadPromise;
await page.getByText(/It was NOT sent to a team/).waitFor();
downloadPromise = page.waitForEvent("download");
await page
  .getByRole("button", { name: "Export School backup", exact: true })
  .click();
const backup = await downloadPromise;
const backupPath = await backup.path();
await page
  .getByLabel("Import School backup", { exact: true })
  .setInputFiles({
    name: "bad.json",
    mimeType: "application/json",
    buffer: Buffer.from("{}"),
  });
await page
  .getByText("This is not a supported School backup.", { exact: true })
  .waitFor();
await page
  .getByLabel("New profile nickname", { exact: true })
  .fill("Explorer Blue");
await page
  .getByRole("button", { name: "Create separate profile", exact: true })
  .click();
await page.waitForURL(base + "/school");
const profileId = await page.evaluate(() =>
  localStorage.getItem("eduroute-personal-school-active"),
);
assert.ok(profileId);
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("6");
await page
  .getByLabel("What surprised you?", { exact: true })
  .fill("This belongs only to Explorer Blue.");
await page
  .getByRole("button", { name: "Save reflection", exact: true })
  .click();
await page
  .getByText(
    "Device tools · profiles, backup, accessibility & content feedback",
    { exact: true },
  )
  .click();
page.once("dialog", (d) => d.accept());
await page
  .getByLabel("Import School backup", { exact: true })
  .setInputFiles(backupPath);
await page.waitForURL(base + "/school/dashboard");
await page
  .getByText(
    "Device tools · profiles, backup, accessibility & content feedback",
    { exact: true },
  )
  .click();
assert.equal(
  await page.getByLabel("Switch local profile", { exact: true }).inputValue(),
  profileId,
);
assert.equal(
  await page
    .getByRole("combobox", { name: "Switch school grade" })
    .inputValue(),
  "11",
);
page.once("dialog", (d) => d.accept());
await page
  .getByRole("button", { name: "Reset Booth Demo", exact: true })
  .click();
await page.waitForURL(base + "/school");
assert.equal(
  await page.evaluate(() =>
    localStorage.getItem("eduroute-personal-school-active"),
  ),
  null,
);
assert.ok(
  await page.evaluate(
    (id) => localStorage.getItem(`eduroute-personal-school-${id}-session`),
    profileId,
  ),
);
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("6");
await page
  .getByText("Journey timeline & printable project portfolio (0 entries)", {
    exact: true,
  })
  .waitFor();
await page.setViewportSize({ width: 390, height: 844 });
await page
  .getByText(
    "Device tools · profiles, backup, accessibility & content feedback",
    { exact: true },
  )
  .click();
assert.equal(
  await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
  false,
);
await page
  .getByLabel("Switch local profile", { exact: true })
  .selectOption(profileId);
await page.waitForURL(base + "/school");
await page
  .getByRole("combobox", { name: "Switch school grade" })
  .selectOption("11");
await page
  .getByText("Journey timeline & printable project portfolio (2 entries)", {
    exact: true,
  })
  .waitFor();
await page.screenshot({ path: ".cache/journey-mobile.png", fullPage: true });
assert.deepEqual(errors, []);
console.log(
  "PASS journey, reflection, portfolio persistence and grade isolation, visual experiments, energy custom cases, market rounds, career enjoyment, adaptive wrong/guessed queue, feedback, accessibility, backup import validation, profile isolation and booth reset protection, mobile layout, no page errors",
);
await browser.close();
