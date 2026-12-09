import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, Clock, PlayCircle, Search, Star, Users } from 'lucide-react';

import { cn } from '../../utils/cn';
import { KID_COURSES, type KidCourse } from './content/kidCourses';
import type { Module } from '../../types';
import {
  ContinueLearningCard,
  KidPage,
  ProgressBar,
  SectionTitle,
  lessonStats,
  staggerItem,
  useKidAge,
} from './parts';

/**
 * Kid section — My Learning hub.
 * Age-appropriate school tracks + the platform's real course catalogue
 * with inline module/lesson expansion (kids never leave /kid/*).
 */

type Track = { emoji: string; name: string; note: string };

const TRACKS_BY_AGE: Record<string, Track[]> = {
  magic: [
    { emoji: '🔤', name: 'Alphabet', note: 'A–Z fun' },
    { emoji: '🔢', name: 'Numbers', note: '1–100' },
    { emoji: '🎨', name: 'Colours & shapes', note: 'Look & match' },
    { emoji: '🎵', name: 'Rhymes', note: 'Sing along' },
    { emoji: '🍎', name: 'Fruits & animals', note: 'Name them!' },
    { emoji: '🧩', name: 'Puzzles', note: 'Brain play' },
  ],
  junior: [
    { emoji: '🧮', name: 'Mathematics', note: 'Class 1–5' },
    { emoji: '📚', name: 'English', note: 'Read & write' },
    { emoji: '📝', name: 'हिन्दी', note: 'पढ़ना' },
    { emoji: '🌿', name: 'EVS', note: 'Our world' },
    { emoji: '🔬', name: 'Science', note: 'Curious minds' },
    { emoji: '💻', name: 'Computer basics', note: 'Click & type' },
  ],
  explorer: [
    { emoji: '📐', name: 'Mathematics', note: 'Class 6–8' },
    { emoji: '🔬', name: 'Science', note: 'Physics · Chem · Bio' },
    { emoji: '📖', name: 'English', note: 'Grammar & lit' },
    { emoji: '🌍', name: 'Social Science', note: 'History · Geo' },
    { emoji: '💻', name: 'Computer Science', note: 'Intro to code' },
    { emoji: '🧠', name: 'AI literacy', note: 'Smart basics' },
  ],
  excellence: [
    { emoji: '📐', name: 'Mathematics', note: 'Class 9–10' },
    { emoji: '⚗️', name: 'Science', note: 'Board level' },
    { emoji: '📖', name: 'English', note: 'Board level' },
    { emoji: '📜', name: 'Social Science', note: 'Board level' },
    { emoji: '🗂️', name: 'Notes & PYQs', note: 'Revision' },
    { emoji: '🧪', name: 'Mock tests', note: 'Exam practice' },
  ],
  senior: [
    { emoji: '⚛️', name: 'PCM', note: 'JEE track' },
    { emoji: '🧬', name: 'PCB', note: 'NEET track' },
    { emoji: '📊', name: 'Commerce', note: 'CA foundation' },
    { emoji: '🏛️', name: 'Arts', note: 'Humanities' },
    { emoji: '💼', name: 'Career skills', note: 'Future ready' },
    { emoji: '🏅', name: 'Certifications', note: 'Stand out' },
  ],
};

