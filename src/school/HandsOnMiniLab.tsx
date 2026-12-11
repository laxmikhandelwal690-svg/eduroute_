import { FlowStrip, RangeBubble } from "./SchoolVisuals";
import { ActivityPurpose } from "./SchoolGuidance";
import EnergySaverLab from "./EnergySaverLab";
import { gradeDecks, discoveryGrade } from "./gradeContent";
import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  FlaskConical,
  Play,
  ShieldAlert,
  Waves,
} from "lucide-react";
import { useSchool } from "./SchoolState";
import { simulateStall, testFloodRules } from "./miniLabModel";
export default function HandsOnMiniLab() {
  const { session, update, setSession } = useSchool();
  const junior = session.grade <= 8;
  const [running, setRunning] = useState(false);
  const [testedRules, setTestedRules] = useState<boolean[] | null>(null);
  const [testedBusiness, setTestedBusiness] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  if (session.grade >= 11) return null;
  if (session.grade === 8) return <EnergySaverLab />;
  const tests = testedRules ? testFloodRules(testedRules) : [];
  const allPass = tests.length === 3 && tests.every((test) => test.pass);
  const business = simulateStall(
    session.labPrice,
    session.labBudget,
    session.grade === 10
      ? {
          marketingBoost: session.marketingBoost,
          competitorDiscount: session.competitorDiscount,
        }
      : {},
  );
  const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;
  function runLogic() {
    if (running) return;
    const snapshot = [...session.labRules];
    setRunning(true);
    setTestedRules(null);
    timer.current = setTimeout(() => {
      setTestedRules(snapshot);
      setRunning(false);
      if (testFloodRules(snapshot).every((test) => test.pass))
        setSession((previous) => ({
          ...previous,
          labCompleted: { ...previous.labCompleted, logic: true },
        }));
    }, 1100);
  }
  return (
    <section
      className="s-card s-mini-lab"
      aria-label="30-second hands-on mini-lab"
    >
      <FlowStrip
        steps={
          junior
            ? ["Toggle rules", "Run flood test", "Unlock passport"]
            : ["Set price & budget", "Test your stall", "Explore your signals"]
        }
        complete={
          junior ? session.labCompleted.logic : session.labCompleted.business
        }
      />
      <ActivityPurpose
        title="Build rules. Test your idea."
        action="Try the controls"
        selector=".s-mini-lab input"
      />
      <div className="s-between">
        <span className="s-eyebrow">
          <FlaskConical size={16} /> 30-SECOND HANDS-ON MINI-LAB
        </span>
        <span className="s-chip">BUILD → TEST → IMPROVE</span>
      </div>
      <span className="s-chip">
        Class {session.grade} · Level{" "}
        {gradeDecks[discoveryGrade(session.grade)].level} —{" "}
        {gradeDecks[discoveryGrade(session.grade)].focus}
      </span>
      {junior ? (
        <>
          <h3>Build a Smart Flood Sensor.</h3>
          <details className="s-context-help">
            <summary>Your mission · build, then test</summary>{" "}
            <p>
              {session.grade === 6
                ? "Your garden pond is filling in the rain. Build three simple rules: move extra water away, stop when it is low, and ask a grown-up if the sensor breaks."
                : "Your school tank fills during the day. Follow two linked effects: rising water starts the pump; falling water stops it. A broken sensor must stop the pump and alert the team."}
            </p>
          </details>
          <div className="s-lab-builder">
            <div className="s-rule-stack">
              {(session.grade === 6
                ? [
                    [
                      "The pond is getting too full",
                      "Switch the pump ON to move water away",
                    ],
                    ["The water is low again", "Switch the pump OFF"],
                    [
                      "The water checker breaks",
                      "Stop the pump and ask a grown-up",
                    ],
                  ]
                : [
                    [
                      "Water rises above the red mark",
                      "Start pumping water away",
                    ],
                    [
                      "Water falls below the low mark",
                      "Stop pumping so it does not run dry",
                    ],
                    [
                      "The sensor stops giving a reliable reading",
                      "Stop the pump and alert the school team",
                    ],
                  ]
              ).map(([condition, action], i) => (
                <label
                  className={`s-logic-rule ${session.labRules[i] ? "enabled" : ""}`}
                  key={condition}
                >
                  <input
                    type="checkbox"
                    checked={session.labRules[i]}
                    disabled={running}
                    onChange={(event) => {
                      const rules = [...session.labRules];
                      rules[i] = event.target.checked;
                      update({ labRules: rules });
                      setTestedRules(null);
                    }}
                  />
                  <span>
                    <b>IF</b> {condition}
                    <br />
                    <b>THEN</b> {action}
                  </span>
                  <small>{session.labRules[i] ? "ACTIVE" : "OFF"}</small>
                </label>
              ))}
            </div>
            <div
              className={`s-water-sim ${running ? "is-running" : ""} ${allPass ? "is-passing" : ""}`}
              role="img"
              aria-label={
                running
                  ? "Running three simulated water sensor tests"
                  : allPass
                    ? "All flood sensor tests passed"
                    : "Flood sensor test tank"
              }
            >
              <div className="s-tank">
                <div className="s-tank-water" />
                <Waves size={36} />
              </div>
              <strong>
                {running
                  ? "Testing your rules…"
                  : allPass
                    ? "System protected ✓"
                    : "Ready for your design"}
              </strong>
              <span>SIMULATED SENSOR · NO REAL HARDWARE</span>
            </div>
          </div>
          <button className="s-button" onClick={runLogic} disabled={running}>
            <Play size={16} /> {running ? "Running tests…" : "Run Test"}
          </button>
          <div className="s-lab-results" aria-live="polite">
            {tests.map((test) => (
              <div
                className={test.pass ? "s-test-pass" : "s-test-fail"}
                key={test.name}
              >
                {test.pass ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <ShieldAlert size={17} />
                )}
                <div>
                  <b>
                    {test.name}: {test.pass ? "PASS" : "TRY AGAIN"}
                  </b>
                  <p>
                    {test.actual} · Expected: {test.expected}.{" "}
                    {!test.pass && test.explanation}
                  </p>
                </div>
              </div>
            ))}
            {allPass && (
              <p className="s-success">
                All three tests passed!{" "}
                <a className="s-text-button" href="#skill-passport">
                  Open your Skill Passport →
                </a>
              </p>
            )}
          </div>
          <p className="s-small">
            Teaching model only. Real flood protection requires qualified
            engineering, electrical safety, and tested hardware.
          </p>
        </>
      ) : (
        <>
          <h3>Can your school-fest stall turn a profit?</h3>
          <p>
            Build your own business experiment. Set a ticket price and stall
            budget, then watch how affordability and spending change the crowd
            and margin.
          </p>
          {session.grade === 10 && (
            <div className="s-lab-events">
              <label className="s-toggle">
                <input
                  type="checkbox"
                  checked={session.marketingBoost}
                  onChange={(e) => {
                    update({ marketingBoost: e.target.checked });
                    setTestedBusiness(false);
                  }}
                />
                Marketing boost · +60 potential visitors, costs ₹750
              </label>
              <label className="s-toggle">
                <input
                  type="checkbox"
                  checked={session.competitorDiscount}
                  onChange={(e) => {
                    update({ competitorDiscount: e.target.checked });
                    setTestedBusiness(false);
                  }}
                />
                Event: competitor discount · crowd falls 25%
              </label>
              <p className="s-small">
                Class 10 challenge: compare price, spending and an external
                market event. A bigger crowd does not always mean more profit.
              </p>
            </div>
          )}
          <div className="s-two s-align-start">
            <div>
              <label className="s-range">
                <span>
                  Ticket Price <b>{rupees(session.labPrice)}</b>
                </span>
                <RangeBubble
                  value={rupees(session.labPrice)}
                  min={10}
                  max={100}
                >
                  <input
                    aria-label="Ticket Price"
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={session.labPrice}
                    onChange={(e) => {
                      update({ labPrice: Number(e.target.value) });
                      setTestedBusiness(false);
                    }}
                  />
                </RangeBubble>
              </label>
              <label className="s-range">
                <span>
                  Stall Budget <b>{rupees(session.labBudget)}</b>
                </span>
                <RangeBubble
                  value={rupees(session.labBudget)}
                  min={1000}
                  max={10000}
                >
                  <input
                    aria-label="Stall Budget"
                    type="range"
                    min="1000"
                    max="10000"
                    step="250"
                    value={session.labBudget}
                    onChange={(e) => {
                      update({ labBudget: Number(e.target.value) });
                      setTestedBusiness(false);
                    }}
                  />
                </RangeBubble>
              </label>
            </div>
            <div className="s-business-readout" aria-live="polite">
              <div>
                <span>Crowd turnout</span>
                <b>{business.crowd} visitors</b>
              </div>
              <div>
                <span>Ticket revenue</span>
                <b>{rupees(business.revenue)}</b>
              </div>
              <div>
                <span>{business.profit >= 0 ? "Profit" : "Loss"}</span>
                <b className={business.profit >= 0 ? "s-success" : "s-warning"}>
                  {rupees(business.profit)}
                </b>
              </div>
              <div>
                <span>Profit margin</span>
                <b>{business.margin}%</b>
              </div>
            </div>
          </div>
          {session.grade === 10 && (
            <p className="s-small">
              Marketing cost: ₹{business.marketingCost} · Total simulated cost:
              ₹{business.totalCost}
            </p>
          )}
          <button
            className="s-button"
            onClick={() => {
              setTestedBusiness(true);
              setSession((previous) => ({
                ...previous,
                labCompleted: { ...previous.labCompleted, business: true },
                labBusinessSnapshot: {
                  price: previous.labPrice,
                  budget: previous.labBudget,
                  marketingBoost:
                    previous.grade === 10 && previous.marketingBoost,
                  competitorDiscount:
                    previous.grade === 10 && previous.competitorDiscount,
                },
              }));
            }}
          >
            <Play size={16} /> Test My Stall
          </button>
          {testedBusiness && (
            <p role="status" className="s-success">
              Experiment complete!{" "}
              {business.profit >= 0
                ? "You made a simulated profit."
                : "A loss is useful evidence. What would you change?"}{" "}
              <a className="s-text-button" href="#skill-passport">
                Open your Skill Passport →
              </a>
            </p>
          )}
          <details className="s-model-note">
            <summary>How does this sample model work?</summary>
            <p>
              Crowd = round(clamp(260 − 2 × price + 0.007 × budget, 20, 300)).
              {session.grade === 10
                ? "Marketing adds 60 before the crowd cap and costs ₹750; a competitor discount multiplies estimated demand by 0.75 before rounding/capping. "
                : ""}
              Revenue = crowd × price. Profit = revenue − budget − marketing
              cost. Margin = profit ÷ revenue × 100. Budget is the total assumed
              cost.
            </p>
            <p>
              Fictional learning model, not a real demand forecast. Higher
              prices reduce turnout; higher spending attracts some visitors but
              increases cost.
            </p>
          </details>
        </>
      )}
    </section>
  );
}
