export type Vec3 = { x: number; y: number; z: number };

export function vec(x = 0, y = 0, z = 0): Vec3 { return { x, y, z }; }
export function add(a: Vec3, b: Vec3): Vec3 { return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }; }
export function sub(a: Vec3, b: Vec3): Vec3 { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
export function scale(a: Vec3, s: number): Vec3 { return { x: a.x * s, y: a.y * s, z: a.z * s }; }
export function dot(a: Vec3, b: Vec3) { return a.x * b.x + a.y * b.y + a.z * b.z; }
export function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}
export function magnitude(a: Vec3) { return Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z); }
export function normalize(a: Vec3): Vec3 {
  const m = magnitude(a) || 1;
  return { x: a.x / m, y: a.y / m, z: a.z / m };
}
export function angleBetweenDeg(a: Vec3, b: Vec3) {
  const m = magnitude(a) * magnitude(b);
  if (m === 0) return 0;
  return (Math.acos(clamp(dot(a, b) / m, -1, 1)) * 180) / Math.PI;
}

export type VectorLabResult = {
  dot: number;
  cross: Vec3;
  crossMagnitude: number;
  angleDeg: number;
  aMag: number;
  bMag: number;
  projectionOfAOnB: number;
};

export function analyzeVectors(a: Vec3, b: Vec3): VectorLabResult {
  const c = cross(a, b);
  return {
    dot: dot(a, b),
    cross: c,
    crossMagnitude: magnitude(c),
    angleDeg: angleBetweenDeg(a, b),
    aMag: magnitude(a),
    bMag: magnitude(b),
    projectionOfAOnB: magnitude(b) === 0 ? 0 : dot(a, b) / magnitude(b),
  };
}

export type ProjectileInput = {
  speed: number; // m/s
  angleDeg: number;
  gravity: number; // m/s^2
  height: number; // m
  drag: number; // 0..1 simplified coefficient
  wind: number; // m/s horizontal
};

export type ProjectilePoint = { t: number; x: number; y: number; vx: number; vy: number };

export function simulateProjectile(input: ProjectileInput): {
  points: ProjectilePoint[];
  range: number;
  maxHeight: number;
  flightTime: number;
} {
  const speed = clamp(input.speed, 1, 60);
  const angle = clamp(input.angleDeg, 5, 85) * (Math.PI / 180);
  const g = clamp(input.gravity, 1, 20);
  const drag = clamp(input.drag, 0, 0.2);
  const wind = clamp(input.wind, -20, 20);
  let vx = speed * Math.cos(angle);
  let vy = speed * Math.sin(angle);
  let x = 0;
  let y = clamp(input.height, 0, 30);
  let t = 0;
  const dt = 0.05;
  const points: ProjectilePoint[] = [{ t, x, y, vx, vy }];
  let maxHeight = y;
  for (let i = 0; i < 600 && (y > 0 || t < dt); i++) {
    // simple drag proportional to velocity
    const ax = -drag * vx + wind * 0.03;
    const ay = -g - drag * vy;
    vx += ax * dt;
    vy += ay * dt;
    x += vx * dt;
    y += vy * dt;
    t += dt;
    maxHeight = Math.max(maxHeight, y);
    points.push({ t: round(t), x: round(x), y: round(Math.max(0, y)), vx: round(vx), vy: round(vy) });
    if (y <= 0 && t > 0.1) break;
  }
  const last = points[points.length - 1];
  return { points, range: Math.max(0, last?.x ?? 0), maxHeight, flightTime: last?.t ?? 0 };
}

export type FieldCharge = { id: string; q: number; position: Vec3 };

export function electricFieldAt(point: Vec3, charges: FieldCharge[]) {
  let field = vec(0, 0, 0);
  for (const charge of charges) {
    const r = sub(point, charge.position);
    const dist = Math.max(0.6, magnitude(r));
    const strength = (charge.q) / (dist * dist);
    field = add(field, scale(normalize(r), strength));
  }
  return field;
}

export function fieldVectors(charges: FieldCharge[], radius = 2.2, count = 18) {
  const vectors: { position: Vec3; field: Vec3; magnitude: number }[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const position = vec(Math.cos(angle) * radius, 0.4, Math.sin(angle) * radius);
    const field = electricFieldAt(position, charges);
    const mag = magnitude(field);
    vectors.push({ position, field: mag > 4 ? scale(normalize(field), 4) : field, magnitude: mag });
  }
  return vectors;
}

export const EXAM_TRAPS = {
  vectors: [
    { en: "Dot product gives a scalar, cross product gives a vector.", hi: "Dot product scalar deta hai, cross product vector deta hai." },
    { en: "Cross product direction follows the right-hand rule, not left-hand.", hi: "Cross product ki direction right-hand rule se aati hai." },
    { en: "If vectors are perpendicular, dot product is 0 (not cross product).", hi: "Agar vectors perpendicular hain to dot product 0 hota hai." },
  ],
  projectile: [
    { en: "Horizontal velocity stays constant only when drag/wind are ignored.", hi: "Horizontal velocity constant tab hi rehti hai jab drag/wind ignore ho." },
    { en: "At max height, vertical velocity is 0 but acceleration is still g downward.", hi: "Max height par vertical velocity 0 hoti hai, par acceleration abhi bhi g neeche hota hai." },
    { en: "Use the same units: m/s, m, and m/s² together.", hi: "Units same rakho: m/s, m, aur m/s² ek saath." },
  ],
  field: [
    { en: "Electric field direction is away from + charge and toward − charge.", hi: "Electric field + charge se door aur − charge ki taraf hota hai." },
    { en: "Field strength falls with distance squared (1/r²), not linearly.", hi: "Field strength distance ke square (1/r²) se ghat-ti hai, linearly nahi." },
    { en: "Do not mix up force (N) with field (N/C).", hi: "Force (N) aur field (N/C) ko mix mat karo." },
  ],
};

function clamp(value: number, min: number, max: number) { return Math.min(max, Math.max(min, value)); }
function round(value: number) { return Math.round(value * 100) / 100; }