export const KidLearn = () => {
  const group = useKidAge();
  const [category, setCategory] = useState<string>('All');
  const [openCourse, setOpenCourse] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  // Kid-only catalogue: only this student's age group — never college content.
  const courses = useMemo(
    () => KID_COURSES.filter((c) => c.ageGroups.includes(group.key)),
    [group.key],
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(courses.map((c) => c.category)))],
    [courses],
  );

  const filtered = courses.filter((course) => {
    const catOk = category === 'All' || course.category === category;
    const q = query.trim().toLowerCase();
    const qOk =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q) ||
      course.instructor.toLowerCase().includes(q);
    return catOk && qOk;
  });

  const tracks = TRACKS_BY_AGE[group.key] ?? TRACKS_BY_AGE.junior;

  return (
    <KidPage>
      {/* Header */}
      <motion.div variants={staggerItem} className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">My Learning</h1>
          <p className="mt-1 text-sm font-semibold" style={{ color: group.accent }}>
            {group.emoji} {group.label} · {group.tagline}
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses…"
            aria-label="Search courses"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm font-semibold outline-none ring-[var(--kid-accent)]/40 focus:ring-2 dark:border-white/10 dark:bg-slate-900"
          />
        </div>
      </motion.div>

      {/* Continue */}
      <div className="mt-6">
        <ContinueLearningCard compact />
      </div>

      {/* School tracks */}
      <div className="mt-7">
        <SectionTitle accent={group.accentDeep}>School tracks</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {tracks.map((track) => (
            <motion.div
              key={track.name}
              variants={staggerItem}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-slate-200/80 bg-white p-3.5 text-center shadow-sm dark:border-white/10 dark:bg-slate-900"
            >
              <span className="text-3xl" aria-hidden>
                {track.emoji}
              </span>
              <p className="mt-1.5 text-sm font-black leading-tight">{track.name}</p>
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                {track.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Course catalogue */}
      <div className="mt-7">
        <SectionTitle
          accent={group.accentDeep}
          action={
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-xs font-black transition',
                    category === cat
                      ? 'text-white shadow'
                      : 'border border-slate-200 bg-white text-slate-500 hover:border-slate-300 dark:border-white/10 dark:bg-slate-900 dark:text-slate-400',
                  )}
                  style={
                    category === cat
                      ? { background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }
                      : undefined
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
          }
        >
          Courses for you
        </SectionTitle>

        {filtered.length === 0 ? (
          <motion.p
            variants={staggerItem}
            className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm font-semibold text-slate-500 dark:border-white/20"
          >
            No courses match your search — try different words.
          </motion.p>
        ) : (
          <div className="space-y-4">
            {filtered.map((course) => (
              <CourseRow
                key={course.id}
                course={course}
                accent={group.accent}
                accentDeep={group.accentDeep}
                open={openCourse === course.id}
                onToggle={() => setOpenCourse(openCourse === course.id ? null : course.id)}
              />
            ))}
          </div>
        )}
      </div>
    </KidPage>
  );
};

function CourseRow({
  course,
  accent,
  accentDeep,
  open,
  onToggle,
}: {
  course: KidCourse;
  accent: string;
  accentDeep: string;
  open: boolean;
  onToggle: () => void;
}) {
  const stats = lessonStats(course);
  return (
    <motion.div
      variants={staggerItem}
      className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <img
          src={course.thumbnail}
          alt=""
          className="h-28 w-full rounded-xl object-cover sm:h-20 sm:w-32"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span
              className="rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider"
              style={{ background: `${accent}22`, color: accentDeep }}
            >
              {course.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden />
              {course.rating}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
              <Users className="h-3 w-3" aria-hidden />
              {course.students.toLocaleString('en-IN')}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
              <Clock className="h-3 w-3" aria-hidden />
              {course.duration}
            </span>
          </div>
          <p className="truncate text-base font-black tracking-tight">{course.title}</p>
          <p className="truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
            {course.instructor} · {course.level}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <div className="max-w-[220px] flex-1">
              <ProgressBar pct={stats.pct} barColor={accent} />
            </div>
            <span className="text-[11px] font-black text-slate-500 dark:text-slate-400">
              {stats.done}/{stats.total} lessons
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-black text-white shadow-md transition hover:opacity-90"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accentDeep})` }}
        >
          {open ? 'Hide lessons' : 'View lessons'}
          <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} aria-hidden />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-100 dark:border-white/5"
          >
            <div className="space-y-4 p-4">
              {(course.modules as Module[]).map((mod) => (
                <div key={mod.id}>
                  <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {mod.title}
                  </p>
                  <ul className="space-y-1.5">
                    {mod.lessons.map((lesson) => (
                      <li
                        key={lesson.id}
                        className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-white/5"
                      >
                        {lesson.completed ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
                        ) : lesson.type === 'video' ? (
                          <PlayCircle className="h-4 w-4 shrink-0" style={{ color: accent }} aria-hidden />
                        ) : (
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ background: accent }}
                            aria-hidden
                          />
                        )}
                        <span className={cn('font-semibold', lesson.completed && 'text-slate-400 line-through')}>
                          {lesson.title}
                        </span>
                        <span className="ml-auto shrink-0 text-[11px] font-bold text-slate-400">
                          {lesson.duration}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default KidLearn;
