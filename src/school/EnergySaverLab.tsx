import { FlowStrip } from "./SchoolVisuals";
import { ActivityPurpose } from "./SchoolGuidance";
import { useEffect, useRef, useState } from "react";
import { Lightbulb, Play, CheckCircle2, ShieldAlert } from "lucide-react";
import { useSchool } from "./SchoolState";
import { testEnergyRules } from "./miniLabModel";
export default function EnergySaverLab() {
  const { session, update, setSession } = useSchool();
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof testEnergyRules>>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const pass = result.length === 4 && result.every((test) => test.pass);
  function run() {
    if (running) return;
    const rules = [...session.trafficRules];
    const priority = session.trafficPriority;
    setRunning(true);
    setResult([]);
    timer.current = setTimeout(() => {
      const tests = testEnergyRules(rules, priority);
      setResult(tests);
      setRunning(false);
      if (tests.every((test) => test.pass))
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
        steps={["Build four rules", "Resolve priority", "Unlock passport"]}
        complete={session.labCompleted.logic}
      />
      <ActivityPurpose
        title="Resolve the rule conflict."
        action="Build my rules"
        selector=".s-mini-lab input"
      />
      <span className="s-chip">
        Class 8 · Level 3 — Systems, Data & Design Thinking
      </span>
      <h3>Build a Smart Energy Saver.</h3>
      <details className="s-context-help">
        <summary>Your mission · choose which rule wins</summary>{" "}
        <p>
          Four rules share one corridor light. During a fire alarm, an empty
          bright corridor needs the light ON—but the energy rules want it OFF.
          Build your system and decide which rule wins.
        </p>
      </details>
      <div className="s-lab-builder">
        <div className="s-rule-stack">
          {[
            ["People arrive", "Lights ON"],
            ["The corridor becomes empty", "Lights OFF"],
            ["A fire alarm sounds", "Lights ON for safe evacuation"],
            ["Bright daylight fills the corridor", "Lights OFF to save energy"],
          ].map(([condition, action], i) => (
            <label
              className={`s-logic-rule ${session.trafficRules[i] ? "enabled" : ""}`}
              key={condition}
            >
              <input
                type="checkbox"
                disabled={running}
                checked={session.trafficRules[i]}
                onChange={(e) => {
                  const rules = [...session.trafficRules];
                  rules[i] = e.target.checked;
                  update({ trafficRules: rules });
                  setResult([]);
                }}
              />
              <span>
                <b>IF</b>
                {condition}
                <br />
                <b>THEN</b>
                {action}
              </span>
            </label>
          ))}
          <label className="s-label">
            Highest-priority rule
            <select
              aria-label="Highest-priority rule"
              disabled={running}
              value={session.trafficPriority}
              onChange={(e) => {
                update({
                  trafficPriority: e.target.value as "safety" | "energy",
                });
                setResult([]);
              }}
            >
              <option value="energy">Energy saving first</option>
              <option value="safety">Emergency safety first</option>
            </select>
          </label>
        </div>
        <div className={`s-water-sim ${running ? "s-energy-testing" : ""}`}>
          <Lightbulb size={70} color={pass ? "#b6ed78" : "#fbbf24"} />
          <strong>
            {running
              ? "Testing four situations…"
              : pass
                ? "Conflict resolved. Safety wins!"
                : "Which rule should win?"}
          </strong>
          <p className="s-small">
            When no rule applies, the light keeps its previous state.
            Daylight/empty rules run before the arrival rule; your chosen top
            priority resolves an alarm conflict.
          </p>
        </div>
      </div>
      <button className="s-button" disabled={running} onClick={run}>
        <Play size={16} />
        {running ? "Running tests…" : "Run Test"}
      </button>
      <div className="s-lab-results" aria-live="polite">
        {result.map((test) => (
          <div
            key={test.name}
            className={test.pass ? "s-test-pass" : "s-test-fail"}
          >
            {test.pass ? <CheckCircle2 size={17} /> : <ShieldAlert size={17} />}
            <div>
              <b>
                {test.name}: {test.pass ? "PASS" : "TRY AGAIN"}
              </b>
              <p>
                {test.actual} · Expected {test.expected}
              </p>
            </div>
          </div>
        ))}
        {pass && (
          <a className="s-text-button" href="#skill-passport">
            All four tests passed! Open your Skill Passport →
          </a>
        )}
      </div>
      <p className="s-small">
        A simulated logic lesson, not instructions for a real emergency-lighting
        system. Real safety systems require qualified design.
      </p>
    </section>
  );
}
