import { useJuniorEffects } from "./JuniorEffects";
import { motion, useReducedMotion } from "framer-motion";
import {
  House,
  FlaskConical,
  Compass,
  Award,
  Gamepad2,
  BookOpen,
  ChartNoAxesCombined,
  GraduationCap,
  NotebookPen,
  FolderHeart,
} from "lucide-react";
import { activeProfile, ACTIVE_PROFILE } from "./journeyModel";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, Orbit, RotateCcw, X } from "lucide-react";
import { useSchool } from "./SchoolState";
import { getGradeTier, tierConfig } from "./gradeTiers";
export default function SchoolNavbar() {
  const { session, update, reset } = useSchool();
  const { enabled: effectsEnabled, toggle: toggleEffects } = useJuniorEffects();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const tabs = [
    { path: "dashboard", label: "Dashboard Home" },
    { path: "lab", label: session.grade >= 11 ? "Exam Command" : "Skill Lab" },
    ...tierConfig[getGradeTier(session.grade)].tabs
      .filter((tab) => tab.path !== "dashboard" && tab.path !== "parallel")
      .map((tab) => ({ ...tab })),
    ...(session.grade <= 8
      ? []
      : [{ path: "portfolio", label: "Project Portfolio" }]),
  ];
  if (session.grade <= 8) {
    const zones = tabs.find((tab) => tab.path === "interests");
    if (zones) zones.label = "Curiosity Zones";
    const passport = tabs.find((tab) => tab.path === "badges");
    if (passport) passport.label = "Skill Passport";
    const games = tabs.find((tab) => tab.path === "games");
    if (games) games.label = "Daily Brain-Breaker";
  }
  const icons: Record<string, typeof House> = {
    dashboard: House,
    lab: FlaskConical,
    interests: Compass,
    games: Gamepad2,
    badges: Award,
    report: ChartNoAxesCombined,
    careers: Compass,
    notebook: NotebookPen,
    revision: BookOpen,
    bridge: GraduationCap,
    portfolio: FolderHeart,
  };
  const [open, setOpen] = useState(false);
  const handleResetBoothDemo = () => {
    if (
      !window.confirm("Reset School demo progress for the next booth visitor?")
    )
      return;
    try {
      // Match only School-owned keys; preserve college authentication and preferences.
      Object.keys(localStorage)
        .filter((key) => key.startsWith("eduroute-school-"))
        .forEach((key) => localStorage.removeItem(key));
    } catch {
      // Booth reset still works in memory when browser storage is unavailable.
    }
    if (activeProfile()) {
      localStorage.removeItem(ACTIVE_PROFILE);
      window.location.assign("/school");
      return;
    }
    reset();
    window.dispatchEvent(new Event("school-journey"));
    setOpen(false);
    navigate("/school", { replace: true });
  };
  return (
    <header className="s-header">
      <div className="s-topbar">
        <Link to="/school" className="s-brand" onClick={() => setOpen(false)}>
          <span className="s-brand-icon">
            <Orbit size={23} />
          </span>
          <div>
            EDUROUTE <span>School</span>
            <small>CURIOUS MINDS. CLEARER FUTURES.</small>
          </div>
        </Link>
        <div className="s-header-actions">
          <motion.label
            className="s-grade"
            whileHover={reduceMotion ? {} : { scale: 1.02 }}
            whileTap={reduceMotion ? {} : { scale: 0.98 }}
          >
            GRADE
            <select
              aria-label="Switch school grade"
              value={session.grade}
              onChange={(e) => {
                update({ grade: Number(e.target.value), started: true });
                setOpen(false);
                navigate("/school/dashboard");
              }}
            >
              {Array.from({ length: 7 }, (_, i) => i + 6).map((grade) => (
                <option value={grade} key={grade}>
                  Class {grade}
                </option>
              ))}
            </select>
          </motion.label>
          {session.grade <= 8 && (
            <div
              className="s-desk-language"
              role="group"
              aria-label="School language"
            >
              <button
                aria-pressed={session.language === "en"}
                onClick={() => update({ language: "en" })}
              >
                English
              </button>
              <button
                aria-pressed={session.language === "hinglish"}
                onClick={() => update({ language: "hinglish" })}
              >
                Hinglish
              </button>
            </div>
          )}
          {session.grade <= 8 && (
            <button
              type="button"
              role="switch"
              aria-checked={effectsEnabled}
              aria-label="Toggle 3D Effects"
              className="s-effects-switch flex items-center gap-2 rounded-xl"
              onClick={toggleEffects}
            >
              <Orbit size={14} />
              <span>3D Effects</span>
              <i aria-hidden="true">{effectsEnabled ? "On" : "Off"}</i>
            </button>
          )}
          <button
            type="button"
            className="s-reset-booth"
            aria-label="Reset Booth Demo"
            onClick={handleResetBoothDemo}
          >
            <RotateCcw size={15} />
            <span className="s-reset-full">Reset Booth Demo</span>
            <span className="s-reset-short" aria-hidden="true">
              Reset Demo
            </span>
          </button>
          <Link className="s-portal" to="/">
            <span className="s-portal-prefix">Switch to </span>College Portal{" "}
            <ArrowUpRight size={16} />
          </Link>
          <button
            className="s-menu"
            aria-label={
              open ? "Close school navigation" : "Open school navigation"
            }
            aria-expanded={open}
            aria-controls="school-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        id="school-navigation"
        className={`s-nav ${open ? "open" : ""}`}
        aria-label="School navigation"
      >
        {tabs.map((tab) => {
          const Icon = icons[tab.path] || Compass;
          return (
            <NavLink
              key={tab.path}
              aria-label={tab.label}
              end
              to={`/school/${tab.path}`}
              onClick={() => setOpen(false)}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      className="s-sidebar-active-pill"
                      layoutId="activeSidebarPill"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 34 }
                      }
                    />
                  )}
                  <Icon size={18} aria-hidden="true" />
                  <span className="s-sidebar-link-label">{tab.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
        <div className="s-dock-mobile-utilities">
          <button onClick={handleResetBoothDemo}>
            <RotateCcw size={14} />
            Reset Booth Demo
          </button>
          <Link to="/" onClick={() => setOpen(false)}>
            College Portal <ArrowUpRight size={14} />
          </Link>
        </div>
        <span className="s-nav-status">
          <i /> EXHIBITION EDITION / NO LOGIN
        </span>
      </nav>
    </header>
  );
}
