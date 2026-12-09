import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Flame, Lock, Star, Trophy } from 'lucide-react';

import { cn } from '../../utils/cn';
import {
  KidPage,
  SectionTitle,
  StatTile,
  staggerItem,
  useKidAge,
} from './parts';
import {
  KID_BADGES,
  readKidRewards,
  recordKidVisit,
  type KidRewardsState,
} from '../../utils/kidRewards';

/**
 * Kid section — Rewards.
 * Stars, streaks and badges earned through real actions, stored
 * locally (client-side gamification boundary).
 */

export const KidRewards = () => {
  const group = useKidAge();
  const reduce = useReducedMotion() ?? false;
  const [state, setState] = useState<KidRewardsState>(() => readKidRewards());

  useEffect(() => {
    // Daily visit keeps the streak alive; returns newly earned badges.
    const fresh = recordKidVisit();
    setState(readKidRewards());
    if (fresh.length && !reduce) {
      import('../../utils/kidRewards').then(({ celebrate }) => celebrate(reduce));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const earnedCount = KID_BADGES.filter((b) => state.badges.includes(b.id)).length;
  const nextBadge = KID_BADGES.find((b) => !state.badges.includes(b.id));
  const starProgress = Math.min(100, Math.round((state.stars / 10) * 100));

  return (
    <KidPage>
      {/* Header */}
      <motion.div variants={staggerItem} className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">Rewards</h1>
          <p className="mt-1 text-sm font-semibold" style={{ color: group.accent }}>
            ⭐ Collect stars · 🔥 keep your streak · 🏅 unlock badges
          </p>
        </div>
      </motion.div>

      {/* Hero stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile emoji="⭐" value={state.stars} label="Stars collected" />
        <StatTile emoji="🔥" value={`${state.streak} day${state.streak === 1 ? '' : 's'}`} label="Learning streak" />
        <StatTile emoji="🏅" value={`${earnedCount}/${KID_BADGES.length}`} label="Badges unlocked" />
        <StatTile emoji="🧠" value={state.quizzesCompleted} label="Quizzes finished" />
      </div>

      {/* Next-badge progress */}
      {nextBadge && (
        <motion.div
          variants={staggerItem}
          className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-slate-900"
        >
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-sm font-black">
              Next badge: {nextBadge.emoji} {nextBadge.label}
            </p>
            <p className="text-xs font-bold text-slate-400">{nextBadge.note}</p>
          </div>
          <div
            className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10"
            role="progressbar"
            aria-valuenow={starProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress to next badge"
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${group.accent}, ${group.accentDeep})` }}
              initial={{ width: 0 }}
              animate={{ width: `${nextBadge.id === 'streak-3' ? Math.min(100, (state.streak / 3) * 100) : starProgress}%` }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      )}

      {/* Badges */}
      <div className="mt-7">
        <SectionTitle accent={group.accentDeep}>Your badge wall</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {KID_BADGES.map((badge) => {
            const earned = state.badges.includes(badge.id);
            return (
              <motion.div
                key={badge.id}
                variants={staggerItem}
                whileHover={earned ? { y: -4, rotate: -1 } : undefined}
                className={cn(
                  'relative rounded-2xl border p-4 text-center',
                  earned
                    ? 'border-amber-300 bg-amber-50/70 shadow-sm dark:border-amber-500/30 dark:bg-amber-500/10'
                    : 'border-dashed border-slate-200 bg-white opacity-70 dark:border-white/10 dark:bg-slate-900',
                )}
              >
                {!earned && (
                  <span className="absolute right-2 top-2 text-slate-300 dark:text-slate-600" aria-hidden>
                    <Lock className="h-3.5 w-3.5" />
                  </span>
                )}
                <motion.span
                  className="text-4xl"
                  animate={earned && !reduce ? { scale: [1, 1.1, 1] } : undefined}
                  transition={{ duration: 2, repeat: earned && !reduce ? Infinity : 0 }}
                  aria-hidden
                >
                  {badge.emoji}
                </motion.span>
                <p className="mt-1.5 text-sm font-black leading-tight">{badge.label}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {badge.note}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* How to earn */}
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          { icon: Trophy, title: 'Finish quizzes', note: 'Score points & stars in Practice', to: '/kid/practice' },
          { icon: Star, title: 'Watch lessons', note: 'Every video earns a star', to: '/kid/videos' },
          { icon: Flame, title: 'Visit daily', note: 'Keep your streak burning', to: '/kid/dashboard' },
          ].map((item) => (
          <motion.div
            key={item.title}
            variants={staggerItem}
            whileHover={{ y: -3 }}
          >
            <Link
              to={item.to}
              className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
                aria-hidden
              >
                <item.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-black">{item.title}</span>
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">{item.note}</span>
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </KidPage>
  );
};

export default KidRewards;
