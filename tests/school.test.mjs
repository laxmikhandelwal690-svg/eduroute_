import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { build } from "esbuild";
const require = createRequire(import.meta.url);
async function importTS(path) {
  const result = await build({
    entryPoints: [fileURLToPath(new URL(path, import.meta.url))],
    bundle: true,
    write: false,
    platform: "node",
    format: "esm",
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`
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
    marketingCost: 0,
    totalCost: 3000,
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

test("each Class 6–10 has a distinct five-scenario and three-puzzle bank with calibrated levels", async () => {
  const { gradeDecks, gradePuzzles } = await importTS(
    "../src/school/gradeContent.ts",
  );
  const scenarioIds = new Set(),
    scenarioTitles = new Set(),
    puzzleQuestions = new Set();
  for (let grade = 6; grade <= 10; grade++) {
    const deck = gradeDecks[grade];
    assert.equal(deck.level, grade - 5);
    assert.equal(deck.scenarios.length, 5);
    assert.equal(gradePuzzles[grade].length, 3);
    for (const scenario of deck.scenarios) {
      assert.ok(!scenarioIds.has(scenario.id));
      scenarioIds.add(scenario.id);
      scenarioTitles.add(scenario.title);
      assert.equal(scenario.options.length, 3);
      scenario.options.forEach((option) =>
        assert.equal(option.gains.length, 6),
      );
      if (grade <= 8) {
        assert.notEqual(scenario.hinglish.title, scenario.title);
        assert.equal(scenario.hinglish.options.length, 3);
      }
    }
    for (const puzzle of gradePuzzles[grade]) {
      puzzleQuestions.add(puzzle.question);
      assert.ok(puzzle.options[puzzle.correct]);
      assert.ok(puzzle.hint);
    }
  }
  assert.equal(scenarioIds.size, 25);
  assert.equal(scenarioTitles.size, 25);
  assert.equal(puzzleQuestions.size, 15);
});
test("junior zones offer bilingual projects, wonder facts and grade-specific tasks without stream/exam data", async () => {
  const { curiosityZones, curiosityTasks } = await importTS(
    "../src/school/curiosityData.ts",
  );
  assert.equal(curiosityZones.length, 6);
  for (const zone of curiosityZones) {
    for (const lang of ["en", "hi"]) {
      assert.equal(zone[lang].about.length, 2);
      assert.equal(zone[lang].projects.length, 3);
      assert.ok(zone[lang].fact);
    }
    assert.equal(zone.gains.length, 6);
    assert.ok(
      !("exams" in zone) && !("stream" in zone) && !("careers" in zone),
    );
  }
  const questions = new Set();
  for (const grade of [6, 7, 8]) {
    assert.equal(curiosityTasks[grade].length, 6);
    for (const task of curiosityTasks[grade]) {
      questions.add(task.en.question);
      assert.equal(task.en.options.length, task.hi.options.length);
      assert.ok(task.en.options[task.correct]);
      assert.ok(task.hi.options[task.correct]);
    }
  }
  assert.equal(questions.size, 18);
});
test("curiosity stars update appropriate radar axes once only and never affect senior/decider axes", () => {
  const before = data.calculateScores([], false, 6, []);
  const one = data.calculateScores([], false, 6, [0]);
  assert.ok(one.Finance > before.Finance);
  assert.deepEqual(one, data.calculateScores([], false, 6, [0, 0, 0]));
  assert.deepEqual(
    data.calculateScores([], false, 9, [0, 1]),
    data.calculateScores([], false, 9, []),
  );
});
test("Class 8 four-rule energy lab requires conflict resolution and every rule", async () => {
  const { testEnergyRules } = await importTS("../src/school/miniLabModel.ts");
  assert.ok(
    testEnergyRules([true, true, true, true], "safety").every((t) => t.pass),
  );
  assert.ok(
    !testEnergyRules([true, true, true, true], "energy").every((t) => t.pass),
  );
  for (let missing = 0; missing < 4; missing++) {
    const rules = [true, true, true, true];
    rules[missing] = false;
    assert.ok(!testEnergyRules(rules, "safety").every((t) => t.pass));
  }
});
test("Class 10 market events affect turnout and costs while Class 9 defaults stay unchanged", async () => {
  const { simulateStall } = await importTS("../src/school/miniLabModel.ts");
  const base = simulateStall(30, 3000);
  const marketing = simulateStall(30, 3000, { marketingBoost: true });
  const competitor = simulateStall(30, 3000, { competitorDiscount: true });
  assert.equal(marketing.marketingCost, 750);
  assert.equal(marketing.totalCost, 3750);
  assert.ok(marketing.crowd > base.crowd);
  assert.ok(competitor.crowd < base.crowd);
  assert.equal(base.totalCost, 3000);
});
test("discovery progress switches atomically by class and safely restores malformed data", async () => {
  const m = await importTS("../src/school/discoveryProgress.ts");
  let current = {
    ...m.freshDiscovery(),
    grade: 6,
    discoveryGrade: 6,
    gradeProgress: {},
    answers: [1],
    curiosityStars: [0],
  };
  let next = m.transitionDiscovery(current, { ...current, grade: 7 });
  assert.deepEqual(next.answers, []);
  assert.deepEqual(next.curiosityStars, []);
  assert.equal(next.discoveryGrade, 7);
  next = { ...next, answers: [2, 0], gamesSolved: [1] };
  let back = m.transitionDiscovery(next, { ...next, grade: 6 });
  assert.deepEqual(back.answers, [1]);
  assert.deepEqual(back.curiosityStars, [0]);
  assert.deepEqual(back.gamesSolved, []);
  const senior = m.transitionDiscovery(back, { ...back, grade: 12 });
  assert.deepEqual(senior.answers, [1]);
  assert.equal(senior.discoveryGrade, 6);
  const grade7 = m.transitionDiscovery(senior, { ...senior, grade: 7 });
  assert.deepEqual(grade7.answers, [2, 0]);
  assert.deepEqual(grade7.gamesSolved, [1]);
  assert.deepEqual(m.restoreDiscovery(null), m.freshDiscovery());
  const bad = m.restoreDiscovery({
    curiosityStars: [0, 0, 99, -1],
    trafficRules: [null],
    trafficPriority: "invalid",
    answers: [9, 1],
  });
  assert.deepEqual(bad.curiosityStars, [0]);
  assert.deepEqual(bad.trafficRules, [false, false, false, false]);
  assert.equal(bad.trafficPriority, "energy");
  assert.deepEqual(bad.answers, [1]);
});

test("journey validation bounds local records and rejects malformed backups", async () => {
  const m = await importTS("../src/school/journeyModel.ts");
  assert.deepEqual(m.restoreJournal(null), []);
  assert.deepEqual(
    m.restoreJournal([
      { id: "x", at: NaN, kind: "practice", title: "bad", detail: "" },
    ]),
    [],
  );
  const entry = {
    id: "x",
    at: 1,
    kind: "reflection",
    title: "t".repeat(300),
    detail: "a".repeat(3000),
  };
  const restored = m.restoreJournal(Array(250).fill(entry));
  assert.equal(restored.length, 200);
  assert.equal(restored[0].title.length, 160);
  assert.equal(restored[0].detail.length, 2000);
  assert.equal(
    m.validateBackup({
      version: 1,
      session: { grade: 6 },
      journals: { 6: [] },
    }),
    true,
  );
  for (const b of [
    null,
    {},
    { version: 1, session: { grade: 13 }, journals: {} },
    { version: 1, session: { grade: 6 }, journals: { auth: [] } },
  ])
    assert.equal(!!m.validateBackup(b), false);
});
test("market rounds account for inventory cost and waste under changing demand", async () => {
  const { marketRound } = await importTS("../src/school/journeyModel.ts");
  for (let round = 0; round < 6; round++)
    for (const price of [8, 15, 40])
      for (const stock of [10, 60, 120]) {
        const r = marketRound(price, stock, round, false);
        assert.equal(r.sold + r.waste, stock);
        assert.equal(r.profit, r.sold * price - stock * 8);
        assert.ok(r.sold <= r.demand);
      }
  const base = marketRound(15, 120, 0, false),
    rain = marketRound(15, 120, 1, false),
    boost = marketRound(15, 120, 0, true);
  assert.ok(rain.demand < base.demand);
  assert.ok(boost.demand > base.demand);
  assert.equal(boost.cost - base.cost, 120);
});
test("adaptive queues prioritize due and wrong/guessed items then an unseen concept", async () => {
  const { revisionQueue } = await importTS("../src/school/journeyModel.ts");
  const questions = ["a", "b", "c", "d", "e"].map((id) => ({ id }));
  const entries = [
    { kind: "practice", questionId: "b", correct: true, guessed: true },
    { kind: "practice", questionId: "c", correct: false },
    { kind: "practice", questionId: "e", correct: true },
  ];
  const queue = revisionQueue(
    questions,
    [{ questionId: "a", resolvedAt: 100, dueAt: 200 }],
    entries,
    200,
  );
  assert.deepEqual(
    queue.map((q) => q.id),
    ["a", "b", "c", "d"],
  );
  assert.deepEqual(
    revisionQueue(
      questions,
      [],
      [{ kind: "practice", questionId: "a", correct: true }],
      0,
    ).map((q) => q.id),
    ["b"],
  );
  const improved = [
    ...entries,
    { kind: "practice", questionId: "b", correct: true, guessed: false },
  ];
  assert.ok(
    !revisionQueue(questions, [], improved, 0)
      .slice(0, -1)
      .some((q) => q.id === "b"),
  );
});

test("mastery content covers every original concept with three distinct fresh twins and a micro-check", async () => {
  const { masteryContent, rootCauses, sampleIds } = await importTS(
    "../src/school/masteryContent.ts",
  );
  const { examQuestions } = await importTS("../src/school/examData.ts");
  const prompts = new Set();
  assert.equal(rootCauses.length, 4);
  for (const questions of Object.values(examQuestions))
    for (const q of questions) {
      const c = masteryContent[q.id];
      assert.ok(c);
      assert.ok(c.choices[c.correct]);
      assert.equal(c.distractors.length, q.options.length);
      assert.equal(c.twins.length, 3);
      for (const t of c.twins) {
        assert.notEqual(t.prompt, q.prompt);
        assert.notEqual(t.prompt, q.retry.prompt);
        assert.ok(!prompts.has(t.prompt));
        prompts.add(t.prompt);
        assert.ok(t.options[t.correct]);
        assert.ok(t.explanation);
      }
    }
  assert.equal(prompts.size, 45);
  for (const ids of Object.values(sampleIds)) assert.equal(ids.length, 3);
});
test("four-factor diagnosis uses distractors, a strict 1.5x threshold, skips and explicit guesses", async () => {
  const { diagnose } = await importTS("../src/school/masteryModel.ts");
  const { examQuestions } = await importTS("../src/school/examData.ts");
  const motion = examQuestions.Science[0],
    moles = examQuestions.Science[2];
  assert.equal(diagnose(motion, 0, 1000), "Conceptual Gap");
  assert.equal(diagnose(motion, 2, 1000), "Formula / Recall Slip");
  assert.equal(diagnose(moles, 3, 1000), "Calculation / Silly Error");
  assert.notEqual(
    diagnose(motion, 0, motion.target * 1500),
    "Time-Trap / Guess",
  );
  assert.equal(
    diagnose(motion, 0, motion.target * 1500 + 1),
    "Time-Trap / Guess",
  );
  assert.equal(
    diagnose(motion, motion.correct, 1000, true),
    "Time-Trap / Guess",
  );
  assert.equal(diagnose(motion, null, 1000), "Conceptual Gap");
});
test("exhibition seeding is idempotent, stream-specific, honestly separated and disabled for personal profiles", async () => {
  const m = await importTS("../src/school/masteryModel.ts");
  let state = m.freshMastery();
  assert.equal(m.syncMastery(state, "Science", [], [], false, 100), state);
  for (const stream of ["Science", "Commerce", "Humanities"]) {
    state = m.syncMastery(state, stream, [], [], true, 100);
    const records = state.records.filter((e) => e.stream === stream);
    assert.equal(records.length, 3);
    assert.deepEqual(
      records.map((e) => e.autoCause),
      ["Conceptual Gap", "Calculation / Silly Error", "Time-Trap / Guess"],
    );
    assert.ok(records.every((e) => e.origin === "sample"));
    assert.equal(m.syncMastery(state, stream, [], [], true, 100), state);
  }
  assert.equal(state.records.length, 9);
  assert.deepEqual(m.restoreMastery(state), state);
  assert.deepEqual(
    m.restoreMastery({
      records: [{ id: "invalid" }],
      seeded: ["Science", "other"],
    }),
    { records: [], seeded: ["Science"] },
  );
  const removed = {
    ...state,
    records: state.records.filter((e) => e.stream !== "Science"),
  };
  assert.equal(
    m.syncMastery(removed, "Science", [], [], true, 200),
    removed,
    "removing samples must persist across navigation",
  );
});
test("redemption requires three spaced successes, handles failure, slow retries and demo acceleration", async () => {
  const m = await importTS("../src/school/masteryModel.ts");
  let e = m.syncMastery(m.freshMastery(), "Science", [], [], true, 100)
    .records[0];
  assert.equal(m.statusOf(e, 100), "Needs Fix");
  e = m.redeem(e, true, 1000, 55, 100);
  assert.equal(e.stage, 1);
  assert.equal(m.statusOf(e, 101), "Reviewing");
  assert.equal(e.dueAt, 100 + 86400000);
  assert.equal(
    m.redeem(e, true, 1000, 55, 200).stage,
    1,
    "early rehearsal cannot skip spaced review",
  );
  e = m.redeem(e, true, 1000, 55, e.dueAt);
  assert.equal(e.stage, 2);
  e = m.redeem(e, true, 1000, 55, e.dueAt);
  assert.equal(e.stage, 3);
  assert.equal(m.statusOf(e, e.lastAttemptAt), "Mastered ✅");
  assert.equal(m.statusOf(e, e.dueAt), "Needs Fix");
  const fail = m.redeem(e, false, 1000, 55, e.dueAt);
  assert.equal(fail.stage, 0);
  assert.equal(m.statusOf(fail, fail.dueAt), "Needs Fix");
  const timed = { ...e, stage: 0, dueAt: 0, refinement: "Time-Trap / Guess" };
  assert.equal(m.redeem(timed, true, 82501, 55, 100).stage, 0);
  assert.equal(m.redeem(timed, true, 82500, 55, 100).stage, 1);
});
test("live analytics excludes already-correct timing risks and updates recoverable marks with mastery/refinement", async () => {
  const m = await importTS("../src/school/masteryModel.ts");
  const state = m.syncMastery(m.freshMastery(), "Science", [], [], true, 100);
  const a = m.masteryAnalytics(state.records, 100, 4);
  assert.equal(a.boost, 12);
  assert.equal(a.active.length, 3);
  assert.equal(a.counts.filter((c) => c.count === 1).length, 3);
  const records = state.records.map((e, i) =>
    i === 0 ? m.redeem(e, true, 1000, 55, 100) : e,
  );
  assert.equal(m.masteryAnalytics(records, 101, 4).boost, 8);
  assert.equal(
    m.masteryAnalytics(
      records.map((e) => ({ ...e, wrong: false })),
      101,
      4,
    ).boost,
    0,
  );
  assert.equal(
    m.masteryAnalytics(
      [{ ...state.records[0], refinement: "Formula / Recall Slip" }],
      100,
      1,
    ).counts[1].percent,
    100,
  );
});
test("real attempts replace samples, preserve original answer evidence and confidence sync does not reset reviews", async () => {
  const m = await importTS("../src/school/masteryModel.ts");
  const { examQuestions } = await importTS("../src/school/examData.ts");
  const { createSprint, logSprintErrors } = await importTS(
    "../src/school/sprintModel.ts",
  );
  let sprint = createSprint("Science", 100);
  sprint.answers = [0, 2, 1, 2, 0];
  sprint.submittedAt = 200;
  const errors = logSprintErrors(sprint, examQuestions.Science, [], 200);
  let state = m.syncMastery(m.freshMastery(), "Science", [], [], true, 100);
  state = m.syncMastery(state, "Science", errors, [], true, 200);
  const original = state.records.find((e) => e.questionId === "s-motion");
  assert.equal(original.origin, "sprint");
  assert.equal(original.selected, 0);
  assert.equal(original.answerKnown, true);
  const journal = [
    {
      id: "guess",
      at: 201,
      kind: "practice",
      title: "confidence",
      detail: "guessed",
      questionId: "s-motion",
      correct: false,
      guessed: true,
    },
  ];
  state = m.syncMastery(state, "Science", errors, journal, true, 201);
  state = {
    ...state,
    records: state.records.map((e) =>
      e.questionId === "s-motion" ? m.redeem(e, true, 1000, 55, 202) : e,
    ),
  };
  assert.equal(
    m.syncMastery(state, "Science", errors, journal, true, 203),
    state,
  );
  assert.equal(state.records.find((e) => e.questionId === "s-motion").stage, 1);
  const noSamples = m.syncMastery(
    m.freshMastery(),
    "Science",
    errors,
    [],
    true,
    200,
  );
  assert.equal(noSamples.records.length, 1);
  assert.equal(noSamples.records[0].origin, "sprint");
});

test("path-specific views and existing spaced-review migration retain honest progress", async () => {
  const m = await importTS("../src/school/masteryModel.ts");
  assert.equal(m.relevantToExam("s-calculus", "NEET"), false);
  assert.equal(m.relevantToExam("s-genetics", "JEE"), false);
  assert.equal(m.relevantToExam("s-motion", "NEET"), true);
  assert.equal(m.relevantToExam("c-ratio", "CA"), true);
  assert.equal(m.relevantToExam("h-data", "CLAT"), true);
  const legacy = {
    id: "Science:s-motion",
    stream: "Science",
    questionId: "s-motion",
    wrong: true,
    slow: false,
    elapsedMs: 1000,
    tag: "Conceptual Gap",
    stage: 2,
    dueAt: 999999,
    resolvedAt: 100,
  };
  const state = m.syncMastery(
    m.freshMastery(),
    "Science",
    [legacy],
    [],
    false,
    200,
  );
  assert.equal(state.records[0].stage, 2);
  assert.equal(state.records[0].dueAt, 999999);
  assert.equal(state.records[0].answerKnown, false);
  assert.equal(m.statusOf(state.records[0], 200), "Reviewing");
});
