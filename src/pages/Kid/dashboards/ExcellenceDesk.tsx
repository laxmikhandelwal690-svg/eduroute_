import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Calculator, FileText, PlayCircle, Timer } from 'lucide-react';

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
 * Class 9–10 — Academic Excellence.
 * Clean, professional, exam-focused: board countdown, structured
 * toolkit, precise typography. Built on real lesson completion data.
 */

function daysToBoardSeason(): number {
  const now = new Date();
  const year = now.getMonth() > 2 || (now.getMonth() === 2 && now.getDate() > 1)
    ? now.getFullYear() + 1
    : now.getFullYear();
  const target = new Date(year, 2, 1); // March 1 — board season
  const ms = target.getTime() - now.getTime();
  return Math.max(0, Math.ceil(ms / 86_400_000));
}

const TOOLKIT = [
  {
    icon: FileText,
    title: 'Chapter notes',
    note: 'Concise revision notes',
    to: '/kid/learn',
  },
  {
    icon: BookOpen,
    title: 'PYQs & sample papers',
    note: 'Practice past questions',
    to: '/kid/learn',
  },
  {
    icon: PlayCircle,
    title: 'Video lectures',
    note: 'Watch difficult topics',
    to: '/kid/videos',
  },
  {
    icon: Calculator,
    title: 'Formula sheets',
    note: 'Quick revision cards',
    to: '/kid/learn',
  },
];

export const ExcellenceDesk = () => {
  const group = useKidAge();
  const stats = getContinueCourse();
  const days = daysToBoardSeason();

  return (
    <KidPage>
      {/* Header */}
      <motion.div
        variants={staggerItem}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{greeting()},</p>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{kidName()}</h1>
          <p className="mt-1 text-sm font-semibold" style={{ color: group.accent }}>
            {group.label} · Board preparation mode
          </p>
        </div>

        {/* Countdown — real calendar date */}
        <motion.div
          variants={staggerItem}
          className="flex items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-md"
          style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
        >
          <Timer className="h-8 w-8 opacity-90" aria-hidden />
          <div>
            <p className="text-2xl font-black leading-none">{days}</p>
            <p className="text-[11px] font-bold uppercase tracking-wider opacity-90">
              days to March board season
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile emoji="📈" value={stats ? `${stats.pct}%` : '0%'} label="Course progress" />
        <StatTile emoji="✅" value={stats?.done ?? 0} label="Lessons done" />
        <StatTile emoji="📖" value={stats?.total ?? 0} label="Total lessons" />
        <StatTile emoji="🎯" value={stats ? `${stats.total - stats.done}` : 0} label="Remaining" />
      </div>

      {/* Focus row */}
      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionTitle accent={group.accentDeep}>Continue your revision path</SectionTitle>
          <ContinueLearningCard />
        </div>

        <motion.div
          variants={staggerItem}
          className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900"
        >
          <p className="mb-3 text-sm font-black">Module mastery</p>
          <div className="space-y-3.5">
            {(stats?.course.modules ?? []).slice(0, 4).map((mod: { id: string; title: string; lessons: { completed?: boolean }[] }) => {
              const total = mod.lessons.length;
              const done = mod.lessons.filter((l) => l.completed).length;
              const pct = total ? Math.round((done / total) * 100) : 0;
              return (
                <div key={mod.id}>
                  <p className="mb-1 truncate text-xs font-bold">{mod.title}</p>
                  <ProgressBar pct={pct} barColor={group.accent} />
                </div>
              );
            })}
            {!stats && <p className="text-sm font-semibold text-slate-500">Start a course to track mastery.</p>}
          </div>
        </motion.div>
      </div>

      {/* Exam toolkit */}
      <div className="mt-7">
        <SectionTitle accent={group.accentDeep}>Exam toolkit</SectionTitle>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLKIT.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <Link
                to={item.to}
                className="flex h-full flex-col gap-2 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ background: group.accentSoft, color: group.accentDeep }}
                  aria-hidden
                >
                  <item.icon className="h-5 w-5" />
                </span>
                <p className="text-sm font-black">{item.title}</p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.note}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </KidPage>
  );
};

export default ExcellenceDesk;
