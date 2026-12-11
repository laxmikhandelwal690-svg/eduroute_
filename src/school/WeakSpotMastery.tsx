import { FlowStrip, AnimatedNumber } from "./SchoolVisuals";
import { useEffect, useRef, useState } from "react";
import { useSchool } from "./SchoolState";
import StreamSelector from "./StreamSelector";
import { diagnostic } from "./data";
import { examQuestions } from "./examData";
import { activeProfile } from "./journeyModel";
import { useJourney } from "./useJourney";
import { masteryContent, rootCauses, type RootCause } from "./masteryContent";
import {
  masteryAnalytics,
  practiceMarks,
  relevantToExam,
  redeem,
  statusOf,
  syncMastery,
  type MasteryRecord,
} from "./masteryModel";
const descriptions: Record<RootCause, string> = {
  "Conceptual Gap": "Didn't know the core law or rule",
  "Formula / Recall Slip": "Mixed up signs, units, a formula or an exception",
  "Calculation / Silly Error": "Right method, wrong arithmetic or execution",
  "Time-Trap / Guess": "Over 1.5× practice benchmark or guessed under pressure",
};
function originalChoice(record: MasteryRecord) {
  const q = examQuestions[record.stream].find(
    (q) => q.id === record.questionId,
  )!;
  return !record.answerKnown
    ? "Not recorded in this older attempt"
    : record.selected === null
      ? "Skipped / no answer"
      : q.options[record.selected];
}
function Fixer({
  record,
  onClose,
  onRedeem,
}: {
  record: MasteryRecord;
  onClose: () => void;
  onRedeem: (id: string, correct: boolean, elapsed: number) => void;
}) {
  const q = examQuestions[record.stream].find(
    (q) => q.id === record.questionId,
  )!;
  const content = masteryContent[q.id];
  const [step, setStep] = useState(1);
  const [micro, setMicro] = useState("");
  const [result, setResult] = useState("");
  const [variant] = useState(record.attempts % content.twins.length);
  const twin = content.twins[variant];
  const started = useRef(0);
  const locked = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.showModal();
    return () => {
      dialog.current?.close();
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="s-mastery-dialog"
      aria-labelledby="mastery-fixer-title"
      onCancel={onClose}
    >
      <div className="s-between">
        <span className="s-chip">
          {record.origin === "sample"
            ? "EXHIBITION SAMPLE"
            : "PERSONAL ACTIVITY"}{" "}
          · STEP {step}/3
        </span>
        <button
          className="s-button secondary"
          onClick={onClose}
          aria-label="Close mastery fixer"
        >
          Close
        </button>
      </div>
      <h2 id="mastery-fixer-title">
        {step === 1
          ? "Step 1 — Why You Missed It"
          : step === 2
            ? "Step 2 — 15-Second Micro-Concept Check"
            : "Step 3 — Twin-Concept Redemption"}
      </h2>
      <h3>{q.concept}</h3>
      {step === 1 && (
        <>
          <p>{q.prompt}</p>
          <div className="s-mastery-trap">
            <b>Your exact recorded choice</b>
            <p>{originalChoice(record)}</p>
          </div>
          <p>
            Correct answer: <b>{q.options[q.correct]}</b>
          </p>
          <p>
            Response: {Math.round(record.elapsedMs / 1000)}s · practice
            benchmark {q.target}s · time-trap threshold &gt;{q.target * 1.5}s
            {record.guessed ? " · marked guessed" : ""}.
          </p>
          <p>
            Suggested cause: {record.autoCause}
            {record.refinement
              ? ` · Your refinement: ${record.refinement}`
              : ""}
            . A choice and timer cannot prove why an error happened.
          </p>
          <div className="s-rule-card">
            <b>Core concept / formula</b>
            <p>{q.rule}</p>
          </div>
          <button className="s-button" onClick={() => setStep(2)}>
            Show the golden rule
          </button>
        </>
      )}
      {step === 2 && (
        <>
          <div className="s-golden-rule">
            <span className="s-eyebrow">
              ONE FORMULA / GOLDEN RULE · ~15 SECONDS
            </span>
            <h3>{q.rule}</h3>
          </div>
          <div className="s-mastery-trap">
            <b>Common Trap Alert</b>
            <p>{q.trap}</p>
          </div>
          <p>{content.micro}</p>
          <div className="s-choices">
            {content.choices.map((option, i) => (
              <button
                key={option}
                className="s-button secondary"
                onClick={() => {
                  if (i === content.correct) {
                    setStep(3);
                    started.current = Date.now();
                    setMicro("");
                  } else
                    setMicro(
                      "Re-read the golden rule. Check the condition and try again.",
                    );
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <p role="status">{micro}</p>
          <p className="s-small">
            Suggested reading time, not a forced countdown. The redemption timer
            starts only after this check.
          </p>
        </>
      )}
      {step === 3 && (
        <>
          <p>
            Fresh twin {variant + 1}/3 · same concept, different numbers or
            context. For time-trap items, answer within {q.target * 1.5}s.
          </p>
          <h4>{twin.prompt}</h4>
          <div className="s-choices">
            {twin.options.map((option, i) => (
              <button
                className="s-button secondary"
                disabled={!!result}
                key={option}
                onClick={() => {
                  if (locked.current) return;
                  locked.current = true;
                  const elapsed = Date.now() - started.current;
                  const correct = i === twin.correct;
                  const timed =
                    (record.refinement || record.autoCause) ===
                    "Time-Trap / Guess";
                  const passed =
                    correct && (!timed || elapsed <= q.target * 1500);
                  onRedeem(record.id, correct, elapsed);
                  setResult(
                    `${passed ? "Redemption passed." : "Needs Fix: " + (correct ? "Correct, but outside the time-trap limit." : "Review the method and try a new twin.")} ${twin.explanation}`,
                  );
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <p role="status">{result}</p>
          {result && (
            <>
              <p>
                Current state: <b>{statusOf(record, Date.now())}</b> ·{" "}
                {record.stage}/3 successful review stages. Early rehearsal does
                not advance spaced mastery.
              </p>
              <button className="s-button" onClick={onClose}>
                Back to notebook
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
export default function WeakSpotMastery() {
  const { session, setSession } = useSchool();
  const { entries } = useJourney(session.grade);
  const [now, setNow] = useState(Date.now());
  const [active, setActive] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [exam, setExam] = useState<keyof typeof practiceMarks>("JEE");
  const [drill, setDrill] = useState<{
    ids: string[];
    current: number;
    deadline: number;
    started: number;
    correct: number;
    variants: number[];
    done: boolean;
  } | null>(null);
  const [drillAnswer, setDrillAnswer] = useState<number | null>(null);
  const drillLock = useRef(false);
  const stream = session.stream;
  const demo = !activeProfile();
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    setActive(null);
    setDrill(null);
    setNotice("");
    setExam(
      stream === "Science" ? "JEE" : stream === "Commerce" ? "CA" : "CLAT",
    );
  }, [stream]);
  useEffect(() => {
    setSession((previous) => {
      const mastery = syncMastery(
        previous.mastery,
        stream,
        previous.sprintErrors,
        entries,
        demo,
        Date.now(),
      );
      return mastery === previous.mastery ? previous : { ...previous, mastery };
    });
  }, [stream, session.sprintErrors, entries, demo]);
  useEffect(() => {
    if (drill && !drill.done && now >= drill.deadline) {
      setDrill({ ...drill, done: true });
      setNotice("Drill time is up. Unanswered items remain Needs Fix.");
    }
  }, [now, drill]);
  const records = session.mastery.records.filter(
    (e) => e.stream === stream && relevantToExam(e.questionId, exam),
  );
  const marks = practiceMarks[exam];
  const analytics = masteryAnalytics(records, now, marks);
  const current = records.find((e) => e.id === active);
  const sampleCount = records.filter((e) => e.origin === "sample").length;
  function updateRecord(id: string, fn: (e: MasteryRecord) => MasteryRecord) {
    setSession((p) => ({
      ...p,
      mastery: {
        ...p.mastery,
        records: p.mastery.records.map((e) => (e.id === id ? fn(e) : e)),
      },
    }));
  }
  function answer(id: string, correct: boolean, elapsed: number) {
    const q = examQuestions[stream].find((q) => `${stream}:${q.id}` === id)!;
    const at = Date.now();
    setSession((p) => {
      const old = p.mastery.records.find((e) => e.id === id);
      if (!old) return p;
      const next = redeem(old, correct, elapsed, q.target, at);
      return {
        ...p,
        mastery: {
          ...p.mastery,
          records: p.mastery.records.map((e) => (e.id === id ? next : e)),
        },
        sprintErrors:
          old.origin === "sample"
            ? p.sprintErrors
            : p.sprintErrors.map((e) =>
                e.id === id
                  ? {
                      ...e,
                      stage: next.stage,
                      dueAt: next.dueAt,
                      resolvedAt: next.stage > 0 ? at : null,
                    }
                  : e,
              ),
      };
    });
    setNow(at);
  }
  function printSheet() {
    document.body.classList.add("school-print-errors");
    window.addEventListener(
      "afterprint",
      () => document.body.classList.remove("school-print-errors"),
      { once: true },
    );
    window.print();
  }
  const drillRecord = drill
    ? records.find((e) => e.id === drill.ids[drill.current])
    : undefined;
  const drillQuestion = drillRecord
    ? examQuestions[stream].find((q) => q.id === drillRecord.questionId)
    : undefined;
  const twin =
    drillRecord && drill
      ? masteryContent[drillRecord.questionId].twins[
          drill.variants[drill.current]
        ]
      : undefined;
  return (
    <section
      className="s-card s-mastery-engine"
      aria-label="Weak-Spot Mastery Engine"
    >
      <FlowStrip steps={["Spot the pattern", "Fix a twin", "Build mastery"]} />
      <div className="s-between">
        <span className="s-eyebrow">CLASS 11 · AUTO-ERROR NOTEBOOK</span>
        <span className="s-chip">WEAK-SPOT MASTERY ENGINE</span>
      </div>
      <h2>Turn mistakes into a recovery plan.</h2>
      <div className="s-mastery-selectors">
        {" "}
        <StreamSelector />
        <label className="s-field">
          Practice exam model
          <select
            aria-label="Practice exam model"
            disabled={!!drill && !drill.done}
            value={exam}
            onChange={(e) => {
              setExam(e.target.value as keyof typeof practiceMarks);
              setActive(null);
              setDrill(null);
            }}
          >
            {(stream === "Science"
              ? ["JEE", "NEET"]
              : stream === "Commerce"
                ? ["CA"]
                : ["CLAT"]
            ).map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </label>
      </div>{" "}
      <details className="s-context-help">
        <summary>Diagnosis, timing & exam-model guidance</summary>{" "}
        <p>
          Auto-diagnosis combines answer-choice patterns, skipped answers,
          confidence tags and response time. Suggestions are editable—not a
          psychological diagnosis. Time-Trap means &gt;1.5× the app’s
          illustrative practice benchmark, <b>not verified topper data</b>.
        </p>
        <p className="s-small">
          {exam} foundation practice · Science keeps JEE-only calculus and
          NEET-only genetics in their appropriate views. Other-path errors stay
          saved. The small original bank is not full-syllabus or official exam
          material.
        </p>
      </details>
      {sampleCount > 0 && (
        <details className="s-mastery-demo">
          <summary>
            {sampleCount} fictional samples · excluded from real scores
          </summary>
          <p>
            {sampleCount} clearly labelled exhibition samples are included
            below. They are fictional, are not added to sprint accuracy or
            College Bridge readiness, and can be removed.
          </p>
        </details>
      )}
      <div className="s-mastery-analytics">
        <div>
          <h3>Mistake Pattern Breakdown</h3>
          <p className="s-small">
            All {records.length} logged items in this stream, including samples.
            Percentages rounded independently.
          </p>
          {analytics.counts.map(({ cause, count, percent }, i) => (
            <div className={`s-cause-bar s-cause-${i}`} key={cause}>
              <div className="s-between">
                <span>{cause}</span>
                <b>
                  {percent}% ({count})
                </b>
              </div>
              <div
                role="meter"
                aria-label={cause}
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <span style={{ width: `${percent}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div>
          <div className="s-rule-card">
            <span className="s-eyebrow">POTENTIAL SCORE BOOST</span>
            <h2 aria-label={`+${analytics.boost} practice marks`}>
              +<AnimatedNumber value={analytics.boost} /> practice marks
            </h2>
            <p>
              Recoverable illustration across{" "}
              {analytics.active.filter((e) => e.wrong).length} missed Needs Fix
              items · {analytics.active.length} active weak spots in total.
            </p>
          </div>
          <p className="s-chip s-wrap">
            Top Chapter Bleeding Marks ·{" "}
            {analytics.top
              ? `${analytics.top[0]}: −${analytics.top[1]} practice marks`
              : "No missed Needs Fix chapter"}
          </p>
          <p className="s-small">
            {exam} practice-credit model: +{marks} per corrected miss. Excludes
            negative marking and correct-but-slow answers; CA paper schemes
            vary. Not an official score prediction. Reviewing items leave the
            active counter but are not yet mastered.
          </p>
        </div>
      </div>
      <div className="s-actions">
        <button
          className="s-button"
          disabled={!analytics.active.length || (!!drill && !drill.done)}
          onClick={() => {
            const ids = analytics.active.map((e) => e.id);
            const at = Date.now();
            const duration = analytics.active.reduce(
              (s, e) =>
                s +
                examQuestions[stream].find((q) => q.id === e.questionId)!
                  .target *
                  1500,
              0,
            );
            drillLock.current = false;
            setDrillAnswer(null);
            setDrill({
              ids,
              current: 0,
              started: at,
              deadline: at + duration,
              correct: 0,
              variants: analytics.active.map((e) => e.attempts % 3),
              done: false,
            });
            setActive(null);
            setNotice("");
          }}
        >
          Generate Custom Error Drill
        </button>
        <button
          className="s-button secondary"
          disabled={!records.length}
          onClick={printSheet}
        >
          Print Pre-Exam Error Cheat Sheet / PDF
        </button>
      </div>
      <p className="s-small">
        Sunday drill: one fresh twin per Needs Fix item, timed immediately.
        Unanswered items stay active. Each correct, timely response completes
        one review stage; it does not skip the 1/3/7-day spacing.
      </p>
      {demo && (
        <div className="s-actions">
          <button
            className="s-button secondary"
            onClick={() => {
              if (drill && !drill.done) {
                setNotice(
                  "Finish or stop the drill before changing sample data.",
                );
                return;
              }
              setSession((p) => {
                const cleared = {
                  records: p.mastery.records.filter(
                    (e) => e.stream !== stream || e.origin !== "sample",
                  ),
                  seeded: p.mastery.seeded.filter((s) => s !== stream),
                };
                const mastery = syncMastery(
                  cleared,
                  stream,
                  p.sprintErrors,
                  entries,
                  true,
                  Date.now(),
                );
                return { ...p, mastery };
              });
              setActive(null);
              setNotice(
                "Sample setup refreshed only where no personal attempts exist. Real mistakes were preserved.",
              );
            }}
          >
            Seed realistic sample mistakes
          </button>
          <button
            className="s-button secondary"
            disabled={!sampleCount || (!!drill && !drill.done)}
            onClick={() => {
              setSession((p) => ({
                ...p,
                mastery: {
                  ...p.mastery,
                  records: p.mastery.records.filter(
                    (e) => e.stream !== stream || e.origin !== "sample",
                  ),
                },
              }));
              setActive(null);
            }}
          >
            Remove exhibition samples
          </button>
        </div>
      )}
      {!records.length && (
        <p className="s-empty">
          No missed, guessed or &gt;1.5×-benchmark items yet. Complete a sprint
          or mark a solution as guessed. Personal profiles do not auto-seed
          fictional mistakes.
        </p>
      )}
      {drill && (
        <section
          className="s-drill s-custom-error-drill"
          aria-label="Sunday custom error drill"
        >
          <h3>Sunday Custom Error Drill</h3>
          <p role="timer">
            {Math.max(0, Math.ceil((drill.deadline - now) / 1000))}s remaining ·{" "}
            {drill.current}/{drill.ids.length} checked · {drill.correct} passed
          </p>
          {drill.done ? (
            <p role="status">
              Drill complete. {drill.correct}/{drill.ids.length} passed. The
              analytics and review states above have updated.
            </p>
          ) : drillRecord && drillQuestion && twin ? (
            <>
              <p>
                {drillQuestion.concept} · item {drill.current + 1}/
                {drill.ids.length}
              </p>
              <h4>{twin.prompt}</h4>
              <fieldset>
                <legend>Choose your drill answer</legend>
                {twin.options.map((o, i) => (
                  <label className="s-block" key={o}>
                    <input
                      type="radio"
                      name="mastery-drill-answer"
                      checked={drillAnswer === i}
                      onChange={() => setDrillAnswer(i)}
                    />
                    {o}
                  </label>
                ))}
              </fieldset>
              {drillAnswer === null ? (
                <button
                  className="s-button"
                  onClick={() =>
                    setNotice("Select an answer above to check this item.")
                  }
                  disabled
                >
                  Select an answer above
                </button>
              ) : null}
              <button
                className="s-button"
                disabled={drillAnswer === null}
                onClick={() => {
                  if (drillLock.current || Date.now() >= drill.deadline) return;
                  drillLock.current = true;
                  const elapsed = Date.now() - drill.started;
                  const correct = drillAnswer === twin.correct;
                  const passed =
                    correct &&
                    ((drillRecord.refinement || drillRecord.autoCause) !==
                      "Time-Trap / Guess" ||
                      elapsed <= drillQuestion.target * 1500);
                  answer(drillRecord.id, correct, elapsed);
                  setNotice(
                    `${passed ? "Passed" : "Needs another fix"}. ${twin.explanation}`,
                  );
                  const at = Date.now();
                  setDrill({
                    ...drill,
                    current: drill.current + 1,
                    correct: drill.correct + (passed ? 1 : 0),
                    started: at,
                    done: drill.current + 1 >= drill.ids.length,
                  });
                  setDrillAnswer(null);
                  drillLock.current = false;
                }}
              >
                Check & next drill item
              </button>
              <button
                className="s-button secondary"
                onClick={() => {
                  setDrill({ ...drill, done: true });
                  setNotice(
                    "Drill stopped. Unanswered items remain Needs Fix.",
                  );
                }}
              >
                Stop drill
              </button>
            </>
          ) : null}
        </section>
      )}
      <p role="status">{notice}</p>
      <div className="s-mastery-records">
        {records.map((record) => {
          const q = examQuestions[stream].find(
            (q) => q.id === record.questionId,
          )!;
          const status = statusOf(record, now);
          return (
            <article className="s-error" key={record.id}>
              <div className="s-between">
                <h3>{q.concept}</h3>
                <span
                  className={`s-chip ${status === "Mastered ✅" ? "green" : (record.refinement || record.autoCause) === "Conceptual Gap" ? "s-status-gap" : (record.refinement || record.autoCause) === "Time-Trap / Guess" ? "s-status-time" : ""}`}
                >
                  {status}
                </span>
              </div>
              <span className="s-eyebrow">
                {record.origin === "sample"
                  ? "FICTIONAL EXHIBITION SAMPLE"
                  : "PERSONAL ACTIVITY"}
                {record.demoAccelerated ? " · DEMO REVIEW CLOCK ADVANCED" : ""}
              </span>
              <p>
                Your choice: <b>{originalChoice(record)}</b>
              </p>
              <p>
                {Math.round(record.elapsedMs / 1000)}s / {q.target}s practice
                benchmark · Auto: {record.autoCause}
              </p>
              <fieldset
                className="s-refine-causes"
                disabled={!!drill && !drill.done}
              >
                <legend>1-click student refinement</legend>
                {rootCauses.map((cause) => (
                  <button
                    type="button"
                    className="s-button secondary"
                    aria-pressed={
                      (record.refinement || record.autoCause) === cause
                    }
                    title={descriptions[cause]}
                    key={cause}
                    onClick={() =>
                      updateRecord(record.id, (e) => ({
                        ...e,
                        refinement: cause,
                      }))
                    }
                  >
                    {cause}
                  </button>
                ))}
                {record.refinement && (
                  <button
                    className="s-text-button"
                    onClick={() =>
                      updateRecord(record.id, (e) => ({
                        ...e,
                        refinement: null,
                      }))
                    }
                  >
                    Use auto-diagnosis
                  </button>
                )}
              </fieldset>
              <p className="s-small">
                {descriptions[record.refinement || record.autoCause]} · Review
                stage {record.stage}/3 ·{" "}
                {status === "Needs Fix"
                  ? "Due now"
                  : `Next review ${new Date(record.dueAt).toLocaleString()}`}
              </p>
              <button
                className="s-button"
                disabled={!!drill && !drill.done}
                onClick={() => {
                  setActive(record.id);
                  setNotice("");
                }}
              >
                Fix This Error
              </button>
              {record.origin === "sample" &&
                record.stage > 0 &&
                record.dueAt > now &&
                record.stage < 3 && (
                  <button
                    className="s-button secondary"
                    disabled={!!drill && !drill.done}
                    onClick={() => {
                      updateRecord(record.id, (e) => ({
                        ...e,
                        dueAt: Date.now(),
                        demoAccelerated: true,
                      }));
                      setNow(Date.now());
                      setNotice(
                        "Exhibition sample only: next review unlocked now. Real reviews still use 1/3/7-day spacing.",
                      );
                    }}
                  >
                    Demo: unlock next review now
                  </button>
                )}
            </article>
          );
        })}
      </div>
      {current && (
        <Fixer
          key={current.id}
          record={current}
          onClose={() => setActive(null)}
          onRedeem={answer}
        />
      )}
      {session.errors.some((e) => e.stream === stream) && (
        <details>
          <summary>Earlier 3-question diagnostic history</summary>
          {session.errors
            .filter((e) => e.stream === stream)
            .map((e) => (
              <p key={e.id}>
                {diagnostic[e.stream][e.question].concept}:{" "}
                {e.fixed ? "Previously practised" : "Previously flagged"}
              </p>
            ))}
        </details>
      )}
      <section className="s-error-print-sheet">
        <h1>Pre-Exam Error Cheat Sheet · Class 11</h1>
        <p>
          {stream} · {exam} foundations ·{" "}
          {sampleCount
            ? "Includes labelled fictional exhibition samples."
            : "Personal activity only."}{" "}
          Root causes are suggestions; confirm current syllabus and official
          rules.
        </p>
        {records.map((record) => {
          const q = examQuestions[stream].find(
            (q) => q.id === record.questionId,
          )!;
          return (
            <article key={record.id}>
              <h2>
                {q.concept} · {statusOf(record, now)}
              </h2>
              <p>
                {record.origin === "sample" ? "SAMPLE" : "PERSONAL"} ·{" "}
                {record.refinement || record.autoCause} · Your choice:{" "}
                {originalChoice(record)}
              </p>
              <p>
                <b>Missed formula / rule:</b> {q.rule}
              </p>
              <p>
                <b>Trap alert:</b> {q.trap}
              </p>
            </article>
          );
        })}
        <footer>
          Original practice material, not official exam questions. No account
          identifiers printed. Correct-but-slow entries are timing risks, not
          proven lost marks.
        </footer>
      </section>
    </section>
  );
}
