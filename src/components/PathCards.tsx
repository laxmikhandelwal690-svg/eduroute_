import { Link } from 'react-router-dom';
import { ArrowRight, Baby, GraduationCap } from 'lucide-react';

/**
 * Shared KID + COLLEGE media-style cards (image-1 inspired).
 * Used by /explore and by the navbar "apps" popup modal.
 */

export const PORTAL_CARDS = [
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
] as const;

type PathCardsGridProps = {
  onCardClick?: () => void;
};

export const PathCardsGrid = ({ onCardClick }: PathCardsGridProps) => (
  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
    {PORTAL_CARDS.map((card) => (
      <Link
        key={card.id}
        to={card.to}
        onClick={onCardClick}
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
);

export default PathCardsGrid;
