import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { VisualLesson } from "./visualLessonModel";

/** Trusted, chapter-specific vector scenes. AI content never supplies SVG. */
export default function TopicDiagram({
  lesson,
  active,
  language,
}: {
  lesson: VisualLesson;
  active: number;
  language: "en" | "hi";
}) {
  const reduced = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const loop = (duration = 3, delay = 0) => ({
    duration: reduced ? 0 : duration,
    delay: reduced ? 0 : delay,
    repeat: reduced ? 0 : Infinity,
    ease: "easeInOut" as const,
  });
  const water = lesson.kind === "water";
  return (
    <figure className={`s-story-scene s-scene-${lesson.kind}`}>
      <svg
        viewBox="0 0 640 320"
        role="img"
        aria-label={`${lesson.title[language]} — ${lesson.steps[active].title[language]}. ${lesson.labels[active][language]}`}
      >
        <defs>
          <linearGradient id={`${id}-sky`} x2="0" y2="1">
            <stop stopColor="#eef8ff" />
            <stop offset="1" stopColor="#e3f5e9" />
          </linearGradient>
          <linearGradient id={`${id}-water`} x2="0" y2="1">
            <stop stopColor="#7dd3fc" />
            <stop offset="1" stopColor="#38a1ce" />
          </linearGradient>
        </defs>
        <rect width="640" height="320" rx="28" fill={`url(#${id}-sky)`} />
        <circle cx="530" cy="90" r="70" fill="#fff7da" />
        <ellipse
          cx="316"
          cy="286"
          rx="210"
          ry="15"
          fill="#beddd4"
          opacity=".5"
        />
        {water ? (
          <>
            <path
              d="M205 146v108q0 21 25 21h180q25 0 25-21V146"
              fill="#f5fcff"
              stroke="#709cab"
              strokeWidth="4"
            />
            <path
              d="M208 217q35-12 70 0t70 0 84 0v37q0 18-24 18H230q-22 0-22-18z"
              fill={`url(#${id}-water)`}
            />
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.circle
                key={i}
                cx={248 + i * 35}
                cy="208"
                r={4 + (i % 2) * 2}
                fill="#b2e8f9"
                animate={
                  reduced ? {} : { cy: [208, 137], opacity: [0, 0.9, 0] }
                }
                transition={loop(3, i * 0.43)}
              />
            ))}
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M${274 + i * 45} 309q-14-10 0-20t0-20`}
                stroke="#f3a85b"
                strokeWidth="4"
                fill="none"
                animate={
                  reduced ? {} : { opacity: [0.3, 1, 0.3], y: [4, -4, 4] }
                }
                transition={loop(2, i * 0.2)}
              />
            ))}
            <rect
              x="187"
              y="108"
              width="267"
              height="19"
              rx="9"
              fill="#94bed5"
              stroke="#5688a3"
              strokeWidth="3"
            />
            <path
              d="M290 106v-9q0-10 10-10h40q10 0 10 10v9"
              fill="#c0deeb"
              stroke="#5688a3"
              strokeWidth="3"
            />
            {[0, 1, 2, 3].map((i) => (
              <motion.path
                key={i}
                d={`M${252 + i * 43} 131q-13 18 0 18t0-18`}
                fill="#38a9e0"
                animate={
                  reduced
                    ? { opacity: active > 0 ? 1 : 0.3 }
                    : {
                        y: active === 2 ? [0, 65] : [0, 2, 0],
                        scale:
                          active === 0 ? [0.35, 0.7, 0.35] : [0.65, 1, 0.65],
                        opacity: [0.4, 1, active === 2 ? 0 : 1],
                      }
                }
                transition={loop(3, i * 0.6)}
              />
            ))}
            <path
              d={
                active === 0
                  ? "M155 241h45"
                  : active === 1
                    ? "M478 119h-27"
                    : "M478 164h-59"
              }
              stroke="#dc9c47"
              strokeWidth="3"
              strokeDasharray="5 4"
            />
            <rect
              x={active === 0 ? 24 : 468}
              y={active === 0 ? 220 : active === 1 ? 96 : 149}
              width={active === 0 ? 132 : 148}
              height="42"
              rx="17"
              fill="#fff4c7"
              stroke="#eac66c"
            />
            <text
              x={active === 0 ? 90 : 542}
              y={active === 0 ? 246 : active === 1 ? 122 : 175}
              textAnchor="middle"
              fill="#755423"
              fontSize="15"
              fontWeight="700"
            >
              {language === "hi"
                ? ["Garam paani", "Thanda dhakkan", "Boond girti hai"][active]
                : ["Warm water", "Cool lid", "Droplets form"][active]}
            </text>
            <text
              x="320"
              y="48"
              textAnchor="middle"
              fill="#416d79"
              fontSize="16"
            >
              {language === "hi"
                ? "Adrishya water vapour → liquid boondein"
                : "Invisible water vapour → liquid droplets"}
            </text>
          </>
        ) : lesson.kind === "plant" ? (
          <>
            <circle cx="132" cy="83" r="36" fill="#ffce5f" />
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M165 ${95 + i * 15}l90 40`}
                stroke="#f0bb42"
                strokeWidth="5"
                strokeDasharray="8 12"
                animate={reduced ? {} : { strokeDashoffset: [0, -40] }}
                transition={loop(3)}
              />
            ))}
            <path
              d="M320 274V128M320 193q-102 0-91-73 91 0 91 73M320 165q100 0 88-72-88 0-88 72"
              fill="#78c998"
              stroke="#337d5a"
              strokeWidth="5"
            />
            <path
              d="m320 273-40 20m40-20 40 20"
              stroke="#96765d"
              strokeWidth="5"
            />
            <motion.g
              animate={reduced ? {} : { y: [0, -8, 0] }}
              transition={loop()}
            >
              <rect
                x="440"
                y="174"
                width="146"
                height="62"
                rx="20"
                fill="#fff4c7"
              />
              <text
                x="513"
                y="210"
                textAnchor="middle"
                fill="#5d623a"
                fontSize="17"
              >
                {
                  ["Sunlight energy", "Leaf makes sugar", "Food + oxygen"][
                    active
                  ]
                }
              </text>
            </motion.g>
            <text x="85" y="249" fill="#416d79" fontSize="16">
              Water + carbon dioxide
            </text>
            <path d="M247 248h57" stroke="#65a7d0" strokeWidth="4" />
          </>
        ) : lesson.kind === "circuit" ? (
          <>
            <path
              d="M181 232V100h287v132H181"
              stroke="#657b99"
              strokeWidth="8"
              fill="none"
            />
            <rect
              x="159"
              y="148"
              width="43"
              height="69"
              rx="9"
              fill="#a8c1f2"
            />
            <text
              x="180"
              y="177"
              textAnchor="middle"
              fontSize="24"
              fill="#334a6e"
            >
              +
            </text>
            <path d="M175 196h12" stroke="#334a6e" strokeWidth="3" />
            <circle
              cx="468"
              cy="121"
              r="45"
              fill={active > 0 ? "#fff0a4" : "#e0e9ee"}
              opacity=".8"
            />
            <circle
              cx="468"
              cy="121"
              r="25"
              fill={active > 0 ? "#ffcf65" : "#e4edf5"}
              stroke="#b58c4d"
              strokeWidth="3"
            />
            <path d="M457 145h22m-20 7h18" stroke="#657b99" strokeWidth="4" />
            <path
              d={active === 0 ? "M286 100l50-29" : "M286 100h50"}
              stroke="#3f866e"
              strokeWidth="7"
            />
            {active > 0 &&
              [0, 1, 2, 3].map((i) => (
                <motion.circle
                  key={i}
                  r="6"
                  fill="#f1ba46"
                  animate={
                    reduced
                      ? { cx: 220 + i * 48, cy: 232 }
                      : {
                          cx: [210, 468, 468, 181, 181, 210],
                          cy: [100, 100, 232, 232, 100, 100],
                        }
                  }
                  transition={loop(6, i * 1.5)}
                />
              ))}
            <text
              x="320"
              y="280"
              textAnchor="middle"
              fill="#416d79"
              fontSize="18"
            >
              {
                [
                  "Open switch: a break in the loop",
                  "Closed loop: current can flow",
                  "A complete path powers the bulb",
                ][active]
              }
            </text>
          </>
        ) : lesson.kind === "gravity" ? (
          <>
            {[120, 90, 62].map((r) => (
              <ellipse
                key={r}
                cx="320"
                cy="168"
                rx={r * 1.5}
                ry={r * 0.55}
                fill="none"
                stroke="#a39ad6"
                strokeWidth="3"
              />
            ))}
            <circle cx="320" cy="168" r="45" fill="#343c64" />
            <circle
              cx="320"
              cy="168"
              r="51"
              fill="none"
              stroke="#d7a5fc"
              strokeWidth="7"
            />
            <motion.path
              d="M50 110Q280 64 320 100T590 110"
              stroke="#f5c76c"
              strokeWidth="5"
              fill="none"
              strokeDasharray="12 8"
              animate={reduced ? {} : { strokeDashoffset: [0, -80] }}
              transition={loop(3)}
            />
            <text
              x="320"
              y="278"
              textAnchor="middle"
              fontSize="18"
              fill="#505678"
            >
              {
                [
                  "Mass shapes spacetime",
                  "Light follows a curved path",
                  "We observe a shifted image",
                ][active]
              }
            </text>
          </>
        ) : lesson.kind === "balance" ? (
          <>
            <rect
              x="133"
              y="115"
              width="166"
              height="142"
              rx="17"
              fill="#f4c9bd"
            />
            <path d="M122 116h188l-30-48H155z" fill="#eb9d92" />
            <text
              x="216"
              y="159"
              textAnchor="middle"
              fontSize="22"
              fill="#74504b"
            >
              ECO SHOP
            </text>
            <rect
              x="177"
              y="185"
              width="78"
              height="72"
              rx="6"
              fill="#fff5e1"
            />
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx={380 + i * 55}
                cy={215 - i * 20}
                r="24"
                fill="#f7d574"
                stroke="#d6af4c"
                strokeWidth="3"
                animate={reduced ? {} : { y: [0, -7, 0] }}
                transition={loop(2, i * 0.3)}
              />
            ))}
            <text
              x="440"
              y="124"
              textAnchor="middle"
              fontSize="22"
              fill="#755423"
            >
              {
                [
                  "Cost → price",
                  "Discount → revenue",
                  "Revenue − cost = profit",
                ][active]
              }
            </text>
          </>
        ) : lesson.kind === "timeline" ? (
          <>
            <path d="M100 215h440" stroke="#93afa6" strokeWidth="5" />
            {[0, 1, 2].map((i) => (
              <g key={i} opacity={i === active ? 1 : 0.45}>
                <circle cx={150 + i * 170} cy="215" r="10" fill="#478b79" />
                <rect
                  x={107 + i * 170}
                  y={80 + (i % 2) * 17}
                  width="86"
                  height="100"
                  rx="9"
                  fill={i === active ? "#ffe4ae" : "#f5efe0"}
                  stroke="#baa77d"
                  strokeWidth="3"
                />
                <path
                  d={`M${125 + i * 170} 115h48m-48 16h37m-37 16h42`}
                  stroke="#ae9666"
                  strokeWidth="3"
                />
                <text
                  x={150 + i * 170}
                  y="259"
                  textAnchor="middle"
                  fontSize="17"
                  fill="#48675c"
                >
                  {["Find evidence", "Compare sources", "Build a story"][i]}
                </text>
              </g>
            ))}
          </>
        ) : (
          <>
            <path
              d="M140 165h130m100 0h130"
              stroke="#7798b5"
              strokeWidth="5"
              strokeDasharray="8 8"
            />
            {[0, 1, 2].map((i) => (
              <motion.g
                key={i}
                animate={reduced ? {} : { y: [0, i === active ? -7 : 0, 0] }}
                transition={loop()}
              >
                <rect
                  x={80 + i * 180}
                  y="106"
                  width="120"
                  height="100"
                  rx="18"
                  fill={active === i ? "#d7ccf4" : "#d2e7f4"}
                  stroke="#7b88ad"
                  strokeWidth="3"
                />
                <text
                  x={140 + i * 180}
                  y="166"
                  textAnchor="middle"
                  fontSize="28"
                  fill="#506784"
                >
                  {["→", "{ }", "✓"][i]}
                </text>
                <text
                  x={140 + i * 180}
                  y="247"
                  textAnchor="middle"
                  fontSize="17"
                  fill="#506784"
                >
                  {["Input", "Process", "Output"][i]}
                </text>
              </motion.g>
            ))}
          </>
        )}
      </svg>
      <figcaption>
        <span className="s-scene-dot" />
        {lesson.labels[active][language]}
      </figcaption>
    </figure>
  );
}
