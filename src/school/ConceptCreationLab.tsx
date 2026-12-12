import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { Diamond, Leaf, Zap, Radio, ArrowUp, ArrowDown } from "lucide-react";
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
      <ClassLivingWorld grade={grade} activityPulse={pulse} />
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
