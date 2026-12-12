import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

async function importTS(path) {
  const result = await build({
    entryPoints: [fileURLToPath(new URL(path, import.meta.url))],
    bundle: true,
    write: false,
    platform: "node",
    format: "esm",
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`
  );
}

const weather = await importTS("../src/school/weatherModel.ts");
const voice = await importTS("../src/school/voiceIntentModel.ts");
const curve = await importTS("../src/school/curveFitModel.ts");
const optics = await importTS("../src/school/opticsModel.ts");
const physics = await importTS("../src/school/physicsLabModel.ts");
const algo = await importTS("../src/school/algorithmModel.ts");

test("weather model falls back offline and normalizes Open-Meteo payloads", async () => {
  const kota = weather.offlineWeatherSnapshot("kota", new Date("2026-12-12T00:00:00Z"));
  assert.equal(kota.city, "Kota");
  assert.equal(kota.source, "offline");
  assert.equal(kota.latitude, 25.2138);
  assert.ok(Number.isFinite(kota.temperatureC));
  assert.ok(Number.isFinite(kota.rainfallMm));

  const normalized = weather.normalizeOpenMeteoCurrent("mumbai", {
    temperature_2m: 29.4,
    rain: 12.2,
    wind_speed_10m: 21.6,
    cloud_cover: 88,
    weather_code: 63,
  });
  assert.equal(normalized.city, "Mumbai");
  assert.equal(normalized.source, "live");
  assert.equal(normalized.condition, "rain");
  assert.equal(normalized.rainfallMm, 12.2);

  const storm = weather.conditionFromWeatherCode(96, 2);
  assert.equal(storm, "storm");

  const live = await weather.fetchLiveWeather("chennai", undefined, async () => ({
    ok: true,
    json: async () => ({ current: { temperature_2m: 31, rain: 0, wind_speed_10m: 10, cloud_cover: 10, weather_code: 1 } }),
  }));
  assert.equal(live.city, "Chennai");
  assert.equal(live.source, "live");

  await assert.rejects(
    () => weather.fetchLiveWeather("kota", undefined, async () => ({ ok: false, status: 503, json: async () => ({}) })),
    /Weather unavailable/,
  );

  const effect = weather.weatherToSimulationEffect({ ...kota, rainfallMm: 18, windKmh: 40, cloudCoverPct: 90, temperatureC: 35 });
  assert.ok(effect.rainIntensity > 0.8);
  assert.ok(effect.inflowMultiplier > 1);
  assert.ok(effect.solarIntensity < 0.2);
  assert.ok(effect.gridCoolingStress > 0);
});

test("voice intent parser deterministically understands EN and Hinglish simulation commands", () => {
  assert.deepEqual(voice.parseVoiceIntent("Set rainfall to heavy"), { kind: "set_rainfall", level: "heavy" });
  assert.deepEqual(voice.parseVoiceIntent("Angle 60 degree karo"), { kind: "set_angle", valueDeg: 60 });
  assert.deepEqual(voice.parseVoiceIntent("Double circuit load"), { kind: "set_circuit_load", mode: "double" });
  assert.deepEqual(voice.parseVoiceIntent("set wind 25 kmh"), { kind: "set_wind", valueKmh: 25 });
  assert.deepEqual(voice.parseVoiceIntent("temperature 32"), { kind: "set_temperature", valueC: 32 });
  assert.deepEqual(voice.parseVoiceIntent("refractive index 1.52"), { kind: "set_refractive_index", value: 1.52 });
  assert.deepEqual(voice.parseVoiceIntent("frequency 3"), { kind: "set_frequency", valueHz: 3 });
  assert.deepEqual(voice.parseVoiceIntent("amplitude 70"), { kind: "set_amplitude", value: 70 });
  assert.deepEqual(voice.parseVoiceIntent("New Delhi weather"), { kind: "set_city", cityId: "new-delhi" });
  assert.deepEqual(voice.parseVoiceIntent("mumbai select karo"), { kind: "set_city", cityId: "mumbai" });
  assert.deepEqual(voice.parseVoiceIntent("run simulation"), { kind: "run_simulation" });
  assert.deepEqual(voice.parseVoiceIntent("reset karo"), { kind: "reset_simulation" });
  assert.deepEqual(voice.parseVoiceIntent("Hospital ICU ko pehle rakho"), { kind: "set_priority", first: "Hospital ICU" });
  assert.equal(voice.parseVoiceIntent("something random").kind, "unknown");

  const en = voice.describeIntent({ kind: "set_rainfall", level: "heavy" }, "en");
  const hi = voice.describeIntent({ kind: "set_rainfall", level: "heavy" }, "hi");
  assert.match(en, /heavy/i);
  assert.match(hi, /tez|rainfall/i);
});

test("curve fitting classifies common sketch behaviors and returns simulator parameters", () => {
  const linear = curve.fitCurve(
    Array.from({ length: 20 }, (_, i) => ({ x: i / 19, y: i / 19 })),
    "distance-time",
  );
  assert.equal(linear.behavior, "linear");
  assert.ok(linear.slope > 0.7);
  assert.ok(linear.confidence > 0.5);

  const accelerating = curve.fitCurve(
    Array.from({ length: 30 }, (_, i) => {
      const x = i / 29;
      return { x, y: x * x };
    }),
    "velocity-time",
  );
  assert.equal(accelerating.behavior, "accelerating");
  assert.ok(accelerating.secondDerivative > 0);

  const parabolic = curve.fitCurve(
    Array.from({ length: 40 }, (_, i) => {
      const x = i / 39;
      return { x, y: 4 * x * (1 - x) };
    }),
    "trajectory",
  );
  assert.equal(parabolic.behavior, "parabolic");

  const damped = curve.fitCurve(
    Array.from({ length: 60 }, (_, i) => {
      const x = i / 59;
      return { x, y: 0.5 + 0.4 * Math.exp(-3 * x) * Math.sin(18 * x) };
    }),
    "distance-time",
  );
  assert.equal(damped.behavior, "damped");

  const sim = curve.curveToSimulation("accelerating", 1);
  assert.ok(sim.speed > 0);
  assert.ok(sim.push >= 1);

  const normalized = curve.normalizeStroke([{ x: 0, y: 100 }, { x: 100, y: 0 }], 100, 100);
  assert.equal(normalized.length, 2);
  assert.deepEqual(normalized[0], { x: 0, y: 0 });
  assert.deepEqual(normalized[1], { x: 1, y: 1 });
});

test("optics and wave physics produce stable refraction/reflection and wave samples", () => {
  const refraction = optics.computeRefraction(30, 1, 1.5);
  assert.equal(refraction.totalInternalReflection, false);
  assert.ok(refraction.refractionDeg !== null);
  assert.ok(refraction.refractionDeg < 30);
  assert.equal(refraction.reflectionDeg, 30);

  const tir = optics.computeRefraction(50, 1.5, 1);
  assert.equal(tir.totalInternalReflection, true);
  assert.equal(tir.refractionDeg, null);
  assert.ok((tir.criticalDeg ?? 0) > 40 && (tir.criticalDeg ?? 0) < 43);

  const lens = optics.lensRayPath(10, 20, 2);
  assert.ok(Math.abs(lens.imageDistanceCm - 20) < 0.5);
  assert.ok(lens.points.length === 3);

  const single = optics.waveSamples(2, 20, 0.5, "single");
  const interference = optics.waveSamples(2, 20, 0.5, "interference", 8);
  assert.equal(single.length, 49);
  assert.equal(interference.length, 49);
  assert.ok(single.some((p) => Math.abs(p.y) > 0.1));
  assert.ok(interference.some((p) => Math.abs(p.y) > 0.1));
});

test("senior physics model computes vectors, projectile motion, and field vectors safely", () => {
  const v = physics.analyzeVectors({ x: 2, y: 0, z: 0 }, { x: 0, y: 3, z: 0 });
  assert.equal(v.dot, 0);
  assert.equal(v.angleDeg, 90);
  assert.deepEqual(v.cross, { x: 0, y: 0, z: 6 });
  assert.equal(v.crossMagnitude, 6);

  const proj = physics.simulateProjectile({ speed: 20, angleDeg: 45, gravity: 9.8, height: 0, drag: 0.02, wind: 2 });
  assert.ok(proj.points.length > 10);
  assert.ok(proj.range > 5);
  assert.ok(proj.maxHeight > 1);
  assert.ok(proj.flightTime > 0.5);
  assert.equal(proj.points.at(-1).y, 0);

  const field = physics.fieldVectors([
    { id: "p1", q: 1, position: { x: -1, y: 0, z: 0 } },
    { id: "n1", q: -1, position: { x: 1, y: 0, z: 0 } },
  ], 2.2, 12);
  assert.equal(field.length, 12);
  assert.ok(field.every((item) => Number.isFinite(item.magnitude)));
});

test("algorithm x-ray interpreter executes IF/ELSE/LOOP blocks deterministically", () => {
  const scenario = algo.getLogicScenario("smart-irrigation");
  const result = algo.evaluateLogicRun(scenario, scenario.defaultBlocks);
  assert.ok(result.trace.length > 0);
  assert.equal(result.success, true);
  assert.equal(result.finalVars.pumpOn, false);
  assert.ok(Number(result.finalVars.soilMoisture) >= 55);
  assert.ok(result.trace.some((step) => step.type === "LOOP"));
  assert.ok(result.trace.some((step) => step.type === "IF"));

  const traffic = algo.getLogicScenario("smart-traffic");
  const trafficResult = algo.evaluateLogicRun(traffic, traffic.defaultBlocks);
  assert.equal(trafficResult.success, true);
  assert.equal(trafficResult.finalVars.pedestrianWalk, true);
});
