import { YourNextStep, PagePurpose } from "./SchoolGuidance";
import DiscoveryJourney from "./DiscoveryJourney";
import ExperimentStudio from "./ExperimentStudio";
import CareerReality from "./CareerReality";
import AdaptiveRevision from "./AdaptiveRevision";
import SchoolTools from "./SchoolTools";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSchool } from "./SchoolState";
import { canAccessSchoolPage, getGradeTier, tierConfig } from "./gradeTiers";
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

function GradeDashboard() {
  const { session, scores } = useSchool();
  const tier = getGradeTier(session.grade);
  if (tier === "senior") return <LaunchpadDashboard />;
  if (tier === "decider")
    return (
      <>
        <SectionHeading
          eyebrow={`CLASS ${session.grade} / ${tierConfig[tier].title}`}
          title="Choose a direction. Not a label."
          text="Explore your strengths. Compare paths without pressure."
        />
        <div className="s-discovery-workbench">
          <div className="s-live-stage">
            <HandsOnMiniLab />
          </div>
          <div className="s-two s-align-start s-telemetry-rail">
            <TalentRadar
              scores={scores}
              count={session.answers.length}
              starsCount={session.curiosityStars.length}
            />
            <StreamReport />
          </div>
        </div>
        <details className="s-card s-radar-refresh">
          <summary>
            Discover or update my talent signals · 5 quick scenarios
          </summary>
          <ScenarioQuiz />
        </details>
        <SkillPassport />
        <CareerExplorer />
      </>
    );
  return (
    <>
      <SectionHeading
        eyebrow={`CLASS ${session.grade} / ${tierConfig[tier].title}`}
        title="Explore your spark. One small challenge at a time."
        text="Try a challenge. Discover what sparks your curiosity."
      />
      <div className="s-discovery-workbench">
        <div className="s-dashboard-primary s-live-stage">
          <HandsOnMiniLab />
          <ScenarioQuiz />
        </div>
        <div className="s-dashboard-secondary s-telemetry-rail">
          <TalentRadar
            scores={scores}
            count={session.answers.length}
            starsCount={session.curiosityStars.length}
          />
          <SkillPassport />
        </div>
      </div>
      <div className="s-workspace-section">
        <Challenges visualOnly />
      </div>
      <BrainBreakers compact />
    </>
  );
}

/** A render-time guard: hidden-tier modules never mount, including on direct URLs. */
export default function SchoolWorkspace() {
  const { session } = useSchool();
  const { pathname, search } = useLocation();
  const requested = pathname.replace(/^\/school\/?/, "");
  // Preserve old bookmarks without letting an old link change the selected grade.
  if (requested === "lab" || requested === "launchpad")
    return <Navigate to={`/school/dashboard${search}`} replace />;
  if (!canAccessSchoolPage(session.grade, requested))
    return <Navigate to="/school/dashboard" replace />;
  const pages: Record<string, ReactNode> = {
    dashboard: <GradeDashboard />,
    interests: <CareerExplorer />,
    careers: <CareerExplorer />,
    report: (
      <>
        <SectionHeading
          eyebrow="STREAM & CAREER DECIDER"
          title="Let your interests join the conversation."
        />
        <StreamReport />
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
      {requested === "dashboard" ? (
        <YourNextStep />
      ) : (
        <PagePurpose page={requested} />
      )}
      {pages[requested]}
      {requested === "dashboard" && (
        <>
          <DiscoveryJourney />
          {session.grade <= 10 ? <ExperimentStudio /> : <AdaptiveRevision />}
          {session.grade >= 9 && session.grade <= 10 && <CareerReality />}
        </>
      )}
      {requested === "revision" && <AdaptiveRevision />}
      <SchoolTools />
    </div>
  );
}
