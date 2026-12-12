import { motion, useReducedMotion } from "framer-motion";
import type { VisualLesson } from "./visualLessonModel";
export default function TopicDiagram({
  lesson,
  active,
  language,
  onStep,
}: {
  lesson: VisualLesson;
  active: number;
  language: "en" | "hi";
  onStep: (step: number) => void;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="s-topic-diagram">
      <svg
        viewBox="0 0 360 150"
        role="img"
        aria-label={`${lesson.title[language]} · ${lesson.labels[active][language]}`}
      >
        <defs>
          <marker
            id="topic-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 6 3 0 6" fill="none" stroke="currentColor" />
          </marker>
        </defs>
        <path
          d="M96 73h40m80 0h40"
          stroke="#8c9c99"
          strokeWidth="2"
          markerEnd="url(#topic-arrow)"
        />
        {[0, 1, 2].map((i) => (
          <motion.g
            key={i}
            initial={false}
            animate={{ opacity: active === i ? 1 : 0.48 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          >
            <rect
              x={16 + i * 120}
              y="28"
              width="88"
              height="88"
              rx="24"
              fill={active === i ? "#fef08a" : "#ecf3ef"}
              stroke={active === i ? "#172033" : "#adbdb8"}
              strokeWidth={active === i ? 2.5 : 1.5}
            />
            <g
              transform={`translate(${60 + i * 120} 71)`}
              stroke="#254c45"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {lesson.kind === "plant" ? (
                i === 0 ? (
                  <>
                    <circle r="12" fill="#f8d971" />
                    {[0, 45, 90, 135].map((a) => (
                      <path
                        key={a}
                        d="M0-18v-5M0 18v5"
                        transform={`rotate(${a})`}
                      />
                    ))}
                  </>
                ) : i === 1 ? (
                  <>
                    <path
                      d="M0 23V-5M0 5C-30 5-25-24 0-6M0 12C30 10 26-17 0-1"
                      fill="#ade4b7"
                    />
                    <path d="M-13 24h26" />
                  </>
                ) : (
                  <>
                    <path d="m-18-9 18-9 18 9v22L0 22l-18-9zM-18-9 0 0l18-9M0 0v22" />
                    <circle cx="20" cy="-20" r="6" />
                  </>
                )
              ) : lesson.kind === "circuit" ? (
                i === 0 ? (
                  <>
                    <path d="M-6-22v44M6-12v24M-24 0h18M6 0h18" />
                    <path d="M-15-16h8m-4-4v8" strokeWidth="1.5" />
                  </>
                ) : i === 1 ? (
                  <>
                    <path d="M-25 20v-40h50v40h-50M-8-20l15-10" />
                    <motion.circle
                      r="4"
                      fill="#4d9e8b"
                      animate={
                        reduce
                          ? {}
                          : {
                              cx: [-25, 25, 25, -25, -25],
                              cy: [-20, -20, 20, 20, -20],
                            }
                      }
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </>
                ) : (
                  <>
                    <path
                      d="M-10 9a18 18 0 1 1 20 0l-3 11H-7z"
                      fill={active === 2 ? "#ffe184" : "#dfe5df"}
                    />
                    <path d="M-6 25H6M-4 30h8M0 13V0l-7-6m7 6 7-6" />
                  </>
                )
              ) : lesson.kind === "gravity" ? (
                i === 0 ? (
                  <>
                    <circle r="18" fill="#243145" />
                    <ellipse
                      rx="26"
                      ry="8"
                      transform="rotate(-20)"
                      stroke="#d79f54"
                    />
                  </>
                ) : i === 1 ? (
                  <>
                    {[-20, -10, 0, 10, 20].map((y) => (
                      <path
                        key={y}
                        d={`M-28 ${y}Q0 ${y + 25} 28 ${y}`}
                        stroke="#7f83c0"
                      />
                    ))}
                  </>
                ) : (
                  <>
                    <circle r="12" fill="#243145" />
                    <path
                      d="M-29-20Q0-30 9-5T30 20"
                      stroke="#df9c2d"
                      strokeWidth="3"
                    />
                  </>
                )
              ) : lesson.kind === "water" ? (
                <>
                  <path
                    d="M0-26C-7-13-22-2-22 10a22 22 0 0 0 44 0C22-2 7-13 0-26Z"
                    fill={i === 1 ? "#e0f3fc" : "#9cdae8"}
                  />
                  {i === 1 ? (
                    <path d="M-9 9v-20m0 0-5 7m5-7 5 7M9 16V-4" />
                  ) : (
                    <path d="M-12 12q1 8 8 9" stroke="white" />
                  )}
                </>
              ) : lesson.kind === "balance" ? (
                <>
                  <path d="M-24 20h48M0 20v-38M-22-11h44M-18-11l-9 19h18zM18-11 9 8h18z" />
                  <text
                    x="0"
                    y="-25"
                    stroke="none"
                    fill="#254c45"
                    fontSize="10"
                    textAnchor="middle"
                  >
                    {["₹80", "₹90", "+₹10"][i]}
                  </text>
                </>
              ) : lesson.kind === "timeline" ? (
                <>
                  <rect
                    x="-18"
                    y="-24"
                    width="36"
                    height="48"
                    rx="4"
                    fill="#fffdf6"
                  />
                  <path d="M-10-11h20M-10-2h20M-10 7h13" />
                  {i === 1 && <circle cx="17" cy="13" r="9" fill="#e3f3e9" />}
                </>
              ) : (
                <>
                  <rect
                    x="-24"
                    y="-18"
                    width="48"
                    height="32"
                    rx="5"
                    fill="#e2eafa"
                  />
                  <path d="M-12 24h24M0 14v10" />
                  {i === 0 ? (
                    <path d="M-12-3h24M7-9l6 6-6 6" />
                  ) : i === 1 ? (
                    <path d="m-11-8-7 7 7 7m22-14 7 7-7 7M4-10-4 8" />
                  ) : (
                    <path d="m-10-2 7 7L11-9" />
                  )}
                </>
              )}
            </g>
            <text
              x={60 + i * 120}
              y="138"
              textAnchor="middle"
              fill="#526663"
              fontSize="9"
            >
              {language === "hi" ? "Stage" : "Stage"} {i + 1}
            </text>
          </motion.g>
        ))}
      </svg>
      <div
        className="s-topic-stage-labels"
        role="group"
        aria-label="Diagram stages"
      >
        {lesson.labels.map((label, i) => (
          <button key={i} aria-pressed={active === i} onClick={() => onStep(i)}>
            {label[language]}
          </button>
        ))}
      </div>
      <small>
        Concept schematic · not to scale. Select a stage to explore.
      </small>
    </div>
  );
}
