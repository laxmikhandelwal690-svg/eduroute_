export type CurvePoint = { x: number; y: number };
export type CurveKind = "distance-time" | "velocity-time" | "supply-demand" | "trajectory";
export type CurveBehavior = "linear" | "accelerating" | "decelerating" | "damped" | "equilibrium" | "parabolic";

export type CurveFitResult = {
  behavior: CurveBehavior;
  equation: string;
  confidence: number; // 0..1
  slope: number;
  secondDerivative: number;
  samples: CurvePoint[];
  summary: { en: string; hi: string };
};

export function normalizeStroke(points: CurvePoint[], width: number, height: number): CurvePoint[] {
  if (points.length === 0) return [];
  const clean = points
    .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
    .map((p) => ({ x: clamp(p.x / Math.max(1, width), 0, 1), y: clamp(1 - p.y / Math.max(1, height), 0, 1) }));
  return downsample(sortByX(clean), 80);
}

export function fitCurve(points: CurvePoint[], kind: CurveKind): CurveFitResult {
  const pts = downsample(sortByX(points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y))), 80);
  if (pts.length < 3) {
    return {
      behavior: "linear",
      equation: "y = 0.5",
      confidence: 0,
      slope: 0,
      secondDerivative: 0,
      samples: [{ x: 0, y: 0.5 }, { x: 1, y: 0.5 }],
      summary: {
        en: "Draw a curve with at least 3 points to analyze it.",
        hi: "Curve analyse karne ke liye kam se kam 3 points draw karo.",
      },
    };
  }
  const linear = fitLinear(pts);
  const quadratic = fitQuadratic(pts);
  const best = quadratic.rmse <= linear.rmse * 0.92 ? quadratic : linear;
  const slope = linear.slope;
  const secondDerivative = quadratic.a * 2;
  const behavior = classifyBehavior(kind, pts, slope, secondDerivative, quadratic.a);
  const samples = sampleFit(best, 40);
  const equation = best.kind === "quadratic"
    ? `y = ${fmt(quadratic.a)}x² + ${fmt(quadratic.b)}x + ${fmt(quadratic.c)}`
    : `y = ${fmt(linear.slope)}x + ${fmt(linear.intercept)}`;
  const confidence = clamp(1 - best.rmse / 0.35, 0.1, 0.99);
  return {
    behavior,
    equation,
    confidence,
    slope,
    secondDerivative,
    samples,
    summary: summarize(behavior, kind),
  };
}

function sortByX(points: CurvePoint[]) {
  return [...points].sort((a, b) => a.x - b.x);
}

function downsample(points: CurvePoint[], max: number) {
  if (points.length <= max) return points;
  const out: CurvePoint[] = [];
  for (let i = 0; i < max; i++) out.push(points[Math.floor((i * (points.length - 1)) / (max - 1))]);
  return dedupeX(out);
}

function dedupeX(points: CurvePoint[]) {
  const out: CurvePoint[] = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (last && Math.abs(last.x - p.x) < 0.001) last.y = (last.y + p.y) / 2;
    else out.push({ ...p });
  }
  return out;
}

