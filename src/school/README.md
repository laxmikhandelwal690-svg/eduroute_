# EDUROUTE School exhibition module

## Route and grade isolation

`/school/*` is a public, independent route tree in `SchoolLayout` and `SchoolProvider`. It never renders the main college navbar/layout or global theme toggle. Scoped `.school-app` CSS owns both grade-based themes. Everything is TypeScript/TSX, consistent with this repository.

`/school` is the hero/overview; Launch Demo or Get Started → School → Class 6–12 → Proceed enters `/school/dashboard`. A valid `?class=…` is consumed before the workspace mounts. The logo returns to the overview; the top GRADE dropdown immediately transforms the workspace without requiring authentication.

`gradeTiers.ts` is the source of truth for both tabs and render-time route guards:

| Grade | Workspace               | Pages below `/school/`                                    |
| ----- | ----------------------- | --------------------------------------------------------- |
| 6–8   | Junior Skill Explorer   | `dashboard`, `interests`, `games`, `badges`               |
| 9–10  | Stream & Career Decider | `dashboard`, `report`, `careers`, `games`                 |
| 11–12 | Academic Command Centre | `dashboard`, `notebook`, `revision`, `parallel`, `bridge` |

Seniors now have **five** tabs to accommodate the dedicated Revision Vault; College Bridge is last. Juniors and deciders retain four tabs. Unknown/out-of-tier URLs and legacy `lab`/`launchpad` URLs redirect to the current grade's dashboard without upgrading the grade. These are exhibition UI boundaries, not backend authorization; judges deliberately switch grades at any time.

## Classes 6–8: preserved junior experience

- Five School Fest scenarios; live six-axis radar; optional English/Hinglish scenario translation with identical answer positions/scoring.
- Three-rule Smart Flood Sensor simulator with animated pass/fail tests.
- Brain-Breaker mini-games, earned badges and visual note.
- Skill Passport unlocks after five quiz answers or successful mini-lab completion. The local canvas export is a 1200×800 PNG; no upload, login or phone number is required.
- Optional passport nickname stays in component memory and the downloaded image, never in saved session state or Buddy requests.
- No senior preparation or Class 9–10 comparison matrix mounts for juniors. The original interest-zone drawer remains available unchanged.

## Classes 9–10: decision and comparison engine

`CareerExplorer` renders the junior explorer only for juniors; deciders receive a twelve-career pinning engine. Exactly two careers can be compared in a semantic, horizontally scrollable table. Each column is replaceable by dropdown; zone filters and unpinning support discovery.

`careerBlueprints.ts` supplies mandatory-vs-helpful subjects, route-sequence timelines, three daily tasks, relevant radar axes, future scope and hybrid roles for every original career. Scientist includes biotechnology pathways and Designer includes UI/UX pathways, retaining twelve primary options. Exam timelines describe stages, not newly announced dates. All official eligibility rules must be checked before subject/admission decisions.

### Explainable signals

`signalEvidence` in `data.ts` is the single scoring source. Each axis starts at 15; scenario choices add documented, capped points. For grades 9–12, completing a business experiment adds **one-time participation evidence**: Finance +8, Logic +4, Leadership +3, regardless of profit/loss. Repeating experiments never stacks credit. Junior scoring is unchanged.

`SignalBreakdown` shows every quiz choice and actual applied increment, plus the last submitted business slider snapshot, simulated turnout/profit and the stream-fit formula. Slider movements alone do not earn credit. Older completed labs without snapshots are labelled honestly. The radar, stream report, comparison and passport consume the same scores; quiz-plus-lab passports disclose both sources.

Science fit averages Logic/Science; Commerce Finance/Leadership; Humanities Creativity/Communication. These are transparent demo signals, not validated aptitude, achievement or career suitability scores. The comparison's 45/100 “emerging signal” marker is illustrative, not an admissions threshold.

## Classes 11–12: daily preparation

### Ten-minute sprint

`ExamSprint` contains five original exam-style foundation questions per stream (15 total), not authenticated PYQs or a full exam simulation. Science mixes JEE/NEET foundations; Commerce covers CA/CUET foundations; Humanities covers CLAT and post-graduation UPSC foundations. Question banks can be extended in `examData.ts`.

Each stream retains its latest sprint. Start creates a wall-clock deadline ten minutes ahead. Navigation between questions accumulates per-question time; skipping and revisiting are supported. Submission includes the current question's elapsed time, counts unanswered questions as incorrect, and reveals stepwise solutions and traps. A provider-level expiry timer finalises expired sprints even when another School tab is open; reload also resumes/finalises against the persisted deadline. Switching streams does not pause another stream's clock.

The result compares seconds spent with **illustrative practice targets**, never unsubstantiated “topper average” claims. New Sprint replaces that stream's latest result after confirmation; accumulated error-review records remain.

