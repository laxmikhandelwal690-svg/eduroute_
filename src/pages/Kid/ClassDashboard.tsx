import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Lightbulb, Sparkles } from 'lucide-react';

import {
  ALL_CLASSES,
  getClassByLabel,
} from './content/classes';
import { getStudentPrefs } from '../../utils/studentPrefs';
import {
  ContinueLearningCard,
  FloatShape,
  KidPage,
  SectionTitle,
  StatTile,
  greeting,
  kidName,
  staggerItem,
  useKidAge,
} from './parts';

/**
 * 🎓 THE per-class dashboard.
 * Every class (Nursery → 12) has its OWN dashboard config inside its own
 * folder (content/classes/<class>/index.ts) — headline, focus, subjects,
 * features and tip are all class-specific, never merged. The visual
 * family (playful / grid / desk / studio) follows the age group.
 */

function daysToBoardSeason(): number {
  const now = new Date();
  const year =
    now.getMonth() > 2 || (now.getMonth() === 2 && now.getDate() > 1)
      ? now.getFullYear() + 1
      : now.getFullYear();
  const target = new Date(year, 2, 1); // March 1
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86_400_000));
}

export const ClassDashboard = () => {
  const group = useKidAge();
  const reduce = useReducedMotion();
  const prefs = getStudentPrefs();
  const family = group.key;

  // Resolve THIS student's class (fallback: first class of their age group).
  const cls =
    getClassByLabel(prefs?.classLevel) ??
    ALL_CLASSES.find((c) => c.ageGroup === family) ??
    ALL_CLASSES[0];
  const dash = cls.dashboard;

  const chapterCount = cls.chapters.length;
  const noteCount = cls.chapters.reduce((n, c) => n + c.notes.length, 0);
  const videoCount = cls.chapters.reduce((n, c) => n + c.videos.length, 0);
  const isMagic = family === 'magic';

  return (
    <div
      className={isMagic ? 'relative min-h-[calc(100vh-64px)] overflow-hidden' : ''}
      style={
        isMagic
          ? {
              background: `radial-gradient(70% 50% at 10% 0%, ${group.accentSoft} 0%, transparent 60%),
                           radial-gradient(60% 45% at 90% 10%, #e0f2fe 0%, transparent 55%),
                           radial-gradient(55% 45% at 50% 100%, #fef9c3 0%, transparent 60%),
                           #fffdf9`,
            }
          : undefined
      }
    >
      {isMagic && (
        <>
          <FloatShape emoji="☁️" className="left-[6%] top-[10%] text-4xl" />
          <FloatShape emoji="🎈" className="right-[8%] top-[8%] text-4xl" delay={1.2} />
          <FloatShape emoji="⭐" className="left-[12%] bottom-[16%] text-3xl" delay={0.6} />
          <FloatShape emoji="🌈" className="right-[12%] bottom-[22%] text-4xl" delay={1.8} />
        </>
      )}

      <KidPage className="relative">
        {/* ---- Hero: class-specific headline & focus ---- */}
        <motion.div
          variants={staggerItem}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <motion.span
              className={isMagic ? 'text-6xl sm:text-7xl' : 'text-5xl'}
              aria-hidden
              animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, -6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {cls.emoji}
            </motion.span>
            <div>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                {greeting()}, {kidName()}
              </p>
              <h1
                className={`font-black tracking-tight ${isMagic ? 'text-2xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}
              >
                {dash.headline}
              </h1>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: group.accent }}>
                <Sparkles className="h-4 w-4" aria-hidden />
                {cls.label} · {dash.focus}
              </p>
            </div>
          </div>

          {/* Countdown only where the class config asks for it */}
          {dash.countdown && (
            <div
              className="flex w-fit items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-md"
              style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
            >
              <span className="text-2xl font-black">{daysToBoardSeason()}</span>
              <span className="text-[11px] font-bold uppercase leading-tight opacity-90">
                days to {dash.countdown.label}
              </span>
            </div>
          )}
        </motion.div>

        {/* ---- Real stats from THIS class's own content ---- */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatTile emoji="📖" value={chapterCount} label="Chapters" />
          <StatTile emoji="📝" value={noteCount} label="Notes" />
          <StatTile emoji="🎬" value={videoCount} label="Videos" />
          <StatTile emoji="🎯" value={dash.subjects.length} label="Subjects" />
        </div>

        {/* ---- Subjects (class-specific) ---- */}
        <div className="mt-7">
          <SectionTitle accent={group.accentDeep}>Your subjects</SectionTitle>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {dash.subjects.map((s) => (
              <motion.div
                key={s.name}
                variants={staggerItem}
                whileHover={reduce ? undefined : { y: -4 }}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900"
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl"
                  style={{ background: group.accentSoft }}
                  aria-hidden
                >
                  {s.emoji}
                </span>
                <p className="mt-2 text-sm font-black">{s.name}</p>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{s.note}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ---- Features (class-specific quick actions) ---- */}
        <div className="mt-7">
          <SectionTitle accent={group.accentDeep}>Jump into your class</SectionTitle>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {dash.features.map((f) => (
              <motion.div key={f.id} variants={staggerItem}>
                <Link
                  to={f.to}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-slate-900"
                >
                  <span className="text-3xl" aria-hidden>
                    {f.emoji}
                  </span>
                  <p className="mt-2 text-sm font-black leading-tight">{f.title}</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {f.note}
                  </p>
                  <span
                    className="mt-auto pt-2 text-[11px] font-black opacity-0 transition group-hover:opacity-100"
                    style={{ color: group.accent }}
                  >
                    Open →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ---- Continue learning (real kid-course progress) ---- */}
        <div className="mt-7">
          <SectionTitle accent={group.accentDeep}>Keep going</SectionTitle>
          <ContinueLearningCard />
        </div>

        {/* ---- Class-specific study tip ---- */}
        <motion.div
          variants={staggerItem}
          className="mt-7 flex items-start gap-3 rounded-2xl border p-4"
          style={{ borderColor: `${group.accent}55`, background: group.accentSoft }}
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white"
            style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
            aria-hidden
          >
            <Lightbulb className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-black" style={{ color: group.accentDeep }}>
              Tip for {cls.label}
            </p>
            <p className="text-sm font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
              {dash.tip}
            </p>
          </div>
        </motion.div>
      </KidPage>
    </div>
  );
};

export default ClassDashboard;
