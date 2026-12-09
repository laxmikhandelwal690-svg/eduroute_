import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, GraduationCap, Sparkles } from 'lucide-react';

import {
  ContinueLearningCard,
  KidPage,
  SectionTitle,
  StatTile,
  getContinueCourse,
  greeting,
  kidName,
  nextUncompletedLesson,
  staggerItem,
  useKidAge,
} from '../parts';
import { getStudentPrefs, updateStudentPrefs, type StudentPrefs } from '../../../utils/studentPrefs';

/**
 * Class 11–12 — Advanced Academic & Career Hub.
 * Sophisticated SaaS-style studio with stream-based personalization
 * (PCM / PCB / Commerce / Arts). Stream choice persists locally.
 */

type Stream = NonNullable<StudentPrefs['stream']>;

const STREAMS: { key: Stream; label: string; emoji: string; subjects: string[] }[] = [
  {
    key: 'PCM',
    label: 'Science PCM',
    emoji: '⚛️',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'JEE preparation'],
  },
  {
    key: 'PCB',
    label: 'Science PCB',
    emoji: '🧬',
    subjects: ['Physics', 'Chemistry', 'Biology', 'NEET preparation'],
  },
  {
    key: 'Commerce',
    label: 'Commerce',
    emoji: '📊',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Financial literacy'],
  },
  {
    key: 'Arts',
    label: 'Arts / Humanities',
    emoji: '🏛️',
    subjects: ['History', 'Geography', 'Political Science', 'Psychology'],
  },
];

export const SeniorStudio = () => {
  const group = useKidAge();
  const stats = getContinueCourse();
  const next = nextUncompletedLesson();
  const [stream, setStream] = useState<Stream | undefined>(getStudentPrefs()?.stream);

  const active = STREAMS.find((s) => s.key === stream) ?? STREAMS[0];

  const pickStream = (key: Stream) => {
    setStream(key);
    updateStudentPrefs({ stream: key });
  };

  return (
    <KidPage>
      {/* Header */}
      <motion.div
        variants={staggerItem}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{greeting()},</p>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{kidName()}</h1>
          <p className="mt-1 text-sm font-semibold" style={{ color: group.accent }}>
            {group.label} · {group.tagline}
          </p>
        </div>
        <span
          className="inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-black text-white shadow-md"
          style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
        >
          <GraduationCap className="h-4 w-4" aria-hidden /> Senior studio
        </span>
      </motion.div>

      {/* Stream selector — persists to student prefs */}
      <div className="mt-6">
        <SectionTitle accent={group.accentDeep}>Choose your stream</SectionTitle>
        <div className="flex flex-wrap gap-2.5">
          {STREAMS.map((s) => {
            const activeChip = s.key === active.key;
            return (
              <motion.button
                key={s.key}
                type="button"
                variants={staggerItem}
                onClick={() => pickStream(s.key)}
                aria-pressed={activeChip}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-black transition ${
                  activeChip
                    ? 'border-transparent text-white shadow-md'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300'
                }`}
                style={
                  activeChip
                    ? { background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }
                    : undefined
                }
              >
                <span aria-hidden>{s.emoji}</span>
                {s.label}
              </motion.button>
            );
          })}
        </div>

        {/* Active stream subjects */}
        <motion.div
          key={active.key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex flex-wrap gap-2"
        >
          {active.subjects.map((subject) => (
            <span
              key={subject}
              className="rounded-lg px-3 py-1.5 text-xs font-black"
              style={{ background: group.accentSoft, color: group.accentDeep }}
            >
              {subject}
            </span>
          ))}
        </motion.div>
      </div>

      {/* KPI row — real data only */}
      <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile emoji="📚" value={stats ? 1 : 0} label="Active learning path" />
        <StatTile emoji="✅" value={stats?.done ?? 0} label="Lessons completed" />
        <StatTile emoji="🎬" value={stats?.total ?? 0} label="Lessons total" />
        <StatTile emoji="📈" value={stats ? `${stats.pct}%` : '0%'} label="Path progress" />
      </div>

      {/* Next up + continue */}
      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionTitle accent={group.accentDeep}>Continue learning</SectionTitle>
          <ContinueLearningCard />
        </div>

        <motion.div
          variants={staggerItem}
          className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900"
        >
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{ background: group.accentSoft }}
                aria-hidden
              >
                <Sparkles className="h-4 w-4" style={{ color: group.accentDeep }} />
              </span>
              <p className="text-sm font-black">Up next</p>
            </div>
            {next ? (
              <>
                <p className="text-base font-black leading-snug">{next.title}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5" aria-hidden /> {next.duration} ·{' '}
                  {next.course.title}
                </p>
              </>
            ) : (
              <p className="text-sm font-semibold text-slate-500">All lessons complete — pick a new path!</p>
            )}
          </div>
          <a
            href="#main-content"
            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <BookOpen className="h-4 w-4" aria-hidden /> Focus mode
          </a>
        </motion.div>
      </div>
    </KidPage>
  );
};

export default SeniorStudio;
