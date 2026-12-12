import { test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
async function load(path) {
  const r = await build({
    entryPoints: [fileURLToPath(new URL(path, import.meta.url))],
    bundle: true,
    write: false,
    platform: "node",
    format: "esm",
  });
  return import(
    "data:text/javascript;base64," +
      Buffer.from(r.outputFiles[0].text).toString("base64")
  );
}
const model = await load("../src/school/visualLessonModel.ts");
const data = await load("../src/school/visualLessonData.ts");
const { handler } = await load("../netlify/functions/school-visual-lesson.ts");
test("Every offline lesson has three bounded bilingual steps and a valid check", () => {
  for (const lesson of Object.values(data.cachedLessons))
    assert.equal(model.validateVisualLesson(lesson), true);
  for (const grade of [6, 7, 8])
    for (const subject of data.subjects) {
      const catalog = data.chapterConnections(grade, subject);
      assert.ok(catalog.length >= 5);
      assert.equal(new Set(catalog.map((x) => x.chapter)).size, catalog.length);
    }
  assert.equal(data.chapterConnections(11, "Science").length, 0);
  assert.equal(data.offlineVisualLesson("quantum chromodynamics"), null);
});
test("Schema rejects malformed AI results", () => {
  const valid = data.cachedLessons.plant;
  for (const invalid of [
    null,
    {},
    { ...valid, kind: "<script>" },
    { ...valid, steps: [] },
    { ...valid, quiz: { ...valid.quiz, correct: 3 } },
    { ...valid, title: { en: "x".repeat(751), hi: "hi" } },
  ])
    assert.equal(model.validateVisualLesson(invalid), false);
});
test("Endpoint validates requests, handles missing key and validates upstream JSON", async () => {
  const originalKey = process.env.GROQ_API_KEY,
    originalFetch = globalThis.fetch;
  try {
    delete process.env.GROQ_API_KEY;
    assert.equal((await handler({ httpMethod: "GET" })).statusCode, 405);
    for (const body of [
      "{",
      "null",
      JSON.stringify({ grade: 11, topic: "water" }),
      JSON.stringify({ grade: 6, topic: " " }),
    ])
      assert.equal(
        (await handler({ httpMethod: "POST", body })).statusCode,
        400,
      );
    const request = {
      httpMethod: "POST",
      body: JSON.stringify({ grade: 7, topic: "photosynthesis" }),
    };
    assert.equal((await handler(request)).statusCode, 503);
    process.env.GROQ_API_KEY = "test-only";
    globalThis.fetch = async () => ({
      ok: true,
      json: async () => ({
        choices: [
          { message: { content: JSON.stringify(data.cachedLessons.plant) } },
        ],
      }),
    });
    const reply = await handler(request);
    assert.equal(reply.statusCode, 200);
    assert.equal(
      model.validateVisualLesson(JSON.parse(reply.body).lesson),
      true,
    );
    globalThis.fetch = async () => ({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: '{"steps":[]}' } }],
      }),
    });
    assert.equal((await handler(request)).statusCode, 502);
    globalThis.fetch = async () => {
      throw new Error("offline");
    };
    assert.equal((await handler(request)).statusCode, 503);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = originalKey;
  }
});
