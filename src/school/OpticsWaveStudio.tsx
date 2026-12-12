import { Suspense, lazy, useMemo, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";
import { Waves, Orbit, Globe2 } from "lucide-react";
import SpeakToSimulate from "./SpeakToSimulate";
import { useSchool } from "./SchoolState";
import { OPTICAL_MEDIA, computeRefraction, lensRayPath, waveSamples, mediumById, type OpticalMediumId } from "./opticsModel";
import { WEATHER_CITIES, offlineWeatherSnapshot, weatherToSimulationEffect, type WeatherCityId } from "./weatherModel";
import type { VoiceIntent } from "./voiceIntentModel";

const OpticsScene = lazy(() => import("./OpticsScene3D"));

type Mode = "optics" | "waves" | "earth";

export default function OpticsWaveStudio() {
  const { session } = useSchool();
  const hi = session.language === "hinglish";
  const say = (en: string, h: string) => (hi ? h : en);
  const [mode, setMode] = useState<Mode>("optics");
  const [medium, setMedium] = useState<OpticalMediumId>("glass");
  const [angle, setAngle] = useState(35);
  const [focalLength, setFocalLength] = useState(12);
  const [frequency, setFrequency] = useState(2);
  const [amplitude, setAmplitude] = useState(28);
  const [waveMode, setWaveMode] = useState<"single" | "interference">("interference");
  const [city, setCity] = useState<WeatherCityId>("kota");

  const weather = offlineWeatherSnapshot(city);
  const weatherFx = weatherToSimulationEffect(weather);
  const refraction = useMemo(() => computeRefraction(angle, 1.0, mediumById(medium).n), [angle, medium]);
  const lens = useMemo(() => lensRayPath(focalLength, 24, 2.2), [focalLength]);
  const t = 1.2;
  const samples = useMemo(() => waveSamples(frequency, amplitude, t, waveMode, 10), [frequency, amplitude, waveMode]);
  const earthSamples = useMemo(() => WEATHER_CITIES.map((c) => {
    const w = offlineWeatherSnapshot(c.id);
    const fx = weatherToSimulationEffect(w);
    return { city: c.name.replace("New ", "N. "), rain: w.rainfallMm, temp: w.temperatureC, wind: w.windKmh, inflow: Number((fx.inflowMultiplier * 10).toFixed(1)) };
  }), []);

  function onIntent(intent: VoiceIntent): string | void {
    switch (intent.kind) {
      case "set_angle": setAngle(Math.round(intent.valueDeg)); return;
      case "set_refractive_index": {
        const closest = OPTICAL_MEDIA.reduce((a, b) => Math.abs(b.n - intent.value) < Math.abs(a.n - intent.value) ? b : a);
        setMedium(closest.id); return;
      }
      case "set_focal_length": setFocalLength(Math.round(intent.valueCm)); return;
      case "set_frequency": setFrequency(Number(intent.valueHz.toFixed(1))); return;
      case "set_amplitude": setAmplitude(Math.round(intent.value)); return;
      case "set_city": setCity(intent.cityId); setMode("earth"); return;
      case "set_weather_mode": setMode("earth"); return;
      case "run_simulation": return hi ? "Simulation live hai — sliders badlo aur turant effect dekho." : "Simulation is live — move sliders and watch the effect update.";
      case "reset_simulation": setAngle(35); setMedium("glass"); setFocalLength(12); setFrequency(2); setAmplitude(28); setCity("kota"); return;
      default: return;
    }
  }

  return (
    <section className="s-optics-studio s-card" aria-label={say("Optics, Waves and Earth Systems Studio", "Optics, Waves aur Earth Systems Studio")}>
      <div className="s-optics-head">
        <div>
          <span className="s-eyebrow"><Orbit size={14} /> {say("DECIDER 3D LAB · CLASS 9–10", "DECIDER 3D LAB · CLASS 9–10")}</span>
          <h2>{say("Bend light. Shape waves. Read Earth.", "Light modo. Waves banao. Earth ko padho.")}</h2>
          <p>{say("Adjust real parameters and watch the 3D bench, wave tank, and telemetry graph react in real time.", "Real parameters badlo aur 3D bench, wave tank, aur telemetry graph ko real time mein react karte dekho.")}</p>
        </div>
        <div className="s-mode-tabs" role="tablist" aria-label={say("Studio mode", "Studio mode")}>
          {([["optics", say("Optics Bench", "Optics Bench"), Orbit], ["waves", say("Wave Tank", "Wave Tank"), Waves], ["earth", say("Earth Systems", "Earth Systems"), Globe2]] as const).map(([id, label, Icon]) => (
            <button key={id} role="tab" aria-selected={mode === id} aria-pressed={mode === id} onClick={() => setMode(id)}><Icon size={15} /> {label}</button>
          ))}
        </div>
      </div>

      <SpeakToSimulate
        language={hi ? "hi" : "en"}
        examples={say("Try: “Angle 60 degree karo”, “Set frequency to 3”, “Refractive index 1.33”", "Try: “Angle 60 degree karo”, “Frequency 3 set karo”, “Mumbai weather”")}
        onIntent={onIntent}
        onReset={() => { setAngle(35); setMedium("glass"); setFocalLength(12); setFrequency(2); setAmplitude(28); setCity("kota"); }}
      />

      <div className="s-optics-layout">
        <div className="s-optics-visual">
          <div className="s-optics-3d">
            <Suspense fallback={<div className="s-world-fallback"><i /><i /><i /></div>}>
              <OpticsScene mode={mode} angle={angle} mediumN={mediumById(medium).n} focalLength={focalLength} frequency={frequency} amplitude={amplitude} waveMode={waveMode} rain={weatherFx.rainIntensity} wind={weatherFx.windIntensity} temp={weather.temperatureC} />
            </Suspense>
          </div>
          <p className="s-small s-muted-note">{say("Drag to orbit · scroll to zoom · arrow keys rotate. Simplified educational model.", "Drag to orbit · scroll to zoom · arrow keys rotate. Simplified educational model.")}</p>
        </div>

        <div className="s-optics-controls">
          {mode === "optics" && (
            <>
              <label className="s-range"><span>{say("Incidence angle", "Incidence angle")} <b>{angle}°</b></span><input type="range" min={5} max={80} value={angle} onChange={(e) => setAngle(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Medium (refractive index)", "Medium (refractive index)")} <b>{mediumById(medium).label} (n={mediumById(medium).n})</b></span>
                <select value={medium} onChange={(e) => setMedium(e.target.value as OpticalMediumId)}>{OPTICAL_MEDIA.map((m) => <option key={m.id} value={m.id}>{m.label} (n={m.n})</option>)}</select>
              </label>
              <label className="s-range"><span>{say("Lens focal length", "Lens focal length")} <b>{focalLength} cm</b></span><input type="range" min={6} max={30} value={focalLength} onChange={(e) => setFocalLength(Number(e.target.value))} /></label>
              <div className="s-optics-readout">
                <div><span>{say("Refraction", "Refraction")}</span><strong>{refraction.refractionDeg == null ? say("Total internal reflection", "Total internal reflection") : `${refraction.refractionDeg.toFixed(1)}°`}</strong></div>
                <div><span>{say("Reflection", "Reflection")}</span><strong>{refraction.reflectionDeg.toFixed(1)}°</strong></div>
                <div><span>{say("Critical angle", "Critical angle")}</span><strong>{refraction.criticalDeg ? `${refraction.criticalDeg.toFixed(1)}°` : "—"}</strong></div>
                <div><span>{say("Image distance", "Image distance")}</span><strong>{Number.isFinite(lens.imageDistanceCm) && Math.abs(lens.imageDistanceCm) < 500 ? `${lens.imageDistanceCm.toFixed(1)} cm` : "∞"}</strong></div>
              </div>
            </>
          )}
          {mode === "waves" && (
            <>
              <label className="s-range"><span>{say("Frequency", "Frequency")} <b>{frequency.toFixed(1)} Hz</b></span><input type="range" min={1} max={8} step={0.5} value={frequency} onChange={(e) => setFrequency(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Amplitude", "Amplitude")} <b>{amplitude}</b></span><input type="range" min={5} max={60} value={amplitude} onChange={(e) => setAmplitude(Number(e.target.value))} /></label>
              <label className="s-range"><span>{say("Wave mode", "Wave mode")}</span>
                <select value={waveMode} onChange={(e) => setWaveMode(e.target.value as "single" | "interference")}>
                  <option value="single">{say("Single wave", "Single wave")}</option>
                  <option value="interference">{say("Interference (two sources)", "Interference (two sources)")}</option>
                </select>
              </label>
              <p className="s-small">{say("Higher frequency = more oscillations. Interference shows constructive/destructive overlap.", "Zyada frequency = zyada oscillations. Interference constructive/destructive overlap dikhata hai.")}</p>
            </>
          )}
          {mode === "earth" && (
            <>
              <label className="s-range"><span>{say("City preset", "City preset")}</span>
                <select value={city} onChange={(e) => setCity(e.target.value as WeatherCityId)}>{WEATHER_CITIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
              </label>
              <div className="s-optics-readout">
                <div><span>{say("Temperature", "Temperature")}</span><strong>{Math.round(weather.temperatureC)}°C</strong></div>
                <div><span>{say("Rainfall", "Rainfall")}</span><strong>{weather.rainfallMm} mm</strong></div>
                <div><span>{say("Wind", "Wind")}</span><strong>{Math.round(weather.windKmh)} km/h</strong></div>
                <div><span>{say("Inflow factor", "Inflow factor")}</span><strong>{weatherFx.inflowMultiplier.toFixed(2)}x</strong></div>
              </div>
              <p className="s-small">{say("Earth-systems view uses bundled city climate data offline; live API is used in junior climate lab when available.", "Earth-systems view offline bundled climate data use karta hai; live API junior climate lab mein available hone par use hoti hai.")}</p>
            </>
          )}
        </div>
      </div>

      <div className="s-optics-chart">
        <strong>{mode === "earth" ? say("City climate telemetry (offline presets)", "City climate telemetry (offline presets)") : say("Live telemetry graph", "Live telemetry graph")}</strong>
        <div className="s-optics-chart-wrap">
          <ResponsiveContainer width="100%" height={240}>
            {mode === "earth" ? (
              <LineChart data={earthSamples} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                <XAxis dataKey="city" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="temp" stroke="#f97316" strokeWidth={2} dot={false} name="Temp °C" />
                <Line type="monotone" dataKey="rain" stroke="#38bdf8" strokeWidth={2} dot={false} name="Rain mm" />
                <Line type="monotone" dataKey="wind" stroke="#34d399" strokeWidth={2} dot={false} name="Wind km/h" />
                <Line type="monotone" dataKey="inflow" stroke="#a78bfa" strokeWidth={2} dot={false} name="Inflow x10" />
              </LineChart>
            ) : (
              <LineChart data={samples} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                <XAxis dataKey="x" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <ReferenceLine y={0} stroke="#94a3b8" />
                <Line type="monotone" dataKey="y" stroke="#38bdf8" strokeWidth={2} dot={false} name={say("Wave amplitude", "Wave amplitude")} />
                {waveMode === "interference" && <Line type="monotone" dataKey="y2" stroke="#f472b6" strokeWidth={1.5} dot={false} name={say("Source B", "Source B")} />}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
