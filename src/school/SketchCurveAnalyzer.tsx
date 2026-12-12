import { useEffect, useRef, useState } from "react";
import { Eraser, Play, PencilRuler } from "lucide-react";
import { useSchool } from "./SchoolState";
import SpeakToSimulate from "./SpeakToSimulate";
import { fitCurve, normalizeStroke, curveToSimulation, type CurveKind, type CurvePoint, type CurveFitResult } from "./curveFitModel";
import type { VoiceIntent } from "./voiceIntentModel";

const CURVE_TYPES: { id: CurveKind; en: string; hi: string }[] = [
  { id: "distance-time", en: "Distance–Time", hi: "Distance–Time" },
  { id: "velocity-time", en: "Velocity–Time", hi: "Velocity–Time" },
  { id: "supply-demand", en: "Supply–Demand", hi: "Supply–Demand" },
  { id: "trajectory", en: "Parabolic Trajectory", hi: "Parabolic Trajectory" },
];

export default function SketchCurveAnalyzer() {
  const { session } = useSchool();
  if (session.grade < 9) return null;
  return <SketchCurveAnalyzerInner />;
}

function SketchCurveAnalyzerInner() {
  const { session } = useSchool();
  const hi = session.language === "hinglish";
  const say = (en: string, h: string) => (hi ? h : en);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [kind, setKind] = useState<CurveKind>("distance-time");
  const [drawing, setDrawing] = useState(false);
  const [points, setPoints] = useState<CurvePoint[]>([]);
  const [fit, setFit] = useState<CurveFitResult | null>(null);
  const [launching, setLaunching] = useState(false);
  const raf = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const pointsRef = useRef<CurvePoint[]>([]);
  const fitRef = useRef<CurveFitResult | null>(null);
  const kindRef = useRef<CurveKind>(kind);
  useEffect(() => { pointsRef.current = points; }, [points]);
  useEffect(() => { fitRef.current = fit; }, [fit]);
  useEffect(() => { kindRef.current = kind; }, [kind]);

  useEffect(() => { draw(); }, [points, fit, kind]);

  function draw(overlayT?: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width, h = canvas.height;
    const currentPoints = pointsRef.current;
    const currentFit = fitRef.current;
    const currentKind = kindRef.current;
    ctx.clearRect(0, 0, w, h);
    // background
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);
    // grid
    ctx.strokeStyle = "rgba(148,163,184,0.18)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) { const x = (i / 10) * w; const y = (i / 10) * h; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    // axes labels
    ctx.fillStyle = "#94a3b8"; ctx.font = "12px sans-serif";
    ctx.fillText(currentKind === "supply-demand" ? "Quantity" : "Time", w - 42, h - 8);
    ctx.save(); ctx.translate(12, 18); ctx.rotate(0); ctx.fillText(currentKind === "velocity-time" ? "Velocity" : currentKind === "supply-demand" ? "Price" : currentKind === "trajectory" ? "Height" : "Distance", 0, 0); ctx.restore();

    // raw stroke
    if (currentPoints.length > 1) {
      ctx.strokeStyle = "rgba(251,191,36,0.9)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      currentPoints.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.stroke();
    }

    // fitted curve
    if (currentFit && currentFit.samples.length > 1) {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      currentFit.samples.forEach((p, i) => {
        const x = p.x * w;
        const y = (1 - p.y) * h;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    // launch marker
    if (currentFit && overlayT != null) {
      const sample = currentFit.samples[Math.min(currentFit.samples.length - 1, Math.floor(overlayT * (currentFit.samples.length - 1)))];
      const x = sample.x * w;
      const y = (1 - sample.y) * h;
      ctx.fillStyle = "#34d399";
      ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ecfeff";
      ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
    }
  }

  function posFromEvent(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * (e.currentTarget.width / rect.width), y: (e.clientY - rect.top) * (e.currentTarget.height / rect.height) };
  }

  function onDown(e: React.PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrawing(true);
    setFit(null);
    setPoints([posFromEvent(e)]);
  }
  function onMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing) return;
    setPoints((prev) => [...prev, posFromEvent(e)].slice(0, 500));
  }
  function onUp() {
    if (!drawing) return;
    setDrawing(false);
    analyze(points);
  }

  function analyze(sourcePoints = points) {
    const canvas = canvasRef.current;
    if (!canvas || sourcePoints.length < 3) return;
    const normalized = normalizeStroke(sourcePoints, canvas.width, canvas.height);
    const result = fitCurve(normalized, kind);
    setFit(result);
  }

  function clear() {
    stopLaunch();
    setPoints([]);
    setFit(null);
    draw();
  }

  function stopLaunch() {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
    startRef.current = null;
    setLaunching(false);
  }

  function launch() {
    if (!fit) analyze();
    const currentFit = fit || (canvasRef.current ? fitCurve(normalizeStroke(points, canvasRef.current.width, canvasRef.current.height), kind) : null);
    if (!currentFit || currentFit.samples.length < 2) return;
    if (!fit) { setFit(currentFit); fitRef.current = currentFit; }
    else { fitRef.current = currentFit; }
    stopLaunch();
    setLaunching(true);
    const duration = 2600 / Math.max(0.4, curveToSimulation(currentFit.behavior, currentFit.slope).speed);
    const tick = (ts: number) => {
      if (startRef.current == null) startRef.current = ts;
      const t = Math.min(1, (ts - startRef.current) / duration);
      draw(t);
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setLaunching(false);
        raf.current = null;
        startRef.current = null;
      }
    };
    raf.current = requestAnimationFrame(tick);
  }

  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);

  function onIntent(intent: VoiceIntent): string | void {
    switch (intent.kind) {
      case "run_simulation": launch(); return hi ? "Curve simulator launch ho raha hai." : "Launching your curve into the simulator.";
      case "reset_simulation": clear(); return hi ? "Canvas clear kar diya." : "Canvas cleared.";
      default: return;
    }
  }

  return (
    <section className="s-curve-analyzer s-card" aria-label={say("Sketch-a-Curve Math and Motion Analyzer", "Sketch-a-Curve Math and Motion Analyzer")}>
      <div className="s-curve-head">
        <div>
          <span className="s-eyebrow"><PencilRuler size={14} /> {say("SKETCH-A-CURVE · CLASS 9–12", "SKETCH-A-CURVE · CLASS 9–12")}</span>
          <h2>{say("Draw the math. Launch the motion.", "Math draw karo. Motion launch karo.")}</h2>
          <p>{say("Sketch a curve, see its mathematical fit and behavior, then launch that exact curve into a mini simulator.", "Curve sketch karo, uska mathematical fit aur behavior dekho, phir usi curve ko mini simulator mein launch karo.")}</p>
        </div>
        <div className="s-curve-types" role="group" aria-label={say("Curve type", "Curve type")}>
          {CURVE_TYPES.map((t) => (
            <button key={t.id} type="button" aria-pressed={kind === t.id} onClick={() => { setKind(t.id); setFit(null); }}>{say(t.en, t.hi)}</button>
          ))}
        </div>
      </div>

      <SpeakToSimulate
        language={hi ? "hi" : "en"}
        examples={say("Try: “Run simulation”, “Reset”. Draw a curve, then launch it.", "Try: “Run simulation”, “Reset”. Curve draw karo, phir launch karo.")}
        onIntent={onIntent}
        onRun={launch}
        onReset={clear}
      />

      <div className="s-curve-layout">
        <div className="s-curve-canvas-wrap">
          <canvas
            ref={canvasRef}
            width={720}
            height={360}
            className="s-curve-canvas"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
            aria-label={say("Draw a curve here", "Yahan curve draw karo")}
          />
          <div className="s-curve-canvas-actions">
            <button type="button" className="s-button secondary" onClick={() => analyze()}><PencilRuler size={15} /> {say("Analyze", "Analyze")}</button>
            <button type="button" className="s-button" onClick={launch}><Play size={15} /> {say("Launch into simulator", "Simulator mein launch karo")}</button>
            <button type="button" className="s-button secondary" onClick={clear}><Eraser size={15} /> {say("Clear", "Clear")}</button>
          </div>
        </div>
        <div className="s-curve-result">
          <span className="s-chip">{say("Math readout", "Math readout")}</span>
          {fit ? (
            <>
              <h3>{fit.behavior}</h3>
              <p className="s-curve-equation">{fit.equation}</p>
              <p>{say(fit.summary.en, fit.summary.hi)}</p>
              <div className="s-optics-readout">
                <div><span>{say("Behavior", "Behavior")}</span><strong>{fit.behavior}</strong></div>
                <div><span>{say("Confidence", "Confidence")}</span><strong>{Math.round(fit.confidence * 100)}%</strong></div>
                <div><span>{say("Slope", "Slope")}</span><strong>{fit.slope.toFixed(2)}</strong></div>
                <div><span>{say("Curvature", "Curvature")}</span><strong>{fit.secondDerivative.toFixed(2)}</strong></div>
              </div>
              <div className="s-curve-launch-note">
                <strong>{say("Simulator mapping", "Simulator mapping")}</strong>
                <p>{say(`Launch uses speed ${curveToSimulation(fit.behavior, fit.slope).speed.toFixed(2)}, gravity ${curveToSimulation(fit.behavior, fit.slope).gravity.toFixed(2)}, push ${curveToSimulation(fit.behavior, fit.slope).push.toFixed(2)}.`, `Launch speed ${curveToSimulation(fit.behavior, fit.slope).speed.toFixed(2)}, gravity ${curveToSimulation(fit.behavior, fit.slope).gravity.toFixed(2)}, push ${curveToSimulation(fit.behavior, fit.slope).push.toFixed(2)} use karta hai.`)}</p>
              </div>
            </>
          ) : (
            <p>{say("Draw a curve on the pad. The analyzer will fit a line/quadratic model and classify the behavior.", "Pad par curve draw karo. Analyzer line/quadratic model fit karega aur behavior classify karega.")}</p>
          )}
          {launching && <p className="s-voice-feedback">{say("Launching the fitted curve…", "Fitted curve launch ho raha hai…")}</p>}
        </div>
      </div>
    </section>
  );
}
