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

test("all seven grades have tier-specific tabs and strict route permissions", async () => {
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
      "Revision Vault",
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
    "revision",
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
      for (const page of ["bridge", "notebook", "revision", "parallel"])
        assert.equal(canAccessSchoolPage(grade, page), false);
    if (grade >= 11)
      for (const page of ["report", "interests", "games", "badges", "careers"])
        assert.equal(canAccessSchoolPage(grade, page), false);
  }
});

test("logic mini-lab tests all eight rule configurations without accidental passes", async () => {
  const { testFloodRules } = await importTS("../src/school/miniLabModel.ts");
  for (let mask = 0; mask < 8; mask++) {
    const rules = [0, 1, 2].map((bit) => !!(mask & (1 << bit)));
    const result = testFloodRules(rules);
    assert.equal(result.length, 3);
    assert.deepEqual(
      result.map((test) => test.pass),
      rules,
    );
    assert.equal(
      result.every((test) => test.pass),
      mask === 7,
    );
  }
});
test("business model updates turnout and profit with bounded finite outputs", async () => {
  const { simulateStall } = await importTS("../src/school/miniLabModel.ts");
  assert.deepEqual(simulateStall(30, 3000), {
    price: 30,
    budget: 3000,
    crowd: 221,
    revenue: 6630,
    profit: 3630,
    margin: 55,
  });
  assert.ok(simulateStall(100, 3000).crowd < simulateStall(10, 3000).crowd);
  assert.ok(simulateStall(10, 10000).profit < 0);
  for (const result of [
    simulateStall(NaN, Infinity),
    simulateStall(-1, -100),
    simulateStall(1000, 100000),
  ]) {
    for (const number of Object.values(result))
      assert.ok(Number.isFinite(number));
    assert.ok(result.price >= 10 && result.price <= 100);
    assert.ok(result.budget >= 1000 && result.budget <= 10000);
  }
});
test("passport unlocks only after a complete quiz or matching lab; honest source attribution", async () => {
  const { passportSummary } = await importTS("../src/school/passportModel.ts");
  assert.equal(passportSummary(data.baseline, 4, false, true).unlocked, false);
  const logic = passportSummary(data.baseline, 0, true, true);
  assert.equal(logic.title, "Logic Detective");
  assert.equal(logic.unlocked, true);
  assert.match(logic.source, /building and testing/);
  const business = passportSummary(data.baseline, 0, true, false);
  assert.equal(business.title, "Future FinTech Builder");
  assert.equal(business.stream, "Commerce");
  const quiz = passportSummary(
    { ...data.baseline, Creativity: 90 },
    5,
    false,
    true,
  );
  assert.equal(quiz.title, "Creative Story Builder");
  assert.match(quiz.source, /Quiz signals/);
  assert.match(
    passportSummary(data.baseline, 5, false, true).source,
    /joint top/,
  );
});
test("junior Hinglish copy preserves all five scenario and answer positions", async () => {
  const { hinglishScenarios } = await importTS(
    "../src/school/juniorQuizCopy.ts",
  );
  assert.equal(hinglishScenarios.length, data.scenarios.length);
  hinglishScenarios.forEach((copy, i) => {
    assert.ok(copy.title && copy.story);
    assert.equal(copy.options.length, data.scenarios[i].options.length);
    assert.ok(
      copy.options.every((text) => typeof text === "string" && text.length > 0),
    );
  });
});

