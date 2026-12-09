import { useEffect, useState, type CSSProperties } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Bot,
  LayoutDashboard,
  LogOut,
  PlayCircle,
  School,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';

import { cn } from '../utils/cn';
import { getStudentPrefs, isKidStudent } from '../utils/studentPrefs';
import { ageGroupForClass } from '../design/ageGroups';
import { clearAuthSession } from '../utils/rbacAuth';
import { getDisplayFirstName } from '../utils/userProfile';
import { readKidRewards } from '../utils/kidRewards';
import { ThemeToggle } from '../components/ThemeToggle';

/**
 * Kid section shell — completely separate from the college MainLayout.
 * Navigation adapts to age: big cozy targets for Nursery–Class 5,
 * standard density for 6–10, compact professional for 11–12.
 */

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard };
type NavGroup = { group: string; items: NavItem[] };

const NAV_GROUPS: NavGroup[] = [
  {
    group: 'Home',
    items: [
      { to: '/kid/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/kid/learn', label: 'My Learning', icon: BookOpen },
    ],
  },
  {
    group: 'Learn',
    items: [
      { to: '/kid/classes', label: 'Classes', icon: School },
      { to: '/kid/videos', label: 'Video Lessons', icon: PlayCircle },
      { to: '/kid/practice', label: 'Practice', icon: Target },
    ],
  },
  {
    group: 'Friends',
    items: [
      { to: '/kid/buddy', label: 'Buddy Chat', icon: Bot },
      { to: '/kid/rewards', label: 'Rewards', icon: Trophy },
    ],
  },
];

const MOBILE_ITEMS: NavItem[] = [
  NAV_GROUPS[0].items[0], // Dashboard
  NAV_GROUPS[1].items[0], // Classes
  NAV_GROUPS[1].items[1], // Videos
  NAV_GROUPS[2].items[0], // Buddy
  NAV_GROUPS[2].items[1], // Rewards
];

export const KidLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  // Guard: non-kid visitors are sent back to the classic experience.
  const prefs = isKidStudent() ? getStudentPrefs() : null;
  const group = ageGroupForClass(prefs?.classLevel);
  const cozy = group.navDensity === 'cozy';
  const rewards = readKidRewards();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    clearAuthSession();
    navigate('/login', { replace: true });
  };

  const sidebarItem = (item: NavItem) => (
    <NavLink
      key={item.to}
      to={item.to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-xl font-semibold transition-colors',
          cozy ? 'min-h-[52px] px-4 text-base' : 'min-h-[42px] px-3.5 text-sm',
          isActive
            ? 'text-white shadow-md'
            : 'text-slate-600 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-white/5',
        )
      }
      style={({ isActive }) =>
        isActive
          ? { background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }
          : undefined
      }
    >
      {({ isActive }) => (
        <>
          <item.icon
            className={cn(cozy ? 'h-6 w-6' : 'h-5 w-5')}
            style={{ color: isActive ? '#fff' : group.accent }}
            aria-hidden
          />
          <span>{item.label}</span>
        </>
      )}
    </NavLink>
  );

  const sidebar = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-4 pt-5 pb-4">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-2xl text-lg font-black text-white shadow-lg"
          style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
          aria-hidden
        >
          {group.emoji}
        </span>
        <div className="leading-tight">
          <p className="text-[15px] font-black tracking-tight text-slate-900 dark:text-white">
            EDU<span style={{ color: group.accent }}>ROUTE</span>
          </p>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {group.label}
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4" aria-label="Kid navigation">
        {NAV_GROUPS.map((section) => (
          <div key={section.group}>
            <p className="mb-1.5 px-3 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
              {section.group}
            </p>
            <div className="space-y-1">{section.items.map(sidebarItem)}</div>
          </div>
        ))}
      </nav>

      {/* Class badge + logout */}
      <div className="border-t border-slate-200/80 p-3 dark:border-white/10">
        <div className="mb-2 rounded-xl bg-white/80 px-3 py-2.5 dark:bg-white/5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-500 dark:text-slate-400">
                {prefs?.classLevel || 'Student'}
              </p>
              <p className="truncate text-[11px] text-slate-400 dark:text-slate-500">
                {getDisplayFirstName()}
              </p>
            </div>
            <ThemeToggle />
          </div>
          <div className="mt-2 flex items-center gap-3 text-[11px] font-black text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1" aria-label={`${rewards.stars} stars`}>
              ⭐ {rewards.stars}
            </span>
            <span className="inline-flex items-center gap-1" aria-label={`Streak ${rewards.streak} days`}>
              🔥 {rewards.streak}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
        >
          <LogOut className="h-4 w-4" aria-hidden /> Log out
        </button>
      </div>
    </div>
  );

  return (
    <div
      className="flex min-h-screen bg-[var(--kid-bg,#f8fafc)] text-slate-900 dark:text-slate-100"
      data-kid-age={group.key}
      style={
        {
          '--kid-accent': group.accent,
          '--kid-accent-soft': group.accentSoft,
          '--kid-accent-deep': group.accentDeep,
        } as CSSProperties
      }
    >
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] border-r border-slate-200/80 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-slate-950/90 lg:block">
        {sidebar}
      </aside>

      {/* Mobile slide-over */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-slate-900/50"
            onClick={() => setMenuOpen(false)}
          />
          <motion.div
            initial={reduce ? false : { x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute inset-y-0 left-0 w-[280px] bg-white shadow-2xl dark:bg-slate-950"
          >
            {sidebar}
          </motion.div>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-h-screen w-full flex-col lg:pl-[264px]">
        {/* Mobile header */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-slate-950/90 lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-bold dark:border-white/10"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            <Sparkles className="h-4 w-4" style={{ color: group.accent }} aria-hidden />
            {group.emoji} {prefs?.classLevel || 'Home'}
          </button>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 dark:border-white/10"
              aria-label="Log out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Page content with gentle transition */}
        <motion.main
          key={location.pathname}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="flex-1 pb-24 lg:pb-8"
          id="main-content"
        >
          <Outlet />
        </motion.main>

        {/* Mobile bottom bar */}
        <nav
          className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-white/10 dark:bg-slate-950/95 lg:hidden"
          aria-label="Kid bottom navigation"
        >
          <div className="mx-auto flex max-w-lg items-stretch justify-around">
            {MOBILE_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex flex-1 flex-col items-center gap-0.5 px-2 py-2.5 text-[11px] font-bold transition-colors',
                    isActive ? 'text-[var(--kid-accent)]' : 'text-slate-400 dark:text-slate-500',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className="h-6 w-6"
                      style={{ color: isActive ? group.accent : undefined }}
                      aria-hidden
                    />
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default KidLayout;