### Auto-Error Notebook and spaced reviews

Every wrong, skipped or slow response creates/reopens a record keyed by stream + question ID. Wrong answers use the question's practice-focus tag (`Conceptual Gap` or `Calculation Slip`); a correct-but-slow answer is `Time Trap`. Both reasons remain visible if an answer is wrong and slow.

Each record includes its formula/rule and a distinct similar-question retry. A correct retry removes the item from the active bucket and schedules the next review after 1, 3, then 7 days. A time-trap retry must also meet its speed target. Failed/slow retries reset the stage; due reviews reopen automatically. “Mastery” means the proportion of logged items currently practised and not due, **not** proof of long-term skill. Earlier three-question diagnostic records are retained as read-only history.

### Revision Vault

`/school/revision` has two concise concept sheets per stream: rotational motion/electrostatics, partnership/quantitative foundations, or legal reasoning/constitution/data interpretation. Red common traps are original teaching examples, not reproduced official PYQs. Print CSS hides navigation, chat and controls; each sheet starts a new A4 page. **Print / Save as PDF** uses the browser dialog, with no external export service.

### Preparation-linked College Bridge

The final tab displays latest sprint accuracy, Auto-Error Mastery and radar evidence. Sample fit weights are target 40%, relevant radar affinity 20%, sprint accuracy 25%, error mastery 15%. Unmeasured prep inputs are omitted and remaining weights normalised; an empty notebook is not silently treated as 100% mastery. Each college displays its actual included weights and values.

Eligibility continues to use only fictional stream/target thresholds—not a score/rank conversion. All college names, fees, leaderboard points, verification and blocked calls are clearly labelled simulations. `/college-discovery/:id` is a College-branded fictional profile handoff, not a verified institution database.

## Storage, reset and migration

The existing `eduroute-school-demo-v1` localStorage key stores grade, quiz answers, language, stream, experiments, badges, targets, latest sprints and error-review schedules. No separate college auth keys are touched. New fields have safe defaults; malformed sprint timers and invalid error IDs are rejected. Storage failures fall back to memory with a warning. The top reset clears only `eduroute-school-` keys and returns home. Progress is a shared browser demo session, not separate student accounts.

## Buddy and deployment

`POST /api/school-buddy` maps through Netlify's existing `/api/*` rewrite. Configure a School AI provider only server-side: `SCHOOL_AI_PROVIDER=grok` with `XAI_API_KEY`, `gemini` with `GEMINI_API_KEY`, or `groq` with `GROQ_API_KEY`. Optional model overrides are `GROK_SCHOOL_MODEL`, `GEMINI_SCHOOL_MODEL` and `GROQ_SCHOOL_MODEL`. With `auto` (default), the first configured key wins in Groq → Grok → Gemini order. An explicitly selected missing/invalid provider fails closed. The function has a 3.4-second upstream timeout; the browser has a four-second total fetch/parse deadline. Missing keys, network errors, invalid replies and timeouts use explicitly labelled pre-cached guidance. The offline debate score is a disclosed keyword rubric.

Vite alone does not execute Netlify functions; offline guidance is expected locally and on hosts without this handler. No provider call was made during implementation validation. Messages are not saved by this function, but live requests send message, grade and stream to the configured AI provider; the UI discloses this and warns against personal details. Real consent, safeguarding, moderation, distributed API abuse protection and provider privacy review remain production work.

## Judge walkthrough

1. Grade 7: run the flood-sensor lab, toggle Hinglish, unlock/download a passport.
2. Grade 10: test a stall business, open “Why Did EDUROUTE Recommend This?”, and compare AI Engineer vs. CA, Doctor vs. Scientist/Biotechnologist, or Architect vs. Designer/UI/UX.
3. Grade 12: start a sprint, answer/skip questions, submit and inspect per-question solutions/times.
4. Open the notebook, retry a similar problem, and inspect the next scheduled review.
5. Open Revision Vault, change prep stream, and print/save a formula sheet.
6. Open the final College Bridge tab to see preparation evidence in the matching explanation.

## Validation

- `npx vite build`
- `node --test tests/school.test.mjs` (17 tests)
- `npx tsc --noEmit` (existing failures outside the School module remain).

Browser validation covers all seven grades and out-of-tier URLs, junior lab/Hinglish/passport regression, comparison pinning, exact lab contributions, empty/malformed storage, timed correct-but-slow responses, wrong/skipped responses, solutions, retries, persisted spaced review and due reopening, off-page deadline auto-submission, preparation-linked matching, PDF generation, and mobile overflow.

`EXHIBITION_REVIEW.md` records the earlier exhibition assessment; this README describes the latest academic/decision-engine upgrade. Real institutional verification, real spam-call interception and validated longitudinal skill assessment are not implemented.