test("every career blueprint has honest eligibility, 3 tasks, radar skills and hybrid roles", async () => {
  const { careerBlueprints } = await importTS(
    "../src/school/careerBlueprints.ts",
  );
  assert.equal(Object.keys(careerBlueprints).length, 12);
  for (const name of Object.keys(data.careers)) {
    const career = careerBlueprints[name];
    assert.ok(career);
    assert.equal(career.tasks.length, 3);
    assert.ok(
      career.mandatory &&
        career.helpful &&
        career.timeline &&
        career.future &&
        career.hybrid,
    );
    assert.ok(career.skills.every((skill) => data.axes.includes(skill)));
  }
  assert.match(careerBlueprints.CA.mandatory, /No universal/);
  assert.match(careerBlueprints["Civil Servant"].timeline, /graduation/);
});
test("explain-my-result evidence exactly reconstructs every trait including capped lab credit", () => {
  for (let pattern = 0; pattern < 243; pattern++) {
    const answers = Array.from(
      { length: 5 },
      (_, i) => Math.floor(pattern / 3 ** i) % 3,
    );
    const { scores, evidence } = data.signalEvidence(answers, true);
    for (const axis of data.axes)
      assert.equal(
        scores[axis],
        15 +
          evidence
            .filter((e) => e.trait === axis)
            .reduce((sum, e) => sum + e.points, 0),
      );
    assert.deepEqual(scores, data.calculateScores(answers, true));
  }
  const credit = data.calculateScores([], true);
  assert.equal(credit.Finance, 23);
  assert.equal(credit.Logic, 19);
  assert.equal(credit.Leadership, 18);
});
test("15 original prep questions and similar retries have complete solutions and targets", async () => {
  const { examQuestions } = await importTS("../src/school/examData.ts");
  const ids = new Set();
  for (const stream of data.streams) {
    assert.equal(examQuestions[stream].length, 5);
    for (const q of examQuestions[stream]) {
      assert.ok(!ids.has(q.id));
      ids.add(q.id);
      assert.ok(q.options[q.correct]);
      assert.ok(q.steps.length >= 3);
      assert.ok(q.target > 0 && q.target < 120);
      assert.ok(q.trap && q.rule);
      assert.ok(q.retry.options[q.retry.correct]);
      assert.ok(q.retry.steps.length);
    }
  }
});
test("sprint timing, restoration, submission metrics and wrong-or-slow logging", async () => {
  const model = await importTS("../src/school/sprintModel.ts");
  const { examQuestions } = await importTS("../src/school/examData.ts");
  const questions = examQuestions.Science;
  const start = 1_000_000;
  let sprint = model.createSprint("Science", start);
  assert.equal(sprint.deadline, start + 600000);
  sprint = model.captureTime(sprint, start + 56000);
  assert.equal(sprint.spentMs[0], 56000);
  assert.deepEqual(
    model.restoreSprint(sprint, "Science", start + 56000),
    sprint,
  );
  for (const bad of [
    null,
    {},
    { ...sprint, answers: [0] },
    { ...sprint, deadline: 0 },
    { ...sprint, spentMs: [NaN, 0, 0, 0, 0] },
  ])
    assert.equal(model.restoreSprint(bad, "Science", start + 56000), undefined);
  sprint = {
    ...sprint,
    answers: questions.map((q) => q.correct),
    submittedAt: start + 60000,
  };
  assert.deepEqual(model.sprintSummary(sprint, questions), {
    submitted: true,
    accuracy: 100,
    correct: 5,
    slow: 1,
  });
  let errors = model.logSprintErrors(sprint, questions, [], start + 60000);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].tag, "Time Trap");
  assert.equal(errors[0].wrong, false);
  const wrong = { ...sprint, answers: Array(5).fill(null) };
  errors = model.logSprintErrors(wrong, questions, errors, start + 70000);
  assert.equal(errors.length, 5);
  assert.equal(new Set(errors.map((e) => e.id)).size, 5);
  const expired = model.captureTime(
    model.createSprint("Science", start),
    start + 700000,
  );
  assert.equal(expired.spentMs[0], 600000);
});
test("spaced retries clear active errors, reopen when due, and enforce speed for time traps", async () => {
  const m = await importTS("../src/school/sprintModel.ts");
  const now = 1_000_000;
  const error = {
    id: "Science:s-motion",
    stream: "Science",
    questionId: "s-motion",
    wrong: false,
    slow: true,
    elapsedMs: 56000,
    tag: "Time Trap",
    stage: 0,
    dueAt: now,
    resolvedAt: null,
  };
  const tooSlow = m.reviewSprintError(error, true, now, 56000, 55);
  assert.equal(tooSlow.resolvedAt, null);
  const fixed = m.reviewSprintError(error, true, now, 1000, 55);
  assert.equal(fixed.stage, 1);
  assert.equal(fixed.dueAt, now + 86400000);
  assert.equal(m.isOpenError(fixed, now), false);
  assert.equal(m.isOpenError(fixed, fixed.dueAt), true);
  const failed = m.reviewSprintError(fixed, false, now + 86400000, 1000, 55);
  assert.equal(failed.stage, 0);
  assert.equal(failed.resolvedAt, null);
  const next = m.reviewSprintError(fixed, true, fixed.dueAt, 1000, 55);
  assert.equal(next.stage, 2);
  assert.equal(next.dueAt, fixed.dueAt + 259200000);
  assert.equal(m.prepReadiness(null, [], now).mastery, null);
  assert.equal(m.prepReadiness(100, [fixed], now).mastery, 100);
});
test("college fit uses prep evidence without inventing missing accuracy or mastery", async () => {
  const { collegePrepFit } = await importTS("../src/school/sprintModel.ts");
  const missing = collegePrepFit(80, 20, null, null);
  assert.equal(missing.signals.length, 2);
  assert.equal(missing.fit, 60);
  const before = collegePrepFit(80, 20, 60, 0);
  const after = collegePrepFit(80, 20, 60, 100);
  assert.equal(after.fit - before.fit, 15);
  assert.equal(after.signals.length, 4);
});
test("revision vault covers each stream with rules and clearly separated exam traps", async () => {
  const { revisionSheets } = await importTS("../src/school/revisionData.ts");
  for (const stream of data.streams) {
    assert.ok(revisionSheets[stream].length >= 2);
    for (const sheet of revisionSheets[stream]) {
      assert.ok(sheet.rules.length >= 3);
      assert.ok(sheet.traps.length >= 2);
      assert.ok(sheet.check);
    }
  }
});
