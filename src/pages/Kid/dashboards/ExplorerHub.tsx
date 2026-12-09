import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { CalendarCheck, PlayCircle, Sparkles, BookOpen } from 'lucide-react';

import {
  ContinueLearningCard,
  KidPage,
  ProgressBar,
  SectionTitle,
  StatTile,
  getContinueCourse,
  greeting,
  kidName,
  staggerItem,
  useKidAge,
} from '../parts';

/**
 * Class 6–8 — Modern Explorer.
 * A premium widget grid: energetic, structured, with real progress
 * bars computed from the student's actual lesson completion.
 */

const SUBJECT_ROWS = [
  { emoji: '📐', name: 'Mathematics', tint: '#e0f2fe' },
  { emoji: '🔬', name: 'Science', tint: '#dcfce7' },
  { emoji: '📖', name: 'English', tint: '#fef3c7' },
  { emoji: '📝', name: 'हिन्दी', tint: '#fee2e2' },
  { emoji: '🌍', name: 'Social Science', tint: '#ede9fe' },
  { emoji: '💻', name: 'Computer Science', tint: '#cffafe' },
];

export const ExplorerHub = () => {
  const group = useKidAge();
  const stats = getContinueCourse();

  return (
    <KidPage>
      {/* Header row */}
      <motion.div
        variants={staggerItem}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{greeting()},</p>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
            {kidName()} <span aria-hidden>{group.emoji}</span>
          </h1>
          <p className="mt-1 text-sm font-semibold" style={{ color: group.accent }}>
            {group.label} · {group.tagline}
          </p>
        </div>
        <span
          className="inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-black text-white shadow-md"
          style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
        >
          <Sparkles className="h-4 w-4" aria-hidden /> Explorer mode
        </span>
      </motion.div>

      {/* Stat tiles (real lesson data) */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile emoji="🎓" value={stats ? `${stats.pct}%` : '0%'} label="Course progress" />
        <StatTile emoji="✅" value={stats?.done ?? 0} label="Lessons completed" />
        <StatTile emoji="🎬" value={stats?.total ?? 0} label="Lessons in path" />
        <StatTile emoji="📚" value="6" label="School subjects" />
      </div>

      {/* Main widgets */}
      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionTitle accent={group.accentDeep}>Continue learning</SectionTitle>
          <ContinueLearningCard />
        </div>

        <div>
          <SectionTitle accent={group.accentDeep}>Quick actions</SectionTitle>
          <motion.div variants={staggerItem} className="space-y-3">
            <QuickAction
              to="/kid/learn"
              icon={<BookOpen className="h-5 w-5" />}
              title="Start learning"
              note="Subjects, notes & courses"
              tint={group.accentSoft}
              accent={group.accent}
            />
            <QuickAction
              to="/kid/videos"
              icon={<PlayCircle className="h-5 w-5" />}
              title="Video lessons"
              note="Watch explanations"
              tint={group.accentSoft}
              accent={group.accent}
            />
            <QuickAction
              to="/kid/learn"
              icon={<CalendarCheck className="h-5 w-5" />}
              title="Weekly focus"
              note="Finish 2 lessons this week"
              tint={group.accentSoft}
              accent={group.accent}
            />
          </motion.div>
        </div>
      </div>

      {/* Subjects + module progress */}
      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionTitle accent={group.accentDeep}>Your subjects</SectionTitle>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SUBJECT_ROWS.map((subject) => (
              <motion.div key={subject.name} variants={staggerItem}>
                <Link
                  to="/kid/learn"
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
                    style={{ background: subject.tint }}
                    aria-hidden
                  >
                    {subject.emoji}
                  </span>
                  <span className="font-bold">{subject.name}</span>
                  <span className="ml-auto text-xs font-black" style={{ color: group.accent }}>
                    Open →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle accent={group.accentDeep}>Path progress</SectionTitle>
          <motion.div
            variants={staggerItem}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900"
          >
            {stats ? (
              <div className="space-y-4">
                {stats.lessons.slice(0, 6).map((lesson) => (
                  <div key={lesson.id}>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-bold">{lesson.title}</p>
                      <span
                        className="shrink-0 text-[11px] font-black"
                        style={{ color: lesson.completed ? '#10b981' : group.accent }}
                      >
                        {lesson.completed ? 'Done' : 'Todo'}
                      </span>
                    </div>
                    <ProgressBar
                      pct={lesson.completed ? 100 : 0}
                      barColor={lesson.completed ? '#10b981' : group.accent}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm font-semibold text-slate-500">No active path yet — start a course!</p>
            )}
          </motion.div>
        </div>
      </div>
    </KidPage>
  );
};

function QuickAction({
  to,
  icon,
  title,
  note,
  tint,
  accent,
}: {
  to: string;
  icon: ReactNode;
  title: string;
  note: string;
  tint: string;
  accent: string;
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-xl"
        style={{ background: tint, color: accent }}
        aria-hidden
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-black">{title}</span>
        <span className="block truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
          {note}
        </span>
      </span>
    </Link>
  );
}

export default ExplorerHub;
