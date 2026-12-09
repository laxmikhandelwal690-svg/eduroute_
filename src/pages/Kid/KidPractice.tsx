import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Sparkles, Target, XCircle } from 'lucide-react';

import { KID_QUIZZES } from './content/kidQuizzes';
import {
  KidPage,
  SectionTitle,
  staggerItem,
  useKidAge,
} from './parts';
import { awardKidAction, celebrate } from '../../utils/kidRewards';

/**
 * Kid section — Practice.
 * Runs the platform's REAL quiz banks with an age-friendly runner:
 * one question at a time, instant feedback, celebration + stars on finish.
 */

type Runner = {
  id: string;
  index: number;
  picked: string | null;
  score: number;
  answered: boolean;
};

export const KidPractice = () => {
  const group = useKidAge();
  const reduce = useReducedMotion() ?? false;
  const [runner, setRunner] = useState<Runner | null>(null);
  const [finished, setFinished] = useState<{ id: string; score: number; total: number } | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  // Kid-only quizzes, filtered to this age group — never college assessments.
  const quizzes = useMemo(
    () => KID_QUIZZES.filter((q) => q.ageGroups.includes(group.key)),
    [group.key],
  );
  const questions = useMemo(
    () => (runner ? KID_QUIZZES.find((q) => q.id === runner.id)?.bank ?? [] : []),
    [runner],
  );

  const start = (id: string) => {
    setFinished(null);
    setRunner({ id, index: 0, picked: null, score: 0, answered: false });
  };

  const pick = (option: string) => {
    if (!runner || runner.answered) return;
    const correct = questions[runner.index]?.correctAnswer;
    const isRight = option === correct;
    setRunner({ ...runner, picked: option, answered: true, score: runner.score + (isRight ? 1 : 0) });
  };

  const next = () => {
    if (!runner) return;
    if (runner.index + 1 >= questions.length) {
      const total = questions.length;
      const score = runner.score;
      const pct = total ? Math.round((score / total) * 100) : 0;
      const gained = awardKidAction(pct === 100 ? 'perfect-quiz' : 'quiz', Math.max(2, Math.round(pct / 10)));
      if (pct >= 70) celebrate(reduce);
      setFlash(`+${gained.starsGained} stars earned!`);
      setFinished({ id: runner.id, score, total });
      setRunner(null);
      window.setTimeout(() => setFlash(null), 3200);
      return;
    }
    setRunner({ ...runner, index: runner.index + 1, picked: null, answered: false });
  };

  const active = runner ? quizzes.find((q) => q.id === runner.id) : null;
  const question = runner ? questions[runner.index] : null;

  return (
    <KidPage>
      {/* Header */}
      <motion.div variants={staggerItem} className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Practice</h1>
          <p className="mt-1 text-sm font-semibold" style={{ color: group.accent }}>
            <Target className="mr-1 inline h-4 w-4" aria-hidden />
            Quizzes with instant feedback — earn stars!
          </p>
        </div>
        {flash && (
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-full bg-amber-100 px-4 py-2 text-sm font-black text-amber-700 shadow"
          >
            {flash}
          </motion.span>
        )}
      </motion.div>

      {/* Quiz runner */}
      <AnimatePresence mode="wait">
        {runner && question && (
          <motion.div
            key="runner"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mt-6"
          >
            {/* Progress dots */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-black" style={{ color: group.accent }}>
                {active?.title}
              </p>
              <div className="flex gap-1.5" aria-label={`Question ${runner.index + 1} of ${questions.length}`}>
                {questions.map((_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-full transition-colors"
                    style={{
                      background:
                        i < runner.index
                          ? '#10b981'
                          : i === runner.index
                            ? group.accent
                            : 'rgba(148,163,184,.35)',
                    }}
                  />
                ))}
              </div>
            </div>

            <motion.div
              key={runner.index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900 sm:p-7"
            >
              <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                Question {runner.index + 1} / {questions.length}
              </p>
              <h2 className="mt-2 text-lg font-black leading-snug sm:text-xl">{question.question}</h2>

              <div className="mt-5 grid gap-3">
                {question.options.map((option) => {
                  const isPicked = runner.picked === option;
                  const isCorrect = option === question.correctAnswer;
                  let cls =
                    'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200';
                  if (runner.answered && isCorrect)
                    cls = 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300';
                  else if (runner.answered && isPicked)
                    cls = 'border-red-300 bg-red-50 text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300';
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={runner.answered}
                      onClick={() => pick(option)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-bold transition sm:text-base ${cls}`}
                    >
                      <span>{option}</span>
                      {runner.answered && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-hidden />
                      )}
                      {runner.answered && isPicked && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-red-400" aria-hidden />
                      )}
                    </button>
                  );
                })}
              </div>

              {runner.answered && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 flex items-center justify-between gap-3"
                >
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                    {runner.picked === question.correctAnswer ? '🎉 Correct!' : `Answer: ${question.correctAnswer}`}
                  </p>
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex items-center gap-1.5 rounded-xl px-5 py-3 text-sm font-black text-white shadow-md"
                    style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
                  >
                    {runner.index + 1 >= questions.length ? 'See results' : 'Next question'}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}

        {/* Results */}
        {finished && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-slate-900"
          >
            <motion.span
              className="text-6xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 12 }}
              aria-hidden
            >
              {finished.score === finished.total ? '🏆' : finished.score / finished.total >= 0.7 ? '🎉' : '💪'}
            </motion.span>
            <h2 className="mt-3 text-2xl font-black">
              {finished.score} / {finished.total} correct
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
              {finished.score === finished.total
                ? 'Perfect score! You are a superstar.'
                : finished.score / finished.total >= 0.7
                  ? 'Great job — keep practising to hit 100%!'
                  : 'Good try! Every attempt makes you stronger.'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => start(finished.id)}
                className="rounded-xl px-5 py-3 text-sm font-black text-white shadow-md"
                style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
              >
                Try again
              </button>
              <button
                type="button"
                onClick={() => setFinished(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-black dark:border-white/10"
              >
                All quizzes
              </button>
            </div>
          </motion.div>
        )}

        {/* Catalog */}
        {!runner && !finished && (
          <motion.div key="catalog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
            <SectionTitle accent={group.accentDeep}>Pick a quiz</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {quizzes.map((quiz) => (
                <motion.div
                  key={quiz.id}
                  variants={staggerItem}
                  whileHover={{ y: -4 }}
                  className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900"
                >
                  <span
                    className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-white"
                    style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
                    aria-hidden
                  >
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <p className="text-base font-black leading-snug">{quiz.title}</p>
                  <p className="mt-1 text-xs font-bold text-slate-400">
                    {quiz.category} · {quiz.level}
                  </p>
                  <p className="mt-2 flex items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span>{quiz.bank.length} questions</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden /> {quiz.time}
                    </span>
                    <span>⭐ {quiz.points}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => start(quiz.id)}
                    className="mt-4 rounded-xl px-4 py-2.5 text-sm font-black text-white shadow-md transition hover:opacity-90"
                    style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
                  >
                    Start quiz
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </KidPage>
  );
};

export default KidPractice;