function fitLinear(points: CurvePoint[]) {
  const n = points.length;
  let sx = 0, sy = 0, sxy = 0, sxx = 0;
  for (const p of points) { sx += p.x; sy += p.y; sxy += p.x * p.y; sxx += p.x * p.x; }
  const denom = n * sxx - sx * sx || 1;
  const slope = (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  const rmse = rmseFor(points, (x) => slope * x + intercept);
  return { kind: "linear" as const, slope, intercept, rmse };
}

function fitQuadratic(points: CurvePoint[]) {
  // Least squares for y = a x^2 + b x + c
  let sX = 0, sX2 = 0, sX3 = 0, sX4 = 0, sY = 0, sXY = 0, sX2Y = 0;
  const n = points.length;
  for (const p of points) {
    const x = p.x, y = p.y, x2 = x * x;
    sX += x; sX2 += x2; sX3 += x2 * x; sX4 += x2 * x2;
    sY += y; sXY += x * y; sX2Y += x2 * y;
  }
  const det = solve3(
    [n, sX, sX2, sX, sX2, sX3, sX2, sX3, sX4],
    [sY, sXY, sX2Y],
  );
  const c = det?.[0] ?? 0;
  const b = det?.[1] ?? 0;
  const a = det?.[2] ?? 0;
  const rmse = rmseFor(points, (x) => a * x * x + b * x + c);
  return { kind: "quadratic" as const, a, b, c, rmse };
}

function solve3(m: number[], v: number[]) {
  // Gaussian elimination for 3x3.
  const a = [
    [m[0], m[1], m[2], v[0]],
    [m[3], m[4], m[5], v[1]],
    [m[6], m[7], m[8], v[2]],
  ];
  for (let i = 0; i < 3; i++) {
    let pivot = i;
    for (let r = i + 1; r < 3; r++) if (Math.abs(a[r][i]) > Math.abs(a[pivot][i])) pivot = r;
    [a[i], a[pivot]] = [a[pivot], a[i]];
    const div = a[i][i];
    if (Math.abs(div) < 1e-9) return null;
    for (let c = i; c < 4; c++) a[i][c] /= div;
    for (let r = 0; r < 3; r++) {
      if (r === i) continue;
      const factor = a[r][i];
      for (let c = i; c < 4; c++) a[r][c] -= factor * a[i][c];
    }
  }
  return [a[0][3], a[1][3], a[2][3]] as const;
}

function rmseFor(points: CurvePoint[], fn: (x: number) => number) {
  if (points.length === 0) return 0;
  let total = 0;
  for (const p of points) {
    const d = p.y - fn(p.x);
    total += d * d;
  }
  return Math.sqrt(total / points.length);
}

function sampleFit(
  fit:
    | { kind: "linear"; slope: number; intercept: number }
    | { kind: "quadratic"; a: number; b: number; c: number },
  count: number,
): CurvePoint[] {
  const out: CurvePoint[] = [];
  for (let i = 0; i < count; i++) {
    const x = i / (count - 1);
    const yRaw = fit.kind === "linear" ? fit.slope * x + fit.intercept : fit.a * x * x + fit.b * x + fit.c;
    out.push({ x, y: clamp(yRaw, 0, 1) });
  }
  return out;
}

function classifyBehavior(kind: CurveKind, points: CurvePoint[], slope: number, secondDerivative: number, quadA: number): CurveBehavior {
  const start = points[0].y;
  const end = points[points.length - 1].y;
  const mid = points[Math.floor(points.length / 2)].y;
  const range = Math.max(...points.map((p) => p.y)) - Math.min(...points.map((p) => p.y));

  if (range < 0.08) return "equilibrium";

  // damped: oscillation amplitude shrinks / sign changes settle
  const diffs = points.slice(1).map((p, i) => p.y - points[i].y);
  let signChanges = 0;
  for (let i = 1; i < diffs.length; i++) if (Math.sign(diffs[i]) !== Math.sign(diffs[i - 1]) && Math.abs(diffs[i]) > 0.01) signChanges++;
  if (signChanges >= 2) return "damped";

  if (kind === "trajectory" || (Math.abs(quadA) > 0.35 && end < mid && mid > start)) return "parabolic";
  if (secondDerivative > 0.18) return "accelerating";
  if (secondDerivative < -0.18) return "decelerating";
  if (Math.abs(slope) < 0.15 && range < 0.16) return "equilibrium";
  return "linear";
}

function summarize(behavior: CurveBehavior, kind: CurveKind): { en: string; hi: string } {
  const byKind = kind === "velocity-time" ? "velocity" : kind === "distance-time" ? "distance" : kind === "supply-demand" ? "value" : "height";
  const map: Record<CurveBehavior, { en: string; hi: string }> = {
    linear: { en: `A steady linear pattern: ${byKind} changes at a near-constant rate.`, hi: `Seedha linear pattern: ${byKind} lagbhag constant rate se badal raha hai.` },
    accelerating: { en: `An accelerating curve: the rate of change increases over time.`, hi: `Accelerating curve: time ke saath change ki rate badh rahi hai.` },
    decelerating: { en: `A decelerating curve: growth slows down over time.`, hi: `Decelerating curve: time ke saath growth dheere ho rahi hai.` },
    damped: { en: "A damped pattern: oscillations reduce and settle toward balance.", hi: "Damped pattern: oscillations kam hote jaate hain aur balance ki taraf aate hain." },
    equilibrium: { en: "An equilibrium pattern: values stay close to a stable level.", hi: "Equilibrium pattern: values stable level ke paas rehti hain." },
    parabolic: { en: "A parabolic trajectory: rises then falls under gravity-like change.", hi: "Parabolic trajectory: pehle upar, phir gravity jaisa effect se neeche." },
  };
  return map[behavior];
}

export function curveToSimulation(behavior: CurveBehavior, slope: number) {
  // Produces parameters a small simulator can use.
  const speed = clamp(0.4 + Math.abs(slope) * 0.8, 0.2, 1.4);
  const gravity = behavior === "parabolic" ? 0.9 : behavior === "decelerating" ? 0.5 : 0.2;
  const push = behavior === "accelerating" ? 1.1 : behavior === "damped" ? 0.6 : 0.8;
  return { speed, gravity, push };
}

function fmt(value: number) {
  const fixed = Math.abs(value) >= 10 ? value.toFixed(1) : value.toFixed(2);
  return fixed.replace(/\.00$/, ".0");
}
function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
