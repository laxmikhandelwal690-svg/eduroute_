import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';

import { cn } from '../../utils/cn';
import { KID_COURSES } from './content/kidCourses';
import type { Course, Module } from '../../types';
import { getStudentPrefs } from '../../utils/studentPrefs';
import { ageGroupForClass, type AgeGroup } from '../../design/ageGroups';
import { getDisplayFirstName } from '../../utils/userProfile';

/* ------------------------------------------------------------------ */
/* Motion variants (reduced-motion safe: MotionConfig in main.tsx)     */
/* ------------------------------------------------------------------ */

export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 260, damping: 24 },
  },
};

/* ------------------------------------------------------------------ */
/* Age context helpers                                                 */
/* ------------------------------------------------------------------ */

export function useKidAge(): AgeGroup {
  const prefs = getStudentPrefs();
  return ageGroupForClass(prefs?.classLevel);
}

export function kidName(): string {
  return getDisplayFirstName() || 'Friend';
}

export function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

/* ------------------------------------------------------------------ */
/* Real data helpers (existing COURSES — no fake numbers)              */
/* ------------------------------------------------------------------ */

export type CourseStats = {
  course: Course;
  lessons: Module['lessons'];
  done: number;
  total: number;
  pct: number;
};

export function lessonStats(course: Course): Omit<CourseStats, 'course'> {
  const lessons = (course.modules as Module[]).flatMap((m) => m.lessons);
  const done = lessons.filter((l) => l.completed).length;
  return {
    lessons,
    done,
    total: lessons.length,
    pct: lessons.length ? Math.round((done / lessons.length) * 100) : 0,
  };
}

/** Kid course with the most progress that still has lessons left. */
export function getContinueCourse(): CourseStats | null {
  let finished: CourseStats | null = null;
  for (const course of KID_COURSES) {
    const stats = lessonStats(course);
    if (!stats.total) continue;
    const entry: CourseStats = { course, ...stats };
    if (stats.pct < 100) return entry;
    finished = entry;
  }
  return finished;
}

export function nextUncompletedLesson(): { course: Course; title: string; duration: string } | null {
  for (const course of KID_COURSES) {
    const { lessons } = lessonStats(course);
    const next = lessons.find((l) => !l.completed);
    if (next) return { course, title: next.title, duration: next.duration };
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Layout primitives                                                   */
/* ------------------------------------------------------------------ */

export function KidPage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className={cn('mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8', className)}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({
  children,
  accent,
  action,
}: {
  children: ReactNode;
  accent?: string;
  action?: ReactNode;
}) {
  return (
    <motion.div
      variants={staggerItem}
      className="mb-3 flex items-end justify-between gap-3"
    >
      <h2 className="text-lg font-black tracking-tight sm:text-xl" style={{ color: accent }}>
        {children}
      </h2>
      {action}
    </motion.div>
  );
}

export function KidCard({
  children,
  className,
  accent,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  accent?: boolean;
  hover?: boolean;
}) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={hover ? { y: -4 } : undefined}
      className={cn(
        'rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900',
        accent && 'relative overflow-hidden',
        className,
      )}
    >
      {accent && (
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1"
          style={{ background: `linear-gradient(90deg, var(--kid-accent), var(--kid-accent-deep))` }}
        />
      )}
      {children}
    </motion.div>
  );
}

