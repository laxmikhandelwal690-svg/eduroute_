import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mic, MicOff, Volume2, Sparkles } from "lucide-react";
import { useSchool } from "./SchoolState";
import {
  cachedLessons,
  chapterConnections,
  offlineVisualLesson,
  subjects,
  type LessonSubject,
} from "./visualLessonData";
import { validateVisualLesson, type VisualLesson } from "./visualLessonModel";
import { useBrowserTutor } from "./useBrowserTutor";
import TopicDiagram from "./TopicDiagram";
import ConceptCreationLab from "./ConceptCreationLab";
export default function JuniorTopicExplorer() {
  const { session, update } = useSchool();
  const language = session.language === "hinglish" ? "hi" : "en";
  const say = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [topic, setTopic] = useState("");
  const [subject, setSubject] = useState<LessonSubject>("Science");
  const [lesson, setLesson] = useState<VisualLesson>(
    cachedLessons[
      session.grade === 6 ? "water" : session.grade === 7 ? "plant" : "circuit"
    ],
  );
  const [source, setSource] = useState(
    "Offline-ready example · curated topic lesson",
  );
  const [mode, setMode] = useState<"learn" | "quiz">("learn");
  const [simulation, setSimulation] = useState(false);
  const [active, setActive] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [simple, setSimple] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const controller = useRef<AbortController | null>(null);
  const sequence = useRef(0);
  const lessonHeading = useRef<HTMLHeadingElement>(null);
  const tutor = useBrowserTutor();
  const reduced = useReducedMotion();
  useEffect(
    () => () => {
      sequence.current++;
      controller.current?.abort();
    },
    [],
  );
  function choose(next: VisualLesson, label: string) {
    tutor.stop();
    tutor.stopMic();
    setLesson(next);
    setMode("learn");
    setSimulation(false);
    setSource(label);
    setActive(0);
    setAnswer(null);
    setSimple(false);
  }
  function step(index: number) {
    tutor.stop();
    setActive(index);
    setSimple(false);
  }
  async function explain(value: string) {
    const prompt = value.trim().slice(0, 400);
    if (!prompt) return;
    controller.current?.abort();
    const id = ++sequence.current;
    const request = new AbortController();
    controller.current = request;
    const timeout = setTimeout(() => request.abort(), 7000);
    tutor.stop();
    tutor.stopMic();
    setBusy(true);
    setStatus("");
    setTopic(prompt);
    if (/hinglish|\bin hindi\b/i.test(prompt)) update({ language: "hinglish" });
    try {
      const response = await fetch("/api/school-visual-lesson", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: prompt, grade: session.grade }),
        signal: request.signal,
      });
      if (!response.ok) throw new Error("Unavailable");
      const data = await response.json();
      if (!validateVisualLesson(data.lesson)) throw new Error("Invalid lesson");
      if (sequence.current !== id) return;
      choose(data.lesson, "Live AI lesson · check facts; AI can make mistakes");
      setStatus("Your three-step visual lesson is ready.");
    } catch {
      if (sequence.current !== id) return;
      const cached = offlineVisualLesson(prompt);
      if (cached) {
        choose(cached, "Live AI unavailable · curated offline topic lesson");
        setStatus(
          `Showing the saved topic lesson: ${cached.title.en}. It may cover a narrower question than your request.`,
        );
      } else
        setStatus(
          "Live AI is unavailable and this topic has no saved lesson yet. Your previous lesson is unchanged. Try photosynthesis, circuits, black holes, water, discounts, historical evidence or algorithms.",
        );
    } finally {
      clearTimeout(timeout);
      if (sequence.current === id) setBusy(false);
    }
  }
  function chapter(
    chapterName: string,
    focus: string,
    key: keyof typeof cachedLessons | null,
  ) {
    controller.current?.abort();
    sequence.current++;
    setBusy(false);
    setTopic(focus);
    setStatus("");
    if (key) {
      choose(
        cachedLessons[key],
        `Curated chapter-topic connection: ${chapterName} · not a whole-chapter summary`,
      );
    } else void explain(`${chapterName}: ${focus}`);
  }
  useEffect(() => {
    tutor.stop();
  }, [language]);
  return (
    <section
      className="s-topic-explorer"
      aria-label="Ask Any Topic Visual and Voice Lab"
    >
      <header className="s-topic-header">
        <span className="s-eyebrow">SKILL LAB / ASK · SEE · UNDERSTAND</span>
        <h1>
          {say(
            "Big questions. Little lightbulb moments.",
            "Bade sawaal. Chhote lightbulb moments.",
          )}
        </h1>
        <p>
          {say(
            "Ask a topic, or pick a chapter connection. Buddy turns it into three visual steps.",
            "Topic poocho ya chapter connection chuno. Buddy teen visual steps mein samjhayega.",
          )}
        </p>
      </header>
      <form
        className="s-topic-prompt"
        onSubmit={(event) => {
          event.preventDefault();
          void explain(topic);
        }}
      >
        <label htmlFor="school-any-topic">
          {say("What are you curious about?", "Aaj kis baat ki curiosity hai?")}
        </label>
        <div>
          <input
            id="school-any-topic"
            maxLength={400}
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder={say(
              "How does a black hole bend light?",
              "Black hole light ko kaise modta hai?",
            )}
          />
          <button
            type="button"
            className="s-topic-mic"
            aria-label={
              tutor.listening ? "Stop voice input" : "Microphone voice input"
            }
            onClick={() =>
              tutor.listening
                ? tutor.stopMic()
                : tutor.startMic(language, setTopic)
            }
          >
            {tutor.listening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
          <button
            className="s-button"
            type="submit"
            disabled={!topic.trim() || busy}
          >
            <Sparkles size={15} />
            {busy
              ? say("Thinking…", "Soch raha hoon…")
              : say("Explain", "Samjhao")}
          </button>
        </div>
        <small>
          Topics are sent to the AI service only when you submit. Don’t include
          personal details. Voice input may use your browser’s online speech
          service; typing always works.
        </small>
      </form>
      <div
        className="s-topic-quick-chips"
        role="group"
        aria-label="Quick try topics"
      >
        {[
          "How does a black hole bend light?",
          "Explain photosynthesis in Hinglish",
          "How do electric circuits work?",
        ].map((text) => (
          <button key={text} disabled={busy} onClick={() => void explain(text)}>
            {text}
          </button>
        ))}
      </div>
      {(status || tutor.notice) && (
        <p role="status" className="s-topic-status">
          {status}
          {status && tutor.notice ? " · " : ""}
          {tutor.notice}
        </p>
      )}
      <div className="s-topic-workbench">
        <aside className="s-topic-chapters">
          <h2>{say("Chapter connections", "Chapter connections")}</h2>
          <p>
            Curated NCERT topic connections—not a complete syllabus. Titles
            below refer to familiar textbook editions; your school’s edition may
            differ. AI & Computing is enrichment.
          </p>
          <div
            role="group"
            aria-label="Chapter subjects"
            className="s-topic-subjects"
          >
            {subjects.map((item) => (
              <button
                key={item}
                aria-pressed={subject === item}
                onClick={() => setSubject(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="s-topic-chapter-list">
            {chapterConnections(session.grade, subject).map((item) => (
              <button
                key={item.chapter}
                onClick={() => chapter(item.chapter, item.focus, item.lesson)}
              >
                <strong>{item.chapter}</strong>
                <small>{item.focus}</small>
              </button>
            ))}
          </div>
        </aside>
        <article className="s-topic-lesson" aria-busy={busy}>
          <div className="s-story-header">
            <div>
              <span className="s-topic-source">{source}</span>
              <h2 ref={lessonHeading} className="text-2xl font-bold">
                {lesson.title[language]}
              </h2>
            </div>
            <div className="s-story-tools">
              <div
                className="s-story-language"
                role="group"
                aria-label="Lesson language"
              >
                {(
                  [
                    ["en", "English"],
                    ["hi", "Hinglish"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    aria-pressed={language === value}
                    onClick={() =>
                      update({
                        language: value === "hi" ? "hinglish" : "en",
                      })
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                className="s-story-listen"
                onClick={() =>
                  tutor.playing
                    ? tutor.stop()
                    : tutor.narrate(
                        lesson,
                        active,
                        language,
                        (index) => {
                          setActive(index);
                          setSimple(false);
                        },
                        true,
                      )
                }
              >
                <Volume2 size={18} />
                {tutor.playing
                  ? say("Stop listening", "Sunna roko")
                  : say("Listen to Step", "Step suno")}
              </button>
            </div>
          </div>
          <div className="s-story-modes" role="group" aria-label="Lesson mode">
            <button
              aria-pressed={mode === "learn"}
              onClick={() => {
                tutor.stop();
                setMode("learn");
              }}
            >
              1. {say("Visual Concept Animation", "Visual Concept Animation")}
            </button>
            <button
              aria-pressed={mode === "quiz"}
              onClick={() => {
                tutor.stop();
                setMode("quiz");
              }}
            >
              2. {say("Real-Life Challenge Quiz", "Real-Life Challenge Quiz")}
            </button>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
            >
              {mode === "learn" ? (
                <>
                  <div
                    className="s-story-progress"
                    role="group"
                    aria-label="Lesson steps"
                  >
                    {lesson.steps.map((item, i) => (
                      <button
                        key={i}
                        aria-label={`${say("Step", "Step")} ${i + 1}: ${item.title[language]}`}
                        aria-current={i === active ? "step" : undefined}
                        onClick={() => step(i)}
                      >
                        <span>{i + 1}</span>
                        <span>
                          {say("Step", "Step")} {i + 1} {say("of", "/")} 3
                        </span>
                      </button>
                    ))}
                  </div>
                  <TopicDiagram
                    lesson={lesson}
                    active={active}
                    language={language}
                  />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${lesson.title.en}-${active}-${language}`}
                      className="s-topic-step"
                      initial={reduced ? false : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.12 }}
                    >
                      <h3>
                        {active + 1}. {lesson.steps[active].title[language]}
                      </h3>
                      <p>{lesson.steps[active].explanation[language]}</p>
                    </motion.div>
                  </AnimatePresence>
                  <div className="s-topic-step-actions">
                    <button
                      onClick={() => {
                        tutor.pause();
                        setSimple(!simple);
                      }}
                      aria-expanded={simple}
                    >
                      💡{" "}
                      {say(
                        "Explain Simply (Analogy)",
                        "Aasaan misaal se samjhao",
                      )}
                    </button>
                    <button
                      disabled={active === 0}
                      onClick={() => step(active - 1)}
                    >
                      ← {say("Back", "Peechhe")}
                    </button>
                    <button
                      className="s-story-next"
                      onClick={() =>
                        active < 2
                          ? step(active + 1)
                          : (tutor.stop(), setMode("quiz"))
                      }
                    >
                      {active < 2
                        ? say("Next Step →", "Agla step →")
                        : say(
                            "Test Yourself on This Chapter →",
                            "Is chapter ka challenge →",
                          )}
                    </button>
                  </div>
                  {simple && (
                    <aside
                      className="s-topic-simple"
                      aria-label="Simple step analogy"
                    >
                      <strong>
                        {say("Think of it like this…", "Aise socho…")}
                      </strong>
                      <p>{lesson.steps[active].analogy[language]}</p>
                    </aside>
                  )}
                  {active < 2 && (
                    <button
                      className="s-story-test"
                      onClick={() => {
                        tutor.stop();
                        setMode("quiz");
                      }}
                    >
                      {say(
                        "Test Yourself on This Chapter →",
                        "Is chapter ka challenge →",
                      )}
                    </button>
                  )}
                  {((session.grade === 6 && lesson.kind === "water") ||
                    (session.grade === 7 && lesson.kind === "balance") ||
                    (session.grade === 8 && lesson.kind === "circuit")) && (
                    <div className="s-chapter-simulation">
                      <button
                        aria-expanded={simulation}
                        onClick={() => setSimulation(!simulation)}
                      >
                        {simulation ? "−" : "+"}{" "}
                        {say("Try it yourself: ", "Khud aazmao: ")}
                        {session.grade === 6
                          ? "Monsoon Dam & Flood Gates"
                          : session.grade === 7
                            ? "Eco-market pricing"
                            : "Smart power grid"}
                      </button>
                      {simulation && <ConceptCreationLab embedded />}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <fieldset className="s-topic-quiz">
                    <legend>
                      {say(
                        "Your real-life challenge",
                        "Tumhara real-life challenge",
                      )}
                    </legend>
                    <p>{lesson.quiz.question[language]}</p>
                    {lesson.quiz.options.map((option, i) => (
                      <button
                        type="button"
                        key={i}
                        aria-pressed={answer === i}
                        className={
                          answer === i
                            ? i === lesson.quiz.correct
                              ? "is-correct"
                              : "is-retry"
                            : ""
                        }
                        onClick={() => setAnswer(i)}
                      >
                        {option[language]}
                      </button>
                    ))}
                    {answer !== null && (
                      <p role="status">
                        <strong>
                          {answer === lesson.quiz.correct
                            ? say("That’s it! ", "Sahi! ")
                            : say("Not quite. ", "Thoda aur socho. ")}
                        </strong>
                        {lesson.quiz.explanation[language]}
                      </p>
                    )}
                    <small>
                      Practice only · no changes to existing quiz scores or
                      rewards.
                    </small>
                  </fieldset>
                  <button
                    className="s-story-test"
                    onClick={() => setMode("learn")}
                  >
                    ← {say("Back to the animation", "Animation par waapas")}
                  </button>
                </>
              )}
            </motion.div>
          </AnimatePresence>
          <small className="s-story-footnote">
            {say(
              "Concept model · not to scale. Browser voices depend on your device; text always works.",
              "Concept model · scale par nahi. Browser voice device par depend karti hai; text hamesha available hai.",
            )}
          </small>
        </article>
      </div>
    </section>
  );
}
