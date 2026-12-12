import { launchSchoolBrowser } from "./school-browser-helper.mjs";
import assert from "node:assert/strict";
import { build } from "esbuild";
const built = await build({
  entryPoints: ["src/school/visualLessonData.ts"],
  bundle: true,
  write: false,
  platform: "node",
  format: "esm",
});
const { cachedLessons } = await import(
  "data:text/javascript;base64," +
    Buffer.from(built.outputFiles[0].text).toString("base64")
);
const browser = await launchSchoolBrowser();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const base = process.env.SCHOOL_BASE_URL || "http://localhost:5175";
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.addInitScript(() => {
  window.__voice = { texts: [], paused: 0, cancelled: 0, last: null };
  window.SpeechSynthesisUtterance = class {
    constructor(text) {
      this.text = text;
    }
  };
  Object.defineProperty(window, "speechSynthesis", {
    configurable: true,
    value: {
      getVoices: () => [{ lang: "en-IN" }, { lang: "hi-IN" }],
      addEventListener() {},
      removeEventListener() {},
      speak(u) {
        window.__voice.texts.push(u.text);
        window.__voice.last = u;
      },
      cancel() {
        window.__voice.cancelled++;
      },
      pause() {
        window.__voice.paused++;
      },
      resume() {},
    },
  });
  window.SpeechRecognition = class {
    start() {
      Promise.resolve().then(() =>
        this.onresult?.({
          results: [[{ transcript: "How do electric circuits work?" }]],
        }),
      );
    }
    abort() {
      this.onend?.();
    }
  };
});
await page.route("**/api/school-visual-lesson", (route) =>
  route.fulfill({ status: 503, contentType: "application/json", body: "{}" }),
);
await page.goto(base + "/school/lab?class=6");
const explorer = page.getByRole("region", {
  name: "Ask Any Topic Visual and Voice Lab",
});
await explorer.waitFor();
await explorer
  .getByRole("button", {
    name: "Explain photosynthesis in Hinglish",
    exact: true,
  })
  .click();
await explorer
  .getByRole("heading", { name: cachedLessons.plant.title.hi, exact: true })
  .waitFor();
await explorer.getByRole("button", { name: "EN", exact: true }).click();
await explorer
  .getByRole("button", { name: "Listen / Voice Tutor", exact: true })
  .click();
assert.equal(await page.evaluate(() => window.__voice.texts.length), 1);
await page.evaluate(() => window.__voice.last.onend());
await page.waitForFunction(() => window.__voice.texts.length === 2);
await page.evaluate(() => window.__voice.last.onend());
await page.waitForFunction(() => window.__voice.texts.length === 3);
await page.evaluate(() => window.__voice.last.onend());
await explorer
  .getByRole("button", { name: "Listen / Voice Tutor", exact: true })
  .waitFor();
await explorer.locator(".s-topic-stage-labels button").nth(1).click();
await explorer
  .getByRole("button", { name: "Listen / Voice Tutor", exact: true })
  .click();

await explorer
  .getByRole("button", { name: "Wait, explain this step simply", exact: true })
  .click();
await explorer
  .getByRole("complementary", { name: "Simple step analogy" })
  .waitFor();
assert.ok((await page.evaluate(() => window.__voice.paused)) > 0);
await explorer
  .getByRole("button", { name: "Hinglish mein", exact: true })
  .click();
await explorer
  .getByRole("complementary", { name: "Simple step analogy" })
  .getByText(cachedLessons.plant.steps[1].analogy.hi, { exact: true })
  .waitFor();
await explorer.getByRole("button", { name: "EN", exact: true }).click();
await explorer.locator(".s-topic-quiz button").nth(0).click();
await explorer.getByText(/That’s it!/).waitFor();
await explorer
  .getByRole("button", { name: "Microphone voice input", exact: true })
  .click();
await explorer
  .getByRole("textbox", { name: "What are you curious about?", exact: true })
  .waitFor();
assert.equal(
  await explorer.getByRole("textbox").inputValue(),
  "How do electric circuits work?",
);
await page.unroute("**/api/school-visual-lesson");
await page.route("**/api/school-visual-lesson", (route) =>
  route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({ lesson: cachedLessons.network }),
  }),
);
await explorer.getByRole("button", { name: "Explain", exact: true }).click();
await explorer
  .getByRole("heading", { name: cachedLessons.network.title.en, exact: true })
  .waitFor();
await explorer
  .getByText("Live AI lesson · check facts; AI can make mistakes", {
    exact: true,
  })
  .waitFor();
for (const subject of [
  "Science",
  "Maths",
  "Social Science",
  "AI & Computing",
]) {
  await explorer
    .getByRole("group", { name: "Chapter subjects" })
    .getByRole("button", { name: subject, exact: true })
    .click();
  assert.ok(
    (await explorer.locator(".s-topic-chapter-list button").count()) >= 5,
  );
}
await explorer.locator(".s-topic-chapter-list button").first().click();
await explorer.getByText(/Curated chapter-topic connection:/).waitFor();
await page.setViewportSize({ width: 390, height: 844 });
assert.equal(
  await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
  false,
);
await page.screenshot({ path: ".cache/topic-explorer-mobile.png" });
await page.setViewportSize({ width: 1440, height: 1000 });
await explorer
  .getByRole("button", { name: "Listen / Voice Tutor", exact: true })
  .click();
const cancelledBefore = await page.evaluate(() => window.__voice.cancelled);
await page
  .getByRole("navigation", { name: "School navigation" })
  .getByRole("link", { name: "Dashboard Home", exact: true })
  .click();
await page.locator(".s-feature-portals").waitFor();
assert.ok(
  (await page.evaluate(() => window.__voice.cancelled)) > cancelledBefore,
);
await page.goto(base + "/school/lab?class=11");
await page.locator(".s-live-workbench").waitFor();
assert.equal(await page.locator(".s-topic-explorer").count(), 0);
const fallback = await browser.newPage();
await fallback.addInitScript(() => {
  Object.defineProperty(window, "speechSynthesis", { value: undefined });
  window.SpeechRecognition = undefined;
  window.webkitSpeechRecognition = undefined;
});
await fallback.goto(base + "/school/lab?class=6");
await fallback
  .getByRole("button", { name: "Microphone voice input", exact: true })
  .click();
await fallback.getByText(/Voice input is unavailable here/).waitFor();
await fallback
  .getByRole("button", { name: "Listen / Voice Tutor", exact: true })
  .click();
await fallback
  .getByText(/Voice Tutor is unavailable in this browser/)
  .waitFor();
assert.deepEqual(errors, []);
console.log(
  "PASS cached Hinglish fallback, safe live response pipeline, three-step narration and pause, simple analogy, quick check, voice transcription without auto-submit, four chapter subjects, mobile, unsupported voice fallback, senior isolation and cleanup",
);
await browser.close();
