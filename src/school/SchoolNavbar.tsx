import { activeProfile, ACTIVE_PROFILE } from "./journeyModel";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, Orbit, RotateCcw, X } from "lucide-react";
import { useSchool } from "./SchoolState";
import { getGradeTier, tierConfig } from "./gradeTiers";
export default function SchoolNavbar() {
  const { session, update, reset } = useSchool();
  const navigate = useNavigate();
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
          <label className="s-grade">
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
          </label>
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
        {tierConfig[getGradeTier(session.grade)].tabs
          .filter((tab) => tab.path !== "parallel")
          .map((tab) => (
            <NavLink
              key={tab.path}
              aria-label={tab.label}
              end
              to={`/school/${tab.path}`}
              onClick={() => setOpen(false)}
            >
              {tab.label}
            </NavLink>
          ))}
        <span className="s-nav-status">
          <i /> EXHIBITION EDITION / NO LOGIN
        </span>
      </nav>
    </header>
  );
}
