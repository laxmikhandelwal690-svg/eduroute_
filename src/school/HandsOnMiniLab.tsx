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
  const tests = testedRules ? testFloodRules(testedRules) : [];
  const allPass = tests.length === 3 && tests.every((test) => test.pass);
  const business = simulateStall(session.labPrice, session.labBudget);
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
      <div className="s-between">
        <span className="s-eyebrow">
          <FlaskConical size={16} /> 30-SECOND HANDS-ON MINI-LAB
        </span>
        <span className="s-chip">BUILD → TEST → IMPROVE</span>
      </div>
      {junior ? (
        <>
          <h3>Build a Smart Flood Sensor.</h3>
          <p>
            You are the logic engineer. Switch on the three IF / THEN rules,
            then test your design against rising water, a dry tank, and a broken
            sensor.
          </p>
          <div className="s-lab-builder">
            <div className="s-rule-stack">
              {[
                ["Water is HIGH", "Turn pump ON"],
                ["Water is LOW", "Turn pump OFF"],
                ["Sensor has a FAULT", "Turn pump OFF + alert"],
              ].map(([condition, action], i) => (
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
          <div className="s-two s-align-start">
            <div>
              <label className="s-range">
                <span>
                  Ticket Price <b>{rupees(session.labPrice)}</b>
                </span>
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
              </label>
              <label className="s-range">
                <span>
                  Stall Budget <b>{rupees(session.labBudget)}</b>
                </span>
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
              Revenue = crowd × price. Profit = revenue − budget. Margin =
              profit ÷ revenue × 100. Budget is the total assumed cost.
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
