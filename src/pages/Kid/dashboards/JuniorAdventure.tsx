import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flag, Rocket } from 'lucide-react';

import {
  ContinueLearningCard,
  KidPage,
  Mascot,
  SectionTitle,
  WatchCtaCard,
  getContinueCourse,
  kidName,
  staggerItem,
  useKidAge,
} from '../parts';
import type { Module } from '../../../types';

/**
 * Class 1–5 — Junior Learning Adventure.
 * Colourful subject cards + a real "adventure trail" built from the
 * student's actual course modules (no fake progress).
 */

const SUBJECTS = [
  { emoji: '🧮', name: 'Mathematics', note: 'Numbers & fun puzzles', tint: '#fee2e2' },
  { emoji: '📚', name: 'English', note: 'Read, spell, write', tint: '#dbeafe' },
  { emoji: '📝', name: 'हिन्दी', note: 'पढ़ना और लिखना', tint: '#fef3c7' },
  { emoji: '🌿', name: 'EVS', note: 'Our wonderful world', tint: '#dcfce7' },
  { emoji: '🔬', name: 'Science', note: 'Curious experiments', tint: '#ede9fe' },
  { emoji: '💻', name: 'Computer', note: 'Click, type, create', tint: '#cffafe' },
];

export const JuniorAdventure = () => {
  const group = useKidAge();

  return (
    <KidPage>
      {/* Hero */}
      <Mascot
        emoji={group.emoji}
        message="Your learning adventure starts here — pick a subject!"
        name={kidName()}
        accent={group.accent}
      />

      {/* Subjects */}
      <div className="mt-7">
        <SectionTitle accent={group.accentDeep}>Pick your subject</SectionTitle>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {SUBJECTS.map((subject) => (
            <motion.div key={subject.name} variants={staggerItem}>
              <Link
                to="/kid/learn"
                className="flex h-full flex-col gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
              >
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl"
                  style={{ background: subject.tint }}
                  aria-hidden
                >
                  {subject.emoji}
                </span>
                <p className="mt-1 text-base font-black tracking-tight">{subject.name}</p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{subject.note}</p>
                <span
                  className="mt-auto inline-flex items-center gap-1 text-xs font-black"
                  style={{ color: group.accent }}
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Continue */}
      <div className="mt-7">
        <SectionTitle accent={group.accentDeep}>Keep your streak going</SectionTitle>
        <ContinueLearningCard />
      </div>

      {/* Adventure trail (real course modules) + watch CTA */}
      <div className="mt-7 grid gap-4 lg:grid-cols-2">
        <AdventureTrail accent={group.accent} accentDeep={group.accentDeep} />
        <WatchCtaCard title="Watch a lesson" blurb="Fun videos for every subject." />
      </div>
    </KidPage>
  );
};

/** Trail of the continue-course's real modules with completion ticks. */
function AdventureTrail({ accent, accentDeep }: { accent: string; accentDeep: string }) {
  const stats = useContinueStats();
  if (!stats) return null;
  return (
    <motion.div
      variants={staggerItem}
      className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900 sm:p-5"
    >
      <div className="mb-3 flex items-center gap-2">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accentDeep})` }}
          aria-hidden
        >
          <Flag className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-black">Adventure trail</p>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {stats.course.title}
          </p>
        </div>
      </div>
      <ol className="space-y-2.5">
        {stats.modules.map((mod, idx) => (
          <li key={mod.id} className="flex items-start gap-3">
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
              style={{ background: mod.done ? accent : '#cbd5e1' }}
              aria-hidden
            >
              {mod.done ? '✓' : idx + 1}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{mod.title}</p>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                {mod.done ? 'Completed' : 'Up next'}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <Link
        to="/kid/learn"
        className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold text-white"
        style={{ background: `linear-gradient(135deg, ${accent}, ${accentDeep})` }}
      >
        <Rocket className="h-4 w-4" aria-hidden /> Continue trail
      </Link>
    </motion.div>
  );
}

/* Real-data helper: continue course's modules with completion state */
function useContinueStats() {
  const stats = getContinueCourse();
  if (!stats) return null;
  const modules = (stats.course.modules as Module[]).map((m) => {
    const done = m.lessons.length > 0 && m.lessons.every((l) => l.completed);
    return { id: m.id, title: m.title, done };
  });
  return { course: stats.course, modules };
}

export default JuniorAdventure;
