import assert from "node:assert/strict";
import { launchSchoolBrowser } from "./school-browser-helper.mjs";
const browser = await launchSchoolBrowser();
let page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5175";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
try {
  for (const grade of [6, 7, 8]) {
    if (grade !== 6) {
      await page.close();
      page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
      page.on("pageerror", (e) => errors.push(e.message));
    }
    await page.goto(`${base}/school/lab?class=${grade}`);
    await page.locator(".s-story-scene").waitFor({ state: "attached" });
    await page.locator(".s-story-scene").scrollIntoViewIfNeeded();
    await page.locator(".s-story-scene").waitFor();
    assert.equal(await page.locator(".s-creation-lab").count(), 0);
    assert.equal(await page.locator(".s-creation-radar").count(), 0);
    assert.equal(
      await page.locator(".s-topic-step-tabs,.s-topic-stage-labels").count(),
      0,
    );
    assert.equal(await page.locator(".s-story-progress button").count(), 3);
    assert.equal(await page.locator(".s-topic-quiz").count(), 0);
    assert.ok(
      (await page.locator(".s-story-scene svg").boundingBox()).height >= 240,
    );
    await page
      .getByRole("button", { name: "Next Step →", exact: true })
      .click();
    assert.equal(
      await page.locator(".s-story-progress [aria-current=step]").innerText(),
      "2\nStep 2 of 3",
    );
    await page
      .getByRole("button", { name: "💡 Explain Simply (Analogy)", exact: true })
      .click();
    await page.getByLabel("Simple step analogy").waitFor();
    await page
      .getByRole("button", {
        name: "Test Yourself on This Chapter →",
        exact: true,
      })
      .click();
    await page.locator(".s-topic-quiz").waitFor();
    assert.equal(await page.locator(".s-story-scene").count(), 0);
    assert.equal(await page.locator(".s-topic-quiz button").count(), 3);
    await page.locator(".s-topic-quiz button").first().click();
    await page.locator(".s-topic-quiz [role=status]").waitFor();
    await page
      .getByRole("button", { name: "← Back to the animation", exact: true })
      .click();
    await page.locator(".s-story-scene").waitFor();
    if (grade === 6) {
      await page.screenshot({
        path: ".cache/chapter-story-desktop.png",
        fullPage: true,
      });
      await page
        .getByRole("button", { name: /Try it yourself: Monsoon/ })
        .click();
      await page.locator(".s-creation-lab").waitFor();
      assert.equal(await page.locator(".s-creation-radar").count(), 0);
      assert.equal(
        await page
          .getByRole("heading", { name: /Your Project Portfolio/ })
          .count(),
        0,
      );
    }
    await page
      .getByRole("group", { name: "Lesson language" })
      .getByRole("button", { name: "Hinglish", exact: true })
      .click();
    assert.equal(
      await page
        .getByRole("group", { name: "Lesson language" })
        .getByRole("button", { name: "Hinglish", exact: true })
        .getAttribute("aria-pressed"),
      "true",
    );
    await page
      .getByRole("group", { name: "Lesson language" })
      .getByRole("button", { name: "English", exact: true })
      .click();
  }
  await page.goto(`${base}/school/portfolio?class=6`);
  await page.locator(".s-creation-radar").waitFor();
  assert.ok(page.url().includes("/school/badges"));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/school/lab?class=6`);
  await page.locator(".s-story-scene").waitFor();
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 2,
    ),
  );
  await page.screenshot({
    path: ".cache/chapter-story-mobile.png",
    fullPage: true,
  });
  await page
    .getByRole("button", { name: /Test Yourself on This Chapter/ })
    .click();
  await page.locator(".s-topic-quiz").waitFor();
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 2,
    ),
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS three grade storyboards, single step row, separate quiz mode, analogies, language, chapter-only simulation, passport-only radar and mobile layout",
  );
} finally {
  await browser.close();
}
