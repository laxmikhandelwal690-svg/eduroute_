import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Baby, GraduationCap } from 'lucide-react';

/**
 * /explore — Two big media-style cards (image-1 inspired):
 *   1. KID      → /explore/kid     (Nursery → Class 12 selection)
 *   2. COLLEGE  → /explore/college (Student · Faculty · Company · College · Staff)
 */

const PORTAL_CARDS = [
  {
    id: 'kid',
    to: '/explore/kid',
    eyebrow: 'EduRoute Junior',
    title: 'KIDS',
    subtitle: 'Nursery · LKG · UKG · Class 1 – 12',
    cta: 'Select your class',
    icon: Baby,
    border: 'border-rose-500',
    ring: 'group-hover:shadow-[0_0_45px_rgba(244,63,94,0.45)]',
    surface:
      'bg-[radial-gradient(120%_120%_at_20%_10%,#3b0a2e_0%,#1a0a1f_45%,#2b0a0a_100%)]',
    titleClass:
      'bg-gradient-to-r from-rose-400 via-orange-300 to-amber-200 bg-clip-text text-transparent',
    ctaClass: 'bg-rose-500 hover:bg-rose-400',
  },
  {
    id: 'college',
    to: '/explore/college',
    eyebrow: 'EduRoute Campus',
    title: 'COLLEGE',
    subtitle: 'Student · Faculty · Company · Staff',
    cta: 'Choose your role',
    icon: GraduationCap,
    border: 'border-indigo-500',
    ring: 'group-hover:shadow-[0_0_45px_rgba(99,102,241,0.45)]',
    surface:
      'bg-[radial-gradient(120%_120%_at_80%_10%,#101b4d_0%,#0a0f26_50%,#060b1f_100%)]',
    titleClass:
      'bg-gradient-to-r from-sky-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent',
    ctaClass: 'bg-indigo-500 hover:bg-indigo-400',
  },
];

export const PortalSelect = () => {
  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* soft background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_15%_0%,rgba(244,63,94,0.14),transparent_60%),radial-gradient(55%_40%_at_85%_100%,rgba(99,102,241,0.16),transparent_60%)]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-8 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-600 backdrop-blur transition hover:border-violet-300 hover:text-violet-700 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-violet-500/50 dark:hover:text-violet-300"
          >
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-black text-white shadow-md">
              E
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              EDU<span className="text-violet-600 dark:text-violet-400">ROUTE</span>
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mt-10 text-center sm:mt-14">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-400">
            Choose your path
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Who is learning today?
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            Pick a card to continue — kids can pick their class, and college unlocks
            student, faculty, company, college &amp; staff access.
          </p>
        </div>

        {/* The two cards — dark media-style panel like the reference image */}
        <div className="mx-auto mt-8 w-full max-w-3xl rounded-[28px] border border-black/10 bg-[#2e2e2e] p-4 shadow-2xl shadow-black/30 sm:mt-12 sm:p-6 dark:border-white/5 dark:bg-[#232323]">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {PORTAL_CARDS.map((card) => (
              <Link
                key={card.id}
                to={card.to}
                className={`group relative flex aspect-[16/10] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 ${card.border} ${card.surface} ${card.ring} transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2e2e2e]`}
              >
                {/* subtle sheen */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/25"
                />

                <span className="relative mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
                  <card.icon className="h-6 w-6 text-white/90" strokeWidth={2.2} />
                </span>

                <span
                  className={`relative text-4xl font-black leading-none tracking-[0.12em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-[2.75rem] ${card.titleClass}`}
                >
                  {card.title}
                </span>

                <span className="relative mt-3 px-4 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300/90 sm:text-xs">
                  {card.subtitle}
                </span>

                <span
                  className={`absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-bold text-white shadow-lg transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100 ${card.ctaClass}`}
                >
                  {card.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>

                <span className="absolute left-4 top-4 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/70 backdrop-blur-sm">
                  {card.eyebrow}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          More paths coming soon — pick one to get started.
        </p>
      </div>
    </div>
  );
};

export default PortalSelect;