export function ProgressBar({ pct, barColor }: { pct: number; barColor?: string }) {
  const reduce = useReducedMotion();
  const safe = Math.max(0, Math.min(100, pct));
  return (
    <div
      className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10"
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full rounded-full"
        style={{ background: barColor || 'var(--kid-accent, #6366f1)' }}
        initial={reduce ? { width: `${safe}%` } : { width: 0 }}
        animate={{ width: `${safe}%` }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
    </div>
  );
}

export function StatTile({
  emoji,
  value,
  label,
  tint,
}: {
  emoji: string;
  value: ReactNode;
  label: string;
  tint?: string;
}) {
  return (
    <motion.div
      variants={staggerItem}
      className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-slate-900"
    >
      <div
        className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl text-lg"
        style={{ background: tint || 'var(--kid-accent-soft, #eef2ff)' }}
        aria-hidden
      >
        {emoji}
      </div>
      <p className="text-2xl font-black tracking-tight">{value}</p>
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Mascot + decorative floating shapes                                 */
/* ------------------------------------------------------------------ */

export function Mascot({
  emoji,
  message,
  name,
  accent,
}: {
  emoji: string;
  message: string;
  name?: string;
  accent?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={staggerItem}
      className="flex items-center gap-4"
    >
      <motion.span
        className="text-6xl sm:text-7xl"
        aria-hidden
        animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {emoji}
      </motion.span>
      <div
        className="relative rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-white/10 dark:bg-slate-900"
        style={{ borderColor: accent ? `${accent}55` : undefined }}
      >
        <p className="text-sm font-bold sm:text-base">
          {greeting()}, {name || kidName()}! <span className="font-medium text-slate-500 dark:text-slate-400">{message}</span>
        </p>
      </div>
    </motion.div>
  );
}

export function FloatShape({
  emoji,
  className,
  delay = 0,
}: {
  emoji: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <span
      aria-hidden
      className={cn('pointer-events-none absolute select-none text-3xl opacity-70', className)}
    >
      <motion.span
        className="block"
        animate={reduce ? undefined : { y: [0, -16, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        {emoji}
      </motion.span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Continue-learning card (real lesson completion from COURSES)        */
/* ------------------------------------------------------------------ */

export function ContinueLearningCard({ compact = false }: { compact?: boolean }) {
  const stats = getContinueCourse();
  if (!stats) return null;
  return (
    <motion.div
      variants={staggerItem}
      className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900"
    >
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-1.5"
        style={{ background: 'linear-gradient(180deg, var(--kid-accent), var(--kid-accent-deep))' }}
      />
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex min-w-0 items-center gap-4">
          <img
            src={stats.course.thumbnail}
            alt=""
            className="h-16 w-24 shrink-0 rounded-xl object-cover"
            loading="lazy"
          />
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Continue learning
            </p>
            <p className="truncate text-base font-black tracking-tight">{stats.course.title}</p>
            <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {stats.done}/{stats.total} lessons · {stats.pct}%
            </p>
          </div>
        </div>
        <div className="w-full sm:w-48">
          <ProgressBar pct={stats.pct} />
          <Link
            to="/kid/learn"
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, var(--kid-accent), var(--kid-accent-deep))' }}
          >
            {stats.pct > 0 ? 'Keep going' : 'Start learning'}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
      {!compact && stats.pct > 0 && (
        <div className="border-t border-slate-100 px-4 py-3 dark:border-white/5 sm:px-5">
          <p className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden />
            Next up: {stats.lessons.find((l) => !l.completed)?.title || 'all lessons complete!'}
          </p>
        </div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Watch-lesson CTA                                                    */
/* ------------------------------------------------------------------ */

export function WatchCtaCard({ title = 'Video lessons', blurb = 'Watch, listen and learn with video.' }: { title?: string; blurb?: string }) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -4 }}
      className="flex items-center justify-between gap-4 rounded-2xl p-4 text-white shadow-md sm:p-5"
      style={{ background: 'linear-gradient(135deg, var(--kid-accent), var(--kid-accent-deep))' }}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20" aria-hidden>
          <PlayCircle className="h-6 w-6" />
        </span>
        <div>
          <p className="font-black">{title}</p>
          <p className="text-xs font-medium text-white/85">{blurb}</p>
        </div>
      </div>
      <Link
        to="/kid/videos"
        className="rounded-xl bg-white/20 px-4 py-2 text-sm font-bold transition hover:bg-white/30"
        aria-label={`Open ${title}`}
      >
        Watch
      </Link>
    </motion.div>
  );
}
