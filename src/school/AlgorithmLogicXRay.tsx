import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Play, StepForward, RotateCcw, ArrowUp, ArrowDown, Plus, Trash2, Cpu, CheckCircle2 } from "lucide-react";
import { useSchool } from "./SchoolState";
import { LOGIC_SCENARIOS, evaluateLogicRun, getLogicScenario, type LogicBlock, type LogicScenarioId } from "./algorithmModel";

function uid() { return `b-${Math.random().toString(36).slice(2, 8)}`; }

export default function AlgorithmLogicXRay() {
  const { session } = useSchool();
  const hi = session.language === "hinglish";
  const say = (en: string, h: string) => (hi ? h : en);
  const reduce = useReducedMotion();
  const [scenarioId, setScenarioId] = useState<LogicScenarioId>("smart-irrigation");
  const scenario = getLogicScenario(scenarioId);
  const [blocks, setBlocks] = useState<LogicBlock[]>(() => scenario.defaultBlocks.map((b) => ({ ...b })));
  const [stepIndex, setStepIndex] = useState(-1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const s = getLogicScenario(scenarioId);
    setBlocks(s.defaultBlocks.map((b) => ({ ...b, id: uid() })));
    setStepIndex(-1);
    setRunning(false);
  }, [scenarioId]);

  const result = useMemo(() => evaluateLogicRun(scenario, blocks), [scenario, blocks]);
  const visibleTrace = stepIndex < 0 ? [] : result.trace.slice(0, stepIndex + 1);
  const activeStep = stepIndex >= 0 ? result.trace[stepIndex] : null;
  const liveVars = activeStep?.vars ?? scenario.variables;
  const success = stepIndex >= result.trace.length - 1 && result.trace.length > 0 ? result.success : false;

  useEffect(() => {
    if (!running) return;
    if (stepIndex >= result.trace.length - 1) { setRunning(false); return; }
    const t = setTimeout(() => setStepIndex((i) => Math.min(result.trace.length - 1, i + 1)), reduce ? 0 : 700);
    return () => clearTimeout(t);
  }, [running, stepIndex, result.trace.length, reduce]);

  function reset() { setStepIndex(-1); setRunning(false); }
  function step() { setRunning(false); setStepIndex((i) => Math.min(result.trace.length - 1, i + 1)); }
  function run() { if (result.trace.length === 0) return; setStepIndex(0); setRunning(true); }

  function updateBlock(id: string, patch: Partial<LogicBlock>) {
    setBlocks((prev) => prev.map((b) => b.id === id ? { ...b, ...patch } : b));
    reset();
  }
  function move(id: string, dir: -1 | 1) {
    setBlocks((prev) => {
      const i = prev.findIndex((b) => b.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
    reset();
  }
  function addBlock(type: LogicBlock["type"]) {
    const action = scenario.actions[0].id;
    const condition = scenario.conditions[0]?.id;
    setBlocks((prev) => [...prev, { id: uid(), type, action, condition, repeat: type === "LOOP" ? 2 : undefined }].slice(0, 8));
    reset();
  }
  function removeBlock(id: string) {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
    reset();
  }

  return (
    <section className="s-logic-xray s-card" aria-label={say("Algorithm and Logic X-Ray Builder", "Algorithm aur Logic X-Ray Builder")}>
      <div className="s-logic-head">
        <div>
          <span className="s-eyebrow"><Cpu size={14} /> {say("ALGORITHM & LOGIC X-RAY · CLASS 6–8", "ALGORITHM & LOGIC X-RAY · CLASS 6–8")}</span>
          <h2>{say("See your logic think.", "Apni logic ko sochte hue dekho.")}</h2>
          <p>{say("Snap IF / ELSE / LOOP cards, then Step or Run to watch the execution trace and live variables.", "IF / ELSE / LOOP cards lagao, phir Step ya Run dabao aur execution trace + live variables dekho.")}</p>
        </div>
        <div className="s-logic-scenarios" role="group" aria-label={say("Scenarios", "Scenarios")}>
          {LOGIC_SCENARIOS.map((s) => (
            <button key={s.id} type="button" aria-pressed={scenarioId === s.id} onClick={() => setScenarioId(s.id)}>
              {say(s.title.en, s.title.hi)}
            </button>
          ))}
        </div>
      </div>

      <div className="s-logic-layout">
        <div className="s-logic-builder">
          <div className="s-logic-objective">
            <strong>{say("Mission", "Mission")}</strong>
            <p>{say(scenario.objective.en, scenario.objective.hi)}</p>
          </div>

          <div className="s-logic-blocks" aria-label={say("Rule blocks", "Rule blocks")}>
            {blocks.map((block, index) => (
              <div key={block.id} className={`s-logic-block is-${block.type.toLowerCase()} ${activeStep?.blockId === block.id ? "is-active" : ""}`}>
                <div className="s-logic-block-top">
                  <span className={`s-logic-type s-logic-type-${block.type.toLowerCase()}`}>{block.type}</span>
                  <span className="s-logic-line">#{index + 1}</span>
                  <div className="s-logic-block-actions">
                    <button type="button" aria-label={say("Move up", "Upar")} onClick={() => move(block.id, -1)} disabled={index === 0}><ArrowUp size={14} /></button>
                    <button type="button" aria-label={say("Move down", "Neeche")} onClick={() => move(block.id, 1)} disabled={index === blocks.length - 1}><ArrowDown size={14} /></button>
                    <button type="button" aria-label={say("Remove block", "Block hatao")} onClick={() => removeBlock(block.id)}><Trash2 size={14} /></button>
                  </div>
                </div>
                <div className="s-logic-block-body">
                  {block.type === "IF" && (
                    <label>
                      <span>{say("Condition", "Condition")}</span>
                      <select value={block.condition ?? scenario.conditions[0]?.id ?? ""} onChange={(e) => updateBlock(block.id, { condition: e.target.value })}>
                        {scenario.conditions.map((c) => <option key={c.id} value={c.id}>{say(c.label.en, c.label.hi)}</option>)}
                      </select>
                    </label>
                  )}
                  {block.type === "ELSE" && (
                    <div className="s-logic-else-note">{say("Runs when the previous IF is false.", "Pichla IF false ho tab chalta hai.")}</div>
                  )}
                  <label>
                    <span>{block.type === "LOOP" ? say("Do action", "Action karo") : say("Action", "Action")}</span>
                    <select value={block.action} onChange={(e) => updateBlock(block.id, { action: e.target.value })}>
                      {scenario.actions.map((a) => <option key={a.id} value={a.id}>{say(a.label.en, a.label.hi)}</option>)}
                    </select>
                  </label>
                  {block.type === "LOOP" && (
                    <label>
                      <span>{say("Repeat", "Repeat")}</span>
                      <select value={block.repeat ?? 2} onChange={(e) => updateBlock(block.id, { repeat: Number(e.target.value) })}>
                        {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n}x</option>)}
                      </select>
                    </label>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="s-logic-add">
            <span>{say("Add block:", "Block add karo:")}</span>
            <button type="button" onClick={() => addBlock("IF")}><Plus size={14} /> IF</button>
            <button type="button" onClick={() => addBlock("ELSE")}><Plus size={14} /> ELSE</button>
            <button type="button" onClick={() => addBlock("LOOP")}><Plus size={14} /> LOOP</button>
          </div>

          <div className="s-logic-controls">
            <button type="button" className="s-button secondary" onClick={step}><StepForward size={15} /> {say("Step", "Step")}</button>
            <button type="button" className="s-button" onClick={run}><Play size={15} /> {say("Run", "Run")}</button>
            <button type="button" className="s-button secondary" onClick={reset}><RotateCcw size={15} /> {say("Reset", "Reset")}</button>
            <span className={`s-chip ${success ? "green" : ""}`}>{success ? say("Goal reached", "Goal complete") : say("Keep testing", "Test karte raho")}</span>
          </div>
        </div>

        <div className="s-logic-visual">
          <div className="s-logic-state">
            <strong>{say("Live variables", "Live variables")}</strong>
            <div className="s-logic-vars">
              {Object.entries(scenario.variableLabels).map(([key, label]) => {
                const value = liveVars[key];
                return (
                  <div key={key} className="s-logic-var">
                    <span>{say(label.en, label.hi)}</span>
                    <b className={typeof value === "boolean" ? (value ? "is-true" : "is-false") : ""}>
                      {typeof value === "boolean" ? (value ? say("TRUE", "TRUE") : say("FALSE", "FALSE")) : String(value)}
                    </b>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`s-logic-scene s-logic-scene-${scenario.id}`} aria-label={say("Visual reaction", "Visual reaction")}>
            <LogicScene scenarioId={scenarioId} vars={liveVars} active={!!activeStep} />
          </div>

          <div className="s-logic-trace" aria-live="polite">
            <strong>{say("Execution trace", "Execution trace")}</strong>
            {visibleTrace.length === 0 ? (
              <p className="s-small">{say("Press Step or Run to see the X-ray trace.", "X-ray trace dekhne ke liye Step ya Run dabao.")}</p>
            ) : (
              <ol>
                <AnimatePresence initial={false}>
                  {visibleTrace.map((t, i) => (
                    <motion.li key={`${t.line}-${i}`} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`is-${t.activeBranch} ${i === visibleTrace.length - 1 ? "is-current" : ""}`}>
                      <span className="s-logic-branch">{t.activeBranch}</span>
                      <span>{say(t.message.en, t.message.hi)}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ol>
            )}
            {success && (
              <p className="s-logic-success"><CheckCircle2 size={16} /> {say("Success! Your logic reached the goal. Try reordering blocks to see a different outcome.", "Success! Tumhari logic goal tak pahunchi. Blocks reorder karke different outcome dekho.")}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function LogicScene({ scenarioId, vars, active }: { scenarioId: LogicScenarioId; vars: Record<string, number | boolean>; active: boolean }) {
  if (scenarioId === "smart-irrigation") {
    const moisture = Number(vars.soilMoisture ?? 0);
    const pump = Boolean(vars.pumpOn);
    return (
      <div className="s-logic-mini-scene">
        <div className="s-logic-sky" />
        <div className="s-logic-tank"><div className="s-logic-water" style={{ height: `${Number(vars.tankLevel ?? 0)}%` }} /></div>
        <div className={`s-logic-pump ${pump ? "on" : ""}`}>{pump ? "PUMP ON" : "PUMP OFF"}</div>
        <div className="s-logic-soil">
          <div className="s-logic-moisture" style={{ width: `${moisture}%` }} />
          <span>{sayStatic("Soil", "Mitti")} {moisture}%</span>
        </div>
        <div className={`s-logic-plant ${moisture >= 55 ? "happy" : ""}`}>🌱</div>
      </div>
    );
  }
  if (scenarioId === "smart-traffic") {
    const green = Boolean(vars.signalGreen);
    const walk = Boolean(vars.pedestrianWalk);
    return (
      <div className="s-logic-mini-scene traffic">
        <div className="s-logic-road" />
        <div className="s-logic-signal">
          <span className={!green && !walk ? "red on" : "red"} />
          <span className={green ? "green on" : "green"} />
          <span className={walk ? "walk on" : "walk"}>🚶</span>
        </div>
        <div className="s-logic-cars">{Array.from({ length: Math.max(0, Math.min(8, Number(vars.carsWaiting ?? 0))) }).map((_, i) => <span key={i} className={`s-logic-car ${green && active ? "moving" : ""}`}>🚗</span>)}</div>
        <div className="s-logic-ped">{walk ? "WALK" : "WAIT"}</div>
      </div>
    );
  }
  const battery = Number(vars.battery ?? 0);
  const charging = Boolean(vars.charging);
  const powered = Boolean(vars.homePowered);
  return (
    <div className="s-logic-mini-scene solar">
      <div className={`s-logic-sun ${Number(vars.sunlight ?? 0) > 40 ? "on" : ""}`}>☀️</div>
      <div className="s-logic-battery"><div className="s-logic-battery-fill" style={{ height: `${battery}%` }} /><span>{battery}%</span></div>
      <div className={`s-logic-home ${powered ? "on" : ""}`}>🏠 {powered ? "POWERED" : "OFF"}</div>
      <div className={`s-logic-charge ${charging ? "on" : ""}`}>{charging ? "CHARGING" : "IDLE"}</div>
    </div>
  );
}

function sayStatic(en: string, _hi: string) { return en; }
