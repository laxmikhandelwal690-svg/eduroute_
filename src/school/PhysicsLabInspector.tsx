import { Suspense, lazy, useMemo, useState } from "react";
import { Atom, Move3d, Orbit, Zap } from "lucide-react";
import SpeakToSimulate from "./SpeakToSimulate";
import { useSchool } from "./SchoolState";
import { analyzeVectors, simulateProjectile, fieldVectors, EXAM_TRAPS, type FieldCharge } from "./physicsLabModel";
import type { VoiceIntent } from "./voiceIntentModel";

const PhysicsScene = lazy(() => import("./PhysicsScene3D"));

type Mode = "vectors" | "projectile" | "field";

export default function PhysicsLabInspector() {
  const { session } = useSchool();
  const hi = session.language === "hinglish";
  const say = (en: string, h: string) => (hi ? h : en);
  const [mode, setMode] = useState<Mode>("vectors");
  // vectors
  const [ax, setAx] = useState(2); const [ay, setAy] = useState(1); const [az, setAz] = useState(0);
  const [bx, setBx] = useState(0); const [by, setBy] = useState(2); const [bz, setBz] = useState(1);
  // projectile
  const [speed, setSpeed] = useState(18); const [angle, setAngle] = useState(45); const [gravity, setGravity] = useState(9.8);
  const [drag, setDrag] = useState(0.03); const [wind, setWind] = useState(2); const [height, setHeight] = useState(0);
  // field
  const [q1, setQ1] = useState(1); const [q2, setQ2] = useState(-1); const [separation, setSeparation] = useState(2);

  const a = { x: ax, y: ay, z: az };
  const b = { x: bx, y: by, z: bz };
  const vectorResult = useMemo(() => analyzeVectors(a, b), [ax, ay, az, bx, by, bz]);
  const projectile = useMemo(() => simulateProjectile({ speed, angleDeg: angle, gravity, height, drag, wind }), [speed, angle, gravity, height, drag, wind]);
  const charges = useMemo<FieldCharge[]>(() => [
    { id: "q1", q: q1, position: { x: -separation, y: 0, z: 0 } },
    { id: "q2", q: q2, position: { x: separation, y: 0, z: 0 } },
  ], [q1, q2, separation]);
  const vectors = useMemo(() => fieldVectors(charges, 2.4, 20), [charges]);

  function onIntent(intent: VoiceIntent): string | void {
    switch (intent.kind) {
      case "set_angle": setAngle(Math.round(intent.valueDeg)); return;
      case "set_wind": setWind(Math.round(intent.valueKmh / 3)); return;
      case "run_simulation": return hi ? "Simulation live hai — sliders move karo aur 3D result dekho." : "Simulation is live — adjust sliders and watch the 3D result.";
      case "reset_simulation":
        setAx(2); setAy(1); setAz(0); setBx(0); setBy(2); setBz(1);
        setSpeed(18); setAngle(45); setGravity(9.8); setDrag(0.03); setWind(2); setHeight(0);
        setQ1(1); setQ2(-1); setSeparation(2);
        return;
      default: return;
    }
  }

  const traps = EXAM_TRAPS[mode === "vectors" ? "vectors" : mode === "projectile" ? "projectile" : "field"];

  return (
    <section className="s-physics-inspector s-card" aria-label={say("3D Physics Vector, Field and Projectile Inspector", "3D Physics Vector, Field aur Projectile Inspector")}>
      <div className="s-optics-head">
        <div>
          <span className="s-eyebrow"><Atom size={14} /> {say("SENIOR 3D INSPECTOR · CLASS 11–12", "SENIOR 3D INSPECTOR · CLASS 11–12")}</span>
          <h2>{say("See the math move in 3D.", "Math ko 3D mein move hote dekho.")}</h2>
          <p>{say("Inspect vectors, projectile motion, and electric/magnetic-style field lines with clean formulas and exam-trap warnings.", "Vectors, projectile motion, aur field lines ko clean formulas aur exam-trap warnings ke saath inspect karo.")}</p>
        </div>
        <div className="s-mode-tabs" role="tablist" aria-label={say("Inspector mode", "Inspector mode")}>
          {([["vectors", say("3D Vectors", "3D Vectors"), Move3d], ["projectile", say("Projectile", "Projectile"), Orbit], ["field", say("Field Lines", "Field Lines"), Zap]] as const).map(([id, label, Icon]) => (
            <button key={id} role="tab" aria-selected={mode === id} aria-pressed={mode === id} onClick={() => setMode(id)}><Icon size={15} /> {label}</button>
          ))}
        </div>
      </div>

      <SpeakToSimulate
        language={hi ? "hi" : "en"}
        examples={say("Try: “Angle 60 degree karo”, “Set wind 15”, “Reset simulation”", "Try: “Angle 60 degree karo”, “Wind 15 set karo”, “Reset simulation”")}
        onIntent={onIntent}
        onReset={() => { setAx(2); setAy(1); setAz(0); setBx(0); setBy(2); setBz(1); setSpeed(18); setAngle(45); setGravity(9.8); setDrag(0.03); setWind(2); setHeight(0); setQ1(1); setQ2(-1); setSeparation(2); }}
      />

      <div className="s-optics-layout">
        <div className="s-optics-visual">
          <div className="s-optics-3d">
            <Suspense fallback={<div className="s-world-fallback"><i /><i /><i /></div>}>
              <PhysicsScene mode={mode} a={a} b={b} cross={vectorResult.cross} projectile={projectile.points} charges={charges} field={vectors} />
            </Suspense>
          </div>
          <p className="s-small s-muted-note">{say("Drag to orbit · scroll to zoom. Educational model (simplified units/drag).", "Drag to orbit · scroll to zoom. Educational model (simplified units/drag).")}</p>
        </div>

        <div className="s-optics-controls">
          {mode === "vectors" && (
            <>
              <div className="s-vector-grid">
                <div className="s-vector-col"><strong>Vector A</strong>
                  <label className="s-range"><span>x <b>{ax}</b></span><input type="range" min={-5} max={5} step={0.5} value={ax} onChange={(e)=>setAx(Number(e.target.value))} /></label>
                  <label className="s-range"><span>y <b>{ay}</b></span><input type="range" min={-5} max={5} step={0.5} value={ay} onChange={(e)=>setAy(Number(e.target.value))} /></label>
                  <label className="s-range"><span>z <b>{az}</b></span><input type="range" min={-5} max={5} step={0.5} value={az} onChange={(e)=>setAz(Number(e.target.value))} /></label>
                </div>
                <div className="s-vector-col"><strong>Vector B</strong>
                  <label className="s-range"><span>x <b>{bx}</b></span><input type="range" min={-5} max={5} step={0.5} value={bx} onChange={(e)=>setBx(Number(e.target.value))} /></label>
                  <label className="s-range"><span>y <b>{by}</b></span><input type="range" min={-5} max={5} step={0.5} value={by} onChange={(e)=>setBy(Number(e.target.value))} /></label>
                  <label className="s-range"><span>z <b>{bz}</b></span><input type="range" min={-5} max={5} step={0.5} value={bz} onChange={(e)=>setBz(Number(e.target.value))} /></label>
                </div>
              </div>
              <div className="s-formula-box">
                <strong>{say("Formulas", "Formulas")}</strong>
                <p><code>A · B = {vectorResult.dot.toFixed(2)}</code></p>
                <p><code>|A×B| = {vectorResult.crossMagnitude.toFixed(2)}</code></p>
                <p><code>A×B = ({vectorResult.cross.x.toFixed(2)}, {vectorResult.cross.y.toFixed(2)}, {vectorResult.cross.z.toFixed(2)})</code></p>
                <p><code>θ = {vectorResult.angleDeg.toFixed(1)}°</code></p>
              </div>
            </>
          )}
          {mode === "projectile" && (
            <>
              <label className="s-range"><span>{say("Speed", "Speed")} <b>{speed} m/s</b></span><input type="range" min={5} max={40} value={speed} onChange={(e)=>setSpeed(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Angle", "Angle")} <b>{angle}°</b></span><input type="range" min={10} max={80} value={angle} onChange={(e)=>setAngle(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Gravity", "Gravity")} <b>{gravity.toFixed(1)} m/s²</b></span><input type="range" min={1} max={15} step={0.1} value={gravity} onChange={(e)=>setGravity(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Drag", "Drag")} <b>{drag.toFixed(2)}</b></span><input type="range" min={0} max={0.12} step={0.01} value={drag} onChange={(e)=>setDrag(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Wind", "Wind")} <b>{wind} m/s</b></span><input type="range" min={-10} max={10} step={1} value={wind} onChange={(e)=>setWind(Number(e.target.value))} /></label>
              <div className="s-formula-box">
                <strong>{say("Results", "Results")}</strong>
                <p><code>Range = {projectile.range.toFixed(2)} m</code></p>
                <p><code>Max height = {projectile.maxHeight.toFixed(2)} m</code></p>
                <p><code>Flight time = {projectile.flightTime.toFixed(2)} s</code></p>
              </div>
            </>
          )}
          {mode === "field" && (
            <>
              <label className="s-range"><span>{say("Charge q1", "Charge q1")} <b>{q1.toFixed(1)}</b></span><input type="range" min={-2} max={2} step={0.5} value={q1} onChange={(e)=>setQ1(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Charge q2", "Charge q2")} <b>{q2.toFixed(1)}</b></span><input type="range" min={-2} max={2} step={0.5} value={q2} onChange={(e)=>setQ2(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Separation", "Separation")} <b>{separation.toFixed(1)}</b></span><input type="range" min={1} max={4} step={0.5} value={separation} onChange={(e)=>setSeparation(Number(e.target.value))} /></label>
              <div className="s-formula-box">
                <strong>{say("Field model", "Field model")}</strong>
                <p><code>E ∝ q / r²</code></p>
                <p>{say("Arrows show sampled field direction and relative strength.", "Arrows sampled field direction aur relative strength dikhate hain.")}</p>
              </div>
            </>
          )}

          <div className="s-exam-trap">
            <strong>{say("Exam Trap Detector", "Exam Trap Detector")}</strong>
            <ul>{traps.map((trap, i) => <li key={i}>{say(trap.en, trap.hi)}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
