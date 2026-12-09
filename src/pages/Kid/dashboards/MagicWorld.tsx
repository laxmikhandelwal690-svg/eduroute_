import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

import {
  FloatShape,
  KidPage,
  Mascot,
  kidName,
  staggerItem,
  useKidAge,
} from '../parts';

/**
 * Nursery · LKG · UKG — a magical cartoon playground.
 * Giant touch targets, floating objects, zero reading required:
 * every world is an emoji + one big word.
 */

const WORLDS = [
  { emoji: '🔤', label: 'Alphabet', hint: 'A B C', tint: '#ffe4ef' },
  { emoji: '🔢', label: 'Numbers', hint: '1 2 3', tint: '#e0f2fe' },
  { emoji: '🎨', label: 'Colours', hint: 'red · blue', tint: '#fef3c7' },
  { emoji: '🍎', label: 'Fruits', hint: 'yummy!', tint: '#dcfce7' },
  { emoji: '🐾', label: 'Animals', hint: 'moo · roar', tint: '#ede9fe' },
  { emoji: '🎵', label: 'Rhymes', hint: 'sing along', tint: '#ffe4e6' },
];

export const MagicWorld = () => {
  const group = useKidAge();
  const reduce = useReducedMotion();

  return (
    <div
      className="relative min-h-[calc(100vh-64px)] overflow-hidden"
      style={{
        background: `radial-gradient(70% 50% at 10% 0%, ${group.accentSoft} 0%, transparent 60%),
                     radial-gradient(60% 45% at 95% 15%, #e0f2fe 0%, transparent 55%),
                     radial-gradient(55% 45% at 50% 100%, #fef9c3 0%, transparent 60%),
                     #fffdf9`,
      }}
    >
      {/* Floating playground objects */}
      <FloatShape emoji="☁️" className="left-[6%] top-[12%] text-4xl" />
      <FloatShape emoji="🎈" className="right-[8%] top-[8%] text-4xl" delay={1.2} />
      <FloatShape emoji="⭐" className="left-[14%] bottom-[18%] text-3xl" delay={0.6} />
      <FloatShape emoji="🌈" className="right-[12%] bottom-[24%] text-4xl" delay={1.8} />
      <FloatShape emoji="☁️" className="right-[30%] top-[30%] text-2xl opacity-50" delay={2.4} />

      <KidPage className="relative">
        {/* Mascot welcome */}
        <Mascot
          emoji="🧸"
          message="Ready to play and learn today?"
          name={kidName()}
          accent={group.accent}
        />

        {/* Six giant learning worlds */}
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
          {WORLDS.map((world) => (
            <motion.div key={world.label} variants={staggerItem}>
              <Link
                to="/kid/learn"
                className="group flex h-full flex-col items-center justify-center gap-1 rounded-[28px] border-4 border-white px-3 py-7 text-center shadow-lg transition hover:shadow-xl sm:py-9"
                style={{ background: world.tint, borderColor: '#ffffff' }}
              >
                <motion.span
                  className="text-5xl sm:text-6xl"
                  aria-hidden
                  whileHover={reduce ? undefined : { scale: 1.18, rotate: [0, -8, 8, 0] }}
                  transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                >
                  {world.emoji}
                </motion.span>
                <span className="mt-1 text-xl font-black tracking-tight text-slate-800 sm:text-2xl">
                  {world.label}
                </span>
                <span className="rounded-full bg-white/80 px-3 py-0.5 text-sm font-bold text-slate-500">
                  {world.hint}
                </span>
                <span
                  className="mt-2 rounded-full px-4 py-1.5 text-sm font-black text-white opacity-0 transition group-hover:opacity-100"
                  style={{ background: group.accent }}
                >
                  Tap to play →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Two simple activity strips */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <motion.div variants={staggerItem}>
            <Link
              to="/kid/videos"
              className="flex items-center gap-4 rounded-3xl bg-white/90 p-5 shadow-md transition hover:-translate-y-1"
            >
              <span className="text-4xl" aria-hidden>🎬</span>
              <div>
                <p className="text-lg font-black">Watch &amp; Sing</p>
                <p className="text-sm font-semibold text-slate-500">Rhymes, stories &amp; cartoons</p>
              </div>
            </Link>
          </motion.div>
          <motion.div variants={staggerItem}>
            <Link
              to="/kid/learn"
              className="flex items-center gap-4 rounded-3xl bg-white/90 p-5 shadow-md transition hover:-translate-y-1"
            >
              <span className="text-4xl" aria-hidden>⭐</span>
              <div>
                <p className="text-lg font-black">Today&apos;s Star</p>
                <p className="text-sm font-semibold text-slate-500">Finish one activity to shine</p>
              </div>
            </Link>
          </motion.div>
        </div>
      </KidPage>
    </div>
  );
};

export default MagicWorld;
