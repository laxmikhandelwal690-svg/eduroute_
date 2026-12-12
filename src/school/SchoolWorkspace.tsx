import CreationPortfolio from "./CreationPortfolio";
import SchoolDashboardHome from "./SchoolDashboardHome";
import StudioWelcome from "./StudioVisuals";
import JuniorSkillLab from "./JuniorSkillLab";
import { PagePurpose } from "./SchoolGuidance";
import DiscoveryJourney from "./DiscoveryJourney";
import ExperimentStudio from "./ExperimentStudio";
import CareerReality from "./CareerReality";
import AdaptiveRevision from "./AdaptiveRevision";
import SchoolTools from "./SchoolTools";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSchool } from "./SchoolState";
import { canAccessSchoolPage, getGradeTier } from "./gradeTiers";
import { SectionHeading } from "./SchoolUI";
import ScenarioQuiz from "./ScenarioQuiz";
import TalentRadar from "./TalentRadar";
import Challenges from "./Challenges";
import CareerExplorer from "./CareerExplorer";
import StreamReport from "./StreamReport";
import LaunchpadDashboard, { ParallelCareers } from "./LaunchpadDashboard";
import RevisionVault from "./RevisionVault";
import ErrorNotebook from "./ErrorNotebook";
import CollegeConnector from "./CollegeConnector";
import HandsOnMiniLab from "./HandsOnMiniLab";
import SkillPassport from "./SkillPassport";
import BrainBreakers, { SkillBadges } from "./BrainBreakers";

/** A render-time guard: hidden-tier modules never mount, including on direct URLs. */
export default function SchoolWorkspace() {
  const { session, scores } = useSchool();
  const { pathname, search } = useLocation();
  const requested = pathname.replace(/^\/school\/?/, "");
  // Preserve old bookmarks without letting an old link change the selected grade.
  if (requested === "launchpad")
    return <Navigate to={`/school/dashboard${search}`} replace />;
  if (!canAccessSchoolPage(session.grade, requested))
    return <Navigate to="/school/dashboard" replace />;
  if (session.grade <= 8 && requested === "portfolio")
    return <Navigate to={`/school/badges${search}`} replace />;
  const pages: Record<string, ReactNode> = {
    dashboard: <SchoolDashboardHome />,
    lab:
      session.grade <= 8 ? (
        <JuniorSkillLab key={session.grade} />
      ) : session.grade >= 11 ? (
        <LaunchpadDashboard />
      ) : (
        <>
          <StudioWelcome />
          <div className="s-live-stage">
            <HandsOnMiniLab />
          </div>
        </>
      ),
    practice: (
      <>
        <HandsOnMiniLab />
        <ScenarioQuiz />
        <Challenges visualOnly />
        <BrainBreakers compact />
      </>
    ),
    portfolio: (
      <>
        <DiscoveryJourney />
        {session.grade <= 10 && <SkillPassport />}
        {session.grade <= 10 ? (
          <>
            <ExperimentStudio />
            {session.grade >= 9 && <CareerReality />}
          </>
        ) : (
          <AdaptiveRevision />
        )}
        <SchoolTools />
      </>
    ),
    interests: <CareerExplorer />,
    careers: <CareerExplorer />,
    report: (
      <>
        <SectionHeading
          eyebrow="STREAM & CAREER DECIDER"
          title="Let your interests join the conversation."
        />
        <div className="s-two s-align-start">
          <TalentRadar
            scores={scores}
            count={session.answers.length}
            starsCount={session.curiosityStars.length}
          />
          <StreamReport />
        </div>
      </>
    ),
    games: (
      <>
        <BrainBreakers />
        <Challenges />
      </>
    ),
    badges: (
      <>
        <SkillBadges />
        <SkillPassport />
        {session.grade <= 8 && <CreationPortfolio />}
      </>
    ),
    notebook: (
      <>
        <SectionHeading
          eyebrow="EXAM & COLLEGE LAUNCHPAD"
          title="Turn each mistake into your next strength."
        />
        <ErrorNotebook />
      </>
    ),
    parallel: (
      <>
        <SectionHeading
          eyebrow="BEYOND YOUR TARGET EXAM"
          title="More than one path forward."
        />
        <ParallelCareers />
      </>
    ),
    revision: <RevisionVault />,
    bridge: <CollegeConnector />,
  };
  return (
    <div
      key={`${session.grade}-${requested}`}
      className="s-grade-workspace"
      data-grade-tier={getGradeTier(session.grade)}
    >
      {requested !== "dashboard" &&
        (requested === "lab" ||
        requested === "practice" ||
        requested === "portfolio" ? null : (
          <PagePurpose page={requested} />
        ))}
      {pages[requested]}
      {requested === "revision" && <AdaptiveRevision />}
      {requested !== "dashboard" && requested !== "portfolio" && (
        <SchoolTools />
      )}
    </div>
  );
}
