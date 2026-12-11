import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import ts from "typescript";
const require = createRequire(import.meta.url);
async function importTS(path) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
  );
}
const data = await importTS("../src/school/data.ts");
const { buddyFallback } = await importTS("../src/school/buddyFallback.ts");
const { handler } = require("../netlify/functions/school-buddy.js");
test("five scenarios produce deterministic, bounded scores without mutating baseline", () => {
  assert.equal(data.scenarios.length, 5);
  assert.deepEqual(data.calculateScores([]), data.baseline);
  for (let pattern = 0; pattern < 243; pattern++) {
    const answers = Array.from(
      { length: 5 },
      (_, i) => Math.floor(pattern / 3 ** i) % 3,
    );
    const scores = data.calculateScores(answers);
    assert.equal(Object.keys(scores).length, 6);
    for (const score of Object.values(scores))
      assert.ok(score >= 15 && score <= 100);
    const fits = data.streamFits(scores);
    assert.ok(fits[0].fit >= fits[1].fit && fits[1].fit >= fits[2].fit);
  }
  assert.ok(Object.values(data.baseline).every((score) => score === 15));
});
test("six zones cover twelve careers, each with subjects, exams and day details", () => {
  assert.equal(data.zones.length, 6);
  assert.equal(new Set(data.zones.flatMap((zone) => zone.careers)).size, 12);
  for (const zone of data.zones)
    for (const career of zone.careers) {
      assert.ok(data.careers[career].subjects);
      assert.ok(data.careers[career].exams);
      assert.ok(data.careers[career].day);
    }
});
test("each stream includes three valid diagnostic questions and micro-drills", () => {
  for (const stream of data.streams) {
    const questions = data.diagnostic[stream];
    assert.equal(questions.length, 3);
    assert.equal(new Set(questions.map((q) => q.tag)).size, 3);
    for (const q of questions) {
      assert.ok(q.options[q.correct]);
      assert.ok(q.drillOptions[q.drillCorrect]);
      assert.ok(q.hint);
    }
  }
});
test("offline personas and debate rubric are transparent", () => {
  assert.match(buddyFallback("help me", false), /Direct answers stay locked/);
  assert.match(buddyFallback("commerce", true), /Profit = Revenue/);
  assert.match(
    buddyFallback(
      "score my debate argument: I think AI should help because examples matter, but some disagree.",
      false,
    ),
    /Demo rubric score: 9\/10/,
  );
  assert.match(
    buddyFallback("score my debate argument: hello", false),
    /0\/10/,
  );
});
test("school function validates requests, handles offline mode and keeps key server-side", async () => {
  const originalKey = process.env.GROQ_API_KEY;
  const originalFetch = globalThis.fetch;
  try {
    delete process.env.GROQ_API_KEY;
    assert.equal((await handler({ httpMethod: "GET" })).statusCode, 405);
    assert.equal(
      (await handler({ httpMethod: "POST", body: "not json" })).statusCode,
      400,
    );
    for (const payload of [
      null,
      {},
      { message: "hello", grade: 5, stream: "Science" },
      { message: "x".repeat(2001), grade: 10, stream: "Science" },
    ])
      assert.equal(
        (await handler({ httpMethod: "POST", body: JSON.stringify(payload) }))
          .statusCode,
        400,
      );
    const event = {
      httpMethod: "POST",
      body: JSON.stringify({
        message: "Give me a hint",
        grade: 10,
        stream: "Science",
      }),
    };
    assert.equal((await handler(event)).statusCode, 503);
    process.env.GROQ_API_KEY = "test-only-not-a-real-key";
    globalThis.fetch = async (_url, options) => {
      const payload = JSON.parse(options.body);
      assert.match(payload.messages[0].content, /Direct answers are locked/);
      assert.equal(payload.messages[1].content, "Give me a hint");
      return {
        ok: true,
        json: async () => ({
          choices: [{ message: { content: "What would you try first?" } }],
        }),
      };
    };
    const result = await handler(event);
    assert.equal(result.statusCode, 200);
    assert.deepEqual(JSON.parse(result.body), {
      reply: "What would you try first?",
    });
    assert.ok(!result.body.includes(process.env.GROQ_API_KEY));
    globalThis.fetch = async () => {
      throw new Error("network failed");
    };
    assert.equal((await handler(event)).statusCode, 503);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = originalKey;
  }
});

test("all seven grades have exactly four tier-specific tabs and strict route permissions", async () => {
  const { getGradeTier, tierConfig, canAccessSchoolPage } = await importTS(
    "../src/school/gradeTiers.ts",
  );
  const expected = {
    junior: [
      "My Skill Lab",
      "6 Interest Zones",
      "Brain-Breaker Games",
      "Skill Badges",
    ],
    decider: [
      "Skill Lab",
      "Stream Fit Report",
      "Career Explorer",
      "Brain-Breaker Games",
    ],
    senior: [
      "Exam Command",
      "Auto-Error Notebook",
      "Parallel Careers",
      "Verified College Bridge",
    ],
  };
  const pages = [
    "dashboard",
    "interests",
    "games",
    "badges",
    "report",
    "careers",
    "notebook",
    "parallel",
    "bridge",
    "roadmap",
    "unknown",
  ];
  for (let grade = 6; grade <= 12; grade++) {
    const tier = getGradeTier(grade);
    assert.equal(
      tier,
      grade <= 8 ? "junior" : grade <= 10 ? "decider" : "senior",
    );
    assert.deepEqual(
      tierConfig[tier].tabs.map((tab) => tab.label),
      expected[tier],
    );
    for (const page of pages)
      assert.equal(
        canAccessSchoolPage(grade, page),
        tierConfig[tier].tabs.some((tab) => tab.path === page),
      );
    if (grade <= 10)
      for (const page of ["bridge", "notebook", "parallel"])
        assert.equal(canAccessSchoolPage(grade, page), false);
    if (grade >= 11)
      for (const page of ["report", "interests", "games", "badges", "careers"])
        assert.equal(canAccessSchoolPage(grade, page), false);
  }
});
