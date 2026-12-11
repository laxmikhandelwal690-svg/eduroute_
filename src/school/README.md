# EDUROUTE School exhibition module

## Isolation

`/school/*` is a public, independent route tree inside `SchoolLayout` and `SchoolProvider`. It does not render `MainLayout`, college navigation, or the global theme toggle. Scoped `.school-app` CSS owns both grade-based themes; no app-wide theme is changed. Components use TypeScript/TSX to match this repository (including BuddyAIChat).

## Landing and grade-locked workspaces

`/school` is the public hero/overview only. Launch Demo and the main site's School → Proceed flow enter `/school/dashboard` (a valid `?class=6…12` is consumed once before any workspace mounts). The logo always returns to `/school`. The GRADE dropdown updates the saved grade and immediately opens its dashboard; it never changes grade merely to satisfy a tab or a deep link.

`gradeTiers.ts` is the single source of truth for the four navbar links and allowed workspace pages:

| Grade | Workspace                | Allowed pages under `/school/`                |
| ----- | ------------------------ | --------------------------------------------- |
| 6–8   | Junior Skill Explorer    | `dashboard`, `interests`, `games`, `badges`   |
| 9–10  | Stream & Career Decider  | `dashboard`, `report`, `careers`, `games`     |
| 11–12 | Exam & College Launchpad | `dashboard`, `notebook`, `parallel`, `bridge` |

`SchoolWorkspace` checks this allowlist **before rendering** a feature. Out-of-tier URLs, unknown URLs, and legacy `lab`/`launchpad` bookmarks redirect to the current grade's dashboard. These are exhibition UI boundaries, not server-side authorization; judges can deliberately switch grades at any time.

Junior dashboards contain the scenario quiz, radar, sample visual note, and playable mini-games. Decider dashboards contain radar, parent/student stream comparisons, career discovery, and a collapsed quiz for updating talent signals. Senior dashboards contain only exam diagnostics, revision, the error notebook, and the college connector; parallel career exploration has its own tab. No school-fest quiz or junior games mount for seniors.

Brain-Breaker progress and earned badges persist in the same session as the other demo data. The School-only reset button removes `eduroute-school-` keys and resets in-memory state without touching college authentication. The roadmap modal remains on the overview, not in the grade-specific navbar.

## Judge walkthrough

1. Open `/school`, pick Class 6–8, and launch the no-login demo. Answer scenarios, inspect the radar, solve a Brain-Breaker, then see the earned Skill Badge.
2. Change GRADE to 9 or 10. The tabs and dashboard change immediately. Compare stream fits, parent preferences, and careers. Update the radar through the collapsed scenario challenge if needed.
3. Change GRADE to 11 or 12. Take a stream-specific diagnostic, deliberately miss an answer, then use the Auto-Error Notebook's micro-drill.
4. Open Parallel Careers, then Verified College Bridge. Inspect sample match criteria and follow the College Portal preview handoff.
5. Try an out-of-tier URL (for example `/school/bridge` while Grade 8 is selected): it returns to the junior dashboard without upgrading the grade.
6. Open Buddy at different grades to see the persona switch. Return home using the logo, or Reset Booth Demo for the next visitor.

## State and scoring

Session state (grade, quiz answers, stream, diagnostic attempts/errors, target, parent preference, debate text, budget, solved mini-games, started flag) is stored under `eduroute-school-demo-v1` in localStorage. Storage failures fall back to in-memory state with a warning. No phone numbers, names, or account are needed. Reset demo clears this session's progress, not the user's college login.

Affinity starts at 15 per axis; each scenario adds its documented vector, capped at 100. Science fit averages Logic/Science; Commerce Finance/Leadership; Humanities Creativity/Communication. These are illustrative interest signals, NOT validated psychometrics. College demo fit weights normalised target score 70% and a relevant affinity 30%, after checking sample stream/threshold eligibility. It is not an entrance-exam rank conversion or admissions prediction.

## Buddy and network protection

`POST /api/school-buddy` maps through the existing Netlify `/api/*` rewrite to `netlify/functions/school-buddy.js`. Set `GROQ_API_KEY` **only on the server**, optionally `GROQ_SCHOOL_MODEL`. The function has a 3.4s upstream timeout; the browser enforces a 4s timeout across both fetch and response parsing. Missing keys, network failure, invalid replies, and timeouts use labelled pre-cached guidance. The offline debate score is an explicitly labelled keyword rubric, not a semantic AI assessment.

`vite` alone does not execute Netlify functions: offline mode is expected locally. Use a Netlify deployment/functions-enabled development environment for live responses. The exhibition fallback works with no environment setup. Messages are not persisted by this handler, but live requests transmit message, grade, and stream to Groq; the panel discloses this and warns against personal details. No actual provider call was made during implementation testing.

## Honest prototype boundaries

All college names, fee estimates, school leaderboard points, blocked-call examples, and eligibility thresholds are fictional, clearly labelled exhibition fixtures. The “Zero Spam Guarantee” is a demo banner, not a real call-blocking, accreditation, or verification service. `/college-discovery/:id` is a public, College-branded sample profile handoff, not a live institution database. Parent Reports, real consent workflows, verified senior AMA rooms, institutional verification, and contact opt-ins are roadmap items, not active backend services. Before public production use, add durable identity/consent, safeguarding/moderation, verified institutional records, distributed API abuse controls, and provider privacy/legal review.

## Validation

- `npx vite build`
- `node --test tests/school.test.mjs`
- `npx tsc --noEmit` (the repository has pre-existing type errors outside the School module).

Browser smoke coverage includes all seven grades, exact four-tab tier navigation, forbidden deep-link redirects, landing/workspace separation, persisted game badges, School-card entry, and persona switching, plus: school navigation isolation, all five quiz answers and refresh persistence, parent comparison, career drawer, grade/stream switching, diagnostic errors and micro-drill resolution, College Portal handoff, offline Buddy, and 390px mobile navigation without horizontal overflow.

## Hands-on exhibition upgrades

Junior dashboards now include a three-rule flood-sensor logic builder; decider dashboards include a two-slider stall-profit simulator. Successful junior tests or a completed business experiment unlock a locally generated Skill Passport PNG; completing all five quiz cards also unlocks it. Quiz-derived signals and lab participation are labelled separately, and exploratory stream wording does not imply validated aptitude. Optional passport nicknames stay in memory and the downloaded image, not saved session data or AI requests.

Junior scenario cards have a persisted English/Hinglish toggle with unchanged option ordering/scoring. New session fields use the existing `eduroute-school-demo-v1` key and migrate older sessions with safe defaults. See `EXHIBITION_REVIEW.md` for current-stage assessment, limits, and suggested next upgrades.
