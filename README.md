# EDUROUTE

### Academia–Industry Collaboration Portal  
**Skill Mapping · Internships · Placement**

---

| | |
|---|---|
| **Hackathon** | Smart India Hackathon 2026 |
| **Problem Statement** | **SIH26044** — Portal for Academia–Industry collaboration for Skill Mapping, Internships and Placement |
| **Category** | Software |
| **Theme** | Smart Education / Automation |
| **Live demo** | **https://eduroutee.netlify.app/** |

[![SIH 2026](https://img.shields.io/badge/SIH-2026-violet)](https://www.sih.gov.in/)
[![PS SIH26044](https://img.shields.io/badge/PS-SIH26044-indigo)](https://sih.gov.in/sih2026PS)
[![Live](https://img.shields.io/badge/Demo-Live%20on%20Netlify-00C7B7)](https://eduroutee.netlify.app/)

> **For jury / shortlisters:** Open the live demo → walk the 3 roles below → match each screen to SIH26044 in Section 5.

---

## Slide 1 — The problem (30 seconds)

Colleges teach skills. Industry needs different skills. Students get stuck in between.

```text
   COLLEGE                          INDUSTRY
   What is taught          ≠        What is hired
        │                                │
        └──────── STUDENT ───────────────┘
                   │
         Unclear gaps · Random applications
         Weak portfolio · No placement view
```

| Who | Pain today |
|-----|------------|
| **Student** | Doesn’t know skill gaps; applies randomly; portfolio is incomplete |
| **Industry** | Hard to find skill-matched candidates; too many noisy applications |
| **College** | Cannot see placement funnel or cohort skill gaps |

**EDUROUTE** connects all three on one portal: assess → map → match → apply → place.

---

## Slide 2 — Solution in one picture

```mermaid
flowchart TB
  subgraph S["👤 STUDENT"]
    S1[Sign up / Login] --> S2[Skill assessment]
    S2 --> S3[Skill Profile + gaps]
    S3 --> S4[Roadmaps · DSA · Buddy AI]
    S3 --> S5[Matched internships]
    S5 --> S6[Apply & track status]
  end

  subgraph I["🏢 INDUSTRY"]
    I1[Post internship / job] --> I2[See applicants]
    I2 --> I3[Shortlist by Match %]
  end

  subgraph C["🏫 COLLEGE"]
    C1[Placement dashboard] --> C2[Funnel + cohort gaps]
  end

  S6 --> I2
  I3 --> C1
  S3 --> C1
```

**One sentence:** Students discover gaps and apply to matched roles; industry shortlists by fit; colleges see the full placement funnel.

---

## Slide 3 — How a student uses EDUROUTE (workflow)

```mermaid
flowchart LR
  A[1. Auth] --> B[2. Onboarding]
  B --> C[3. Skill Profile]
  C --> D[4. Learn]
  C --> E[5. Internships]
  E --> F[6. Apply]
  F --> G[7. Track]
  C --> H[8. Portfolio / CV]
```

| Step | What happens | Where in app |
|------|----------------|--------------|
| **1. Auth** | Email signup/login or **GitHub / LinkedIn** | `/signup` · `/login` |
| **2. Onboarding** | Interest track + yes/no gap quiz | `/onboarding` |
| **3. Skill Profile** | Scores · Good / Improve / Gap · next steps | Skill Profile |
| **4. Learn** | Roadmaps (YouTube + docs per topic) · DSA Sheet · Assessments · **Buddy AI** | Roadmaps · DSA · Assessments |
| **5. Internships** | Cards with **Match %** · “Recommended for you” | Internships |
| **6. Apply** | One-click apply to openings | Internship detail |
| **7. Track** | Applied → Shortlisted → Interview → Hired | Applications / Journey |
| **8. Showcase** | Digital portfolio + CV Builder | Portfolio · CV Builder |

**Bonus learning path:** Profile → **Living Learning Path** (nodes: completed / in-progress / locked) with progress % and detail panel.

---

## Slide 4 — Industry & College workflows

### Industry

```mermaid
flowchart LR
  A[Login as Industry] --> B[Post internship / job]
  B --> C[Applicants list]
  C --> D[Sort by Match %]
  D --> E[Shortlist / Interview]
```

- Workspace: `/industry`  
- Post roles with required skills  
- Review applicants ranked by **match score**

### College

```mermaid
flowchart LR
  A[Login as College] --> B[Placement dashboard]
  B --> C[KPIs: Applied · Shortlisted · Interview · Hired]
  B --> D[Skill gaps of cohort]
  B --> E[Top hiring companies]
```

- Workspace: `/college/placements`  
- Funnel chart · readiness score · open jobs/internships  
- One theme toggle + logout in the college header

---

## Slide 5 — Mapping to SIH26044 (jury checklist)

| SIH26044 requirement | EDUROUTE delivers |
|----------------------|-------------------|
| Skill assessment | Onboarding tracks + gap questions |
| Skill mapping | Skill Profile (Good / Improve / Gap) + recommendations |
| Internship & job opportunities | Student feed + industry postings |
| Matching students ↔ openings | **Match %** on cards · recommended list |
| Application & tracking | Apply → Shortlisted → Interview → Hired |
| Industry collaboration | Industry workspace to post & shortlist |
| Institution visibility | College placement dashboard |
| Learning support | Roadmaps, DSA, Assessments, **Buddy AI**, Living Path |
| Student portfolio | Portfolio + CV Builder |
| Faculty collaboration | Faculty opportunities + official portal links |

---

## Slide 6 — Feature map (product tree)

```text
EDUROUTE
│
├─ 👤 Student
│   ├─ Auth (email · GitHub · LinkedIn)
│   ├─ AI onboarding (track + gap quiz)
│   ├─ Skill Profile + Living Learning Path
│   ├─ Internships (Match % · apply pipeline)
│   ├─ Roadmaps (YouTube + Document per topic)
│   ├─ DSA Sheet · Assessments · Leaderboard · Rewards
│   ├─ Community (+ Discord)
│   ├─ CV Builder · Portfolio
│   └─ Buddy AI mentor (floating assistant)
│
├─ 👨‍🏫 Faculty
│   └─ Opportunities + official portal links
│
├─ 🏢 Industry
│   ├─ Post internship / job
│   └─ Applicants + shortlist by match
│
└─ 🏫 College
    └─ Placement funnel dashboard
```

---

## Slide 7 — Architecture (how it is built)

```mermaid
flowchart TB
  UI["Frontend\nReact · TypeScript · Vite · Tailwind"]
  NF["Netlify Functions\n(serverless API)"]
  DB[("MySQL / Railway\nauth · progress")]
  AI["Groq AI\nBuddy mentor"]
  LS["Browser localStorage\ndemo applications · UI state"]

  UI --> NF
  UI --> LS
  NF --> DB
  NF --> AI
```

| Layer | Choice |
|-------|--------|
| UI | React 18 · TypeScript · Vite · Tailwind · Framer Motion · Lucide |
| Hosting | Netlify (static site + serverless functions) |
| Auth / data | MySQL (Railway) via Netlify functions |
| AI | Buddy chat powered by Groq (Llama) |
| Demo data | localStorage for applications, path UI, placement seed |

---

## Slide 8 — Why this works for SIH (impact)

| Jury lens | EDUROUTE response |
|-----------|-------------------|
| **Problem clarity** | Directly targets academia–industry skill gap |
| **Completeness** | Student + Industry + College in **one** product |
| **Working demo** | Live site · apply → shortlist → placement path |
| **Innovation** | Gap onboarding · match scoring · AI mentor · living path UI |
| **Feasibility** | Standard web stack · deployed on Netlify |
| **Impact** | Better employability · cleaner hiring · college visibility |

---

## Slide 9 — Demo script (5 minutes)

Use **https://eduroutee.netlify.app/**

| Time | Action | What to show |
|------|--------|--------------|
| 0:00 | Open live site | Landing · nav · theme toggle |
| 0:30 | Student login / signup | Auth (optional GitHub / LinkedIn) |
| 1:00 | Onboarding | Track + gap quiz → Skill Profile |
| 1:45 | Roadmaps | Open any course → YouTube + Document per topic |
| 2:15 | Internships | Match % cards → Apply |
| 2:45 | Profile path | Living Learning Path nodes + panel |
| 3:15 | Buddy AI | Floating “How can I help you?” → ask |
| 3:45 | Industry (if demo account) | Post role · applicants |
| 4:15 | College (if demo account) | Placement funnel · skill gaps |
| 4:45 | Close | One portal · three stakeholders |

---

## Slide 10 — Future scope

- NSQF / NOS competency taxonomy  
- Faculty FDP modules  
- Server-synced applications for all roles  
- Verifiable digital credentials on portfolio  
- Adaptive assessments tied to learning-path nodes  

---

## Quick start (developers)

```bash
git clone https://github.com/laxmikhandelwal690-svg/eduroute_.git
cd eduroute_
npm install
npm run dev
```

Optional env (cloud auth / Buddy): `MYSQL_URL` · `JWT_SECRET` · `GROQ_API_KEY` · GitHub/LinkedIn OAuth secrets.

---

**EDUROUTE — Learn · Map skills · Match · Get hired**

**Live demo:** https://eduroutee.netlify.app/

### Class-specific discovery (6–10)

- Classes 6–8 use bilingual curiosity cards: two-line introductions, three builds, a wonder fact, and a short inline task per zone. Correct answers award one Curiosity Star per zone per class and transparently update Talent Radar; junior cards contain no stream/exam tables.
- Each class has its own five scenarios and three Brain-Breakers, progressing from Level 1 observation to Level 5 pre-stream roleplay. Navbar changes immediately remount class content and cancel pending lab timers.
- Classes 6–7 use the three-switch flood sensor; Class 8 resolves conflicting rules in a four-rule energy saver; Class 9 explores stall profit; Class 10 adds marketing cost and competitor demand events.
- Discovery answers, puzzles, stars, lab configurations and results persist separately for each class. Legacy generic discovery results are cleared on migration, while senior academic preparation remains intact. Reset clears school-owned progress without touching college authentication and keeps the selected grade.
- Verification: `node --test tests/school.test.mjs` covers content uniqueness, bilingual tasks, idempotent stars, class transitions, defensive restoration, priority conflicts, market events, plus existing career/prep tests. Browser regression checks also exercise live switches, interrupted timers, persistence, mobile layout, PNG export, career comparisons, exam sprints and spaced revision.

### Discovery Journey, practice upgrades and device tools

All new panels stay within the existing School navigation:

- **Dashboard → My Discovery Journey:** class-specific activity milestones, reflections, preferences and project takeaways. Milestones are recorded when returning to the dashboard; historical timestamps are not invented. Portfolio printing isolates the portfolio and labels student self-reports separately from recorded activity. Existing Skill Passport PNG exports remain unchanged.
- **Dashboard → Experiment Studio (6–10):** prediction-first water-level experiments (6–7), custom conflicting-rule cases (8), and inventory/waste/cost market rounds (9–10), with marketing and changing events in Class 10. Attempts are saved for comparison; they do not award more radar points. Models are simplified and are not real equipment controls or business advice.
- **Dashboard → Career Reality (9–10):** original architect, data analyst, entrepreneur and journalist micro-tasks, explanations and enjoyment reflections—not career suitability tests.
- **Dashboard / Revision Vault → Adaptive Revision (11–12):** a ten-minute local session with up to three due/wrong/guessed concepts plus one unseen question. The limited original question bank is explicitly labelled. Per-topic history surfaces repeated misconceptions. Practice does not bypass the existing Notebook's timed spaced reviews. Submitted sprint solutions can also be marked guessed for this queue.
- **Device tools on workspace pages:** export/import a versioned JSON backup (2 MB limit, School-only keys, confirmation and rollback on failed writes), local nickname profiles, profile deletion, accessibility preferences, opt-in offline saving, reading sources and downloadable content feedback.

**Privacy and reset boundaries:** Nickname profiles are NOT authenticated accounts, encrypted storage or cloud sync. Anyone with browser access can open them; no personal information is required. Demo sessions/journals use `eduroute-school-*`; personal sessions/journals use `eduroute-personal-school-*`. Reset Booth Demo clears demo-owned keys only and exits a personal profile without erasing it. College auth is untouched. Backups are private files and imports affect only the current profile. Feedback is saved locally/downloaded, **not submitted to a team**. Journal history is capped at 200 entries per class. Blocked storage has an explicit in-memory fallback warning.

**Offline:** Opt in from Device tools after a production build. `/school-sw.js` registers with School-only scope; the worker caches only the public inlined School HTML shell, not APIs, college pages, private progress or external links. Both `/school` and `/school/*` navigation work offline after successful installation. Online navigation refreshes the cached shell. Live Buddy responses, external sources and college services require internet; local quizzes/labs/revision remain usable. Development Vite shells deliberately cannot be saved offline.

**Accessibility:** New controls are native keyboard-operable inputs/buttons, focus indicators are visible, the water visual has a text alternative, and larger-text, higher-contrast and reduced-motion options are available. OS reduced-motion is also respected. These improvements are not a claim of a completed WCAG audit.

**Checks:**

```sh
node --test tests/school.test.mjs
npx vite build
# Optional browser tooling (not required for deployment):
npm install --no-save @playwright/test
npx playwright install chromium
# With Vite dev running on port 5174:
node tests/school-journey.browser.mjs
# With a production preview on port 4173:
node tests/school-offline.browser.mjs
```

Override either browser base with `SCHOOL_BASE_URL`. Serverless test environments can additionally install `@sparticuz/chromium` and set `USE_SERVERLESS_CHROMIUM=1` (system libraries may still be required).

### Class 11 Weak-Spot Mastery Engine

The Class 11 Auto-Error Notebook is now a diagnostic mastery workflow. Class 12 retains its existing Notebook and all other class routes remain unchanged.

- Four **suggested**, student-editable causes: Conceptual Gap, Formula / Recall Slip, Calculation / Silly Error, and Time-Trap / Guess. Each original option has a curated distractor mapping. Skips suggest a conceptual gap; an explicit confidence flag or a response **strictly above 1.5×** the practice benchmark suggests a time trap. Benchmarks are illustrative, **not verified topper times**, and neither an answer nor timing can prove the actual cause.
- Sprint logging now preserves the original selected option and attempt timestamp. Confidence flags also preserve answer/time evidence. Earlier records without that evidence are labelled “not recorded”, not reconstructed from a different attempt.
- Four accessible percentage meters, top active missed chapter, and live recoverable **practice-mark** estimates. Illustrative credit is +4 JEE/NEET, +2 CA, +1 CLAT per missed active item; negative marking is omitted and CA schemes vary. Correct-but-slow/guessed-correct answers are timing/confidence risks, not counted as marks already lost. Reviewing items leave the active counter but are not yet mastered. JEE-only calculus and NEET-only genetics stay in their respective views; switching does not delete other-path records.
- A keyboard-focus-managed native dialog guides the student through the original choice, golden-rule/micro-check, and one of **45 original twin questions** (three per concept). The ~15-second concept check is suggested reading time, not a forced wait. A correct timely redemption advances one spaced stage: Needs Fix → Reviewing → Reviewing → Mastered. Reviews are due after 1/3/7 days. Early rehearsal cannot manufacture spaced mastery; failed or over-time time-trap retries return to Needs Fix.
- The Sunday Custom Error Drill snapshots all current-view Needs Fix items into a timed mini-test. Each response completes at most one review stage. Timeout, navigation or stopping cannot silently clear unanswered items. Real redemption updates the existing error-review/readiness data; samples never enter sprint accuracy, Notebook errors or College Bridge readiness.
- Print/PDF produces a one-page, distraction-free stream-specific cheat sheet with recorded choices, causes, formulas and trap alerts; fictional samples are labelled individually. No profile identifier is printed.
- In booth-demo storage only, an unseeded stream with no actual mistakes automatically gets three fictional samples (conceptual, calculation, time-trap). Sample removal persists; reseeding never overwrites personal attempts. A **sample-only, explicitly labelled demo review-clock control** lets judges demonstrate the full progression immediately without pretending that real spaced reviews happened. Personal nickname profiles never auto-seed samples. All engine state is included in the existing local profile backup and demo-reset boundaries.

Checks: `node --test tests/school.test.mjs` includes diagnosis boundaries, content coverage, sample isolation/idempotence, migration, analytics and spaced progression. With optional browser tooling described above:

```sh
node tests/school-mastery.browser.mjs
node tests/school-mastery-real.browser.mjs
```

These cover the three-step flow, live counters, one-page PDF, timed drill, persistent tags, three streams, real sprint evidence, guessed-correct capture, JEE/NEET filtering, personal-profile non-seeding, mobile/Escape behaviour and Class 12 isolation. The production offline smoke test also opens the engine without a network.

### Temporary College PR-preview demo mode

College sign-in/sign-up credential checks and outgoing College API wiring are temporarily paused in **Netlify deploy previews** (`[context.deploy-preview.environment]` in `netlify.toml`) and local Vite development. Live production defaults to the original authentication flow. This does **not** change School state, School Buddy, backend authentication rules, database schemas or server source code.

- Any College login input (including empty fields or non-email identifiers) creates a clearly identified **local demo session** and opens the selected role's existing dashboard. Signup goes straight to the student dashboard without verification. No real account is registered. Passwords are ignored, never persisted or transmitted.
- College auth, document/verification, OAuth, and Buddy/roadmap service calls are intercepted **before network dispatch** by `collegeFetch`. Existing local fallbacks continue where available; otherwise the UI reports that the backend is paused. Google Identity script loading and social OAuth redirects are stopped. Backend-dependent operations are not presented as genuine server saves.
- Existing service, validation, backend and DB code remains in place. This is a client demo switch—not secure authentication, and not a shutdown of server endpoints or databases. Do not use real credentials or sensitive documents.
- To restore PR-preview wiring, change `VITE_COLLEGE_DEMO_MODE` to `"false"` under `[context.deploy-preview.environment]` and rebuild/redeploy. Set the same environment value to `false` for local development if needed. To build an explicit offline College demo locally: `VITE_COLLEGE_DEMO_MODE=true npx vite build`.
- Turning demo mode off makes persisted `college-preview-demo:` sessions unauthenticated; users must sign in normally. Demo sessions are not sent as credentials to a live backend. Production should never be explicitly opted into the demo flag for real users.

Verification: `node --test tests/college-demo.test.mjs` tests both switch states, request blocking, and demo-session invalidation. `node tests/college-demo.browser.mjs` (optional browser tooling above, against demo-enabled Vite) covers arbitrary/empty login, all five role dashboards, signup, social pause, zero outgoing College API requests and School isolation.

### School presentation system and first-visit guidance

`src/school/school-design.css` is a School-only presentation layer over the existing functional styles. It supplies a consistent 24 px / 16 px-radius card system, theme tokens, visible control states, keyboard focus, bounded comparison tables, and responsive layouts:

- Classes 6–8: light explorer canvas, white cards, indigo actions and emerald rewards. Labs and scenarios sit side-by-side on laptops. Curiosity tasks lead each zone card; the unchanged descriptions/builds/facts expand under “Inside this zone”. Radar and star summaries remain available below the zones.
- Classes 9–10: a structured teal/indigo comparison studio. Career dropdowns and the comparison matrix take priority; optional career browsing lives in an expandable filter panel. The matrix has a sticky header and its own keyboard-accessible scroll region rather than overflowing the page.
- Classes 11–12: high-focus slate command cards, red conceptual-gap pills, amber time-trap pills, and emerald mastery feedback. Diagnosis guidance is expandable, and analytics and sprint controls have less introductory material ahead of them. Required caveats remain available, and fictional demo samples remain explicitly labelled.
- Dashboard “Your Next Step” actions reflect existing activity and guide focus/navigation without adding points, changing grade locks or inventing a radar unlock. Page-purpose headers identify a section’s goal and offer a concrete entry action. Existing dialogs retain their keyboard/Escape behaviour.
- At most **four visible navigation tabs**: senior Parallel Careers moves out of the top bar but remains available from the existing Exam Command shortcut and `/school/parallel`. `tierConfig` and route-access rules stay unchanged. Mobile tabs use short visual labels while preserving their full accessible names. Grade switching, confirmation-based reset, local profile protections and the College Portal bridge remain intact.
- Buddy’s floating trigger keeps “Socratic Coach” / “Exam Strategist” readable on mobile. Reduced-motion preferences disable celebration and movement effects. Portfolio/error-sheet/revision printing remains isolated from navigation and guidance controls.

No scoring models, activity banks, API wiring, saved-progress schema, or test expectations were changed for the visual pass. Existing explanatory material was retained in help disclosures where collapsed.

With optional browser dependencies installed, run `node tests/school-design.browser.mjs`. This checks all seven grades at 390×844, 1366×768 and 1920×1080, theme selection, four visible tabs, primary-control/chart placement above the fold, no document overflow, readable persona labels, guided focus, direct fixer entry, preserved Parallel Careers routing, zone details, and reduced motion. `SCHOOL_BASE_URL` can target a production preview instead of the default port 5174. These are usability/layout regressions, not a claim of a complete accessibility audit.

### Tactile bento and visual-recognition layer

`school-tactile.css` supplements the School design tokens without replacing feature logic. `SchoolVisuals.tsx` contains presentation-only components:

- Icon-led **Input → Action → Reward** strips for scenarios, flood/energy/stall labs, the Class 11 mastery engine and College Bridge. Reward labels reflect the existing unlocks; strips never award progress.
- Asymmetric dashboard/radar/passport columns and featured curiosity-zone spans, with ambient slate/indigo/mint meshes, inner highlights and layered elevation. No new external fonts, images or network services are required; the geometric font stack uses Inter/system fallbacks.
- Suggested-stage progress rings, tabular numerals, CSS-interpolated number displays, radar-point transitions and mini-bars. Accessible values remain the actual current data; the score-boost heading retains its exact accessible name. These are not new scores or calculations.
- Range-slider bubbles derive their position and formatted display from the original native input value. Original input labels, min/max/step, keyboard controls and onChange handlers remain unchanged. Styled IF/THEN checkboxes remain native checkbox controls.
- Zone/career level meters show the current class activity level. Career header mini-bars show two existing student interest signals associated with that blueprint—not suitability or guaranteed outcomes. Parent-versus-student bars reuse the existing illustrative stream-fit values.
- Green-shield College Bridge treatment remains explicitly labelled **fictional samples**; it does not introduce verification, call blocking or contact sharing. Junior reward sparkles are decorative, short-lived CSS effects, not additional achievements.
- Reduced-motion and forced-colour modes use static numbers and native-control fallbacks. Print styles remove decorative flows, meshes and motion while retaining original values.

No domain models, saved-progress schemas, activity banks, grade permissions, backend/DB wiring or existing tests were changed. The new `tests/school-tactile.browser.mjs` checks keyboard toggles, no premature rewards, real radar gains, live slider bubbles, existing handlers, honest comparison metrics, accessible counters and reduced-motion values. The existing responsive test still checks all seven grades at mobile/laptop/projector sizes, including above-fold entry controls and no document overflow.

### Dark dashboards (current theme policy)

All School grades now use midnight-slate surfaces, including previously light Junior and Decider views. Indigo/teal accents, semantic status colours, cards, meshes, controls and accessibility contrasts are tuned for dark backgrounds. This supersedes earlier light-palette descriptions above. Print exports retain light paper backgrounds.

College's shared ThemeProvider now starts each visit in dark mode even if an older light preference was stored. Its existing theme toggle remains available for an intentional in-session change. No authentication, API wiring, scoring or saved learning progress changed. `tests/dashboard-dark.browser.mjs` checks all seven School dashboards, the five College role entries, an older saved light preference, native dark controls and printable white paper surfaces.

### Daylight live workbench (supersedes School dark policy)

The latest School-only direction uses `school-workbench.css`, loaded after the existing design layers. College continues to default dark. School now uses a cool-alabaster canvas, white glass-like cards, and a responsive 12-column 8/4 live-stage/telemetry arrangement. Junior labs and scenarios remain directly playable; Career Studio pairs its lab with existing radar/report signals. Senior Exam Command shows the real first question before starting a sprint. Choosing an answer starts the existing sprint and saves that answer; the original Start button and all subsequent timing/scoring/submission behaviour remain available. Simply loading a page does not start a timed attempt or award progress.

Science, Commerce and Humanities use blue/cyan, emerald/gold and violet/rose theme signatures. Three stream cards call the same update handler as the retained accessible native Prep stream select. No content bank, grade permissions, persistence schema or scoring rule changes. Accuracy is zero/unmeasured until submission, not fabricated telemetry; marks-recovery estimates remain in the existing diagnostic engine. College samples are still fictional, not independently verified.

`tests/school-workbench.browser.mjs` covers the live question/first-answer path, stream cards, the wide-screen workbench and mobile daylight layouts. Existing design, tactile, mastery, journey, unit and offline suites remain unchanged. `tests/dashboard-dark.browser.mjs` intentionally reflects the previous, now superseded School-dark requirement; its School colour assertions do not apply to this daylight redesign. College dark behaviour is unchanged.

### Kids / Discovery Club visual refresh

Classes 6–8 have a separately scoped `school-kids.css` layer inspired by the supplied LexieLingua progressive-learning, Ronas Education Courses and Ronas Online Learning Dashboard references. The blend uses plum/purple navigation, a soft lavender canvas, lime action accents, warm pastel activity covers, softer cards and a compact illustrated welcome panel. `KidsVisuals.tsx` supplies original decorative local SVG artwork and topic-matched icon covers; no reference artwork is copied or remotely loaded. The star count reads actual saved curiosity stars. No fake course enrolments, streaks, friends or achievements are introduced.

The shared Junior shell applies the style across Skill Lab, interest zones, games and badges. The dashboard keeps its live controls and telemetry, and the six curiosity cards keep their bilingual tasks/details and correct-only reward behaviour. Classes 9–12 and College are not restyled. Existing models, permissions, saved data and existing tests are unchanged. `tests/school-kids.browser.mjs` adds junior hero, cover, bilingual, mobile, isolation and runtime checks; the existing all-grade responsive, tactile, grade-discovery, unit and production-offline checks pass.

### Career Studio + Exam Launchpad visual personalities

Classes 9–10 now use a sage/mint Career Studio, with original chart/compass artwork, warm business metric tiles, pastel stream-fit tiles and a soft telemetry rail. Classes 11–12 use an illustrated rocket Launchpad, with blue/cyan, green/gold and violet/rose stream signatures, icon-backed stream cards, tactile answer tiles and layered accuracy rings. The shared `school-studio.css` selectors are scoped to Decider/Senior only; Junior Discovery Club and College remain unchanged. `StudioVisuals.tsx` contains only decorative local SVGs and presentation copy. There are no external artwork dependencies or simulated achievements.

Existing questions, handlers, grade locks, saved data, timing/scoring, diagnostic rules and existing tests are unchanged. Reduced-motion, forced-colour and print fallbacks are included. `tests/school-studio.browser.mjs` checks all four senior/decider dashboard banners, stream palettes, live answers, phone/tablet overflow, junior isolation and runtime errors. All-grade responsive, tactile, workbench, mastery, 34 unit checks, production build and offline checks pass.

### Junior living worlds + Concept-to-Creation (Feature 01)

`ConceptCreationLab.tsx` adds a new prediction-first mission above the retained junior activities. Class 6 has Sprout's three-safeguard dam model, Class 7 has Spark's 100-item pricing/eco-packaging/discount model, and Class 8 has Nova's four-load priority model with two available circuits. The models are deliberately simplified teaching scenarios, not safety guidance, business forecasts or certified mastery assessments. Curriculum tags are topic connections with edition caveats; the grid lab explicitly distinguishes its engineering extension from a force/pressure equivalence.

- `ClassLivingWorld.tsx`: bounded raw Three.js scenes for an island/crystal cluster, interlocking kinetic rings and animated wireframe waves. Caps DPR at 1.5, targets ~60 desktop / ~30 mobile updates, pauses hidden tabs, respects reduced motion, and tears down RAF, observers, events, geometry, materials and the renderer on grade switch/unmount. No hardware-independent FPS guarantee is made. WebGL initialization failure/context loss exposes a local animated CSS mesh fallback; no external models/textures or network service are required.
- GSAP owns only the mission-header entrance context and reverts it on cleanup. Framer Motion owns unlock/companion transitions (320/18 spring) and honours reduced motion. Inputs stay native and keyboard operable; city reordering has labelled up/down buttons, not drag-only controls. English/Hinglish uses the existing session language without resetting current settings.
- Successful simulation records one idempotent `creation-crystal:v1:<grade>` experiment in the existing profile-aware, grade-specific Project Portfolio: +30 illustrative practice XP and one decorative Mastery Crystal. Failed runs award nothing, repeat wins do not stack rewards, and storage failures display a warning. A separate six-axis creation radar combines existing interest signals with +4 illustrative Logic and Science/Finance practice points derived from that saved reward. It does not silently alter the pre-existing quiz scoring or global interest radar.
- Original junior activities, routes and four junior navigation tabs remain available below the new mission. Classes 9–12 and backend/offline handlers are unchanged. Earlier responsive checks targeting the *old junior lab controls* above the fold now refer to the secondary activity; new primary interaction is the prediction gate. Existing tests have not been rewritten to disguise that layout change.

Stack: existing typed Three.js and Framer Motion plus GSAP; `react-is` explicitly satisfies the existing chart dependency. Browser test dependencies are now declared as development dependencies. npm reports dependency-tree vulnerabilities; no broad or breaking audit fix was applied as part of this UI task.

Validation: `node --experimental-strip-types --test tests/school-creation-model.test.mjs tests/school.test.mjs tests/college-demo.test.mjs` (37 checks); new `school-creation.browser.mjs` (three labs, failure/no reward, bilingual state, persisted/non-duplicated rewards, mobile, context loss/fallback, senior isolation); existing tactile, junior, studio and workbench checks; production build/offline and senior mastery checks. Whole-project type checking retains unrelated errors; no School-specific errors were found.

### Floating dock + clean Dashboard Home (current information architecture)

`school-dock.css` introduces a desktop glass dock with a shared Framer Motion `activeSidebarPill`, tactile grade badge, class-specific accents and a collapsible mobile menu. Reset Booth Demo and College Portal remain available in the mobile menu. `SchoolLayout` uses `AnimatePresence mode="wait"` for route changes; grade changes remount the presence boundary immediately so an outgoing higher-grade view cannot linger during a switch. Motion is disabled/reduced for the corresponding accessibility preference.

`/school/dashboard` is now a clean home, not an embedded activity page. `SchoolDashboardHome.tsx` supplies a split companion hero (the existing bounded Three.js/fallback world for Classes 6–8, local vector artwork for older grades), three real-data stat cards and exactly four feature portals. Illustrative interest signals are not labelled as measured aptitude; empty states and streaks are not fabricated. Streaks count distinct local-calendar days from non-self-reported journal entries; activities count existing saved completions. Senior top strength is the submitted stream with highest accuracy. The activity ring is a visual reference scale, not a claim that every possible feature has been mastered.

Dedicated routes preserve access to existing modules:
- `/school/lab`: junior Concept-to-Creation, Class 9–10 business lab, or Class 11–12 Exam Command.
- Existing interest, games, passport/badges, report, careers, notebook, revision, bridge and parallel-career routes retain their grade permissions.
- `/school/practice` (Classes 6–10): original lab/scenario/challenge activities.
- `/school/portfolio`: journal, existing experiments/adaptive revision, profile/backup/offline tools, and junior/decider passport. Class 9–10 talent radar is available with the report.

Home portals do not award progress or start timers. Dedicated-page navigation replaces the former `/lab` redirect; `/launchpad` still redirects home. No backend/offline handler or learning-score calculation changed. Existing tests have not been edited: earlier browser suites that assume embedded activities on `/dashboard`, four top-nav links, old junior link labels or the `/lab` redirect now describe the superseded layout. Current coverage is `school-dock.browser.mjs` (seven grades, portals, dock, direct URL guards, mobile/tablet), `school-dock-features.browser.mjs` (relocated creation labs/rewards/fallback), and `school-dock-offline.browser.mjs` (production install, offline home/lab/portfolio/deep reload). 38 model/unit tests pass, including streak date handling. Production build passes; unrelated project TypeScript errors remain, with no School-specific errors.

### Junior field-journal stationery craft (Classes 6–8 only)

`school-stationery.css` is an additive junior-only layer inspired by the requested Footing/Skillora design language: cream dot-grid paper, ruled hero sheets, mint/rose/legal-yellow notes, 2px ink borders, offset shadows, highlighter marks, handwritten margin labels and chunky Open buttons. The existing class worlds, floating-sidebar architecture, dedicated feature routes and grade guards are unchanged. A shared English/Hinglish control is available in the desktop dock and expanded mobile menu; it uses the existing language update without resetting labs.

`JuniorStationery.tsx` separates transform ownership: GSAP animates the outer portal entrance with a scoped, cleaned-up stagger; a middle perspective layer owns bounded mouse tilt; the existing Framer article owns hover lift. Pointer leave resets tilt, touch avoids pointer-driven tilt, and reduced-motion disables hopping/tilt. The handwritten hero tip is decorative guidance, not a score or achievement. Existing activity/quiz logic and reward models were not changed.

Gabarito (variable weights) and Kalam Regular are Google Fonts open-source families downloaded from `google/fonts` (`ofl/gabarito`, `ofl/kalam`), losslessly converted to WOFF2 and bundled locally under `src/school/assets/fonts/`. Both SIL Open Font Licenses are included alongside the assets. No runtime Google Fonts request is required; the single-file production build includes the fonts for offline use. System fallbacks and `font-display: swap` remain in place. Older grades keep their existing font stacks.

Validation: `school-stationery.browser.mjs` covers all three junior themes, local font loading, four feature cards, tilt/reset, shared bilingual controls, mobile subpage overflow, reduced motion and senior isolation. Existing dock and dedicated-lab tests pass unchanged. Production build/offline checks and all 38 unit/model checks pass. No School-specific TypeScript errors were found; unrelated project errors remain.

### Junior unified topic/chapter visual + voice lab

`JuniorSkillLab.tsx` now places `JuniorTopicExplorer` above the unchanged Concept-to-Creation missions on `/school/lab`. Sidebar/home flow, grade guards, creation rewards, WebGL scenes and existing quizzes are unchanged. The new quick check is formative only and never changes existing quiz scores or XP.

- Topic input, quick-try chips and optional SpeechRecognition input. Transcription only fills the input; it does not auto-submit. Text input always remains available. Topic text is not stored by the feature. The browser may send recognition audio to its speech service; the UI discloses this and warns against personal details.
- A Science/Maths/Social Science chapter reference index for familiar Class 6–8 textbook editions, plus AI & Computing enrichment. This is **not a certified, complete current-edition NCERT syllabus**: renamed/rationalised chapters and local book editions vary. Some entries have curated narrow topic lessons; other chapter selections request a live explanation. Existing branch content had no separate chapter explorer to preserve; the original creation mission remains intact below the new learning view.
- Seven safe diagram families (plant, circuit, gravity, water, balance, historical evidence and process/network maps) render only local SVG components. Validated AI JSON supplies bilingual labels, exactly three explanations/analogies and a three-option quick check—not SVG, HTML, URLs, styles or executable code. Unknown topics use a suitable conceptual-map template rather than arbitrary generated scientific artwork. Diagrams explicitly identify themselves as simplified schematics.
- New isolated `netlify/functions/school-visual-lesson.ts` reuses `GROQ_API_KEY` and optional `GROQ_SCHOOL_MODEL`; original Buddy/backend handlers are untouched. It validates junior grades, input size, upstream schema and reply size, with a six-second server abort and seven-second browser bound. `/api/school-visual-lesson` uses the existing API redirect. No new key is exposed to the client. Live model accuracy is not guaranteed; live lessons are labelled accordingly.
- Curated bilingual offline lessons cover photosynthesis, circuits, black holes, condensation, discounts/profit, historical evidence and algorithms. An unavailable live request uses a clearly labelled matching cached lesson; unsupported offline topics retain the previous lesson and explain that no cached lesson exists. The UI does not pretend an unrelated fallback answers any arbitrary question.
- `useBrowserTutor` owns narration, voice selection, per-step highlight progression, pause/resume/stop and microphone lifecycle. Selecting another step, changing language/topic or leaving the page stops owned narration; “explain simply” pauses it and shows the current analogy. EN/HI uses English or Roman-script Hinglish, with device-dependent pronunciation. Speech APIs/voices/offline availability vary by browser/OS; no narration or microphone starts automatically. Browser speech has no app usage charge, but neither online AI availability nor browser voice availability is promised to be universally free/offline.

Validation: 41 unit/model/endpoint checks pass, including malformed requests, absent server key, mocked upstream valid/invalid responses and network errors. `school-topic-explorer.browser.mjs` covers **mocked** live JSON, real offline fallback UI, three-step speech progression with browser API mocks, pause/analogy, quick check, microphone transcription, unsupported APIs, cleanup, four subjects/mobile and senior isolation. `school-topic-offline.browser.mjs` passes against a production-installed service worker. Existing dedicated creation-lab and seven-grade dock suites pass unchanged. Production build passes, with no School-specific type errors; unrelated whole-project errors remain. Actual Groq generation and real-device microphone/audio output were not exercised in the sandbox and require deployment credentials/browser permissions.

### Soft junior bento + age-adaptive procedural R3F objects (current styling)

This supersedes the earlier hard-ink/offset-shadow junior treatment. `school-junior-soft.css` scopes warm `#FAF8F5` paper, mint `#E6F6EF`, rose `#FCE7F3`, butter `#FEF3C7`, fine tinted borders, layered shadows and rounded surfaces to Classes 6–8. Existing locally bundled Gabarito/Kalam fonts are retained. Shared architecture, data, chapter/topic explorer, voice handler, simulation maths, prediction gate and rewards are unchanged. Classes 9–12 retain their existing presentation.

- `JuniorFloatingScene.tsx` uses existing `@react-three/fiber` / `@react-three/drei` dependencies, procedural Three.js meshes, `Float`, and bounded global-pointer parallax via `useFrame`. Class 6: controller, open storybook, toy rocket and magnifier. Class 7: drone, telescope, headphones and emissive prism. Class 8: VR headset, orbiting atom, robotic claw and wireframe globe. No external model, texture or HDR downloads. Canvas is transparent, pointer-events-none, DPR-capped, low-power and antialias-off.
- `ClassLivingWorld` retains its public props but now hosts the R3F scene instead of the previous raw renderer. It checks WebGL2 capability before mounting (R3F renderer initialization is asynchronous), frees the probe context, handles context loss with a CSS fallback, has an error boundary and lazy loading, and unmounts its scene on hidden tabs, effects-off or reduced motion. R3F owns scene-resource disposal; pointer/context listeners are removed on unmount. Static/fallback art remains available without WebGL. No universal FPS guarantee is made.
- Top-dock **Toggle 3D Effects** is keyboard accessible (`role=switch`), visible in compact form on mobile and saved under `eduroute-ui-3d-effects`, separate from demo-progress reset keys. Storage failure still permits an in-memory preference. Reduced motion uses a static, canvas-free view even if the saved switch is on.
- Exactly one junior English/Hinglish toggle remains in the sidebar/expanded mobile menu. Redundant mission, curiosity, scenario and tutor-language switches are removed. Tutor narration follows the sidebar language and stops when it changes; current lab inputs are not reset. Microphone and narration controls remain otherwise unchanged.
- The existing four-stage mission strip now has real keyboard-operable buttons, a Framer `layoutId` pill and an `AnimatePresence` stage hint. Clicking a stage focuses/scrolls its existing section. Build remains disabled until prediction; Understand requires a completed simulation; Save requires the existing successful reward. Save views the already-saved portfolio reward and does not create extra XP. Existing inputs and simulation handlers are unchanged.

`school-junior-soft.browser.mjs` verifies the new styling, all three scenes/fallbacks, context-loss/unavailable-WebGL recovery, persisted effects switch, single language control, gated stage navigation, preserved lab inputs/reward, mobile routes and senior isolation. Seven-grade dock, production offline-topic and 41 unit/model/endpoint checks pass. Production build passes with no School-specific type errors (unrelated project errors remain). Earlier visual/voice browser assertions expecting hard borders or removed main-panel language controls describe the superseded UI and have not been rewritten to conceal those changes.

### Chapter storyboard cleanup (Classes 6–8)

The junior Skill Lab no longer appends a standalone creation mission or project radar below the topic explorer. `JuniorSkillLab` mounts only the explorer. Existing simulations are optional, chapter-local activities (Water → Class 6 Monsoon Dam; percentages/balance → Class 7 eco-market; circuits → Class 8 power grid). Their grade-specific maths, prediction gates and one-time rewards remain unchanged. Embedded simulations do not mount decorative WebGL. `CreationPortfolio` preserves the extracted practice radar/reward explanation under **Skill Passport** (`/school/badges`) only; junior `/school/portfolio` bookmarks redirect there and the redundant junior Project Portfolio sidebar link is removed. Senior portfolio routing is unchanged.

The chapter card has two mutually exclusive modes: **Visual Concept Animation** and **Real-Life Challenge Quiz**. Three lesson steps share one navigation row, a large animated SVG scene (minimum 240px), readable warm explanation, analogy and Next action. `TopicDiagram` now draws seven locally defined semantic scenes rather than repeating three icon boxes; Water includes rising particles/heat, a cool lid, accumulating/dripping droplets and an active-part callout. Diagrams remain conceptual and not to scale, not arbitrary AI-generated artwork. Reduced-motion users see static illustrations. SVG IDs are instance-safe; external lesson content cannot inject SVG.

The requested header English/Hinglish pill synchronizes with existing School language state. This intentionally revises the earlier sidebar-only language design: the sidebar preference and lesson header edit the same value. There is one lesson language pill and one Listen button, no secondary tutor/analogy language rows. `Listen to Step` now narrates only the current step; switching steps, mode, language or route stops speech. Native voice support remains device-dependent. Quizzes show only in challenge mode with large answer cards and textual/color feedback, and preserve their practice-only/no-extra-reward policy.

Verified against the production build: new `school-storyboard.browser.mjs` (three grades, single step row, separate quiz, analogies, language, chapter-only simulation, passport-only radar/legacy redirect, mobile); adapted `school-junior-soft.browser.mjs` (including successful 30 XP/1 Crystal mission); adapted voice explorer and installed-offline browser regressions. The voice regression explicitly checks no automatic next-step speech. All 41 model/endpoint tests pass. Build passes; no School TypeScript diagnostics (unrelated existing project diagnostics remain). Hardware microphone/audio output and real Groq calls are not verified by mocked browser tests.

### Supplied playful dashboard reference integration

Adapted the supplied partial React/R3F dashboard into the existing junior dashboard, not a second disconnected demo. `JuniorPlayfulProps.tsx` contains local rounded-console, orange-finned rocket, open amber storybook, animated-propeller drone, orbiting atom and rounded VR meshes. Current groups follow that reference: Class 6 console/rocket/book, Class 7 drone/book/rocket, Class 8 VR/atom/drone (superseding the earlier four-toy groups). Rounded-box radii fit the actual thicknesses. Existing low-power Canvas has a valid camera, warm key/mint fill lighting and no external Environment/HDR dependency. Floats, bounded pointer parallax, grade switching, context-loss fallback, hidden-tab/reduced-motion unmount and persisted effects switch remain intact.

`school-junior-playful.css` adds the reference's plain warm-paper background, cream dock and pill language controls, with junior-only scope. Decorative toys remain confined to the dashboard hero rather than a fixed overlay above readable lesson/quiz text. No monolithic local `activeNav` or demo-only reset replaces the real router, progress or reset controls. The chapter/storyboard cleanup stays in place; junior portfolio links use Skill Passport. Production build, updated soft browser regression (including explicit grade-prop groups), storyboard regression and 41 model/endpoint checks pass; no School-specific TypeScript diagnostics. Existing unrelated project diagnostics remain.

### School AI: xAI Grok + Google Gemini + existing Groq

Both `POST /api/school-buddy` and `POST /api/school-visual-lesson` now use the School-only server adapter `netlify/functions/_lib/schoolAi.js`. College/general Buddy integration is unchanged. **Grok (xAI) and Groq are different services.**

Set these in your deployment's server/function environment (never browser `VITE_` variables, never commit actual keys):

| Provider selection | Required secret | Optional School model override (default) |
| --- | --- | --- |
| `SCHOOL_AI_PROVIDER=grok` | `XAI_API_KEY` | `GROK_SCHOOL_MODEL` (`grok-3-mini`) |
| `SCHOOL_AI_PROVIDER=gemini` | `GEMINI_API_KEY` | `GEMINI_SCHOOL_MODEL` (`gemini-2.5-flash`) |
| `SCHOOL_AI_PROVIDER=groq` | `GROQ_API_KEY` | `GROQ_SCHOOL_MODEL` (`llama-3.3-70b-versatile`) |

`SCHOOL_AI_PROVIDER=auto` (default) selects the first configured key in **Groq → Grok → Gemini** order, preserving existing deployments. Use an explicit provider when multiple keys exist. Each request goes to one provider only: there is no cross-company retry/failover. Provider API usage/billing, supported models and quotas depend on your account. Defaults are configurable, not a guarantee of availability.

Grok/Groq use server-authenticated chat completions; Gemini uses `generateContent`, `systemInstruction` and JSON response mode for structured lessons. Gemini credentials go in `x-goog-api-key`, not URLs. Thinking parts are excluded from visible responses, safety-blocked/empty responses fail safely, and lesson JSON still passes the existing strict bilingual schema. Existing grade/size validation, 3.4s Buddy / 6s lesson aborts and labelled offline fallback remain. Explicit invalid provider or missing credentials return generic unavailability, not provider error bodies or secrets. Redeploy/restart functions after setting environment variables. Plain Vite does not run server functions.

Validation: 42 tests pass, including mocked request/response contracts for all three providers on both endpoints, invalid configuration, explicit-provider isolation, Gemini safety blocking, malformed lessons, rate limits, secret non-disclosure and offline failures. Production build passes. **No real provider call or deployed-key verification was performed**; the sandbox cannot reach provider API hosts and no keys were supplied. Public production deployment still needs distributed abuse/rate limiting, cost controls and a child-data/privacy review; provider wiring alone does not supply those protections.
