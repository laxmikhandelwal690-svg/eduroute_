# School exhibition review and next priorities

## Current stage

**Interactive exhibition prototype, not a production school/admissions service.** The working journey is now: select a grade → enter its locked workspace → build or explore → see an explained result → take home a local PNG souvenir. Authentication is not required.

This review is based on the current repository and its running local preview, not an independent audit of the live Netlify/Vercel environment. The browser checks did not reproduce an uncaught application error. Previously supplied Segment/Bugsnag/ad-policy console messages are not proof of an application crash; an actual uncaught error/stack trace is still needed to diagnose a deployment-specific failure.

## What is working

| Area             | Current capability                                                                              | Boundary                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Navigation       | Four allowed tabs per tier; all seven grades tested; direct links to unavailable pages redirect | Client-side exhibition routing, not an authorization system                 |
| Classes 6–8      | Quiz, live radar, visual note, games, earned badges, logic mini-lab, Hinglish scenario copy     | Short introductory experiments, not psychometric testing                    |
| Classes 9–10     | Radar, parent/student stream report, career comparisons, business mini-lab                      | Interest signals and fictional economic assumptions                         |
| Classes 11–12    | Stream-specific diagnostics, revision, error drills, parallel careers, college bridge           | Sample questions and fictional institutions, not exam/admission predictions |
| Buddy            | Persona switching; server handler; labelled offline responses                                   | Requires a server-side key for live AI; no real provider call verified here |
| Booth operations | Grade switcher, school-only reset, no-login access, browser-persisted progress                  | Browser refresh works; full offline cold-start caching is not implemented   |

## The three new upgrades

### 1. Hands-on mini-labs

- **Junior Logic Block Builder:** three IF/THEN rules for a simulated flood sensor. Run Test animates the tank and checks high water, low water, and sensor fault separately. Missing rules produce explained failures; all three passing tests unlock the passport. Rule settings and completion persist. It is explicitly not real flood-control hardware guidance.
- **Class 9–10 Profit Simulator:** Ticket Price and Stall Budget sliders update crowd, revenue, profit/loss, and margin immediately. “Test My Stall” records an experiment and unlocks the passport even if the stall loses money—learning from loss is valuable. The fictional demand equation is visible under an expandable explanation.
- These modules never render for Classes 11–12. Lab completion does not manufacture extra quiz/radar points.

### 2. Instant Skill Passport

- Unlock after five answered quiz scenarios or completion of the active tier's mini-lab.
- Optional nickname, current class, talent trait, exploratory stream suggestion, and a transparent source label.
- Download is a local **1200 × 800 PNG**, with no image service, upload, or API dependency. The browser smoke test verifies the PNG signature and dimensions.
- Quiz signals take priority when available; a lab-only card says the badge came from an activity, not a talent assessment. Ties in quiz signals are disclosed.
- No login, phone number, or full name needed. The nickname stays in component memory and the downloaded image; it is not placed in localStorage or sent to Buddy.
- Passport wording explicitly keeps all streams open. It is not a certificate or a recommendation to lock a Class 6 student's future.

### 3. English / Hinglish

- One-click control on junior scenario cards; all five scenario stories and answer choices are translated in matching positions.
- Language preference persists under the existing `eduroute-school-demo-v1` session key.
- Switching language alone never changes an answer or affinity score. Classes 9–12 do not see the toggle.
- This is a **scenario-card translation**, not a claim that the entire School website or Buddy conversation is bilingual.

## Highest-value next upgrades (recommendations, not implemented)

1. **Guided 60-second visitor mode.** Show one primary activity at a time—Build → Discover → Passport—with optional “Explore more”. The current junior dashboard is clear by tier but still scroll-heavy on phones. This is more valuable than adding more navbar tabs.
2. **Level 2 lab: choose the action, not only the switch.** Let students choose ON/OFF/ALERT outcomes, include one conflicting rule, and ask them to predict the failing test before running it. The current three-toggle version is intentionally an easy first win.
3. **Read-aloud and clearer bilingual coverage.** Offer opt-in, cancellable narration, large touch controls, and translated hint/result text beyond the scenario cards. Test the language with local Class 6 students before claiming accessibility readiness.
4. **Physical exhibit handoff.** Connect a separate supervised LED/sensor prototype to the same visible rules. Keep simulation mode as the fallback. Real pumps/mains equipment should not be controlled directly by an unsupervised browser demo.
5. **Explain my result.** Show which two choices contributed to each leading signal and suggest a tiny follow-up project. Keep uncertainty and equal-high signals visible; avoid “you must take Science” labels.
6. **True offline booth package.** Cache the app shell and local content with a versioned service worker, provide an explicit offline indicator, and test cold starts with Wi-Fi disabled. Current Buddy fallback is not equivalent to a fully offline-installable site.
7. **Parent conversation card.** Add an optional printable discussion prompt—subjects enjoyed, project tried, practical constraints—before collecting any guardian data. Production reporting needs consent and safeguarding work first.

## Suggested booth script

- **0–10s:** Pick a grade, then choose a rule or move a slider.
- **10–30s:** Run the experiment; explain one result or improve a failing rule.
- **30–45s:** Answer a scenario (or explore the live radar).
- **45–60s:** Use a nickname, download/screenshot the passport, and reset for the next visitor.

## Validation performed

- Production Vite build and targeted School type-error checks.
- Ten automated tests covering scoring, careers, diagnostics, personas, function validation, grade access, lab rules, economic model, passport attribution, and translated copy alignment.
- Browser regression across Classes 6–12, exact navbar isolation, direct-route restrictions, persistence, badge earning, School entry, Buddy personas, and mobile overflow.
- New browser checks for lab failure/success, local PNG export and dimensions, nickname non-persistence, Hinglish persistence and unchanged scores, business losses, quiz-sourced passport updates, and exclusion of junior features from senior dashboards.

Existing project-wide TypeScript failures outside the School module remain. Real institutional verification, spam-call interception, longitudinal skill validation, production API abuse controls, and minor-consent workflows remain separate work.
