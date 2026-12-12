export type OpticalMediumId = "air" | "water" | "glass" | "diamond";

export const OPTICAL_MEDIA: { id: OpticalMediumId; label: string; n: number; color: string }[] = [
  { id: "air", label: "Air", n: 1.0, color: "#93c5fd" },
  { id: "water", label: "Water", n: 1.33, color: "#38bdf8" },
  { id: "glass", label: "Glass", n: 1.52, color: "#a78bfa" },
  { id: "diamond", label: "Diamond", n: 2.42, color: "#f0abfc" },
];

export function mediumById(id: OpticalMediumId) {
  return OPTICAL_MEDIA.find((m) => m.id === id) ?? OPTICAL_MEDIA[0];
}

export type RefractionResult = {
  incidenceDeg: number;
  refractionDeg: number | null;
  reflectionDeg: number;
  criticalDeg: number | null;
  totalInternalReflection: boolean;
  n1: number;
  n2: number;
};

export function computeRefraction(incidenceDeg: number, n1: number, n2: number): RefractionResult {
  const theta1 = clamp(incidenceDeg, 0, 89.5) * (Math.PI / 180);
  const sinTheta2 = (n1 / Math.max(0.0001, n2)) * Math.sin(theta1);
  const totalInternalReflection = Math.abs(sinTheta2) > 1;
  const theta2 = totalInternalReflection ? null : Math.asin(clamp(sinTheta2, -1, 1));
  const criticalDeg = n1 > n2 ? (Math.asin(clamp(n2 / n1, -1, 1)) * 180) / Math.PI : null;
  return {
    incidenceDeg: clamp(incidenceDeg, 0, 89.5),
    refractionDeg: theta2 == null ? null : (theta2 * 180) / Math.PI,
    reflectionDeg: clamp(incidenceDeg, 0, 89.5),
    criticalDeg,
    totalInternalReflection,
    n1,
    n2,
  };
}

export type LensRayPoint = { x: number; y: number };

export function lensRayPath(
  focalLengthCm: number,
  sourceDistanceCm: number,
  sourceHeightCm: number,
): { imageDistanceCm: number; magnification: number; points: LensRayPoint[]; imageHeightCm: number } {
  const f = focalLengthCm || 10;
  const dObj = Math.max(1, sourceDistanceCm);
  // thin lens: 1/f = 1/do + 1/di
  const denom = 1 / f - 1 / dObj;
  const imageDistanceCm = Math.abs(denom) < 0.0001 ? 9999 : 1 / denom;
  const magnification = -imageDistanceCm / dObj;
  const imageHeightCm = sourceHeightCm * magnification;
  // simple 2D ray points in bench coordinates (lens at x=0, object on left negative x)
  const points: LensRayPoint[] = [
    { x: -dObj, y: sourceHeightCm },
    { x: 0, y: sourceHeightCm },
    { x: clamp(imageDistanceCm, -80, 80), y: imageHeightCm },
  ];
  return { imageDistanceCm, magnification, points, imageHeightCm };
}

export function waveDisplacement(
  x: number,
  t: number,
  frequencyHz: number,
  amplitude: number,
  phase = 0,
  damping = 0.015,
) {
  const f = clamp(frequencyHz, 0.1, 10);
  const a = clamp(amplitude, 1, 100);
  const k = (2 * Math.PI * f) / 18; // spatial frequency tuned for demo
  const omega = 2 * Math.PI * f;
  return a * Math.sin(k * x - omega * t + phase) * Math.exp(-damping * Math.abs(x));
}

export function interferenceDisplacement(
  x: number,
  t: number,
  frequencyHz: number,
  amplitude: number,
  separation: number,
) {
  const left = waveDisplacement(x - separation / 2, t, frequencyHz, amplitude, 0);
  const right = waveDisplacement(x + separation / 2, t, frequencyHz, amplitude, 0);
  return (left + right) / 2;
}

export function waveSamples(
  frequencyHz: number,
  amplitude: number,
  t: number,
  mode: "single" | "interference",
  separation = 10,
) {
  const samples: { x: number; y: number; y2: number }[] = [];
  for (let i = 0; i <= 48; i++) {
    const x = (i / 48) * 40 - 20;
    const y = mode === "interference"
      ? interferenceDisplacement(x, t, frequencyHz, amplitude, separation)
      : waveDisplacement(x, t, frequencyHz, amplitude, 0);
    const y2 = mode === "interference"
      ? waveDisplacement(x + separation / 2, t, frequencyHz, amplitude, 0)
      : Math.cos((2 * Math.PI * clamp(frequencyHz, 0.1, 10)) * t) * clamp(amplitude, 1, 100) * 0.2;
    samples.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)), y2: Number(y2.toFixed(2)) });
  }
  return samples;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
