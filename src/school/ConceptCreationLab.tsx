import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { Diamond, Leaf, Zap, Radio, ArrowUp, ArrowDown, Mic, MicOff, CloudSun, CloudRain, Wind, Thermometer, Send } from "lucide-react";
import { useSchool } from "./SchoolState";
import { useJourney } from "./useJourney";
import { axes } from "./data";
import ClassLivingWorld from "./ClassLivingWorld";
import {
  creationIdentity,
  defaultCreation,
  evaluateCreation,
} from "./creationModel";
import { RangeBubble } from "./SchoolVisuals";
import {
  WEATHER_CITIES,
  offlineWeatherSnapshot,
  fetchLiveWeather,
  type WeatherSnapshot,
  type WeatherCityId,
} from "./weatherModel";
import { parseVoiceIntent, describeIntent } from "./voiceIntentModel";

export default function ConceptCreationLab() {
  const { session, scores } = useSchool();
  const grade = session.grade;
  const hi = session.language === "hinglish";
  const say = (en: string, h: string) => (hi ? h : en);
  const { entries, add, warning } = useJourney(grade);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [input, setInput] = useState(defaultCreation);
  const [result, setResult] = useState<ReturnType<
    typeof evaluateCreation
  > | null>(null);
  const [running, setRunning] = useState(false);
  const [pulse, setPulse] = useState(0);
  const header = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduce = useReducedMotion();
  const [selectedStage, setSelectedStage] = useState<number | null>(null);
  const [city, setCity] = useState<WeatherCityId>("kota");
  const [liveWeather, setLiveWeather] = useState(false);
  const [weather, setWeather] = useState<WeatherSnapshot>(() => offlineWeatherSnapshot("kota"));
  const [weatherStatus, setWeatherStatus] = useState("");
  const [voiceText, setVoiceText] = useState("");
  const [voiceFeedback, setVoiceFeedback] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const earned = entries.some((e) => e.id === creationIdentity(grade));
  const currentStage =
    selectedStage ??
    (prediction === null ? 0 : !result ? 1 : result.safe ? 3 : 2);
  useEffect(() => setSelectedStage(null), [prediction, result, earned]);
  function goToStage(stage: number) {
    setSelectedStage(stage);
    const target = document.getElementById(`creation-${grade}-stage-${stage}`);
    target?.scrollIntoView({
      behavior: reduce ? "instant" : "smooth",
      block: "center",
    });
    target?.focus({ preventScroll: true });
  }
  const preview = evaluateCreation(grade, input);
  const index = grade - 6;
  const name = ["Sprout", "Spark", "Nova"][index];
  const Icon = [Leaf, Zap, Radio][index];
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!reduce)
        gsap.from("[data-mission-reveal]", {
          opacity: 0,
          y: 12,
          stagger: 0.08,
          duration: 0.4,
          clearProps: "all",
        });
    }, header);
    return () => ctx.revert();
  }, [grade, reduce]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!pulse) return;
    const reset = setTimeout(() => setPulse(0), 1800);
    return () => clearTimeout(reset);
  }, [pulse]);
  useEffect(() => {
    if (!liveWeather) {
      setWeather(offlineWeatherSnapshot(city));
      setWeatherStatus(say("Using bundled offline city weather.", "Bundled offline city weather use ho raha hai."));
      return;
    }
    const controller = new AbortController();
    setWeatherStatus(say("Loading live weather…", "Live weather load ho raha hai…"));
    fetchLiveWeather(city, controller.signal)
      .then((snapshot) => {
        setWeather(snapshot);
        setWeatherStatus(say(`Live weather loaded for ${snapshot.city}.`, `${snapshot.city} ka live weather load ho gaya.`));
      })
      .catch(() => {
        setWeather(offlineWeatherSnapshot(city));
        setWeatherStatus(say("Live weather unavailable — using bundled offline city data.", "Live weather unavailable — bundled offline city data use ho raha hai."));
      });
    return () => controller.abort();
  }, [city, liveWeather, hi]);
  function changed() {
    setPulse((p) => (p % 8) + 1);
    setResult(null);
  }
  function run() {
    setRunning(true);
    setResult(null);
    setPulse((p) => (p % 8) + 1);
    const outcome = evaluateCreation(grade, input);
    timer.current = setTimeout(
      () => {
        setRunning(false);
        setResult(outcome);
        if (outcome.safe)
          add(
            {
              kind: "experiment",
              title: `${name} · Mastery Crystal · +30 XP`,
              detail: `Class ${grade} Concept-to-Creation: successful simplified simulation. +30 practice XP and one decorative Mastery Crystal. Not validated mastery. Configuration: ${JSON.stringify(input)}`,
            },
            creationIdentity(grade),
          );
      },
      reduce ? 0 : 1800,
    );
  }
  function resetMission() {
    setInput(defaultCreation());
    setResult(null);
    setPrediction(null);
    setPulse(0);
    setVoiceFeedback(say("Mission reset. Try a new prediction.", "Mission reset. Nayi prediction try karo."));
  }
  function applyVoiceCommand(raw: string) {
    const command = raw.trim();
    if (!command) return;
    const intent = parseVoiceIntent(command);
    const feedback = describeIntent(intent, hi ? "hi" : "en");
    setVoiceFeedback(feedback);
    switch (intent.kind) {
      case "set_city":
        setCity(intent.cityId);
        break;
      case "toggle_live_weather":
        setLiveWeather((v) => !v);
        break;
      case "set_rainfall": {
        const rainfallMm = intent.level === "heavy" ? 18 : intent.level === "medium" ? 6 : 0.5;
        const condition = intent.level === "heavy" ? "storm" : intent.level === "medium" ? "rain" : "clear";
        setWeather((w) => ({ ...w, rainfallMm, condition, weatherCode: intent.level === "heavy" ? 95 : intent.level === "medium" ? 61 : 1, source: "offline", observedAt: new Date().toISOString() }));
        setLiveWeather(false);
        changed();
        break;
      }
      case "set_weather_mode": {
        const preset = intent.mode === "monsoon" ? { rainfallMm: 14, cloudCoverPct: 88, condition: "rain" as const, weatherCode: 63 } : intent.mode === "overcast" ? { rainfallMm: 1.2, cloudCoverPct: 76, condition: "cloudy" as const, weatherCode: 3 } : { rainfallMm: 0, cloudCoverPct: 15, condition: "clear" as const, weatherCode: 1 };
        setWeather((w) => ({ ...w, ...preset, source: "offline", observedAt: new Date().toISOString() }));
        setLiveWeather(false);
        changed();
        break;
      }
      case "set_temperature":
        setWeather((w) => ({ ...w, temperatureC: intent.valueC, source: "offline", observedAt: new Date().toISOString() }));
        setLiveWeather(false);
        changed();
        break;
      case "set_wind":
        setWeather((w) => ({ ...w, windKmh: intent.valueKmh, source: "offline", observedAt: new Date().toISOString() }));
        setLiveWeather(false);
        changed();
        break;
      case "run_simulation":
        if (prediction === null) setPrediction(1);
        setTimeout(() => run(), 0);
        break;
      case "reset_simulation":
        resetMission();
        break;
      case "set_circuit_load":
        if (grade === 8) {
          setWeather((w) => ({ ...w, rainfallMm: intent.mode === "double" ? 22 : 2, windKmh: intent.mode === "double" ? 42 : 12, condition: intent.mode === "double" ? "storm" : "cloudy", weatherCode: intent.mode === "double" ? 96 : 3, source: "offline", observedAt: new Date().toISOString() }));
          setLiveWeather(false);
          changed();
        }
        break;
      case "set_priority":
        if (grade === 8) {
          setInput((p) => {
            const priority = [intent.first, ...p.priority.filter((x) => x !== intent.first)];
            return { ...p, priority };
          });
          changed();
        }
        break;
      default:
        break;
    }
    if ("speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined") {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(feedback);
        u.lang = hi ? "hi-IN" : "en-IN";
        u.rate = 0.95;
        window.speechSynthesis.speak(u);
      } catch {
        // Text feedback remains visible.
      }
    }
  }
  function startVoiceListening() {
    const Ctor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Ctor) {
      setVoiceFeedback(say("Voice input is unavailable here. Use the text command box.", "Voice input yahan unavailable hai. Text command box use karo."));
      return;
    }
    try {
      recognitionRef.current?.abort?.();
      const rec = new Ctor();
      recognitionRef.current = rec;
      rec.lang = hi ? "hi-IN" : "en-IN";
      rec.continuous = false;
      rec.interimResults = false;
      rec.onresult = (event: any) => {
        const text = event?.results?.[0]?.[0]?.transcript?.slice(0, 160) || "";
        setVoiceText(text);
        setListening(false);
        if (text) applyVoiceCommand(text);
      };
      rec.onerror = () => { setListening(false); setVoiceFeedback(say("Microphone unavailable. Type the command instead.", "Mic unavailable. Command type kar do.")); };
      rec.onend = () => setListening(false);
      rec.start();
      setListening(true);
      setVoiceFeedback(say("Listening… try: “Set rainfall to heavy”.", "Sun raha hoon… try: “Rainfall heavy karo”."));
    } catch {
      setListening(false);
      setVoiceFeedback(say("Microphone could not start. Type the command instead.", "Mic start nahi hua. Command type kar do."));
    }
  }
  function stopVoiceListening() {
    recognitionRef.current?.abort?.();
    setListening(false);
  }
  const chapter = [
    "Science — Water & Environment",
    "Maths — Profit, Loss & Percentages",
    "Science — Force, Pressure & Smart Systems",
  ][index];
  const explanations = [
    [
      "All three safeguards opened the gates and alerted the village before the reservoir overflowed. This connects water storage and responsible water use to your school science.",
      "Teeno safeguards ne gate khola aur overflow se pehle village ko alert kiya. Yeh water storage aur zimmedaar water use ko school science se jodta hai.",
      "A missing safeguard left the village exposed to high water or a missed warning. Enable all three checks and connect the flow of water to safe storage.",
      "Ek safeguard missing tha, isliye paani ya warning ka risk raha. Teeno checks lagao aur water flow ko safe storage se jodo.",
    ],
    [
      "Your pricing covered production costs while keeping waste within the target and using eco-packaging. Revenue minus total cost is profit; discount and waste change that percentage story.",
      "Tumhari pricing ne cost cover ki, waste target mein raha aur eco-packaging bhi use hui. Revenue minus total cost profit hai; discount aur waste percentage ki kahaani badalte hain.",
      "This mix missed a profit, waste, or packaging target. Compare revenue with the cost of all 100 items—not only the items sold.",
      "Is mix mein profit, waste ya packaging target miss hua. Revenue ko saare 100 items ki cost se compare karo, sirf sold items se nahi.",
    ],
    [
      "The two available circuits supplied ICU care and then essential transit. This is a simplified engineering priority model; electrical load is an extension, not a direct force/pressure equivalence.",
      "Do available circuits ne pehle ICU aur phir zaroori transit ko power di. Yeh simplified engineering model hai; electrical load force/pressure ke barabar nahi hai.",
      "Limited supply reached lower-priority loads before one of the essential services. Put ICU first and Metro second to satisfy this mission’s safety policy.",
      "Limited supply essential service se pehle low-priority load tak pahunchi. Is mission ki safety policy ke liye ICU first aur Metro second rakho.",
    ],
  ];
  return (
    <motion.section
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className={`s-creation-lab s-creation-${grade}`}
      aria-label="Concept-to-Creation Skill Lab"
    >
      <ClassLivingWorld
        grade={grade}
        activityPulse={pulse}
        weather={weather}
        input={input}
        result={result}
        running={running}
        interactive
        label={`Class ${grade} 3D living world simulation`}
      />
      <div className="s-creation-content">
        <div ref={header} className="s-creation-header">
          <div data-mission-reveal className="s-eyebrow">
            FEATURE 01 / CONCEPT → CREATION · CLASS {grade}
          </div>
          <div data-mission-reveal className="s-creation-chapter">
            {chapter}
            <small>
              {say(
                "NCERT topic connection · edition sequencing may vary",
                "NCERT topic connection · edition ka order alag ho sakta hai",
              )}
            </small>
          </div>
          <h2 data-mission-reveal>
            {say(
              [
                "Smart Monsoon Dam & Flood Gate",
                "Eco-Startup Pricing & Waste Lab",
                "Smart City Power Grid",
              ][index],
              [
                "Smart Monsoon Dam aur Flood Gate",
                "Eco-Startup Pricing aur Waste Lab",
                "Smart City Power Grid",
              ][index],
            )}
          </h2>
          <p data-mission-reveal>
            {say(
              [
                "Water engineers combine sensors and warnings to protect communities.",
                "Entrepreneurs balance pricing, responsible materials and unsold stock.",
                "Grid engineers protect essential services when supply is limited.",
              ][index],
              [
                "Water engineers sensors aur warnings se logon ko safe rakhte hain.",
                "Entrepreneurs price, responsible material aur unsold stock ko balance karte hain.",
                "Grid engineers limited supply mein essential services ko protect karte hain.",
              ][index],
            )}
          </p>
        </div>
        <ol
          className="s-creation-steps grid grid-cols-4 gap-2"
          aria-label="Mission steps"
        >
          {[
            say("Predict", "Socho"),
            say("Build & test", "Banao aur test karo"),
            say("Understand", "Samjho"),
            say("Save your creation", "Creation save karo"),
          ].map((s, i) => (
            <li key={i}>
              <motion.button
                type="button"
                aria-current={currentStage === i ? "step" : undefined}
                disabled={
                  i === 1
                    ? prediction === null
                    : i === 2
                      ? !result
                      : i === 3
                        ? !earned
                        : false
                }
                onClick={() => goToStage(i)}
                whileTap={reduce ? {} : { scale: 0.98 }}
              >
                {currentStage === i && (
                  <motion.span
                    className="s-mission-active-step"
                    layoutId={`creationStep-${grade}`}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 350, damping: 32 }
                    }
                  />
                )}
                <span>
                  {i + 1}. {s}
                </span>
              </motion.button>
            </li>
          ))}
        </ol>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            className="s-mission-step-hint"
            key={currentStage}
            initial={reduce ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.15 }}
          >
            {
              [
                say(
                  "Make a prediction to unlock your workspace.",
                  "Prediction karke apna workspace unlock karo.",
                ),
                say(
                  "Adjust your design and run a safe simulation.",
                  "Design badlo aur safe simulation chalao.",
                ),
                say(
                  "Read your companion’s explanation before trying again.",
                  "Dobara try karne se pehle companion ka explanation padho.",
                ),
                say(
                  "Your successful creation reward is saved to your portfolio.",
                  "Tumhari successful creation ka reward portfolio mein saved hai.",
                ),
              ][currentStage]
            }
          </motion.p>
        </AnimatePresence>
        <div
          className="s-creation-glass"
          id={`creation-${grade}-stage-0`}
          tabIndex={-1}
        >
          <h3>
            1. {say("Predict like a scientist", "Scientist ki tarah socho")}
          </h3>
          <p>
            {say(
              [
                "What protects a village during heavy rain?",
                "Does a bigger discount always mean more profit?",
                "Who should get limited backup power first?",
              ][index],
              [
                "Heavy rain mein village ko kya protect karega?",
                "Kya bada discount hamesha zyada profit deta hai?",
                "Limited backup power pehle kisko milni chahiye?",
              ][index],
            )}
          </p>
          <div className="s-creation-predictions">
            {[
              say(
                ["Only a rain sensor", "Always", "EV chargers"][index],
                ["Sirf rain sensor", "Hamesha", "EV chargers"][index],
              ),
              say(
                [
                  "Sensors, gates AND a warning",
                  "No—cost and demand also matter",
                  "Hospital ICU",
                ][index],
                [
                  "Sensors, gates AUR warning",
                  "Nahi—cost aur demand bhi matter karti hain",
                  "Hospital ICU",
                ][index],
              ),
            ].map((text, i) => (
              <button
                key={i}
                aria-pressed={prediction === i}
                onClick={() => setPrediction(i)}
              >
                {text}
              </button>
            ))}
          </div>
          {prediction !== null && (
            <p role="status">
              {say(
                prediction === 1
                  ? "Good prediction. Now test the idea."
                  : "Let’s test your prediction and compare the evidence.",
                prediction === 1
                  ? "Achhi prediction. Ab idea test karo."
                  : "Prediction test karo aur evidence compare karo.",
              )}
            </p>
          )}
        </div>
        <AnimatePresence>
          {prediction !== null && (
            <motion.div
              className="s-creation-glass"
              id={`creation-${grade}-stage-1`}
              tabIndex={-1}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3>
                2.{" "}
                {say("Build, test, improve", "Banao, test karo, improve karo")}
              </h3>
              <p className="s-small">
                {say(
                  "Teaching simulation, not a real safety or business planning tool.",
                  "Learning simulation hai, real safety ya business planning tool nahi.",
                )}
              </p>

              <div className="s-climate-lab" aria-label={say("Live City Weather and Climate Lab", "Live City Weather and Climate Lab")}>
                <div className="s-climate-head">
                  <span className="s-eyebrow">{say("LIVE CITY WEATHER & CLIMATE LAB", "LIVE CITY WEATHER & CLIMATE LAB")}</span>
                  <label className="s-live-toggle">
                    <input type="checkbox" checked={liveWeather} onChange={(e) => setLiveWeather(e.target.checked)} />
                    <span>{liveWeather ? say("Live Open-Meteo", "Live Open-Meteo") : say("Offline preset", "Offline preset")}</span>
                  </label>
                </div>
                <div className="s-climate-cities" role="group" aria-label={say("City presets", "City presets")}>
                  {WEATHER_CITIES.map((c) => (
                    <button key={c.id} type="button" aria-pressed={city === c.id} onClick={() => setCity(c.id)}>{c.name}</button>
                  ))}
                </div>
                <div className="s-climate-readout" aria-live="polite">
                  <span><CloudSun size={15} /> {Math.round(weather.temperatureC)}°C</span>
                  <span><CloudRain size={15} /> {weather.rainfallMm.toFixed(1)} mm</span>
                  <span><Wind size={15} /> {Math.round(weather.windKmh)} km/h</span>
                  <span><Thermometer size={15} /> {weather.condition}</span>
                  <span className="s-climate-source">{weather.source === "live" ? say("Live", "Live") : say("Offline data", "Offline data")}</span>
                </div>
                <p className="s-small">{weatherStatus || say("Weather feeds the 3D world and simulation physics.", "Weather 3D world aur simulation physics ko feed karta hai.")}</p>
              </div>

              <div className="s-voice-sim" aria-label={say("Speak to Simulate", "Speak to Simulate")}>
                <div className="s-voice-sim-head">
                  <span className="s-eyebrow">{say("SPEAK-TO-SIMULATE · EN / HINGLISH", "SPEAK-TO-SIMULATE · EN / HINGLISH")}</span>
                  <small>{say("Try: “Set rainfall to heavy”, “Angle 60 degree karo”, “Run simulation”", "Try: “Rainfall heavy karo”, “Angle 60 degree”, “Run simulation”")}</small>
                </div>
                <div className="s-voice-sim-row">
                  <button type="button" className="s-voice-mic" aria-pressed={listening} aria-label={listening ? say("Stop listening", "Suno band karo") : say("Speak command", "Command bolo")} onClick={() => listening ? stopVoiceListening() : startVoiceListening()}>
                    {listening ? <MicOff size={16} /> : <Mic size={16} />}
                    {listening ? say("Listening…", "Sun raha…") : say("Speak", "Bolo")}
                  </button>
                  <input
                    value={voiceText}
                    onChange={(e) => setVoiceText(e.target.value)}
                    placeholder={say("Type a command…", "Command type karo…")}
                    aria-label={say("Simulation command", "Simulation command")}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); applyVoiceCommand(voiceText); } }}
                  />
                  <button type="button" className="s-button secondary" onClick={() => applyVoiceCommand(voiceText)}><Send size={14} /> {say("Apply", "Apply")}</button>
                  <button type="button" className="s-button secondary" onClick={run}>{say("Run", "Run")}</button>
                  <button type="button" className="s-text-button" onClick={resetMission}>{say("Reset", "Reset")}</button>
                </div>
                {voiceFeedback && <p role="status" className="s-voice-feedback">{voiceFeedback}</p>}
              </div>

              <fieldset disabled={running} className="s-creation-controls">
                <legend className="s-sr-only">
                  {say("Simulation settings", "Simulation settings")}
                </legend>
                {grade === 6 && (
                  <>
                    {[
                      say(
                        "IF rainfall > 80 mm → open spillway",
                        "AGAR rainfall > 80 mm → spillway kholo",
                      ),
                      say(
                        "IF dam level > 75% → open sluice gate",
                        "AGAR dam level > 75% → sluice gate kholo",
                      ),
                      say(
                        "IF village siren active → alert and evacuate",
                        "AGAR village siren active → alert aur evacuate karo",
                      ),
                    ].map((label, i) => (
                      <label className="s-creation-rule" key={i}>
                        <input
                          type="checkbox"
                          checked={input.rules[i]}
                          onChange={(e) => {
                            changed();
                            setInput((p) => ({
                              ...p,
                              rules: p.rules.map((v, j) =>
                                i === j ? e.target.checked : v,
                              ),
                            }));
                          }}
                        />
                        {label}
                      </label>
                    ))}
                  </>
                )}
                {grade === 7 && (
                  <>
                    {(
                      [
                        [
                          "price",
                          say("Item price (₹)", "Item price (₹)"),
                          10,
                          60,
                        ],
                        [
                          "packaging",
                          say(
                            "Eco-packaging per item (₹)",
                            "Har item ki eco-packaging (₹)",
                          ),
                          0,
                          8,
                        ],
                        [
                          "discount",
                          say("Discount (%)", "Discount (%)"),
                          0,
                          40,
                        ],
                      ] as const
                    ).map(([key, label, min, max]) => (
                      <label key={key} className="s-creation-slider">
                        {label}
                        <RangeBubble
                          value={String(input[key])}
                          min={min}
                          max={max}
                        >
                          <input
                            type="range"
                            min={min}
                            max={max}
                            value={input[key]}
                            onChange={(e) => {
                              changed();
                              setInput((p) => ({
                                ...p,
                                [key]: Number(e.target.value),
                              }));
                            }}
                          />
                        </RangeBubble>
                      </label>
                    ))}
                    <p>
                      {say(
                        "Batch: 100 items · base cost ₹8 each. Goal: profit > ₹0, waste ≤ 35 items, packaging ≥ ₹3/item. Demand is illustrative.",
                        "Batch: 100 items · base cost ₹8 each. Goal: profit > ₹0, waste ≤ 35 items, packaging ≥ ₹3/item. Demand illustrative hai.",
                      )}
                    </p>
                  </>
                )}
                {grade === 8 && (
                  <>
                    <p>
                      {say(
                        "Storm leaves two circuits. Policy: ICU first, Metro second. Reorder with the arrow buttons.",
                        "Storm ke baad do circuits bache. Policy: ICU first, Metro second. Arrow buttons se order badlo.",
                      )}
                    </p>
                    {input.priority.map((load, i) => (
                      <div className="s-creation-priority" key={load}>
                        <b>{i + 1}</b>
                        <span>
                          {hi
                            ? {
                                "Hospital ICU": "Hospital ICU",
                                "Metro Transit": "Metro seva",
                                Streetlights: "Streetlights",
                                "EV Chargers": "EV chargers",
                              }[load]
                            : load}
                        </span>
                        {[-1, 1].map((d) => (
                          <button
                            type="button"
                            key={d}
                            disabled={i + d < 0 || i + d > 3}
                            aria-label={`${d === -1 ? "Move up" : "Move down"} ${load}`}
                            onClick={() => {
                              changed();
                              setInput((p) => {
                                const priority = [...p.priority];
                                [priority[i], priority[i + d]] = [
                                  priority[i + d],
                                  priority[i],
                                ];
                                return { ...p, priority };
                              });
                            }}
                          >
                            {d === -1 ? (
                              <ArrowUp size={16} />
                            ) : (
                              <ArrowDown size={16} />
                            )}
                          </button>
                        ))}
                      </div>
                    ))}
                  </>
                )}
              </fieldset>
              <div
                className={`s-creation-simulation ${running ? "is-running" : ""}`}
                aria-label="Simulation visualization"
              >
                {grade === 6 ? (
                  <>
                    <div
                      className={`s-dam-tank ${result && !result.safe ? "is-overflow" : ""}`}
                    >
                      <div
                        style={{
                          height: `${result ? result.water : running ? 82 : 30}%`,
                        }}
                        className="s-dam-water"
                      />
                      <span>
                        {result
                          ? `${result.water}%`
                          : running
                            ? say("Storm arriving…", "Storm aa raha hai…")
                            : say("Reservoir ready", "Reservoir ready")}
                      </span>
                      <i className={running ? "s-siren-active" : ""} />
                      <b
                        className={`s-dam-gate ${result?.safe ? "is-open" : ""}`}
                        aria-hidden="true"
                      />
                    </div>
                    <p>
                      {result
                        ? say(
                            result.safe
                              ? "Gates open · village warned"
                              : "Overflow risk · check all safeguards",
                            result.safe
                              ? "Gates khule · village alerted"
                              : "Overflow risk · safeguards check karo",
                          )
                        : say(
                            "Forecast: 95 mm rain · reservoir crosses 75% · siren activates.",
                            "Forecast: 95 mm rain · reservoir 75% cross karta hai · siren active.",
                          )}
                    </p>
                  </>
                ) : grade === 7 ? (
                  <div className="s-creation-metrics">
                    <span>
                      {say("Crowd turnout", "Crowd turnout")}
                      <strong>{preview.sold}/100</strong>
                      <meter min="0" max="100" value={preview.sold} />
                    </span>
                    <span>
                      {say("Profit / loss", "Profit / loss")}
                      <strong>₹{preview.profit}</strong>
                      <small>
                        ₹{preview.revenue} − ₹{preview.cost}
                      </small>
                    </span>
                    <span>
                      {say("Unsold / waste", "Unsold / waste")}
                      <strong>{preview.waste}</strong>
                      <meter min="0" max="100" value={preview.waste} />
                    </span>
                  </div>
                ) : (
                  <div className="s-city-nodes">
                    {input.priority.map((load, i) => (
                      <span
                        key={load}
                        className={result && i < 2 ? "is-powered" : ""}
                      >
                        <Radio />
                        {hi
                          ? {
                              "Metro Transit": "Metro seva",
                              "Hospital ICU": "Hospital ICU",
                              Streetlights: "Streetlights",
                              "EV Chargers": "EV chargers",
                            }[load]
                          : load}
                        <small>
                          {result
                            ? say(
                                i < 2 ? "Powered" : "Shed",
                                i < 2 ? "Power ON" : "Power OFF",
                              )
                            : say("Awaiting storm", "Storm ka wait")}
                        </small>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <button className="s-button" disabled={running} onClick={run}>
                {running
                  ? say("Simulating…", "Simulation chal rahi hai…")
                  : say(
                      [
                        "Run Monsoon Simulation",
                        "Test Eco-Startup",
                        "Simulate Storm Surge",
                      ][index],
                      [
                        "Monsoon Simulation chalao",
                        "Eco-Startup test karo",
                        "Storm Surge simulate karo",
                      ][index],
                    )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.aside
          className="s-creation-companion s-creation-glass"
          id={`creation-${grade}-stage-2`}
          tabIndex={-1}
          animate={
            reduce
              ? {}
              : {
                  scale: running ? 1.025 : 1,
                  rotate: grade === 7 && pulse > 0 ? (pulse % 2 ? 1 : -1) : 0,
                  y: result ? -3 : 0,
                }
          }
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          aria-label={`${name} companion`}
        >
          <span className="s-companion-face">
            <Icon size={28} />
            <i />
            <i />
          </span>
          <div>
            <strong>
              {name} ·{" "}
              {say(
                ["Wonder Eco-Island", "Kinetic Foundry", "Future City Command"][
                  index
                ],
                ["Wonder Eco-Island", "Kinetic Foundry", "Future City Command"][
                  index
                ],
              )}
            </strong>
            <p role="status">
              {result
                ? explanations[index][result.safe ? (hi ? 1 : 0) : hi ? 3 : 2]
                : say(
                    "Make a prediction, change a setting, then compare the result. You can retry safely.",
                    "Prediction karo, setting badlo, phir result compare karo. Safe retry kar sakte ho.",
                  )}
            </p>
          </div>
        </motion.aside>
        <section
          className="s-creation-glass"
          id={`creation-${grade}-stage-3`}
          tabIndex={-1}
        >
          <h3>
            4. {say("Your Project Portfolio", "Tumhara Project Portfolio")}
          </h3>
          <p>
            <Diamond size={17} />{" "}
            {earned
              ? say(
                  "30 XP · 1 Mastery Crystal saved",
                  "30 XP · 1 Mastery Crystal saved",
                )
              : say(
                  "Complete a successful test to earn 30 XP and one Mastery Crystal.",
                  "Successful test complete karke 30 XP aur ek Mastery Crystal kamao.",
                )}
          </p>
          <small>
            {say(
              "Practice reward, not certified mastery. One reward per class; repeats never farm XP.",
              "Practice reward hai, certified mastery nahi. Har class mein ek reward; repeat se extra XP nahi.",
            )}
          </small>
          <svg
            className="s-creation-radar"
            viewBox="0 0 260 220"
            role="img"
            aria-label={say(
              "Six-axis creation practice radar",
              "Six-axis creation practice radar",
            )}
          >
            {[0.5, 1].map((scale) => (
              <polygon
                key={scale}
                points={axes
                  .map((_, i) => {
                    const a = (i * Math.PI) / 3 - Math.PI / 2;
                    return `${130 + Math.cos(a) * 75 * scale},${110 + Math.sin(a) * 75 * scale}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="#b9d5d1"
              />
            ))}
            <polygon
              points={axes
                .map((axis, i) => {
                  const gain =
                    earned && [0, grade === 7 ? 2 : 3].includes(i) ? 4 : 0;
                  const radius = Math.min(100, scores[axis] + gain) * 0.75;
                  const a = (i * Math.PI) / 3 - Math.PI / 2;
                  return `${130 + Math.cos(a) * radius},${110 + Math.sin(a) * radius}`;
                })
                .join(" ")}
              fill="var(--s-accent)"
              fillOpacity=".2"
              stroke="var(--s-accent)"
              strokeWidth="2"
            />
            {axes.map((axis, i) => {
              const a = (i * Math.PI) / 3 - Math.PI / 2;
              return (
                <text
                  key={axis}
                  x={130 + Math.cos(a) * 105}
                  y={114 + Math.sin(a) * 95}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#426069"
                >
                  {axis}
                </text>
              );
            })}
          </svg>
          <div
            className="s-creation-axis"
            aria-label="Six-axis creation practice signals"
          >
            {axes.map((axis, i) => {
              const gain = earned
                ? [6, 7, 8].includes(grade) &&
                  [0, grade === 7 ? 2 : 3].includes(i)
                  ? 4
                  : 0
                : 0;
              return (
                <label key={axis}>
                  {axis}
                  <meter
                    min="0"
                    max="100"
                    value={Math.min(100, scores[axis] + gain)}
                  />
                  <small>+{gain}</small>
                </label>
              );
            })}
          </div>
          <small>
            {say(
              "Existing interest signals + 4 illustrative practice points on Logic and Science (Finance in Class 7). Not an aptitude score.",
              "Existing interest signals + Logic aur Science par 4 illustrative practice points (Class 7 mein Finance). Aptitude score nahi.",
            )}
          </small>
          {warning && <p role="alert">{warning}</p>}
        </section>
      </div>
    </motion.section>
  );
}
